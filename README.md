# Wabbajack Names

Name and world data for **Wabbajack**, a world generator app for Kindroid. The app fetches these files the first time
they are needed, so the app itself stays small. Everything here is plain data (JSON); nothing in it is run as code.

## What is here

- `lists/` — the names of every category except Real World (which are in `real/`), one file each: `lists/<section>/<category>.json` (for example
  `lists/fantasy/elf.json`). A file holds the category's lists (`male`, `female`, `last`, `titles` and so on), the
  word sets some names are built from (`parts`, `themes`: `{left, right, joiner}`), its naming `note`, and for some
  the Fragment Engine's syllables (`profile`). `lists/index.json` lists every file and how many names it holds;
  `lists/cover.json` is a handful of ready-made names for the app's cover, and `lists/government-words.json` the
  words the government stories invent places and coined types of government from.
- `real/` — one file per country or people, with lists of given names and family names:
  `male`, `female`, `last`, `maleLast`, `femaleLast` (whichever apply), and `note`, a short note on how names
  work there. `real/index.json` lists every file and how many names it holds.
- `maps/world.json` — the world map behind the Real World pages: the coastline (`land`, an SVG path in a
  720 × 360 box, from [Natural Earth](https://www.naturalearthdata.com/), public domain), major `cities` and each
  country's capital (`capitals`), as `[latitude, longitude]`.
- `maps/regions.json` — the small map shapes on the Real World region tabs (SVG paths in a 512 × 512 box, also
  drawn from Natural Earth).
- `forge/text.json` — the phrase lists the Fable Forge writes its short stories from, as plain text grouped by part
  (`{"kit": [...], "tales": [...], …}`). Phrases contain slots such as `{maker}` or `{once|long ago}`, which the app
  fills in; the app shows the result as plain text.
- `blueprint/text.json` — the hand-written pieces the Concept Blueprint deals characters and scenarios from:
  callings, wants, flaws, secrets and story hooks, and for each kind of world what it is like at each moment, who
  holds power, places, dangers and people to meet. `[section, category]` pairs name the app's lists to borrow names
  from. Pieces contain slots such as `{their}` or `{faction}`, which the app fills in. Edited by hand.
- `changelog/older.json` — older entries of the app's "What's new" list, shown when someone asks to see them.
- `scenes/` — the animated background scenes, as recordings: `<scene>-dark.json` and `<scene>-light.json`, each
  `{v, w, h, takes, still}`. A take lists the SVG and HTML markup to place, the animation keyframes to play and when
  things appear, change and go away; `still` is the version shown with Reduce motion. The app plays them back and
  refuses anything that is not plain drawing (no scripts, event handlers or outside addresses; pictures only as
  embedded webp or png). `scenes/scenes.css` holds the style rules only the scenes use.
- `source/names/` — the hand-edited name files every category in `lists/` is built from (the file to edit when adding
  or changing a category).
- `source/` — the raw lists the files in `real/` are built from (before they are merged and corrected), in
  `source/forge/` the hand-written Fable Forge story files that `forge/text.json` is taken from, and in
  `source/scenes/` the scenes' original drawing code, which the recordings were made from (the app never loads it).

The app asks for one fixed commit of this repository through jsDelivr, for example:

```
https://cdn.jsdelivr.net/gh/Madzombie10/Wabbajack-Names@d27d52a192d7e3a38d7208d7a3868f844d01b065/real/japan.json
```

A commit never changes, so changes here only reach people when the app is updated to point at a newer commit.

## Where the names come from

- Given names and family names compiled from publicly available lists of names, such as published sports rosters,
  then checked for spelling, script and gender.
- Extra given names and family names from [Wikidata](https://www.wikidata.org/) (released under
  [CC0](https://creativecommons.org/publicdomain/zero/1.0/)), taken from people born in each country and counted
  by how many share them.

These are lists of common names, not information about any particular person.

## Updating

The files in `lists/` and `real/` are made by the build script (`tools/build-lazy.js` on the Wabbajack app repository's
`test-scripts` branch), which reads `source/`, builds every list the way the app used to when it opened, applies the
app's corrections and writes one JSON file per category. The Forge's phrase lists are
edited in `source/forge/` and split out by `tools/build-forge-text.js`. After a rebuild, commit and push here, then
point the app at the new commit.
- `world/text.json`: the words around the names in the app's World maker (peoples, ruler titles, what realms are known for, reasons for wars, alliances, trade and rivalries).
- `blueprint/text.json` also holds `sparks`: the boxes of the Fable Forge's sheet for each kind of name (artifacts, towns, lands, nations, ships, plagues, spells and more).
- `lists/aliases.json`: the other names search uses for each category (country codes, other spellings); fetched the first time something is typed.
- `maps/sections.json`: the faint illustrations behind most section headings (the main menu's own are built into the app). `world/text.json` also holds `icons`, the path data for the little buildings on World.
