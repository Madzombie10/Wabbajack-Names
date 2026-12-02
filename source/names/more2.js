// Still more categories: heroes, villains and knights (a section of their own), wyverns, eldritch beings, oceans, medieval
// kingdoms, ancient civilisations, artifacts and religions, cults, bars and restaurants, drinks (a section of their own),
// apocalypses (a section of their own), and moons, asteroids, comets and black holes. Loaded after more.js.
// Every name is invented. Words that would land on a famous comic, game, film or book name were left out.
// Their Fable Forge stories are in source/forge.

// ---------- Heroes and villains ----------
catalog.Hero = {
  Superhero: themedTitles({
    pair: ['Silver|Solar|Quantum|Golden|Neon|Atomic|Midnight|Cobalt|Ember|Arctic|Iron|Star|Storm|Crystal|Prism|Radiant',
      'Paladin|Vanguard|Kestrel|Lynx|Warden|Ranger|Spark|Aegis|Tempest|Comet|Meteor|Halo|Lancer|Wayfinder|Lodestar|Seraph'],
    title: ['Agent|Lady|Captain|Professor|Major', 'Cobalt|Tempest|Aurora|Quasar|Kinetic|Starling|Paragon|Spectra|Ember|Vector|Mercury|Solstice|Equinox|Lumen'],
    the: ['The', 'Night Warden|Living Comet|Masked Kestrel|Quiet Storm|Unbreakable|Ember Knight|Starling|Paragon|Lodestar|Wayfinder|Copper Comet|Blue Lynx']
  }, 'Superhero names promise what the hero can do and how they look doing it: a colour or an element, then a guardian, a bird or a star. A rank in front (Captain, Agent, Lady) makes it sound official.'),
  Villain: themedTitles({
    title: ['Baron|Count|Madame|Mister|Lady|Duke', 'Malice|Vortex|Gloom|Cinder|Hex|Rust|Ruin|Mayhem|Dread|Entropy|Blight|Shiver|Sorrow|Paradox|Nocturne|Gallows'],
    the: ['The', 'Clockwork Tyrant|Grinning Shade|Velvet Tyrant|Ash Queen|Hollow King|Rust Emperor|Quiet Plague|Glass Duchess|Midnight Regent|Ninth Hour|Smiling Saint|Paper Prince|Porcelain Count'],
    coined: ['Necrolith|Malevora|Vexorian|Cryonis|Toxira|Umbrax|Nihilex|Pyreon|Morbane|Scorix|Dismora|Malkira|Noxar|Grimora|Venthra|Obscuron', '', '']
  }, 'Villains like a grand title (Baron, Madame, Count) before something unpleasant, a nickname with "the" in front, or a coined name that sounds like a disease or a dark star.'),
  'Medieval Knight': {
    male: words('Sir Aldric|Sir Bertram|Sir Cedric|Sir Edmund|Sir Godfrey|Sir Hugh|Sir Osric|Sir Reginald|Sir Walter|Sir Baldwin|Sir Geoffrey|Sir Humphrey|Sir Raymond|Sir Lionel|Sir Amaury|Sir Thibault|Sir Everard|Sir Fulke|Sir Guy|Sir Ralph'),
    female: words('Dame Elinor|Dame Matilda|Dame Isabeau|Dame Joan|Dame Alys|Dame Beatrix|Dame Cecily|Dame Agnes|Dame Margery|Dame Rohesia|Dame Juliana|Dame Emmeline|Dame Avice|Dame Philippa|Dame Sybil|Dame Edith|Dame Constance|Dame Odelina'),
    last: words('of Ravenmoor|of Ashbourne|of Wolfsdale|of Highcliff|of Stonebridge|of Oakhollow|of Brackenford|of Hollowmere|of Dunmere|of Fairleigh|of Kingsmere|of Ellesford|of Westmoor|of Larkhill|of Thornbury|the Bold|the Steadfast|the Just|the Valiant|the Unbowed|the Grey|Truesword|Swiftlance|the Faithful|the Lion-Hearted'),
    fixed: true,
    note: 'Medieval knights were Sir (or, for the few women honoured by an order of knighthood, Dame) and their name, then where their lands lay: of Wolfsdale, of Stonebridge. Those without lands were known by a byname: the Bold, the Just.'
  }
};
Object.assign(catalog.Hero.Superhero, {aliases: 'superhero superheroes hero heroes super powers caped comic', scene: 'harbour'});
Object.assign(catalog.Hero.Villain, {aliases: 'villain villains supervillain supervillains evil bad guy nemesis comic', scene: 'neon', fixed: true});
Object.assign(catalog.Hero['Medieval Knight'], {aliases: 'knight knights medieval sir dame chivalry jousting crusader', scene: 'camelot'});
if (typeof sectionMarks !== 'undefined') sectionMarks.Hero = ['M256.0 38.0L310.1 187.6L469.0 192.8L343.5 290.4L387.7 443.2L256.0 354.0L124.3 443.2L168.5 290.4L43.0 192.8L201.9 187.6z'];

// ---------- Fantasy and myth ----------
catalog.Fantasy.Wyvern = epithets('Skarrith|Vexis|Draxa|Kyrrak|Zyreth|Thessk|Varrow|Ixirra|Korvash|Ryzek|Sythra|Gharr|Velkra|Zorrik|Shyrra|Taloth',
  'Terror of the Cliffs|the Grey Stinger|of the Salt Crags|Venom-Tail|Scourge of Shepherds|the Storm-Winged|Lord of the High Nests|the Barbed|Rider of the North Wind|the Bone-Picker|Queen of the Crags|the Hook-Winged|Shadow of the Pass|the Red Gale',
  'Wyverns are the dragon’s smaller, meaner cousins: two legs, a barbed tail and a temper. Their names are short and sharp, with a byname from the cliffs they nest on or the shepherds they plague.');
Object.assign(catalog.Fantasy.Wyvern, {aliases: 'wyvern wyverns drake dragon dragons wyrm flying', scene: 'giantpass'});
catalog.Mythology['Eldritch Being'] = epithets('Xal’gorath|Ny’thrak|Ul-Zhaoth|Ygrathmor|Qeth-Azul|Vhoor|Ixxanoth|Zh’kaal|Ommaroth|Thyl-Qa|Saa’leth|Gnohr|Ozzhar|Aghuun|Iqqoral|Vel’Sumar',
  'the Dreamer Beneath|Who Waits Between Stars|the Thousand-Eyed Hunger|Keeper of the Last Door|the Drowned Choir|the Whisper in the Wells|the Unfolding Silence|Mother of Static|the Hollow Crown|Eater of Calendars|the Many-Angled|That Which Counts the Dead|the Saltless Deep|the Patient Tide',
  'Eldritch beings have names that the human mouth was never made for, all apostrophes and hard breaths, and a title that hints at what they are without quite saying it.');
Object.assign(catalog.Mythology['Eldritch Being'], {aliases: 'eldritch cosmic horror elder god old one outer god tentacles lovecraftian being', scene: 'rift'});

// ---------- Lands ----------
Object.assign(catalog.Place, {
  Ocean: themedTitles({
    the: ['The', 'Sapphire Ocean|Shattered Deep|Sunless Expanse|Silver Ocean|Whispering Main|Boundless Blue|Western Ocean|Eastern Ocean|Iron Ocean|Glass Ocean|Moonlit Deep|Drowned Ocean|Wandering Main|Great Blue|Grey Expanse|Northern Deep'],
    of: ['Ocean of|Great Ocean of|Deep of', 'Stars|Whales|Ten Thousand Isles|Lost Ships|Mists|Songs|the Setting Sun|Kings|Echoes|Lanterns|Tides'],
    named: ['Tal|Mer|Ael|Ser|Ul|Cor|Ves|Nor|Thal|Ost', 'assa|an Ocean|ara Ocean|ine Ocean|eon|orrow Ocean', '']
  }, 'Oceans are the biggest names on a map: a colour, a direction or something vast and lonely, or an old sea-god’s name worn smooth by sailors.'),
  'Medieval Kingdom': themedTitles({
    of: ['Kingdom of|Realm of|Crown of|High Kingdom of|Grand Duchy of', 'Aldermarch|Ravensworth|Carrowmere|Estmere|Valdren|Highmoor|Brannoch|Lothmere|Westbourne|Halloway|Rothgard|Caerwyn|Ashwold|Morrowfield|Kestrelmark|Glenarvon'],
    the: ['The', 'Three Crowns|Lion Kingdom|Kingdom of the Vale|Twin Thrones|Northern March|Silver Kingdom|Oaken Crown|Crown of the Isles|Kingdom of the Seven Rivers|Stag Kingdom'],
    plain: ['Alder|Raven|Carrow|Est|Val|High|Bran|Loth|West|Hal|Roth|Caer|Ash|Wolf|Stag', 'mark|mere|gard|wold|moor|land|reach|holm', '']
  }, 'Medieval kingdoms were named for the people who lived there, a river, a hill or a founding king, with mark (a border land), wold (high woodland) or mere (a lake) on the end.'),
  'Ancient Civilisation': themedTitles({
    people: ['The', 'Kethari|Tavrani|Varesh|Ombrani|Qadirun|Seluthi|Zerathi|Mennari|Oskari|Thalassi|Ixtari|Doranu|Kaluri|Amaruk|Sethani|Uruvai'],
    empire: ['Empire of|Kingdom of|Dominion of|Dynasty of|League of|Sun-Kingdom of', 'Ur-Ashan|Tal Varesh|Kesh|Ombra|Nhamun|Zerath|Ilmarra|Sethara|Arn-Tavu|Xochal|Meruun|Ishkar'],
    lost: ['First|Drowned|Sunken|Golden|Lost|Sky|River|Desert|Bronze|Feathered', 'Kingdom|Empire|Dynasty|Civilisation|City-States|Confederacy']
  }, 'Ancient civilisations are known by the names their neighbours or their ruins gave them: a people (the Kethari), an empire and its city, or simply what is left (the Drowned Kingdom).')
});
for (const [key, aliases, scene] of [['Ocean', 'ocean oceans sea seas deep blue water', 'shipwreck'], ['Medieval Kingdom', 'medieval kingdom kingdoms realm crown king queen feudal', 'kingdoms'],
  ['Ancient Civilisation', 'ancient civilisation civilization empire lost civilisation ruins history antiquity', 'temple']]) Object.assign(catalog.Place[key], {aliases, scene});
