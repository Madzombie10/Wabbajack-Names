// Land names: forests, mountains, rivers, seas and the other wild places of a world, in the Lands section
// beside continents and countries. Each comes with its own kind of Fable Forge story: what it looks like,
// what lives there, a local legend and a word of warning for travellers.
(() => {
  const L = {
    Forest: {name: 'Forest', scene: 'grove', note: 'Forests are named for their trees, their darkness and their secrets: the Whispering Wood, Thornweald.', set: {
      the: ['The Whispering|The Silver|The Black|The Deep|The Elder|The Weeping|The Tangled|The Silent|The Moonlit|The Hollow|The Amber|The Old', 'Wood|Woods|Forest|Weald|Wildwood|Greenwood|Thicket|Groves'],
      word: ['Thorn|Ash|Briar|Raven|Elder|Moss|Fern|Oak|Gloam|Wolf|Bramble|Holly|Rook|Hazel', 'wood|weald|holt|hurst|shaw|grove|wild', ''],
      of: ['Forest of|Woods of|Wood of', 'Echoes|Owls|Lanterns|Whispers|Old Songs|the Last Stag|Ten Thousand Trees|Lost Kings']}},
    Mountain: {name: 'Mountain', scene: 'alpine', note: 'Mountains take names from their shape, their weather and the giants and dragons said to sleep beneath them.', set: {
      the: ['The Grey|The Iron|The White|The Broken|The Thunder|The Frost|The Dragon’s|The Giant’s|The Sleeping|The Silver|The Weeping', 'Peak|Peaks|Spire|Teeth|Crown|Horn|Range|Heights|Fells|Mountains'],
      mount: ['Mount', 'Kestrel|Tarn|Olden|Cairn|Ravel|Morrow|Gallow|Thalor|Brennoch|Skarn|Caldra|Orme'],
      word: ['Storm|Frost|Iron|Raven|Eagle|Thunder|Wolf|Cloud|Grim|Snow|Star|Hawk', 'crag|peak|fell|horn|spire|tor|pike|reach', '']}},
    Hills: {name: 'Hill', scene: 'countryside', note: 'Hills are named for what grows on them, what is buried in them and how many there are.', set: {
      the: ['The Rolling|The Green|The Barrow|The Sleeping|The Lonely|The Seven|The Twin|The Heather|The Blue|The Windy', 'Hills|Downs|Knolls|Wolds|Fells|Rises|Brae'],
      word: ['Barrow|Heather|Lark|Shepherd|Gorse|Bramble|Cairn|Hawk|Beacon|Fairy', 'hill|down|knoll|brae|rise|top|ridge', '']}},
    Valley: {name: 'Valley', scene: 'meadow', note: 'Valleys are named for the light, the mist and the rivers that made them.', set: {
      the: ['The Hidden|The Green|The Silent|The Shadowed|The Long|The Sunlit|The Misty|The Deep|The Lost|The Singing', 'Vale|Valley|Dale|Glen|Hollow|Combe|Gorge'],
      word: ['Sun|Mist|Willow|Raven|Silver|Thorn|Elder|Fox|Bell|Brook', 'vale|dale|glen|combe|hollow', '']}},
    Canyon: {name: 'Canyon', scene: 'oasis', note: 'Canyons are named for their colour, their depth and the echoes inside them.', set: {
      the: ['The Red|The Great|The Echoing|The Broken|The Painted|The Narrow|The Deep|The Sunset|The Winding|The Thunder', 'Canyon|Gorge|Chasm|Ravine|Rift|Gulch|Gap|Cleft'],
      of: ['Canyon of|Gorge of|Chasm of', 'Echoes|the Winds|Bones|Giants|Ten Thousand Steps|the Fallen Star']}},
    River: {name: 'River', scene: 'countryside', note: 'Rivers are named for their colour, their speed, and the birds and trees along their banks.', set: {
      the: ['The Silver|The Black|The Winding|The Swift|The Laughing|The Weeping|The Amber|The Slow|The Serpent|The Misty', 'River|Run|Water|Flow|Torrent'],
      word: ['Ash|Willow|Alder|Kestrel|Bright|Shiver|Moon|Otter|Heron|Reed|Cold|Wend', 'brook|water|wash|beck|burn|rill|stream', ''],
      river: ['River', 'Calder|Wend|Morrow|Teal|Avel|Sorrel|Nesse|Tamsin|Varne|Elsk']}},
    Lake: {name: 'Lake', scene: 'glade', note: 'Lakes are named for their stillness and depth, and for whatever is said to lie at the bottom.', set: {
      the: ['The Mirror|The Still|The Glass|The Drowned|The Moon|The Silver|The Black|The Sleeping|The Crystal|The Sunken', 'Lake|Mere|Loch|Pool|Waters|Tarn'],
      lake: ['Lake|Loch', 'Varrow|Elmere|Caldor|Ostry|Wynne|Merrin|Halloway|Dunmore'],
      of: ['Lake of|Mere of', 'Tears|Stars|Echoes|Lanterns|Shadows|the Drowned Bell']}},
    Sea: {name: 'Sea', scene: 'shipwreck', note: 'Seas and oceans are named for their colour, their storms and the ships that never came home.', set: {
      the: ['The Sapphire|The Shattered|The Grey|The Sunless|The Endless|The Restless|The Glass|The Whispering|The Storm|The Emerald|The Northern', 'Sea|Ocean|Deep|Gulf|Expanse|Tides|Waters|Strait'],
      of: ['Sea of|Ocean of|Gulf of', 'Storms|Serpents|Lost Ships|Pearls|Mists|Ten Thousand Isles|Sorrows|the Drowned Kings']}},
    Coast: {name: 'Coast', scene: 'harbour', note: 'Coasts are named for their cliffs and sands, their seabirds and their wrecks.', set: {
      the: ['The Amber|The Broken|The Pearl|The Wreckers’|The Smugglers’|The Golden|The Black|The Windward|The Sunset|The Ivory|The Salt', 'Coast|Shore|Strand|Cliffs|Sands|Bay|Cove|Headland'],
      word: ['Gull|Wreck|Salt|Shell|Storm|Seal|Spray|Driftwood|Lantern', 'cove|bay|point|head|strand|mouth', '']}},
    Island: {name: 'Island', scene: 'reef', note: 'Islands are named for their shape, their mists and the stories sailors tell about them.', set: {
      the: ['The Lonely|The Emerald|The Burning|The Drowned|The Turtle|The Floating|The Forgotten|The Sunset|The Skull|The Pearl', 'Isle|Island|Isles|Atoll|Archipelago|Key|Holm'],
      of: ['Isle of|Island of|Isles of', 'Mists|Sorrow|Thorns|the Lost|Lanterns|Gulls|Kings|Whispers']}},
    Swamp: {name: 'Swamp', scene: 'swamp', note: 'Marshes and swamps are named for their smell, their mist and the things that live in them.', set: {
      the: ['The Black|The Weeping|The Drowned|The Sour|The Misty|The Croaking|The Rotting|The Grey|The Witch’s|The Murmuring', 'Marsh|Bog|Fen|Mire|Swamp|Morass|Bayou|Slough'],
      word: ['Rot|Mire|Murk|Sedge|Toad|Gloom|Black|Reed|Moss|Leech', 'fen|marsh|mire|moss|bog|water', '']}},
    Desert: {name: 'Desert', scene: 'oasis', note: 'Deserts are named for their heat and colour, and for the caravans they swallowed.', set: {
      the: ['The Burning|The Endless|The Red|The Singing|The Glass|The Bone|The Salt|The Golden|The Shifting|The Silent', 'Sands|Waste|Dunes|Barrens|Expanse|Flats|Desert|Wastes'],
      of: ['Sea of|Desert of|Wastes of', 'Bones|Glass|Mirrors|Thirst|Ashes|Lost Caravans|Whispering Sand|the Sun Kings']}},
    Plains: {name: 'Plains', scene: 'savanna', note: 'Plains and grasslands are named for their size, their colour and the herds that cross them.', set: {
      the: ['The Golden|The Endless|The Windswept|The Silver|The Wide|The Thousand|The Rolling|The Amber|The Sun', 'Plains|Steppe|Grasslands|Prairie|Fields|Downs|Meadows|Flats'],
      of: ['Plains of|Fields of|Steppe of', 'Thunder|Wild Horses|Ten Kings|Whispering Grass|the Long Road|Bones|Gold']}},
    Glacier: {name: 'Glacier', scene: 'snow', note: 'The frozen places are named for their silence, their colour and the expeditions that never returned.', set: {
      the: ['The White|The Frozen|The Blue|The Silent|The Endless|The Howling|The Crystal|The Ancient|The Shattered', 'Glacier|Icefield|Ice Sheet|Snows|Tundra|Wastes|Frost'],
      of: ['Glacier of|Icefield of', 'Ten Thousand Winters|Silence|the Lost Expedition|the Sleeping Wyrm|Blue Light|the Frost Giants']}},
    Volcano: {name: 'Volcano', scene: 'pyre', note: 'Volcanoes are named like angry gods: for their fire, their smoke and their temper.', set: {
      the: ['The Burning|The Sleeping|The Smoking|The Red|The Angry|The Ash|The Black|The Molten|The Thunder', 'Mountain|Peak|Crown|Cauldron|Furnace|Throat|Forge|Cone|Maw'],
      mount: ['Mount', 'Cinder|Calder|Brimstone|Ashfall|Ember|Sulphur|Pyra|Fumar|Scoria|Magmor'],
      word: ['Ash|Fire|Smoke|Cinder|Ember|Flame', 'peak|maw|forge|crown|mount', '']}},
    Cave: {name: 'Cave', scene: 'glowshrooms', note: 'Caves are named for what glitters, echoes or sleeps inside them.', set: {
      the: ['The Crystal|The Whispering|The Bottomless|The Glittering|The Dragon’s|The Black|The Echoing|The Hollow|The Drowned|The Weeping', 'Caves|Cavern|Grotto|Hollow|Depths|Halls|Deeps|Pits'],
      of: ['Caves of|Cavern of|Grotto of', 'Echoes|the Blind Fish|Glowworms|a Thousand Bats|the Sleeping King|Crystal Song']}}
  };
  for (const [key, d] of Object.entries(L)) {
    const entry = themedTitles(d.set, d.note);
    entry.displayName = d.name;
    entry.aliases = 'land lands landscape nature wild wilderness geography ' + d.name.toLowerCase() + ' ' + d.name.toLowerCase() + 's';
    entry.scene = d.scene;
    catalog.Place[key] = entry;
  }
  catalog.Place.Forest.aliases += ' woods woodland trees jungle';
  catalog.Place.Mountain.aliases += ' peaks range';
  catalog.Place.Sea.aliases += ' ocean oceans';
  catalog.Place.Swamp.aliases += ' marsh bog fen';
  catalog.Place.Plains.aliases += ' grassland steppe prairie';
  catalog.Place.Glacier.aliases += ' ice tundra frozen arctic';
  catalog.Place.Cave.aliases += ' caverns grotto underground';
  catalog.Place.Island.aliases += ' isle isles islands';
  window.LANDFORMS = Object.keys(L);
})();
