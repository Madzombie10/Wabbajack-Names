// Three more categories: taverns and inns (Places), spells (Bits n Bobs) and monsters (People and Creatures).
// Names are built from word lists, like the rest of the app; the Fable Forge stories for them live in forge-wilds.js.

catalog.Tavern = {
  'Fantasy Inn': themedTitles({
    beast: ['The Gilded|The Drunken|The Sleeping|The Laughing|The Crooked|The Wandering|The Copper|The Silver|The Merry|The Howling|The Weary|The Crimson|The Lucky|The Hungry|The Jolly|The Tipsy|The One-Eyed|The Dancing', 'Goose|Stag|Boar|Fox|Badger|Hound|Raven|Griffin|Kettle|Lantern|Barrel|Tankard|Hare|Otter|Owl|Wyvern|Toad|Mermaid|Pilgrim|Bard|Ogre|Troll'],
    pair: ['The Fox|The Hound|The Lamb|The Anvil|The Kettle|The Bear|The Swan|The Owl|The Wizard|The Knight', 'and Fiddle|and Hare|and Anchor|and Lantern|and Thistle|and Tankard|and Moon|and Feather|and Bell|and Candle'],
    keeper: ['Old Tom’s|Widow Harrow’s|Mother Mabb’s|Grimble’s|Brannock’s|Old Nan’s|Fenwick’s|Ma Hulda’s|Pockett’s|Bramwell’s', 'Rest|Hearth|Taphouse|Inn|Lodging|Alehouse']
  }, 'Fantasy inns borrow the old pub habit: an animal or object with a cheerful word in front, two things joined by “and”, or simply the landlord’s name.'),
  'Village Pub': themedTitles({
    head: ['The King’s|The Queen’s|The Duke’s|The Bishop’s|The Miller’s|The Farmer’s|The Ferryman’s|The Shepherd’s|The Blacksmith’s', 'Head|Arms|Rest|Return|Retreat|Daughter'],
    colour: ['The Red|The White|The Black|The Golden|The Blue|The Grey', 'Lion|Hart|Horse|Swan|Bull|Boar|Hind|Bear|Cockerel|Hare|Cow|Ram'],
    thing: ['The', 'Plough|Wheatsheaf|Bell|Barley Mow|Royal Oak|Crooked Billet|Railway|Ship|Feathers|Coopers|Woolpack|Haywain|Millstone|Five Bells|Cricketers']
  }, 'Village pubs keep names that are centuries old: a king’s head or a nobleman’s arms, a coloured beast from a coat of arms, or the tools of the trade that drank there.'),
  'Pirate Tavern': themedTitles({
    grog: ['The Rum|The Salty|The Drowned|The Rusty|The Gallows|The Scurvy|The Cutthroat|The Sunken|The Barnacle|The Leaky|The Grog-Soaked|The Black', 'Barrel|Anchor|Parrot|Gull|Mermaid|Cutlass|Skull|Plank|Chest|Hook|Keg|Compass|Monkey|Lantern'],
    captain: ['Captain Rook’s|Mad Meg’s|Old Salt’s|Scarlet Jack’s|Barnacle Bess’s|Dead Man’s|Long Tom’s|Calico Kate’s|Black Wynn’s|Two-Pistol Pete’s', 'Rest|Hideaway|Grog Shop|Den|Landing|Locker']
  }, 'Pirate dens are named for drink, for drowning, or for the captain who won the place in a game of dice.'),
  'Dwarven Alehouse': themedTitles({
    hall: ['The Iron|The Stone|The Deep|The Copper|The Brass|The Granite|The Ember|The Forge|The Hammer|The Silver|The Gold-Vein', 'Tankard|Mug|Keg|Beard|Pick|Seam|Barrel|Hearth|Hall|Bellows|Lantern|Cauldron'],
    brewer: ['Thrumgar’s|Old Bolgrim’s|Durna’s|Kazrik’s|Brannoc’s|Hilda Stonefist’s|Grumli’s|Orla Ironbrew’s|Dagny’s|Borin Ashbeard’s', 'Taproom|Alehouse|Brewhall|Keg Hall|Deep Bar|Mead Hall']
  }, 'Dwarven alehouses are named for the metal of the mountain, the tools of the mine, or the brewer whose recipe nobody else may touch.'),
  'Western Saloon': themedTitles({
    saloon: ['Gold Nugget|Silver Spur|Lucky Horseshoe|Last Chance|Lone Star|Dusty Boot|Rattlesnake|Red Garter|Tin Star|Painted Lady|Buffalo Head|Broken Wheel|Wild Mustang|Prairie Rose', 'Saloon|Bar|Hotel|Dance Hall|Watering Hole']
  }, 'Frontier saloons promised luck and gold on the sign outside, and named themselves for the lucky charms of the trail.'),
  'Spaceport Bar': themedTitles({
    lounge: ['Zero-G|Black Hole|Red Shift|Docking Bay|Last Orbit|Dark Matter|Nebula|Airlock|Moonshine|Comet Tail|Wormhole|Quasar|Supernova|Gravity', 'Lounge|Bar|Club|Diner|Canteen|Tap House'],
    junk: ['The', 'Rusty Thruster|Jettison|Gravity Well|Tin Can|Space Junk|Broken Beacon|Lost Signal|Cold Fusion|Slow Burn|Half-Light']
  }, 'Bars on the edge of space are named in spacers’ slang: gravity, orbits, airlocks and the things you throw out of them.')
};