// Oceans are written about like the other wild places (forests, seas, mountains).
if (window.LANDFORMS) window.LANDFORMS.push('Ocean');

// ---------- Goblin clans ----------
catalog.Faction['Goblin Clan'] = themedTitles({
  clan: ['Rotfang|Mudtooth|Skullbiter|Grimgut|Moldear|Snaggletusk|Bonegnaw|Rustnail|Toadlick|Ratbite|Gutspill|Mossjaw|Stinkfoot|Cracktooth|Greasepot|Nettlenose|Sootcheek|Mangefur|Bogbelly|Fleabag|Wartnose|Gristlechew|Slimefinger|Pothook', 'Clan|Tribe|Mob|Gang|Warband|Rabble|Lot|Crew'],
  of: ['Clan of the|Tribe of the|Children of the|Gang of the', 'Broken Spoon|Rusty Pot|Last Candle|Muddy Boot|Seven Rats|Burnt Toast|Crooked Moon|Stolen Bell|Dripping Cave|Leaky Bucket|Gnawed Bone|Shiny Button|Bent Fork|Cracked Kettle'],
  the: ['The', 'Ditchkings|Mudlarks|Bog Boys|Lantern Thieves|Cellar Crew|Soot Sisters|Tunnel Rats|Grub Lords|Button Hoarders|Hill Biters|Night Nibblers|Cave Kings']
}, 'Goblin clans name themselves after their proudest possession, their worst habit or the chief’s favourite bite: the Rotfang Clan, the Clan of the Broken Spoon, the Tunnel Rats. The grander the name, the smaller the clan.');
Object.assign(catalog.Faction['Goblin Clan'], {aliases: 'goblin goblins clan clans tribe warband gang mob horde', scene: 'burrow'});

// ---------- Alliances ----------
// The first three themes suit kingdoms and old powers; "modern" suits nations today (the World tab picks by era).
catalog.Faction.Alliance = themedTitles({
  pact: ['The Silver|The Iron|The Golden|The Northern|The Southern|The Eastern|The Western|The Grand|The Holy|The Free|The Sea|The Dawn|The Last|The Elder|The Sworn|The Crowned', 'Compact|Accord|Pact|Alliance|League|Concord|Covenant|Union|Entente|Brotherhood'],
  of: ['League of|Pact of|Concord of|Accord of|Compact of|Covenant of|Union of|Alliance of', 'the Seven Crowns|the Three Rivers|the Silver Sea|the Northern Marches|the Dawn|the Open Road|the Iron Coast|the Free Cities|the Broken Shield|the Twin Thrones|the Long Peace|the Burning Star|the White Hart|the Nine Harbours|the High Passes|the Unbowed'],
  treaty: ['Treaty of|Peace of|Oath of|Bond of', 'Ashford|Kingsbridge|Saltmere|the Riverstone|Greywater|Highcross|Blackwell|the Five Oaks|Merrow|Thornbury|Calderon|Vellhaven'],
  modern: ['North Sea|Pacific|Atlantic|Southern|Eastern|Northern|Continental|Trans-Oceanic|Coastal|Highland|Equatorial|Polar|Gulf|Inland Sea', 'Treaty Organisation|Defence Pact|Cooperation Council|Economic Union|Security Alliance|Free Trade Area|Partnership|Community|Customs Union|Mutual Defence League']
}, 'Alliances are named for what binds them (the Iron Pact), the members they count (the League of the Seven Crowns), the place the treaty was signed (the Treaty of Ashford), or, today, the region and the job (the North Sea Treaty Organisation).');
Object.assign(catalog.Faction.Alliance, {aliases: 'alliance alliances pact treaty league coalition union accord bloc confederation', scene: 'kingdoms'});

// ---------- Ruins ----------
catalog.Place.Ruin = themedTitles({
  the: ['The', 'Broken Halls|Fallen Keep|Sunken Temple|Shattered Spire|Drowned Abbey|Hollow Citadel|Burnt Library|Weeping Arches|Toppled Colossus|Silent Forum|Ashen Gate|Forgotten Stair|Crumbling Bastion|Roofless Chapel|Cracked Throne|Overgrown Palace|Empty Amphitheatre|Leaning Towers'],
  of: ['Ruins of|Remains of|Bones of|Shell of|Stones of', 'Ur-Kesh|Old Tavrow|Vel Amar|Kethara|Ombrin|Kesmarra|Ilmoor|Dun Varra|Ashkarath|Mereth|Thul Gorrin|Ostravel|Halvarra|Iskaran|Tor Belleth'],
  old: ['Old|Fallen|Lost|Drowned|Burnt|Broken|Sunken', 'Hallowmere|Castlegate|Stonehold|Kingsreach|Dunmarrow|Abbeyford|Highspire|Thornwall|Ravenhall|Saltkeep'],
  place: ['Grim|Ash|Bone|Wraith|Moss|Ivy|Dust|Rune|Gloam|Hollow|Thorn|Cinder', 'stones|walls|stair|vault|arch|barrow|hall|keep|crypt|gate', '']
}, 'Ruins keep the name of what they were, with a word for what happened to them (the Drowned Abbey, Fallen Hallowmere), or are named by the people who found them, for what is left (Mosswalls, the Forgotten Stair).');
Object.assign(catalog.Place.Ruin, {aliases: 'ruin ruins ruined castle abbey temple crumbling lost ancient remains', scene: 'moor'});
// Ruins are written about like the other wild places: what you see, what lives there, a legend and a warning.
if (window.LANDFORMS) window.LANDFORMS.push('Ruin');

