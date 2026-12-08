// New entries of the list are reviewed in an issue before they are published.
// The list is split in three files: README.md (resources, by property),
// INCIDENTS.md and VENUES.md (see FILES).
//
//   node .github/scripts/review.mjs propose-tools ISSUE_FILE
//     Once a month (tools.yml). Searches GitHub for popular, active tools of each
//     property (.github/data/tool-topics.json) that are not in the list yet, and
//     writes ISSUE_FILE: one checkbox per tool. Proposed repositories are kept in
//     .github/data/seen.json, so they are not proposed again.
//
//   node .github/scripts/review.mjs propose SECTION LINES_FILE ISSUE_FILE
//     Writes an issue for entries written by hand (README format, one per line),
//     to be added to SECTION, e.g. "## Incidents" or "### Fairness".
//
//   node .github/scripts/review.mjs sort
//     Puts the entries of the three files in order (see sortReadme).
//
//   node .github/scripts/review.mjs accept ISSUE_BODY_FILE
//     When the issue is closed (review.yml), adds the ticked entries to their
//     sections (and files). The others are not published.
import fs from 'node:fs';

const [mode, ...args] = process.argv.slice(2);
// Where each section lives. Older issues name the sections "## Incidents" and
// "## Venues" (when they were in the README); they still go to their files.
const FILES = [
  {file: 'INCIDENTS.md', heading: '# Incidents', match: /^#+\s*Incidents$/i},
  {file: 'VENUES.md', heading: '# Venues', match: /^#+\s*Venues$/i},
];
const README = 'README.md';
function place(section) {
  const f = FILES.find((x) => x.match.test(section.trim()));
  return f ? {file: f.file, heading: f.heading} : {file: README, heading: section};
}
const LINK = /^- \[(.+?)\]\((\S+?)\)\s*\*\((.+?)\)\*:\s*(.+)$/;
const HEAD =
  'Tick the entries to publish and **close this issue**: the ticked ones are added to the list (and to trustworthy-algorithms.com); the others are not published.';

/**
 * Order of the entries in every section: alphabetical by name, except incidents,
 * from the most recent to the oldest (then by name).
 */
export function sortReadme(md) {
  const lines = md.split('\n');
  let section = '';
  for (let i = 0; i < lines.length; ) {
    if (/^#{1,3} /.test(lines[i])) section = lines[i];
    if (!LINK.test(lines[i])) {
      i += 1;
      continue;
    }
    let j = i;
    while (j < lines.length && LINK.test(lines[j])) j += 1;
    const key = (l) => l.match(LINK)[1].toLowerCase();
    const year = (l) => (l.match(LINK)[3].match(/\d{4}/) || ['0'])[0];
    const run = lines.slice(i, j).sort((a, b) =>
      /^#+\s*Incidents$/i.test(section) ? year(b).localeCompare(year(a)) || key(a).localeCompare(key(b)) : key(a).localeCompare(key(b)),
    );
    lines.splice(i, j - i, ...run);
    i = j;
  }
  return lines.join('\n');
}

function item(section, line) {
  const [, name, url, kind, note] = line.match(LINK);
  const where = section.replace(/^#+\s*/, '');
  return `- [ ] **${where}** · [${name}](${url}) *(${kind})*: ${note} <!-- entry ${JSON.stringify({section, line})} -->`;
}

async function proposeTools(issueFile) {
  const topics = JSON.parse(fs.readFileSync('.github/data/tool-topics.json', 'utf8'));
  const seen = new Set(JSON.parse(fs.readFileSync('.github/data/seen.json', 'utf8')));
  const readme = fs.readFileSync('README.md', 'utf8').toLowerCase();
  const since = new Date(Date.now() - 365 * 86400000).toISOString().slice(0, 10);
  const headers = {Accept: 'application/vnd.github+json', 'User-Agent': 'awesome-trustworthy-algorithms'};
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const items = [];
  for (const [property, query] of Object.entries(topics)) {
    const q = `${query} stars:>=300 pushed:>=${since} archived:false fork:false -topic:awesome-list`;
    const res = await fetch(
      `https://api.github.com/search/repositories?q=${encodeURIComponent(q)}&sort=stars&order=desc&per_page=20`,
      {headers},
    );
    if (!res.ok) {
      console.warn(`${property}: HTTP ${res.status}`);
      continue;
    }
    const repo = (await res.json()).items.find(
      (r) =>
        r.description &&
        !/^awesome|howthey/i.test(r.name) && // other lists, not tools
        !seen.has(r.full_name.toLowerCase()) &&
        !readme.includes(`github.com/${r.full_name.toLowerCase()}`),
    );
    if (repo) {
      seen.add(repo.full_name.toLowerCase());
      const note = repo.description.trim().replace(/\s+/g, ' ').replace(/[.\s]*$/, '.');
      items.push(`${item(`### ${property}`, `- [${repo.name}](${repo.html_url}) *(Tool)*: ${note}`)} ★ ${repo.stargazers_count}`);
    }
    console.log(`${property}: ${repo ? repo.full_name : 'nothing new'}`);
    await new Promise((r) => setTimeout(r, 2500)); // search API: 30 requests per minute
  }
  fs.writeFileSync('.github/data/seen.json', JSON.stringify([...seen].sort(), null, 2) + '\n');
  fs.writeFileSync(
    issueFile,
    items.length
      ? `Popular and active tools on GitHub that are not in the list yet, at most one per property. The description is the repository's own: you can edit it here before closing (keep the comment at the end of the line, which is what gets published).\n\n${HEAD}\n\n${items.join('\n')}\n`
      : '',
  );
  console.log(`${items.length} tools proposed`);
}

function propose(section, linesFile, issueFile) {
  const lines = fs.readFileSync(linesFile, 'utf8').split('\n').filter((l) => LINK.test(l));
  fs.writeFileSync(issueFile, `${HEAD}\n\n${lines.map((l) => item(section, l)).join('\n')}\n`);
  console.log(`${lines.length} entries proposed`);
}

function accept(bodyFile) {
  const files = {};
  const read = (f) => (files[f] ??= fs.readFileSync(f, 'utf8'));
  let n = 0;
  for (const raw of fs.readFileSync(bodyFile, 'utf8').split('\n')) {
    if (!/^\s*- \[[xX]\] /.test(raw)) continue;
    let entry = raw.match(/<!-- entry (\{.*\}) -->/)?.[1];
    if (entry) entry = JSON.parse(entry);
    else {
      const old = raw.match(/<!-- incident (.+) -->/)?.[1]; // format of the first review issue
      if (old) entry = {section: '## Incidents', line: old};
    }
    if (!entry || !LINK.test(entry.line)) continue;
    const url = entry.line.match(LINK)[2];
    const {file, heading} = place(entry.section);
    if ([README, ...FILES.map((f) => f.file)].some((f) => read(f).includes(`](${url})`))) continue;
    const md = '\n' + read(file); // so that a heading on the first line is found too
    const start = md.indexOf(`\n${heading}\n`);
    if (start < 0) {
      console.warn(`Section not found: ${heading} (${file})`);
      continue;
    }
    const next = md.indexOf('\n#', start + heading.length + 2);
    const end = next < 0 ? md.length : next;
    const block = md.slice(start, end).replace(/\s+$/, '');
    const sep = /\n- [^\n]*$/.test(block) ? '\n' : '\n\n'; // after an entry, or after the intro of an empty section
    files[file] = (md.slice(0, start) + `${block}${sep}${entry.line}\n` + md.slice(end)).slice(1);
    n += 1;
  }
  for (const [f, md] of Object.entries(files)) fs.writeFileSync(f, sortReadme(md));
  console.log(`${n} entries published`);
}

function sortAll() {
  for (const f of [README, ...FILES.map((x) => x.file)]) fs.writeFileSync(f, sortReadme(fs.readFileSync(f, 'utf8')));
}

if (mode === 'propose-tools') await proposeTools(args[0]);
else if (mode === 'propose') propose(...args);
else if (mode === 'accept') accept(args[0]);
else if (mode === 'sort') sortAll();
else {
  console.error('Usage: review.mjs propose-tools ISSUE_FILE | propose SECTION LINES_FILE ISSUE_FILE | accept ISSUE_BODY_FILE');
  process.exit(1);
}