catalog.Spell = {
  Fire: themedTitles({
    word: ['Ember|Cinder|Flame|Pyre|Scorch|Blaze|Ash|Phoenix|Kindle|Inferno|Furnace|Sun', 'Lance|Bolt|Lash|Burst|Ward|Brand|Wave|Storm|Crown|Breath|Spear|Bloom'],
    of: ['Wrath of|Tongue of|Kindling of|Heart of|Breath of', 'the Sun|the Furnace|a Thousand Candles|the Red Wyrm|the Last Hearth|the Burning King']
  }, 'Fire spells are named for what burns and how it strikes: a lance, a lash, a breath, a crown of flame.'),
  Frost: themedTitles({
    word: ['Frost|Rime|Hoar|Glacier|Winter|Ice|Snow|Hail|Sleet|Frozen|Boreal|Still', 'Lance|Shard|Breath|Ward|Grasp|Chain|Veil|Spear|Bloom|Tomb|Crown|Mirror'],
    of: ['Breath of|Grasp of|Silence of|Kiss of|Crown of', 'the North Wind|Endless Winter|the Still Lake|the White Queen|the Long Night|the Glacier']
  }, 'Frost spells are named for stillness and cold: a breath, a grasp, a tomb, the silence of a frozen lake.'),
  Storm: themedTitles({
    word: ['Thunder|Storm|Gale|Tempest|Lightning|Squall|Sky|Cyclone|Monsoon|Static', 'Bolt|Clap|Call|Chain|Lash|Step|Fury|Spear|Crown|Roar|Surge|Wing'],
    of: ['Call of|Voice of|Fury of|Wings of|Eye of', 'the Storm King|the Seven Winds|the Black Sky|the Thunderhead|the Gale']
  }, 'Storm spells are loud by name: a clap, a roar, a chain of lightning, the voice of the sky.'),
  Healing: themedTitles({
    word: ['Mending|Gentle|Golden|Healing|Dawn|Warm|Living|Merciful|Restoring|Bright|Willow|Honey', 'Touch|Light|Word|Hands|Balm|Breath|Prayer|Song|Rain|Bloom|Spring|Embrace'],
    of: ['Blessing of|Grace of|Kiss of|Gift of|Mercy of', 'the Morning|the Mother|the Spring|the White Stag|the Healer Saint|the First Rain']
  }, 'Healing spells sound like comfort: a gentle touch, a warm word, the blessing of the morning.'),
  Shadow: themedTitles({
    word: ['Shadow|Umbral|Night|Dusk|Gloom|Void|Black|Hollow|Midnight|Ink|Raven|Starless', 'Step|Shroud|Grasp|Bolt|Cloak|Chains|Whisper|Door|Eye|Mantle|Veil|Blade'],
    of: ['Embrace of|Whisper of|Door of|Hunger of|Cloak of', 'the Moonless Night|the Deep Dark|the Unseen|the Last Lamp|the Hollow King']
  }, 'Shadow spells take their names from the dark itself: a step through it, a cloak of it, a door that opens into it.'),
  Illusion: themedTitles({
    word: ['Mirror|Phantom|Glamour|Twin|False|Dream|Smoke|Shimmer|Painted|Fool’s|Silver|Velvet', 'Image|Self|Mask|Door|Veil|Crowd|Gold|Wall|Path|Double|Face|Feast'],
    of: ['Trick of|Dance of|Hall of|Gift of|Smile of', 'Mirrors|a Hundred Faces|the Painted Moon|the Trickster|Smoke and Silver']
  }, 'Illusions are named for what they fake: a mask, a double, fool’s gold, a door that is not there.'),
  Divination: themedTitles({
    word: ['Seer’s|Oracle’s|Far|True|Star|Third|Fate|Truth|Omen|Hidden|Owl|Crystal', 'Sight|Eye|Gaze|Reading|Glimpse|Vision|Thread|Mirror|Path|Word|Compass|Dream'],
    of: ['Whisper of|Thread of|Map of|Eye of|Echo of', 'Fate|the Stars|Tomorrow|the Hidden Hour|the Oracle|What Was']
  }, 'Divination spells are named for seeing: a far sight, a third eye, the thread of fate, a map of tomorrow.'),
  Warding: themedTitles({
    word: ['Iron|Rune|Sanctum|Bastion|Stone|Silver|Holy|Warden’s|Oak|Salt|Thorn|Star', 'Ward|Shield|Seal|Wall|Circle|Barrier|Lock|Sigil|Bulwark|Aegis|Gate|Watch'],
    of: ['Circle of|Seal of|Wall of|Shield of|Oath of', 'the Seven Saints|the Old Kings|Salt and Iron|the Hearth|the Unbroken']
  }, 'Warding spells are named for what they hold back: a wall, a seal, a circle of salt and iron.'),
  Necromancy: themedTitles({
    word: ['Grave|Bone|Corpse|Wither|Lich|Soul|Death’s|Rot|Ghoul|Barrow|Mourning|Pale', 'Call|Grasp|Chill|Bind|March|Harvest|Whisper|Puppet|Rise|Tithe|Shroud|Choir'],
    of: ['Call of|March of|Song of|Hunger of|Bargain of', 'the Grave|the Restless Dead|the Bone King|the Long Sleep|the Hollow Hills']
  }, 'Necromancy is named plainly, which is part of what makes it frightening: a grave call, a bone march, a corpse puppet.'),
  Nature: themedTitles({
    word: ['Thorn|Bramble|Oak|Root|Moss|Wild|Vine|Briar|Bloom|Fern|Acorn|Willow', 'Grasp|Wall|Skin|Call|Lash|Snare|Ward|Song|Growth|Step|Crown|Heart'],
    of: ['Call of|Song of|Gift of|Wrath of|Heart of', 'the Green|the Old Forest|the Wild Hunt|the Deep Roots|the Spring']
  }, 'Nature spells are named for living things: thorns that grab, roots that hold, a skin of bark, the call of the green.')
};