// ---------- Inns, bars and restaurants ----------
Object.assign(catalog.Tavern, {
  Bar: themedTitles({
    the: ['The', 'Velvet Room|Copper Owl|Gilded Fox|Blue Hour|Rusty Nail|Night Owl|Brass Monkey|Last Word|Smoking Gun|Lucky Penny|Paper Moon|Broken Clock|Silver Spoon|Rabbit Hole|Lantern Room|Hideaway'],
    and: ['Copper|Oak|Salt|Smoke|Velvet|Iron|Gin|Ivy|Honey|Ember', '& Rye|& Thistle|& Bitters|& Barrel|& Vine|& Pine|& Lime|& Ash'],
    plain: ['Lucky|Golden|Velvet|Midnight|Moonlight|Bluebird|Sidecar|Juniper|Starlight|Tipsy|Electric|Copper', 'Lounge|Bar|Room|Club|Taproom|Social|Cellar']
  }, 'Bars go for a little mystery or a little swagger: an animal or a lucky charm with "The" in front, two good things joined by an ampersand, or a lounge named for the hour things get interesting.'),
  'Cyberpunk Bar': themedTitles({
    pair: ['Neon|Chrome|Static|Glitch|Byte|Pixel|Circuit|Ghost|Null|Voltage|Synth|Laser|Signal|Hex|Kilo|Overclock', 'Den|Lounge|Bar|Dive|Hub|Club|Nexus|Socket|Shack|Basement|Bunker|Terminal|Joint|Cellar'],
    the: ['The', 'Broken Firewall|Rusty Modem|Blue Screen|Dead Pixel|Last Byte|Copper Wire|Midnight Server|Leaky Cache|Lag Spike|Burnt Chip|Ghost Signal|Cracked Screen'],
    numbered: ['Bar|Club|Lounge|Sector|Level', '404|101|8-Bit|Zero|99|303|7G|1337']
  }, 'Cyberpunk bars sound like hardware and bad news: a glitch, a socket or a dead pixel, a club with an error code on the door.'),
  Restaurant: themedTitles({
    the: ['The', 'Copper Pot|Olive Branch|Hungry Fox|Golden Spoon|Wild Thyme|Rustic Table|Garden Table|Silver Fork|Blue Plate|Honey Pot|Oak Room|Lemon Tree|Saffron House|Little Kitchen|Fig & Feather|Long Table'],
    chez: ['Casa|Chez|Bistro|Trattoria|Café|Maison|Osteria', 'Marcel|Rosa|Luca|Amélie|Bruno|Sofia|Margaux|Paolo|Lucien|Giulia'],
    word: ['Saffron|Ember|Juniper|Basil|Rosemary|Fig|Clementine|Harvest|Copper|Sage', '& Salt|Kitchen|Table|Bistro|House|Grill|Eatery|Brasserie']
  }, 'Restaurants name themselves after a herb, a kitchen tool or the cook: the Copper Pot, Chez Marcel, Saffron & Salt. The French and Italian words (chez, trattoria, osteria) promise home cooking.'),
  'Cyberpunk Restaurant': themedTitles({
    food: ['Neon|Chrome|Synth|Byte|Pixel|Orbit|Vapor|Circuit|Glitch|Holo|Mono|Grid', 'Noodle|Ramen|Burger|Dumpling|Sushi|Taco|Diner|Grill|Kitchen|Wok'],
    stack: ['Noodle|Ramen|Dumpling|Burger|Protein|Soy|Algae|Kelp', 'Stack|Hub|Box|Bay|Corner|Station|Port|Lab'],
    the: ['The', 'Ramen Terminal|Synthetic Steakhouse|Lab-Grown Grill|Third Shift Diner|Rooftop Noodle Bar|Soy Palace|Chrome Chopsticks|Twenty-Four Seven|Smog & Spice|Vending Wall']
  }, 'Cyberpunk restaurants are noodle stalls and all-night diners under the rain and the neon: a tech word and a cheap food (Byte Burger, Neon Noodle), or a joke about what is really in the protein.')
});
for (const [key, aliases, scene] of [['Bar', 'bar bars cocktail lounge pub drinks nightlife', 'alley'], ['Cyberpunk Bar', 'cyberpunk bar bars neon dive club', 'neon'],
  ['Restaurant', 'restaurant restaurants bistro cafe diner eatery food', 'lanterntown'], ['Cyberpunk Restaurant', 'cyberpunk restaurant restaurants noodle bar diner street food neon', 'neon']]) Object.assign(catalog.Tavern[key], {aliases, scene});

// ---------- Artifacts and religions ----------
catalog.Artifact['Ancient Artifact'] = themedTitles({
  of: ['Sunstone|Obsidian Mask|Bronze Disc|Star Map|Jade Seal|Golden Idol|Clay Tablet|Sky Lens|Serpent Crown|Basalt Head|Lunar Calendar|Ivory Sceptre|Feathered Crown|Bone Flute',
    'of Kesh|of the First Kings|of Ur-Ashan|of the Drowned City|of the Sun-Priests|of Tal Varesh|of the Nine Dynasties|of the Lost Empire|of the Sky People|of Ilmarra'],
  the: ['The', 'Weeping Idol|Bronze Oracle|Singing Stone|Last Codex|Star Disc|Silent Tablet|Shattered Sun|Ninefold Seal|Serpent Diadem|Moon Calendar|Sleeping Mask|Burnt Scroll']
}, 'Ancient artifacts are named by whoever dug them up: what they are made of and what they show, then the city or people who made them.');
Object.assign(catalog.Artifact['Ancient Artifact'], {aliases: 'ancient artifact artefact relic ruins archaeology treasure lost', scene: 'acropolis', fixed: true});
Object.assign(catalog.Religion, {
  'Ancient Religion': themedTitles({
    of: ['Mysteries of|Cult of|Temple of|Rites of|Way of|Children of', 'the Sun-Bull|the Horned Mother|the Nine Gods|the Sky Serpent|the Moon-Eyed Queen|the Ever-Burning Hearth|the Twin Kings|the Grain Mother|the Deep Waters|the Feathered Sun|the Silent Ox|the Star Shepherd'],
    named: ['Ka|Ul|Tam|Sel|Mer|Osh|Ith|Zar|Neb|Hal', 'arism|uun Faith|eth Rite|ari Mysteries|ite Creed|ar Way', '']
  }, 'The religions of the ancient world were named for their gods and their rites (the Mysteries of the Horned Mother), or by later scholars, who added -ism to a forgotten name.'),
  Cult: themedTitles({
    of: ['Children of|Order of|Brotherhood of|Sisterhood of|Disciples of|Keepers of|Congregation of|Circle of', 'the Pale Star|the Hollow Moon|the Thirteenth Door|the Last Dawn|the Crimson Veil|the Silent Bell|the Sleeping One|the Drowned Bell|the Eternal Smile|the Unblinking Eye|the Second Sun|the Moth Queen'],
    the: ['The', 'Lantern Bearers|Gilded Hand|Smiling Ones|Quiet Choir|Red Thread|Ash Wake|Glass Shepherds|Moth Congregation|Sleepers|Velvet Path|Bright Few|Inheritors']
  }, 'Cults choose names that sound like a family or a secret: children, keepers or a circle of something that only the members understand.')
});
Object.assign(catalog.Religion['Ancient Religion'], {aliases: 'ancient religion religions faith pagan gods temple mystery cult old gods', scene: 'temple'});
Object.assign(catalog.Religion.Cult, {aliases: 'cult cults sect secret society order doomsday', scene: 'moor'});

// ---------- Drinks ----------
catalog.Drink = {
  Drink: themedTitles({
    pair: ['Dragon’s|Witch’s|Moonlit|Golden|Midnight|Velvet|Smoky|Spiced|Frosted|Burning|Honeyed|Wild|Sailor’s|Hermit’s|Thunder|Ember',
      'Ale|Mead|Cider|Fizz|Punch|Sour|Toddy|Gin|Brew|Stout|Tonic|Spritz|Nectar|Grog|Elixir|Cordial'],
    the: ['The', 'Last Laugh|Night Watch|Velvet Glove|Broken Compass|Copper Kettle|Sleepy Owl|Rusty Anchor|Golden Hour|Paper Lantern|Painted Lady|Fox’s Tail|Lazy Sunday|Second Chance|Wandering Bard']
  }, 'Drinks take their names from how they taste, who drinks them or where they were first poured: a smoky stout, a sailor’s grog, a cocktail named after the night it was invented.'),
  'Cyberpunk Drink': themedTitles({
    pair: ['Neon|Chrome|Glitch|Static|Plasma|Synth|Volt|Binary|Laser|Nano|Coolant|Overclock', 'Fizz|Shot|Sour|Tonic|Spritz|Sake|Slush|Jolt|Brew|Mule|Rush|Highball'],
    error: ['Blue Screen|Kernel Panic|Zero Day|Firewall|Root Access|Memory Leak|Hard Reset|Black Ice|Syntax Error|Overclocked|Pulled Plug|Night Shift|Static Shock|Packet Loss', '', '']
  }, 'Cyberpunk drinks glow and fizz: a tech word and a mixer (Neon Mule, Plasma Sour), or an error message, the way people order a Kernel Panic after a long shift.')
};
Object.assign(catalog.Drink.Drink, {aliases: 'drink drinks cocktail cocktails ale beer potion brew tavern', scene: 'hearth'});
Object.assign(catalog.Drink['Cyberpunk Drink'], {aliases: 'cyberpunk drink drinks cocktail neon synth', scene: 'neon'});
if (typeof sectionMarks !== 'undefined') sectionMarks.Drink = ['M136 56h240c0 104-40 168-100 184v152h76v48H160v-48h76V240C176 224 136 160 136 56zm40 32c6 56 32 104 80 112 48-8 74-56 80-112z'];

// ---------- Apocalypses ----------
catalog.Apocalypse = {
  Apocalypse: themedTitles({
    the: ['The', 'Night Without Dawn|Ash Years|Great Drowning|Last Winter|Red Sky|Unmaking|Hungering Dark|Final Eclipse|Grey Rot|Burning Years|Starfall|Quiet End|Great Thaw|Endless Storm|Long Hush|Shattering'],
    day: ['Day of|Hour of|Year of|Age of|Night of', 'Ruin|Falling Stars|Broken Moons|Endless Rain|Cinders|the Last Bell|Silent Skies|Glass|Thorns|Embers|the Tide'],
    coined: ['Doom|Grave|Ruin|Frost|Blood|Star|Storm|Void|Cinder|Bone', 'fall|tide|wake|reckoning|end|break|wrath', '']
  }, 'The end of the world, in story, is named for what the survivors remember most: the sky turning red, the rain that never stopped, the day the stars fell.')
};
Object.assign(catalog.Apocalypse.Apocalypse, {aliases: 'apocalypse apocalypses end of the world doomsday armageddon catastrophe disaster cataclysm', scene: 'pyre'});
if (typeof sectionMarks !== 'undefined') sectionMarks.Apocalypse = ['M256 24c40 84 140 128 140 252 0 104-64 188-140 188S116 380 116 276c0-66 34-104 62-128 0 60 26 96 62 104-28-72 0-162 16-228z'];

