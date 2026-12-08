# Contributing

Suggestions are welcome: open an issue or a pull request.

Each entry should:

- be freely accessible, or a recognized standard or regulation;
- be actively maintained, if it is a tool;
- fit one of the 23 properties of the framework (or the general section), with the most specific property chosen;
- come with one sentence, in your own words, saying what it is useful for.

Format: `- [Name](link) *(Kind)*: One sentence.` Kinds: Tool, Standard, Regulation, Guideline, Guide, Paper, Book, Benchmark, Dataset, Initiative.

Two sections use their own format:

- **Incidents:** `- [Name](link) *(Incident, Year)*: One sentence. Properties: Property, Property.` The year is when the incident became public, and the properties are those that were missing, with their names as in the framework. New incidents are proposed in an issue titled "Incidents to review", with the format of `.github/scripts/incidents.mjs propose`; they are published only when the maintainer ticks them and closes the issue.
- **Venues:** `- [Name](link) *(Conference)*: One sentence.` or `*(Journal)*`.

The list is also published on [trustworthy-algorithms.com/resources](https://trustworthy-algorithms.com/resources), which reads this README once a day. To keep that working, keep the headings (`### Property name`, exactly as in the framework) and the format of each entry.