catalog.Monster = {
  Swamp: titles('Mire|Bog|Fen|Marsh|Murk|Silt|Reed|Blackwater|Leech|Gloomwater|Peat|Sludge', 'Horror|Crawler|Hag|Lurker|Serpent|Wyrm|Toad|Stalker|Maw|Drake|Witch|Thing', ' ',
    'Swamp monsters are named for the mud they hide in and the way they wait: lurkers, crawlers, things in the reeds.'),
  Cave: titles('Cave|Deep|Stone|Blind|Gloom|Crystal|Echo|Tunnel|Pale|Hollow|Dripping|Lantern', 'Crawler|Drake|Lurker|Worm|Spider|Troll|Maw|Stalker|Bat|Grub|Ooze|Eel', ' ',
    'Cave creatures are named for the dark and for what they lack: blind, pale, hollow-eyed things that hunt by echo.'),
  Forest: titles('Thorn|Briar|Moss|Bark|Elder|Wild|Shade|Root|Bramble|Blight|Hollowwood|Mistwood', 'Stalker|Wolf|Beast|Hag|Wight|Boar|Spider|Wraith|Strangler|Horror|Elk|Walker', ' ',
    'Forest monsters take their names from the trees they hide among: thorn stalkers, moss hags, bramble wolves.'),
  Sea: titles('Deep|Tide|Brine|Abyssal|Reef|Kelp|Storm|Drowned|Salt|Wreck|Fathom|Undertow', 'Serpent|Leviathan|Horror|Maw|Eel|Shark|Crab|Hydra|Stalker|Lurker|Wyrm|Siren', ' ',
    'Sea monsters are named by sailors, which is to say plainly and in a hurry: the thing in the deep, the serpent in the wreck.'),
  Mountain: titles('Crag|Peak|Frost|Stone|Cliff|Avalanche|Rime|Thunder|Granite|Ridge|Summit|Scree', 'Stalker|Beast|Ram|Cat|Wurm|Bear|Goat|Lurker|Crawler|Horror|Condor|Hound', ' ',
    'Mountain beasts are named for the heights they rule: crag stalkers, rime rams, a condor on the summit.'),
  Undead: titles('Grave|Bone|Barrow|Crypt|Hollow|Pale|Ash|Mourning|Gallows|Plague|Marrow|Shroud', 'Wight|Ghoul|Revenant|Walker|Knight|Hound|Shade|Lich|Wraith|Horror|Bride|Piper', ' ',
    'The restless dead are named for where they rose and what they were: barrow wights, gallows knights, a grave hound.'),
  Eldritch: titles('Thousand-Eyed|Whispering|Starless|Writhing|Nameless|Dreaming|Veiled|Sunken|Hungering|Folded|Laughing|Silent', 'Horror|Watcher|Maw|Thing|Spawn|One|Mouth|Choir|Dreamer|Shape|Guest|Hunger', ' ',
    'Things from beyond the edge of the world are hard to name, so people name the feeling instead: the whispering thing, the starless watcher.'),
  Desert: titles('Sand|Dune|Sun|Bone|Glass|Dust|Scorch|Mirage|Salt|Red|Ember|Mesa', 'Wyrm|Scorpion|Stalker|Ghoul|Basilisk|Jackal|Serpent|Sphinx|Drake|Vulture|Beetle|Lion', ' ',
    'Desert creatures are named for sun and sand, and for the tricks the heat plays: a mirage stalker, a glass serpent.'),
  Sky: titles('Storm|Cloud|Sky|Gale|Sun|Wind|Lightning|Dawn|Star|Squall|Thunderhead|Highwind', 'Roc|Serpent|Condor|Eagle|Ray|Kite|Glider|Moth|Whale|Hawk|Swarm|Stalker', ' ',
    'Sky beasts are named for the weather they fly in: storm rocs, cloud serpents, a sky whale drifting past the moon.')
};