// ---------- Space ----------
Object.assign(catalog['Sci Fi'], {
  Moon: themedTitles({
    named: ['Ael|Cor|Thal|Nyx|Ser|Vel|Ior|Kal|Oph|Lys|Mir|Teth|Hes|Pyr|Dem|Am', 'ara|ion|ene|ia|os|ys|ope|ite|anthe|one|ea', ''],
    exo: ['Kepler-22 b|Gliese 581 c|HD 40307 g|Tau Ceti e|Wolf 1061 c|Kepler-186 f|Ross 128 b|Kepler-452 b', ' I| II| III| IV| V', ''],
    of: ['Moon of|Pale Moon of|Little Moon of', 'Sorrows|Tides|Harvest|Wolves|Silver|Whispers|Lanterns|Hunters']
  }, 'Moons are named after figures from old myths (most of the real ones are Greek), with a Roman numeral when they circle a planet that has only a catalogue number.'),
  Asteroid: themedTitles({
    named: ['(1472) |(3318) |(5107) |(8744) |(10293) |(2561) |(7120) |(16034) ', 'Halvoren|Marisol|Ondrejka|Kestrel|Bellamira|Ostrova|Varga|Liesl|Tamsin|Wendeline|Aurelie|Brannagh', ''],
    provisional: ['2027 |2029 |2031 |2033 |2036 ', 'QK7|BX12|LM3|VT41|CR9|WP2|HN18|AJ5', ''],
    poetic: ['The', 'Wanderer|Grey Pebble|Iron Shard|Lonely Rock|Stray|Tumbler|Dark Seed|Cinder Stone']
  }, 'Asteroids get a number when their orbit is known, then a name chosen by whoever found them, often a person or a place: (5107) Halvoren. New ones carry a year and a code until then.'),
  Comet: themedTitles({
    named: ['Comet', 'Halvering|Ostrow|Marrin|Okafor|Lindqvist|Moreau|Sato|Brennan|Vasquez|Novak|Adeyemi|Petrova'],
    pair: ['Comet Halvering|Comet Ostrow|Comet Marrin|Comet Lindqvist|Comet Moreau|Comet Brennan', '-Sato|-Novak|-Okafor|-Vasquez|-Tanaka|-Kowalski', ''],
    catalog: ['C/2031 |C/2034 |P/2029 |C/2040 ', 'K4|Q2|A1|R7|F3|B9', ''],
    poetic: ['The', 'Silver Wanderer|Blue Messenger|Long-Tailed Stranger|Bearded Star|Hundred-Year Visitor|Harvest Comet']
  }, 'Comets are named after whoever spotted them first (two names if two people did), with a catalogue code: C for a comet that comes once, P for one that returns.'),
  'Black Hole': themedTitles({
    xray: ['Cygnus|Sagittarius|Perseus|Carina|Lyra|Draco|Orion|Vela|Centaurus|Aquila', ' X-3| X-7| X-12| X-19| X-22| B-4', ''],
    the: ['The', 'Maw|Silent Eye|Hungry Dark|Black Well|Starless Throat|Night Sink|Pale Door|Deep Crown|Last Light|Quiet Drain'],
    of: ['Well of|Eye of|Gate of|Throat of', 'Night|Silence|Forever|the Lost|Ten Thousand Stars|No Return']
  }, 'Black holes are catalogued by the constellation they lie in and the kind of signal that gave them away (X for X-rays), but sailors of the stars give them darker names.')
});
for (const [key, aliases, scene] of [['Moon', 'moon moons satellite space planet', 'moon'], ['Asteroid', 'asteroid asteroids space rock belt', 'stars'],
  ['Comet', 'comet comets space tail', 'stars'], ['Black Hole', 'black hole black holes space singularity void', 'warp']]) Object.assign(catalog['Sci Fi'][key], {aliases, scene, fixed: true});

