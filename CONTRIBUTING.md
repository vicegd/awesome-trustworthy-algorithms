# Contributing

Suggestions are welcome: open an issue or a pull request.

Each entry should:

- be freely accessible, or a recognized standard or regulation;
- be actively maintained, if it is a tool;
- fit one of the 23 properties of the framework (or the general section), with the most specific property chosen;
- come with one sentence, in your own words, saying what it is useful for.

Format: `- [Name](link) *(Kind)*: One sentence.` Kinds: Tool, Standard, Regulation, Guideline, Guide, Paper, Book, Benchmark, Dataset, Initiative.

Within each section, entries are in alphabetical order by name, except incidents, which go from the most recent to the oldest. New entries are put in their place automatically when they are published.

The list has three files: [README.md](README.md) with the resources, organized by property, [INCIDENTS.md](INCIDENTS.md) and [VENUES.md](VENUES.md). Incidents and venues use their own format:

- **Incidents:** `- [Name](link) *(Incident, Year)*: One sentence. Properties: Property, Property.` The year is when the incident became public, and the properties are those that were missing, with their names as in the framework.
- **Venues:** `- [Name](link) *(Conference)*: One sentence.` or `*(Journal)*`.

The list is also published on [trustworthy-algorithms.com/resources](https://trustworthy-algorithms.com/resources), which reads the three files once a day. To keep that working, keep the file names, the headings (`### Property name`, exactly as in the framework; `# Incidents` and `# Venues`) and the format of each entry.

## How new entries are published

New entries are reviewed in an issue before they reach the list: each entry has a checkbox, and when the maintainer ticks the ones to publish and closes the issue, they are added to their file (`.github/scripts/review.mjs`). Once a month, popular and active tools on GitHub are proposed automatically in an issue "Tools to review". Pull requests are welcome too, and are merged after the same review.