for (const [section, names] of Object.entries({
  Tavern: {'Fantasy Inn': 'Fantasy Inn', 'Village Pub': 'Village Pub', 'Pirate Tavern': 'Pirate Tavern', 'Dwarven Alehouse': 'Dwarven Alehouse', 'Western Saloon': 'Western Saloon', 'Spaceport Bar': 'Spaceport Bar'},
  Spell: {Fire: 'Fire Spell', Frost: 'Frost Spell', Storm: 'Storm Spell', Healing: 'Healing Spell', Shadow: 'Shadow Spell', Illusion: 'Illusion Spell', Divination: 'Divination Spell', Warding: 'Warding Spell', Necromancy: 'Necromancy Spell', Nature: 'Nature Spell'},
  Monster: {Swamp: 'Swamp Monster', Cave: 'Cave Monster', Forest: 'Forest Monster', Sea: 'Sea Monster', Mountain: 'Mountain Monster', Undead: 'Undead Monster', Eldritch: 'Eldritch Horror', Desert: 'Desert Monster', Sky: 'Sky Monster'}
})) {
  const kind = {Tavern: 'tavern taverns inn inns pub pubs bar bars alehouse saloon', Spell: 'spell spells magic incantation cantrip charm', Monster: 'monster monsters beast beasts creature creatures bestiary'}[section];
  for (const [key, name] of Object.entries(names)) {
    catalog[section][key].displayName = name;
    catalog[section][key].aliases = kind + ' ' + name.toLowerCase();
  }
}
for (const [section, key, scene] of [
  ['Tavern', 'Fantasy Inn', 'hearth'], ['Tavern', 'Village Pub', 'countryside'], ['Tavern', 'Pirate Tavern', 'harbour'], ['Tavern', 'Dwarven Alehouse', 'forge'], ['Tavern', 'Western Saloon', 'frontier'], ['Tavern', 'Spaceport Bar', 'neon'],
  ['Spell', 'Fire', 'pyre'], ['Spell', 'Frost', 'snow'], ['Spell', 'Storm', 'elements'], ['Spell', 'Healing', 'radiance'], ['Spell', 'Shadow', 'moon'], ['Spell', 'Illusion', 'fairyring'], ['Spell', 'Divination', 'stars'], ['Spell', 'Warding', 'runes'], ['Spell', 'Necromancy', 'keening'], ['Spell', 'Nature', 'grove'],
  ['Monster', 'Swamp', 'swamp'], ['Monster', 'Cave', 'glowshrooms'], ['Monster', 'Forest', 'briarwall'], ['Monster', 'Sea', 'shipwreck'], ['Monster', 'Mountain', 'giantpass'], ['Monster', 'Undead', 'moor'], ['Monster', 'Eldritch', 'rift'], ['Monster', 'Desert', 'oasis'], ['Monster', 'Sky', 'clouddragon']
]) catalog[section][key].scene = scene;