// ---------- Beastfolk and legendary creatures ----------
// Harpies, animalkin (wolf-, cat- and rabbit-folk), merfolk, ogres and trolls are peoples, with given and family names.
// The great beasts (griffins, hydras, basilisks…) are named like dragons: a name and a byname.
Object.assign(catalog.Fantasy, {
  Harpy: people('', 'Aello|Ocypete|Celaeno|Podarge|Aellopus|Thyella|Nikothoe|Skreea|Kyrra|Vashti|Zephyra|Tempra|Rhaxa|Kestra|Shrike|Talona|Gusta|Erinna|Pellira|Strixa|Corva|Ylsa',
    'Stormfeather|Cliffshriek|Galewing|Rookclaw|Thundertalon|Ashplume|Crowcall|Windrend|Skyrend|Rainscream|Duskwing|Bonepeak|Hailstrike|Ravenhook|Squallwing|Craghollow',
    'Harpies are the storm-winged women of Greek myth; Aello, Ocypete, Celaeno and Podarge are named in the old poems, as "storm-swift", "swift-wing", "the dark one" and "swift-foot". Their family names are the cliffs and weathers they nest in.', {genders: ['female']}),
  Wolfkin: character('Fenric|Rook|Garrow|Ulric|Brannoc|Lupo|Hrolf|Kael|Vargas|Tyr|Rafe|Ashur|Torvin|Wulfric|Marrok|Dakar',
    'Luna|Fenna|Runa|Skadi|Vela|Ylva|Sabine|Wren|Inga|Lyka|Raina|Tova|Kira|Asta|Nell|Brisa',
    'Grey|Moon|Frost|Pine|Ash|Iron|Silver|Winter|Storm|Shadow|Red|Hollow', 'fang|howl|pelt|paw|mane|tail|run|track|ridge|wood', 'Wolfkin are wolf-folk: people with a wolf’s ears and tail, and a wolf’s sense of family. Ulric, Wulfric and Ylva all mean “wolf” in old Germanic tongues; their pack names come from fur, season and hunting ground.'),
  Catkin: character('Felix|Tomas|Mikan|Sorin|Jasper|Kit|Orrin|Taro|Leo|Ash|Pip|Sable|Mio|Rasmus|Kai|Tibbs',
    'Mina|Nala|Suki|Cleo|Luna|Mochi|Kiki|Tama|Isis|Bastet|Mei|Nyla|Saffi|Pixie|Lila|Yuki',
    'Velvet|Whisker|Silk|Ginger|Tabby|Cream|Sun|Moon|Smoke|Amber|Pepper|Shadow', 'paw|tail|purr|step|lick|nap|pounce|claw|ear|stripe', 'Catkin are cat-folk: graceful, curious people with a cat’s ears and tail. Bastet was the Egyptian cat goddess, and Tama and Mochi are common Japanese cat names; family names come from coat, colour and favourite habits.'),
  Bunnykin: character('Hazel|Clover|Bramble|Thistle|Fiver|Pip|Barley|Juniper|Sorrel|Dandelion|Tobin|Rowan',
    'Daisy|Poppy|Clover|Honey|Bluebell|Primrose|Willow|Heather|Lark|Bryony|Mallow|Sage',
    'Meadow|Burrow|Briar|Dew|Sweet|Soft|Quick|Long|Field|Clover|Moss|Tumble', 'ear|hop|foot|warren|bob|leap|tuft|nose|down|dash', 'Bunnykin are rabbit-folk: quick, watchful people with long ears, who live in warrens under the meadows. Their names come from the plants and fields of the countryside.'),
  Merfolk: character('Nerio|Triton|Coralan|Marin|Pelagos|Kaimana|Doros|Glaukos|Brann|Ondrin|Nautilo|Ekkehard|Kai|Loch|Ronan|Thalos',
    'Ariel|Marina|Nerissa|Coralie|Thalassa|Ondine|Pearl|Maris|Lorelei|Undina|Galatea|Amphitrite|Kailani|Sirena|Muirgen|Delphine',
    'Coral|Pearl|Tide|Deep|Kelp|Shell|Wave|Brine|Foam|Reef|Current|Silver', 'fin|scale|song|tail|crest|fall|drift|crown|spray|gleam', 'Merfolk are the sea people of a hundred coasts: mermaids and mermen. Triton, Amphitrite and Galatea come from Greek myth, Ondine and Undina from European water-spirit tales, Muirgen from Irish legend, and Kailani is Hawaiian for “sea and sky”.'),
  Ogre: character('Grumbold|Thog|Murg|Blunderbore|Gorrock|Haggar|Brug|Oggin|Drubb|Krom|Lunk|Grimble|Thudd|Bogg',
    'Gretta|Hagga|Mudra|Brunhild|Groma|Ogla|Thudda|Bertha|Grizzel|Morga|Hulda|Gunna',
    'Bone|Mud|Stone|Boulder|Gut|Club|Bog|Rock|Turnip|Mutton|Cabbage|Pudding', 'crusher|belly|fist|chomp|foot|smash|gobble|stomp|bottom|thump', 'Ogres are the hungry giants of European fairy tale; Blunderbore comes from the English tale of Jack the Giant Killer. Ogre families are named for their favourite food, or the thing they last sat on.'),
  Troll: character('Grokk|Ulf|Torgrim|Bjarg|Skrolk|Hrungnir|Mossi|Klunk|Gnarl|Stenvar|Dolgr|Fjell|Rulle|Trondur',
    'Grima|Bergta|Skuld|Hulda|Mossa|Trolla|Gunnvor|Stenna|Ragna|Hildur|Bjorka|Fjola',
    'Stone|Bridge|Moss|Fell|Crag|Root|Fjord|Cave|Lichen|Granite|Peat|Bog', 'heart|back|nose|knuckle|under|beard|toe|grip|hide|lump', 'Trolls come from Scandinavian folklore, where they live in mountains and under bridges and turn to stone in sunlight. Their names lean Norse, and their family names come from the rocks and bridges they claim.'),
  Griffin: epithets('Aquilon|Gryphara|Talonar|Skyrek|Valkyra|Aurelion|Kestrix|Hrafn|Sorrowind|Zephyrion|Brightbeak|Ostrava|Calyx|Arrakh|Saffrys',
    'the Sun-Guard|Keeper of the Gold|of the High Eyrie|the Royal Steed|Who Watches the Pass|the Lion of the Sky|Talon of Kings|the Proud|Guardian of the Treasury|of the Seven Winds',
    'Griffins, half eagle and half lion, guard gold in ancient Greek and Persian stories. Their names here are proud and sky-bright, with a byname for what they guard.'),
  Chimera: epithets('Chimaera|Khimar|Vorrex|Trisgard|Malgorath|Sulphyra|Kharnag|Thrax|Brimmar|Hydrex|Gorgonath|Pyrrhax',
    'the Three-Headed|Breath of Sulphur|of the Burning Hills|the Lion-Goat-Serpent|Bane of Heroes|the Misbegotten|Who Speaks in Three Voices|of the Smoking Pit',
    'The Chimaera of Greek myth was a fire-breathing lion with a goat’s head on its back and a serpent for a tail, slain by Bellerophon. These chimeras are named for their many heads and their smoke.'),
  Hydra: epithets('Lerneth|Hydrax|Polycephalos|Vassyra|Nythera|Myrrkhaal|Skolthys|Hessira|Ophyra|Gorgaleth|Thalyx|Morvassa',
    'of the Nine Heads|Who Grows Back|the Marsh Queen|of the Poisoned Fen|the Ever-Living|Many-Throated|the Swamp Coil|Terror of Lerna',
    'The Hydra of Lerna was a many-headed water serpent that grew two heads for every one cut off, killed by Heracles. These hydras are named for marshes, poison and their stubborn heads.'),
  Basilisk: epithets('Basilix|Cockatrix|Ssorn|Regulon|Vharsk|Glaurung|Ixathys|Serrok|Mordrix|Zylthar|Kessrith|Vennoth',
    'the Stone-Gaze|King of Serpents|of the Silent Halls|Whose Eye Is Death|the Crowned Worm|Lord of the Dry Wells|the Petrifier|of the Sunken Library',
    'The basilisk, “little king” in Greek, was the king of serpents, whose look could kill or turn to stone; medieval tales crossed it with the cockatrice. Their bynames warn travellers.'),
  'Hell Hound': epithets('Garm|Cerberus|Ashmaw|Cinderfang|Brimstone|Gorehound|Barghest|Black Shuck|Scorchjaw|Mournhowl|Emberpelt|Grimmhound|Cŵn Annwn',
    'Gatekeeper of the Dead|of the Burning Pit|Who Follows the Damned|the Ember-Eyed|Hunter of Lost Souls|the Black Dog|of the Crossroads|Herald of Doom',
    'Hell hounds guard the underworld across many traditions: Cerberus in Greek myth, Garm in Norse, the Cŵn Annwn of Welsh legend, and the black dogs Barghest and Black Shuck of English folklore.'),
  Manticore: epithets('Martikhora|Mantichor|Rhaxis|Skorrath|Vexmane|Sandmaw|Tarkhul|Zhaleth|Korrinth|Venomane|Ishkar|Dunetail',
    'the Man-Eater|of the Red Desert|Spine-Tailed|Who Speaks with a Human Voice|the Desert Lion|Scourge of Caravans|of the Burning Sands|the Smiling Death',
    'The manticore comes from Persian lore (its name means “man-eater”), passed on by Greek writers: a red lion with a human face, three rows of teeth and a tail of poisoned spines.'),
  Pegasus: epithets('Pegasos|Aethon|Celerix|Starmane|Cloudhoof|Zephyra|Aurora|Skyprance|Nimbus|Lumen|Silverwing|Halcyon|Astraeus',
    'the Winged Steed|of the Morning Star|Born of the Sea-Foam|Who Carries Heroes|the Thunder-Bearer|of the Muses’ Spring|Sky-Dancer|the White Wind',
    'Pegasus, the winged horse of Greek myth, sprang from Medusa’s blood, struck the spring of the Muses from a mountain and carried Zeus’s thunderbolts. These winged horses are named for sky, speed and light.')
});
Object.assign(catalog.Mythology, {
  'Sea Serpent': epithets('Jörmungandr|Iormungand|Leviathyr|Ceto|Kelpra|Ophion|Brinecoil|Tidesnake|Hafsorm|Saltscale|Morgawr|Selma|Nessa|Mishipeshu',
    'the World-Coil|of the Northern Waters|Who Circles the Ships|the Endless Tail|Bane of Fishermen|of the Grey Strait|the Silver Coil|Who Swallows Moons',
    'Sea serpents swim through the tales of sailors everywhere: Jörmungandr encircles the world in Norse myth, Ceto is a Greek sea-monster goddess, Morgawr haunts the Cornish coast and Selma a Norwegian lake.'),
  Leviathan: epithets('Leviathan|Livyatan|Tannin|Rahab|Lotan|Bahamut|Hakuja|Thalorrax|Deepking|Abyssal Throne|Great Tidebane|Old Ocean',
    'Lord of the Deep|the Coiled Twister|Older Than the Sea|Who Makes the Deep Boil|the Unbreakable|of the Abyss|the Sea’s First Child|Who Sleeps Beneath Continents',
    'Leviathan is the great sea monster of Hebrew scripture, kin to Lotan of Canaanite myth and Tannin and Rahab of the deep; Bahamut is the vast fish of Arabian cosmology that holds up the world.'),
  'Giant Squid': epithets('Architeuthis|Inkmaw|Abyssa|Tentacula|Glimmerdeep|Squall|Grasping Grey|Mesonych|Lantern-Eye|Krakenkin|Coldcoil|Silt',
    'of the Midnight Zone|Who Wrestles Whales|the Lantern-Eyed|Ten-Armed Terror|of the Black Water|the Ink Cloud|Hunter Below|the Dinner-Plate Eyes',
    'The giant squid, Architeuthis, is real: it lives in the dark ocean, has the largest eyes of any animal, and fights sperm whales. Sailors’ legends of the kraken may well have begun with it.'),
  Wendigo: epithets('Wendigo|Witiko|Windigo|Hollowmaw|Frostgaunt|Ribcage|Starvelight|Antlerkin|Rimehunger|Bonewind',
    'of the Starving Winter|Who Is Never Full|the Frozen Heart|of the Deep Snow|the Hollow Hunter|Who Walks Behind You|the Ice-Gaunt|of the Long Night',
    'The wendigo comes from the stories of Algonquian-speaking peoples, such as the Anishinaabe and Cree: a spirit of winter, hunger and greed, whose hunger grows the more it eats. It is a serious figure in those cultures, not only a monster.'),
  Yokai: themedTitles({
    named: ['Akaname|Kuchisake|Nurarihyon|Rokurokubi|Yuki-onna|Jorōgumo|Kasa-obake|Nopperabō|Ittan-momen|Bakeneko|Nekomata|Ubume|Sazae-oni|Hitotsume-kozō|Futakuchi-onna', 'of the Old Bathhouse|of Kyoto|of the Snow Road|Under the Bridge|of the Mountain Inn|of the Bamboo Grove|at the Crossroads|of the Lantern Festival'],
    tengu: ['Kurama|Tarōbō|Sōjōbō|Hōkibō|Jirōbō|Sanjakubō|Akiba|Arakawa', 'the Tengu|the Mountain Tengu|the Crow Tengu|Tengu of the Cedar Peak', ', '],
    kappa: ['Kawatarō|Gataro|Kawako|Medochi|Suiko|Enkō', 'the Kappa|Kappa of the Millpond|Kappa of the Rice Canal|the River Imp', ', '],
    oni: ['Shuten-dōji|Ibaraki-dōji|Ōtake-maru|Akuro-ō|Kidōmaru', 'Oni of Mount Ōe|the Red Oni|the Blue Oni|Oni of Rashōmon Gate|King of Oni', ', '],
    tanuki: ['Danzaburō|Shibaemon|Kinchō|Hage-tanuki|Bunbuku', 'the Tanuki|the Teakettle Tanuki|Tanuki of Sado Island|the Shape-Changer', ', ']
  }, 'Yokai are the spirits and monsters of Japanese folklore: tengu of the mountains, kappa of the rivers, oni of the gates, shape-changing tanuki and cats, and household things that come alive after a hundred years. Many names here are the traditional names of famous yokai.'),
  'Chinese Creature': themedTitles({
    shou: ['Qilin|Fenghuang|Bixie|Pixiu|Bai Ze|Tianlu|Xiezhi|Taotie|Pulao|Chiwen|Baxia', 'of the Jade Gate|of the Western Mountains|Who Guards the Treasury|of the Emperor’s Hall|of the Yellow River|of the Five Peaks|Who Judges the Wicked|of the Moon Palace', ', '],
    jing: ['Huli Jing|Jiangshi|Nian|Hou Yi’s Crow|Jade Rabbit|Baigujing|Shuimu|Mogwai', 'of the Silk Road|of the Old Capital|of the Lantern Night|of the Bamboo Sea|of Mount Kunlun|of the Ancestral Hall', ', '],
    named: ['Zhulong|Jiuying|Fei Lian|Bashe|Gudiao|Kun|Peng|Luduan|Hundun', 'the Ancient|of the Kunlun Peaks|of the Eastern Sea|of the Thousand Clouds|the Unbowed|from the Classic of Mountains and Seas', ', ']
  }, 'Legendary creatures of Chinese myth: the qilin and fenghuang (the Chinese phoenix) that appear in times of peace, the treasure-guarding pixiu, the all-knowing Bai Ze, the hungry taotie, fox spirits (huli jing), hopping jiangshi, the New Year beast Nian, and the creatures of the Shan Hai Jing, the ancient Classic of Mountains and Seas.'),
  'Folklore Creature': themedTitles({
    slavic: ['Leshy|Rusalka|Domovoi|Vodyanoy|Kikimora|Baba Yaga|Zmey|Alkonost|Gamayun', 'of the Birch Forest|of the Mill Pond|Under the Stove|of the River Bend|of the Chicken-Legged Hut|of the Steppe'],
    celtic: ['Kelpie|Selkie|Each-Uisge|Púca|Dullahan|Bean Nighe|Cù-Sìth|Fachan|Nuckelavee', 'of Loch Ness|of the Western Isles|of the Bog Road|of the Standing Stones|of the Orkney Shore|of Samhain Night'],
    norse: ['Draugr|Nøkk|Huldra|Lindworm|Fossegrim|Myling|Mara', 'of the Barrow|of the Waterfall|of the Pine Wood|of the Frozen Fjord|of the Midnight Sun'],
    korean: ['Gumiho|Dokkaebi|Bulgasari|Haetae|Imugi|Samjokgu', 'of the Hanok Village|of the Mountain Temple|of the Iron Market|of the Palace Gate'],
    filipino: ['Tikbalang|Aswang|Kapre|Diwata|Manananggal|Sarimanok|Bakunawa', 'of the Balete Tree|of the Rice Terraces|of the Moonless Night|of the Mangrove Coast'],
    african: ['Grootslang|Mokele-mbembe|Inkanyamba|Impundulu|Ninki Nanka|Abiku|Tokoloshe', 'of the Diamond Cave|of the Congo Basin|of the Waterfall Pool|of the Lightning Storm|of the Gambia River'],
    americas: ['Ahuizotl|Cipactli|Camazotz|Tunda|Encantado|Boitatá|Curupira|Thunderbird', 'of the Lake of Mexico|of the Bat House|of the Amazon|of the Mangrove Swamp|of the High Plains']
  }, 'Creatures from folk tales around the world: Slavic forest and water spirits, Celtic water-horses and seal-folk, Norse barrow-ghosts and waterfall players, Korean goblins and nine-tailed foxes, Filipino tree-dwellers and moon-eating serpents, African river serpents and lightning birds, and creatures from Mexican, Maya and Brazilian legend.')
});
catalog.Mythology['Chinese Creature'].displayName = 'Chinese Legendary Creature';
// Real names from folklore are never blended into new ones.
for (const key of ['Yokai', 'Chinese Creature', 'Folklore Creature']) catalog.Mythology[key].fixed = true;
for (const [section, key] of [['Fantasy', 'Harpy'], ['Fantasy', 'Merfolk'], ['Fantasy', 'Wolfkin'], ['Fantasy', 'Catkin'], ['Fantasy', 'Bunnykin'], ['Fantasy', 'Ogre'], ['Fantasy', 'Troll']]) catalog[section][key].keepGiven = true;
for (const [section, key, aliases, scene] of [
  ['Fantasy', 'Harpy', 'harpy harpies bird woman winged storm', 'giantpass'], ['Fantasy', 'Wolfkin', 'wolfkin wolf girl wolfgirl wolf boy animalkin beastkin kemonomimi wolf folk', 'moon'],
  ['Fantasy', 'Catkin', 'catkin cat girl catgirl cat boy animalkin beastkin kemonomimi neko cat folk', 'windowsill'], ['Fantasy', 'Bunnykin', 'bunnykin bunny girl rabbit folk animalkin beastkin hare', 'meadow'],
  ['Fantasy', 'Merfolk', 'merfolk mermaid mermaids merman mermen sea people underwater', 'reef'], ['Fantasy', 'Ogre', 'ogre ogres giant brute', 'swamp'], ['Fantasy', 'Troll', 'troll trolls bridge troll cave troll', 'giantpass'],
  ['Fantasy', 'Griffin', 'griffin griffins gryphon gryphons eagle lion', 'giantpass'], ['Fantasy', 'Chimera', 'chimera chimaera three headed monster', 'hellfire'], ['Fantasy', 'Hydra', 'hydra hydras many headed serpent', 'swamp'],
  ['Fantasy', 'Basilisk', 'basilisk basilisks cockatrice serpent king', 'labyrinth'], ['Fantasy', 'Hell Hound', 'hell hound hellhound hellhounds cerberus black dog barghest', 'hellfire'],
  ['Fantasy', 'Manticore', 'manticore manticores lion scorpion', 'oasis'], ['Fantasy', 'Pegasus', 'pegasus pegasi winged horse', 'olympus'],
  ['Mythology', 'Sea Serpent', 'sea serpent sea serpents sea snake jormungandr loch ness', 'shipwreck'], ['Mythology', 'Leviathan', 'leviathan leviathans sea monster bahamut', 'shipwreck'],
  ['Mythology', 'Giant Squid', 'giant squid squid colossal squid tentacles', 'shipwreck'], ['Mythology', 'Wendigo', 'wendigo windigo winter spirit', 'snow'],
  ['Mythology', 'Yokai', 'yokai youkai japanese monster spirit tengu kappa oni tanuki', 'shrine'], ['Mythology', 'Chinese Creature', 'chinese creature qilin fenghuang pixiu jiangshi huli jing chinese myth', 'clouddragon'],
  ['Mythology', 'Folklore Creature', 'folklore creature kelpie selkie rusalka leshy dokkaebi gumiho tikbalang folk monster', 'moor']]) Object.assign(catalog[section][key], {aliases, scene});

