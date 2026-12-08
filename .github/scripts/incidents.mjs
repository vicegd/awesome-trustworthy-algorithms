// Incidents are reviewed before they are published.
//
//   node .github/scripts/incidents.mjs propose LINES_FILE ISSUE_FILE
//     LINES_FILE has README entries of the Incidents section (one per line).
//     Writes ISSUE_FILE: an issue with one checkbox per incident.
//
//   node .github/scripts/incidents.mjs accept ISSUE_BODY_FILE
//     When that issue is closed (incidents.yml), adds the ticked incidents to the
//     Incidents section of README.md. The others are not published.
import fs from 'node:fs';

const [mode, a, b] = process.argv.slice(2);
const ENTRY = /^- \[(.+?)\]\((\S+?)\)\s*\*\(Incident, (\d{4})\)\*:\s*(.+?)\s*Properties:\s*(.+?)\.?\s*$/;

if (mode === 'propose') {
  const lines = fs.readFileSync(a, 'utf8').split('\n').filter((l) => ENTRY.test(l));
  const items = lines.map((l) => {
    const [, name, url, year, note, props] = l.match(ENTRY);
    return `- [ ] **[${name}](${url}) (${year})**: ${note} *Properties: ${props}.* <!-- incident ${l} -->`;
  });
  fs.writeFileSync(
    b,
    `Incidents proposed for the list. **Tick the ones to publish and close this issue**: the ticked incidents are added to the Incidents section of the README (and to trustworthy-algorithms.com); the others are not published.\n\n${items.join('\n')}\n`,
  );
  console.log(`${items.length} incidents proposed`);
} else if (mode === 'accept') {
  const body = fs.readFileSync(a, 'utf8');
  const ticked = body
    .split('\n')
    .map((l) => l.match(/^\s*- \[[xX]\] .*<!-- incident (.+) -->\s*$/)?.[1])
    .filter((l) => l && ENTRY.test(l));
  let md = fs.readFileSync('README.md', 'utf8');
  const fresh = ticked.filter((l) => !md.includes(l.match(ENTRY)[2]));
  if (fresh.length) {
    const start = md.indexOf('\n## Incidents');
    const next = md.indexOf('\n## ', start + 1);
    const end = next < 0 ? md.length : next;
    const section = md.slice(start, end).replace(/\s+$/, '');
    md = md.slice(0, start) + `${section}\n${fresh.join('\n')}\n` + md.slice(end);
    fs.writeFileSync('README.md', md);
  }
  console.log(`${fresh.length} incidents published`);
} else {
  console.error('Usage: incidents.mjs propose LINES_FILE ISSUE_FILE | accept ISSUE_BODY_FILE');
  process.exit(1);
}