// Faint pictures behind the section headings in the list (drawn for this app, in the style of the others).
if (typeof sectionMarks !== 'undefined') Object.assign(sectionMarks, {
  // a foaming tankard
  Tavern: ['M128 180h224v250a42 42 0 0 1-42 42H170a42 42 0 0 1-42-42z',
    'M352 230h46a56 56 0 0 1 56 56v74a56 56 0 0 1-56 56h-46v-44h40a16 16 0 0 0 16-16v-66a16 16 0 0 0-16-16h-40z',
    'M112 196c-14-56 34-92 78-78 20-46 104-50 124-4 46-14 92 24 74 82-14 18-42 6-56 22-14-16-40-16-54 0-14-16-40-16-54 0-14-16-48-6-62-22z',
    'M172 250h24v170h-24zm68 0h24v170h-24zm68 0h24v170h-24z'],
  // an open spellbook with a spark above it
  Spell: ['M84 196c70-14 128-6 162 24v262c-34-28-92-36-162-22z', 'M428 196c-70-14-128-6-162 24v262c34-28 92-36 162-22z',
    'M256 28l18 52 52 18-52 18-18 52-18-52-52-18 52-18z', 'M140 96l9 26 26 9-26 9-9 26-9-26-26-9 26-9zm232 0l9 26 26 9-26 9-9 26-9-26-26-9 26-9z'],
  // three claw marks
  Monster: ['M232 34C214 184 150 330 40 466c148-104 224-252 236-428z', 'M330 44C312 196 246 340 132 480c150-108 226-256 238-432z', 'M424 70C408 214 350 350 244 482c138-104 206-244 214-408z']
});