// ---------- Towns of fantasy Japanese- and Chinese-inspired kingdoms (used by World's eastern realms too) ----------
catalog.Town['Japanese-Inspired'] = themedTitles({
  joined: ['Kaze|Yama|Kawa|Shiro|Kuro|Aka|Ao|Tsuki|Hoshi|Kiri|Matsu|Sakura|Fuji|Ishi|Mori|Hana|Taka|Mizu|Kita|Minami|Higashi|Nishi|Asa|Yoru|Tora|Kame|Suzu|Kumo', 'mura|machi|yama|shima|kawa|saki|hara|sato|zawa|oka|gawa|ura|bashi|dera|mine|tani', ''],
  two: ['Kaze no|Tsuki no|Hoshi no|Yuki no|Hana no', 'Mori|Sato|Oka|Hama|Tani|Yama|Shima']
}, 'Japanese place names are built from meaningful parts: kaze (wind), yama (mountain), kawa (river), tsuki (moon) and mori (forest), with endings like -mura (village), -machi (town), -shima (island) and -saki (cape). These are invented in that style for fantasy kingdoms.');
catalog.Town['Chinese-Inspired'] = themedTitles({
  joined: ['Jin|Lan|Yun|Long|Feng|Bai|Hei|Qing|Huang|Ming|An|Xi|Nan|Bei|Dong|Shan|He|Hai|Jiang|Yu|Lin|Song|Yan|Zhu|Hua|Tian|Shui|Yue', 'zhou|ling|an|yang|cheng|du|jing|kou|men|shan|ning|ping|tai|hu|guan|lou', ''],
  two: ['Jade|Golden|Cloud|Dragon|Phoenix|Willow|Pearl|Crane|Lotus|Peach Blossom', 'Gate|Pavilion|Terrace|Bridge|Valley|Harbour|Pass|Court']
}, 'Chinese place names join meaningful syllables: jin (gold), yun (cloud), long (dragon), shan (mountain) and hai (sea), with endings like -zhou (prefecture), -an (peace), -yang (sunny side) and -men (gate). These are invented in that style, beside poetic names like Jade Gate and Cloud Terrace.');
for (const [key, aliases, scene, display] of [['Japanese-Inspired', 'japanese town japan village fantasy japan feudal japan samurai', 'shrine', 'Japanese-Inspired Town'], ['Chinese-Inspired', 'chinese town china village fantasy china imperial china wuxia', 'clouddragon', 'Chinese-Inspired Town']])
  Object.assign(catalog.Town[key], {aliases, scene, displayName: display});

