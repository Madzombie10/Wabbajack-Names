// Pathogens: a category the Fable Forge writes about (its stories are in the app's forge files).
catalog.Pathogen = {
  Plague: themedTitles({
    grim: ['Grey|Weeping|Black|Crimson|Ashen|Sleeping|Dancing|Rattling|Pale|Shivering|Sweating|Blue|Hollow|Bitter|Silent|Marsh', 'Plague|Pox|Fever|Flux|Sickness|Blight|Death|Cough|Ague|Wasting|Sweat'],
    place: ['Velmora|Karthen|Ossory|Lunemere|Dravel|Merrow|Halcyn|Brisk|Saltmarch|Greyhaven|Thornby|Wexmoor', 'Fever|Pox|Flux|Ague|Sweat|Plague|Rot']
  }, 'Old plagues were named for how they looked or felt, or for the place they first broke out — the sweating sickness, the grey pox, a town that never lived it down.'),
  Virus: themedTitles({
    named: ['Kessler|Novak|Hadera|Ruvel|Ostrin|Calder|Sabine|Marlowe|Ilsen|Tarrow|Venn|Okafor', 'Virus|Fever|Syndrome'],
    code: ['VX|HNV|KR|NX|ORV|MRV|SKV|TRV', '-7|-12|-3A|-19|-0|-44|-9|-21', ''],
    coined: ['Neuro|Hemo|Lumen|Cryo|Necro|Xeno|Pyro|Myco|Vitro|Chimera', 'virus|phage|plex|vector|strain|form', ''],
    undead: ['Lazarus|Revenant|Ghoul|Feral|Gnaw|Risen|Mortis|Shamble|Wake|Hunger|Blackvein|Biter|Second Life', 'Strain|Virus|Syndrome|Fever']
  }, 'Modern viruses are named for where they were found, coded with letters and numbers by the labs that study them, or coined from Greek and Latin roots. In stories, the ones that raise the dead get grimmer names: the Lazarus Strain, the Shamble Fever.'),
  Blight: titles('Mire|Black Cap|Grey|Weeping|Ember|Velvet|Shadow|Bone|Frost|Gloom|Silver|Rust|Ash|Witch', 'Rot|Blight|Mould|Canker|Spore|Bloom|Smut|Wilt', ' ',
    'Plant diseases take plain farmers’ names: a rot, a blight, a canker, and the colour or look of what it leaves behind.'),
  Curse: themedTitles({
    the: ['The Hollow|The Withering|The Silent|The Crimson|The Ninth|The Glass|The Weeping|The Ashen|The Starving|The Sleepless', 'Hex|Curse|Mark|Brand|Malediction|Doom|Bane|Blight'],
    word: ['Wither|Grave|Bone|Hollow|Night|Dread|Grief|Ash|Thorn|Bleak|Wane|Gloom', 'brand|curse|hex|bane|mark|rot|blight', '']
  }, 'Curses in old stories are named for what they do to the victim or for the sign they leave: a brand, a mark, a withering.'),
  Parasite: titles('Glass|Neural|Brain|Heart|Bone|Silk|Hook|Lantern|Whisper|Marrow|Gullet|Ghost|Thread|Ember|Mind|Hollow', 'worm|leech|tick|fluke|wasp|mite|borer|grub', '',
    'Parasites are named for where they live in their host and for the shape they take: flukes, leeches, worms and mites.')
};
for (const [key, name] of Object.entries({Plague: 'Plague', Virus: 'Virus', Blight: 'Fungal Blight', Curse: 'Magical Curse', Parasite: 'Parasite'})) {
  catalog.Pathogen[key].displayName = name;
  catalog.Pathogen[key].aliases = 'pathogen pathogens disease sickness illness infection ' + name.toLowerCase();
}
for (const [scene, key] of [['moor', 'Plague'], ['data', 'Virus'], ['glowshrooms', 'Blight'], ['arcane', 'Curse'], ['swamp', 'Parasite']]) catalog.Pathogen[key].scene = scene;