// Spell casters, one style per school of the Spells category. The Fable Forge uses these names for the casters who invented each spell.
catalog.Caster = {
  Pyromancer: character('Ignar|Kaldren|Pyrrus|Soren|Rhydian|Hale|Cassian|Torvald|Ashby|Ravik|Calder|Emrys', 'Seraphine|Ember|Ignis|Kara|Solenne|Brenna|Pyra|Vesta|Elodie|Cinda|Maren|Ashlyn',
    'Ash|Cinder|Flame|Ember|Brand|Blaze|Pyre|Scorch|Kindle|Sol', 'forge|ward|heart|weaver|born|hand|crown|tongue|wright|song',
    'Pyromancers take family names from the fire itself: cinder, ember, blaze, and what they do with it: forge, weave, crown.'),
  Cryomancer: character('Halvard|Isak|Eirik|Corvin|Frode|Varis|Nils|Aksel|Rimbald|Sten|Kel|Torin', 'Isolde|Sigrid|Neve|Liv|Hrima|Ylva|Solveig|Astrid|Frey|Ingrid|Selka|Runa',
    'Frost|Rime|Hail|Ice|Snow|Winter|Glacier|Sleet|Hoar|North', 'mantle|veil|whisper|fall|crown|heart|ward|bane|song|shard',
    'Cryomancers often come from the far north, and their names carry the cold with them: rime, hoarfrost, the long winter.'),
  Stormcaller: character('Thane|Galen|Bram|Orrin|Taren|Kestrel|Riven|Dax|Halden|Corrin|Zephyr|Tyr', 'Tempest|Aria|Skye|Raina|Kestra|Vela|Gale|Lyra|Wren|Tamsin|Neris|Elva',
    'Storm|Thunder|Gale|Squall|Cloud|Sky|Bolt|Tempest|Rain|Wind', 'caller|rider|born|breaker|crest|walker|voice|fury|wing|reach',
    'Stormcallers are named for the weather they command, and for how they meet it: riders, breakers, callers of the wind.'),
  Healer: character('Anselm|Benedict|Elias|Matthias|Theo|Corin|Rowan|Aurel|Lucan|Silas|Felix|Ambrose', 'Clementine|Mercy|Grace|Elowen|Seren|Amara|Lucia|Honora|Maeve|Rosalind|Ilse|Verity',
    'Dawn|Mercy|Willow|Bright|Gentle|Golden|Morning|Honey|Lily|Hope', 'hand|heart|mend|light|well|bloom|song|ward|leaf|spring',
    'Healers carry gentle names, many of them old virtue names: Mercy, Grace, Verity, and family names of light and mending.'),
  Shadowmancer: character('Vesper|Malric|Corvin|Draven|Nox|Kaelen|Riven|Sable|Morrow|Varek|Thorne|Caspian', 'Nyx|Morgana|Raven|Vesperine|Sable|Selene|Noctis|Isadora|Umbra|Mireille|Ravenna|Odile',
    'Shadow|Night|Dusk|Gloom|Raven|Umbra|Void|Shade|Murk|Midnight', 'veil|step|whisper|cloak|thorn|bane|mantle|hollow|fall|glass',
    'Shadowmancers are named for the hours they work in, dusk and midnight, and for how they move: a step, a veil, a whisper.'),
  Illusionist: character('Lucien|Fennick|Jasper|Peregrin|Florian|Quill|Casimir|Tobias|Merrick|Vane|Ludo|Sebastien', 'Mirabel|Fable|Iris|Seraphina|Opaline|Liesel|Coralie|Vivienne|Pippa|Ottilie|Rosamund|Elara',
    'Mirror|Glamour|Silver|Smoke|Velvet|Phantom|Shimmer|Twin|Dream|Painted', 'mask|veil|weaver|glass|smile|thread|dance|wright|whim|light',
    'Illusionists pick names with a showman’s flourish, and family names of mirrors, masks and smoke.'),
  Seer: character('Augustin|Oren|Cassius|Ezra|Halcyon|Mordecai|Solon|Edric|Lazlo|Ishmael|Teodor|Aurelian', 'Cassandra|Sibyl|Esme|Delphine|Ondine|Theodora|Aurelia|Selene|Ione|Odessa|Thessaly|Zelie',
    'Star|Moon|Fate|Owl|Omen|Thread|Crystal|Far|True|Dream', 'sight|gazer|reader|eye|song|spinner|whisper|glass|weaver|seer',
    'Seers are named for what they watch, stars, moons and omens, and for how they read them.'),
  Warden: character('Aldric|Bertram|Gideon|Osric|Roderick|Hadrian|Garrick|Leoric|Edmund|Cedric|Wystan|Bastian', 'Hildegard|Matilda|Rowena|Ingrid|Gwendolyn|Brunhild|Adela|Ottoline|Bryn|Hesper|Ysolde|Edith',
    'Iron|Rune|Oak|Salt|Stone|Silver|Thorn|Gate|Shield|Hearth', 'keeper|warden|guard|seal|wall|hold|watch|bound|hand|ward',
    'Wardens have sturdy old names, and family names that say what they guard and how: gatekeeper, hearthward, saltseal.'),
  Necromancer: character('Malachar|Mordrin|Vesimir|Korvath|Sabbath|Lazarus|Grimwald|Ezekiel|Varnus|Osiran|Mortimer|Severin', 'Morwen|Lilith|Ravenna|Seraphis|Vesna|Ysmay|Hecuba|Thessaly|Sepulchra|Mordessa|Ophira|Nerys',
    'Grave|Bone|Crypt|Barrow|Wither|Ash|Mourn|Pale|Rot|Hollow', 'whisper|binder|caller|shroud|thorn|mantle|wake|keeper|lantern|song',
    'Necromancers favour grand, mournful names, and family names taken from the grave: bone, barrow, crypt and shroud.'),
  Druid: character('Bran|Cormac|Fionn|Oisin|Rowan|Alder|Elwyn|Tadhg|Ronan|Fergus|Bramwell|Cian', 'Brigid|Ailsa|Fern|Hazel|Elowen|Nia|Rhiannon|Saoirse|Ivy|Senna|Willow|Orla',
    'Oak|Moss|Thorn|Fern|Hazel|Birch|Rowan|Bramble|Willow|Elder', 'root|heart|song|grove|leaf|bough|wild|shade|bloom|walker',
    'Druids take their names from the old woods: oak and rowan, hazel and birch, and the parts of a tree that keep it alive.')
};
for (const [key, school, scene] of [['Pyromancer', 'fire', 'pyre'], ['Cryomancer', 'frost', 'snow'], ['Stormcaller', 'storm', 'elements'], ['Healer', 'healing', 'radiance'], ['Shadowmancer', 'shadow', 'moon'],
  ['Illusionist', 'illusion', 'fairyring'], ['Seer', 'divination', 'stars'], ['Warden', 'warding', 'runes'], ['Necromancer', 'necromancy', 'keening'], ['Druid', 'nature', 'grove']]) {
  Object.assign(catalog.Caster[key], {displayName: key, scene, aliases: `spell caster casters mage mages wizard sorcerer magic user ${school} ${key.toLowerCase()}`});
}
if (typeof sectionMarks !== 'undefined') sectionMarks.Caster = [
  // a pointed hat with a spark beside it
  'M286 34c-58 64-104 196-124 334h212C356 246 338 128 286 34z', 'M64 384c0-34 384-34 384 0 0 40-384 40-384 0z', 'M410 96l11 28 28 11-28 11-11 28-11-28-28-11 28-11z'];