// ---------- Inventions ----------
// Old-world inventions are named for their maker or what drives them; modern ones like products.
catalog.Artifact.Invention = themedTitles({
  maker: ['Brassworth’s|Quill’s|Doctor Vance’s|Madame Orrel’s|Professor Penhallow’s|Old Tamsin’s|Kessler’s|Lady Ashgrove’s|Tinker Mott’s|Wexley’s|Master Haldane’s|Signora Bellini’s',
    'Self-Pouring Kettle|Perpetual Lantern|Weather Engine|Thinking Loom|Pocket Thunderbox|Clockwork Courier|Singing Telescope|Dream Recorder|Rain-Calling Bell|Mechanical Gardener|Gravity Umbrella|Memory Jar|Talking Compass|Walking Chair|Automatic Scribe|Lightning Bottle'],
  engine: ['The Aether|The Lumen|The Brass|The Tidal|The Ember|The Starlight|The Mirror|The Whisper|The Iron|The Echo|The Moonlit|The Cloud', 'Engine|Loom|Lens|Bell|Press|Furnace|Wheel|Telegraph|Mill|Clock|Harp|Glass|Orrery|Kiln'],
  modern: ['Omni|Hyper|Nano|Quantum|Echo|Luma|Sky|Ever|Pulse|Neuro|Aero|Holo|Vita|Terra', 'phone|drive|lens|bot|link|cell|grid|pod|band|scope|wave|mesh|core|loop', '']
}, 'Inventions are named for the people who made them (Madame Orrel’s Gravity Umbrella), for what drives them (the Aether Engine), or, in modern worlds, like products (Lumalink, Neuroband).');
Object.assign(catalog.Artifact.Invention, {aliases: 'invention inventions gadget device machine contraption steampunk clockwork technology', scene: 'gears'});

// ---------- Cities on and under the water (merfolk, fishfolk, lake and lagoon peoples) ----------
catalog.City.Water = themedTitles({
  stilts: ['Reed|Heron|Lantern|Mist|Willow|Lily|Rain|Eel|Lotus|Frog|Silt|Mangrove|Pike|Carp|Dragonfly|Bog|Otter|Rush|Kingfisher|Moss', 'stilts|float|raft|pier|wharf|mere|landing|deck|jetty|lagoon|piles|moorings', ''],
  floating: ['The Floating|The Drifting|The Anchored|The Lantern-Lit|The Hundred-Bridge|The Tide-Borne|The Rope-Bound|The Lily-Pad', 'Market|City|Isles|Rafts|Docks|Gardens|Halls|Quarter|Bazaar'],
  canal: ['Vel|Mur|Cal|Lid|Mar|Ven|Tor|Ser|Aqu|Riv|Lag|Can|Brin|Ost', 'ezza|ano|etto|issa|ona|ella|ago|ina|uria|essa|ale|ora', ''],
  gill: ['Bubble|Gill|Fin|Scale|Spawn|Ripple|Splash|Puddle|Glub|Mudskip|Tadpole|Bladder', 'pool|float|raft|pond|marsh|weir|lock|wallow', '']
}, 'Cities built on the water: villages on stilts over a marsh, markets of boats lashed together, and canal cities in the Venetian style, where the streets are water. Fishfolk build crowded raft towns with names like Bubblepond.');
catalog.City.Underwater = themedTitles({
  coral: ['Coral|Pearl|Kelp|Shell|Abyss|Tide|Nacre|Brine|Current|Anemone|Urchin|Conch|Trench|Glow|Sapphire|Moonshell|Starfish|Seaglass', 'spire|deep|hold|hollow|throne|court|reach|vault|crown|reef|grotto|halls|gate|dome', ''],
  sunken: ['The Sunken|The Drowned|The Glowing|The Coral|The Pearl|The Silent|The Shimmering|The Bubble|The Abyssal|The Kelp', 'Palace|Court|Spires|Halls|Gardens|Throne|Citadel|Dome|Cathedral|Labyrinth'],
  sea: ['Thal|Ner|Mar|Pel|Aby|Und|Ond|Cor|Lum|Aqu|Ocea|Sel|Nauti|Hali', 'assa|eris|ina|agia|ssia|ara|aris|ella|ora|enne|ys|oth|on|ea', ''],
  murk: ['Murk|Gill|Silt|Ooze|Barnacle|Mud|Bog|Slime|Glub|Bladder|Sludge|Weed', 'pit|grot|warren|deeps|sump|hole|bottom|burrow|hollow', '']
}, 'Cities under the sea: merfolk courts of living coral and pearl, drowned palaces of an older age, and old sea-names from Greek and Latin roots, thalassa and mare (sea), pelagos (open water). Fishfolk dig muddier homes in the silt.');
Object.assign(catalog.City.Water, {displayName: 'Water City', aliases: 'water city floating city stilt town canal city lagoon raft town venice fishfolk merfolk lake town', scene: 'harbour'});
Object.assign(catalog.City.Underwater, {displayName: 'Underwater City', aliases: 'underwater city sunken city undersea atlantis merfolk mermaid fishfolk coral city ocean city', scene: 'reef'});

// ---------- Alien worlds: places, things, creatures and plants named in alien tongues (no English words in them) ----------
catalog.City.Alien = themedTitles({
  breath: ['Xan|Vel|Thra|Qir|Zo|Uth|Kae|Ry|Oss|Ix|Nhar|Pyl|Vaa|Shen|Thuu|Ery', "'tharr|'iri|oth|aal|unex|'vos|irrah|ethis|qa|zun|'Kesh|'Oom", ''],
  tone: ['Ka|Vo|Zhi|Teq|Oru|Sae|Mekh|Ilu|Draa|Yv', 'Nesh|Vaar|Tul|Qoor|Ixa|Sheen|Rho|Umbra', '-'],
  hum: ['Oo|Aa|Uu|Ee|Ii', 'mvaal|lothi|ssura|nnek|rrith|vvan', ''],
  click: ['Kz|Tch|Xh|Qk|Zr|Vk', "'arrak|'ittik|'uuk|'ezzt|'okra", '']
}, 'Alien cities, in their own tongues: sounds that humans write down with apostrophes for breaths, hyphens for changes of tone, doubled vowels for the long hums and clusters of consonants for clicks.');
catalog.Town.Alien = themedTitles({
  short: ['Ki|Vo|Zu|Pa|Ree|Tho|Ix|Ul|Sa|Mo|Qi|Ny|Ve|Ka|Eu|Lo', "'k|tha|ra|'n|ssa|ul|ix|po|een|'vu|mi", ''],
  pair: ['Ul|Ek|Yo|Zi|Ra|Mo', 'ul|ek|yo|zi|ra|mo', '-'],
  hum: ['Oo|Uu|Aa|Ee', 'm|n|l|v', '']
}, 'Smaller alien settlements: short names, often a sound said twice or a single breath, as hard to spell as the cities but quicker to say.');
catalog.Artifact.Alien = themedTitles({
  relic: ['Oru|Vash|Theq|Ilu|Kzar|Myrrh|Saal|Ezo|Qel|Uvai|Nhem|Yxa|Thul|Eith', "'Tal|-Vesh|'Ommar|-Ix|'Uruun|-Sael|'Kett|-Oro|'Zhan|-Quu", ''],
  hum: ['Aum|Eel|Ooth|Iiv|Uul', "'Tessaract|'Varn|'Sohm|'Eluu|'Krith", ''],
  glyph: ['Xk|Zv|Qr|Tk|Vh', "'ezz|'akk|'irr|'ott", '']
}, 'Alien artifacts keep the names their makers gave them, which humans can only spell, never translate: some are words, some are hums, and some are a single click.');
catalog.Monster.Alien = themedTitles({
  beast: ['Gor|Vrak|Ssil|Tharn|Kroo|Zeth|Ulg|Mox|Rhaz|Quil|Hrok|Yss|Drae|Oob|Skrel|Gnar', "'ath|'zul|ka|ix|oth|uun|arr|ezz|ith|ul|akk|ozz", ''],
  swarm: ['Ki|Tik|Chi|Zz|Pik|Ssk|Kri|Tch', '-tikka|-zzit|tik|kree|ssik|chak', ''],
  deep: ['Ooo|Uul|Mmor|Lhu|Vuu|Aoo|Nhol|Ghu', 'loth|mnar|ggoth|uula|vhren|thuul', '']
}, 'Alien creatures, named by the aliens who live alongside them: hunters with growled names, swarms named for the sound of their wings, and deep things named with a long, low hum.');
catalog.Plant.Alien = themedTitles({
  bloom: ['Vel|Ish|Oro|Yla|Phe|Tzi|Mae|Qua|Uvi|Zae|Lio|Sae|Ny|Ee', "'vari|nthi|'lume|ossa|ihra|'quo|eel|ythe|arra|oona", ''],
  spore: ['Pff|Ssp|Mm|Hh|Fff', 'oolu|ira|aath|uum|eeso', ''],
  vine: ['Kha|Zii|Vuu|Thoo|Raa', 'n-Kha|n-Zii|l-Vuu|th-Raa', '']
}, 'Alien plants: flowers and fungi named in alien tongues, some for their colours, some for the sound their spores make, and some just a word said twice.');
Object.assign(catalog.City.Alien, {displayName: 'Alien City', aliases: 'alien city alien cities alien world alien planet hive spire extraterrestrial', scene: 'warp'});
Object.assign(catalog.Town.Alien, {displayName: 'Alien Settlement', aliases: 'alien town alien village alien settlement outpost colony extraterrestrial', scene: 'warp'});
Object.assign(catalog.Artifact.Alien, {displayName: 'Alien Artifact', aliases: 'alien artifact alien relic alien technology xenotech extraterrestrial', scene: 'warp'});
Object.assign(catalog.Monster.Alien, {displayName: 'Alien Creature', aliases: 'alien creature alien beast alien monster xenomorph extraterrestrial animal', scene: 'warp'});
Object.assign(catalog.Plant.Alien, {displayName: 'Alien Plant', aliases: 'alien plant alien flower alien fungus alien flora xenoflora extraterrestrial', scene: 'glowshrooms'});

