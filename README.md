# Wabbajack Names

Name data for **Wabbajack**, a name generator app for Kindroid. The app fetches these files the first time
they are needed, so the app itself stays small. Everything here is plain data (JSON); nothing in it is run as code.

## What is here

- `real/` — one file per country or people, with lists of given names and family names:
  `male`, `female`, `last`, `maleLast`, `femaleLast` (whichever apply).
  `real/index.json` lists every file and how many names it holds.
- `source/` — the raw lists the files in `real/` are built from (before they are merged and corrected).

The app asks for a fixed version of this repository through jsDelivr, for example:

```
https://cdn.jsdelivr.net/gh/Madzombie10/Wabbajack-Names@v1.0.0/real/japan.json
```

so changes here only reach people when the app is updated to point at a new version tag.

## Where the names come from

- Given names and family names compiled from publicly available lists of names, such as published sports rosters,
  then checked for spelling, script and gender.
- Extra given names and family names from [Wikidata](https://www.wikidata.org/) (released under
  [CC0](https://creativecommons.org/publicdomain/zero/1.0/)), taken from people born in each country and counted
  by how many share them.

These are lists of common names, not information about any particular person.

## Updating

The files in `real/` are made by the app's build script (`tools/build-lazy.js` in the Wabbajack app's repository),
which reads `source/`, applies the app's corrections and writes one JSON file per country. After a rebuild, commit,
tag a new version (for example `v1.0.1`) and point the app at that tag.