// ---------- The future: stations and satellites in orbit, and the arcologies, spaceports and megastates below ----------
catalog['Sci Fi']['Space Station'] = themedTitles({
  hope: ['Meridian|Halcyon|Aurora|Zenith|Harmony|Concord|Ascension|Providence|Serenity|Vanguard|Horizon|Equinox|Solstice|Daybreak|Lodestar|Waypoint', 'Station|Orbital|Platform|Ring|Spire|Habitat|Dock', ' '],
  port: ['Port|Fort|Camp|Outpost|Haven|Gateway', 'Aurora|Kepler|Gagarin|Tereshkova|Armstrong|Sagan|Halley|Hubble|Vega|Lyra|Nova|Polaris|Tycho|Herschel', ' '],
  wheel: ['The Great|The Silver|The Second|The Outer|The High|The Long', 'Wheel|Ring|Torus|Spindle|Lantern|Harbour|Cradle|Garden', ' ']
}, 'Space stations are named for hopes (Harmony Station), for the explorers and stars they honour (Port Kepler), or for what they look like from below: a great wheel, a silver ring, a lantern in the sky.');
catalog['Sci Fi'].Satellite = themedTitles({
  myth: ['Argus|Sentinel|Hermes|Iris|Echo|Mercury|Polaris|Orion|Atlas|Vigil|Lumen|Beacon|Tethys|Helios|Pharos|Janus', 'I|II|III|IV|V|VI|VII|IX|X|XII', ' '],
  code: ['SAT|GEO|NAV|COM|SKY|ORB|LINK|EYE', '-1|-2|-3|-4|-7|-9|-11|-12|-23|-40|-88', '']
}, 'Satellites get a myth-name and a number (Argus VII, the watcher with a hundred eyes) or a plain code for what they do: NAV for navigation, COM for communications, EYE for watching the ground.');
catalog.City.Arcology = themedTitles({
  tower: ['Spire|Tower|Column|Needle|Pillar|Stack|Hive|Ziggurat', 'One|Prime|Zero|Nine|Twelve|Alpha|Omega|Apex', ' '],
  name: ['Neo|New|Nova|Arc|Hyper|Omni|Sky|Terra', 'Babel|Eden|Olympus|Shangri-La|Avalon|Elysium|Atlantis|Xanadu|Valhalla|Arcadia', '-'],
  corp: ['Kessler|Ashford|Yamato|Okonkwo|Varga|Lindqvist|Moreau|Castellan', 'Arcology|Tower|Habitat|Stack', ' ']
}, 'Arcologies are whole cities in a single building: named like towers (Spire Nine), like old dream-cities made new (Neo-Babel), or for the company that built them (the Kessler Arcology).');
catalog.Place.Spaceport = themedTitles({
  port: ['Starport|Spaceport|Launchfield|Skyport|Orbital Port', 'Alpha|Prime|One|Meridian|Zenith|Horizon|Vanguard|Kepler|Tsiolkovsky|Goddard', ' '],
  field: ['The', 'High Field|Star Field|Long Runway|Launch Mesa|Sky Harbour|Gantry Plain|Rocket Coast', ' ']
}, 'Spaceports: starports and skyports named for horizons and the dreamers of spaceflight, or for the ground they launch from.');
catalog.Company.Megacorp = themedTitles({
  corp: ['Kessler|Ashford|Yamato|Okonkwo|Varga|Lindqvist|Moreau|Castellan|Helix|Arcadia|Tessaract|Omnis', 'Dynamics|Industries|Holdings|Systems|Combine|Concern|Syndicate|Biotech|Orbital|Heavy', ' '],
  brand: ['Omni|Neo|Hyper|Axion|Nexa|Vire|Cyra|Quanta|Solis|Tetra', 'Corp|Tek|Gen|Dyne|Cyte|Logic|Works|Mesh', '']
}, 'Megacorporations of the future: old founding families with a word of industry (Kessler Dynamics), or one bright invented brand (OmniCorp, Nexagen).');
Object.assign(catalog['Sci Fi'].Satellite, {displayName: 'Satellite', aliases: 'satellite satellites orbiter probe spy satellite communications satellite', scene: 'stars'});
Object.assign(catalog.City.Arcology, {displayName: 'Arcology', aliases: 'arcology arcologies megacity tower city future city mega city', scene: 'neon'});
Object.assign(catalog.Place.Spaceport, {displayName: 'Spaceport', aliases: 'spaceport starport launch site rocket port skyport', scene: 'warp'});
Object.assign(catalog.Company.Megacorp, {displayName: 'Megacorp', aliases: 'megacorp megacorporation corporation future company cyberpunk company', scene: 'neon'});

// Redone category backgrounds (scenes6.js, scenes7.js): wherever a category still has one of the older scenes below, it gets the new one.
{
  const REDONE = {swamp: 'bogmire', giantpass: 'crags', moor: 'haunt', reef: 'coral', shipwreck: 'deepsea', snow: 'fjord', clouddragon: 'skydragon', rift: 'voidrift',
    neon: 'neonrain', stars: 'nebula', pyre: 'caldera', oasis: 'dunes', harbour: 'tideline', glowshrooms: 'glowcave',
    meadow: 'sunmeadow', alpine: 'highpeaks', countryside: 'farmland', farmstead: 'farmland', grove: 'deepwood', frontier: 'dustdusk', savanna: 'goldplain', elements: 'thunderhead', moon: 'lunarscape',
    acropolis: 'sunmarble', temple: 'sunmarble', olympus: 'sunmarble', radiance: 'godrays', shrine: 'toriimist', lotus: 'lotuspond', siren: 'moonlagoon', glade: 'stillglade',
    leaves: 'elvenwood', motes: 'elvenwood', fairyring: 'mooncircle', fishingvillage: 'fogvillage', rivertown: 'riverbend', burgh: 'castlehill', camelot: 'castlehill', kingdoms: 'castlehill',
    lanterntown: 'lanternnight', colony: 'redplanet', chart: 'worldglobe', gears: 'smokestacks', labyrinth: 'stonemaze', keening: 'gravemist', cathedral: 'spirecloud', chapel: 'spirecloud',
    sanctum: 'spirecloud', monastery: 'spirecloud', briarwall: 'thornwall', hearth: 'firelight', reliquary: 'firelight', forge: 'emberforge', stage: 'stagelights', discoball: 'mirrorlight',
    alley: 'backstreet', barricade: 'backstreet', guildstreet: 'backstreet', hall: 'backstreet', windowsill: 'rainwindow', bedroom: 'rainwindow', park: 'greenpark', branch: 'treetop',
    cellar: 'dustbeams', mousehole: 'dustbeams', seasons: 'fourseasons', apothecary: 'herbgarden', boudoir: 'velvetmoon', vault: 'goldvault', burrow: 'underroot', hutch: 'sunmeadow',
    archer: 'goldplain', coopgarden: 'farmland', sunrock: 'dunes'};
  for (const section of Object.values(catalog)) for (const entry of Object.values(section)) if (REDONE[entry?.scene]) entry.scene = REDONE[entry.scene];
  catalog.Fantasy.Wolfkin.scene = 'howl';
}
