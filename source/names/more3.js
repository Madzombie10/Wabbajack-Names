// The big batch of December 2026: new peoples and creatures, wuxia and xianxia heroes, mecha, rockets and the void,
// pet fish and familiars, beaches to graveyards, shops, schools and towers (a section of their own), cafes, breweries
// and casinos, holy and cursed artifacts, books (a section of their own), potions and poisons (a section of their own),
// curses, blessings and enchantments, armies and treaties, languages (a section of their own) and the nations that
// rise after an apocalypse. Loaded after more2.js. Every name is invented; words that would land on a famous book,
// game or film name were left out. Their Fable Forge stories are in source/forge.

// ---------- Peoples and creatures ----------
Object.assign(catalog.Fantasy, {
  Amazonian: {
    female: words('Antiope|Hippolyta|Penthesilea|Melanippe|Orithyia|Otrera|Lysippe|Thalestris|Areto|Aella|Myrina|Klonie|Derinoe|Polemusa|Alkibie|Evandre|Thermodosa|Harmothoe|Iphito|Kleite|Molpadia|Xanthe|Toxaris|Echephyle|Ainippe|Bremusa|Antandre|Okyale'),
    femaleLast: words('of the Spear|of the Golden Belt|Bow-Sister|of the Thermodon|Horse-Breaker|Swift-Arrow|of the Moon Shield|the Unbowed|Lion-Hearted|of the Black Sea Shore|Bronze-Arm|the Far-Rider|Daughter of the Hunt|Storm-Rider|of the Crescent Shield|the Untamed'),
    genders: ['female'], keepGiven: true,
    aliases: 'amazon amazons amazonian warrior women warrior woman hippolyta greek myth',
    scene: 'sunmarble',
    note: 'In Greek myth the Amazons were a nation of warrior women from the river Thermodon, led by queens such as Hippolyta and Penthesilea. Their names were Greek, often about horses (hippos) and battle; the bynames here are invented in that spirit.'
  },
  Barbarian: character(
    'Hrolf|Hrothgar|Ulfar|Borak|Bram|Sven|Varga|Brannoc|Garrick|Torvald|Drogan|Ragnor|Agnar|Haldor|Skarn|Volgar|Orrik|Bjarr|Tarvos|Dunmar|Krag|Ottar',
    'Brenna|Yrsa|Kara|Svala|Thyra|Hilde|Varra|Gunna|Rhoswen|Kessa|Tamsin|Morra|Ingeborg|Sigra|Ylva|Dagna|Hekla|Branwen|Asta|Frea|Runa|Ketta',
    'Iron|Wolf|Bear|Storm|Skull|Frost|Blood|Thunder|Ash|Stone|Raven|Elk|Boar|Ember|Grim|Red',
    'hide|fist|maul|axe|tooth|jaw|hammer|fang|born|mane|heart|claw|brand|tusk',
    'Barbarian names are short and hard, made to be shouted across a battlefield. The family names are war-names earned in the hunt or the fight, an animal or a weapon with something fierce about it.'),
  'Dark Elf': character(
    'Vaelis|Malvren|Velkyn|Nhaurik|Xarvael|Ilmryn|Dhaunor|Ryzzvel|Tazlyn|Orvexis|Sylvarr|Kelvrin|Corrath|Ithrael|Sarvenn|Zhaedor|Rhyvas|Mordaen',
    'Vhaeryn|Malyss|Nathryn|Xullae|Ilythra|Szirra|Ryllae|Talvyss|Zaemyra|Ghylis|Nhessa|Phyrra|Sevrith|Ashvaela|Myrrith|Velessa|Ozrae|Kethryss',
    'Vel|Xor|Mal|Syl|Zhaun|Ilth|Nhal|Rhaz|Oth|Quel|Vrae|Szyn',
    'vaer|thryn|ryss|lenth|zaun|vyr|drael|nath|kyss|thar|vrin|zhal',
    'Dark elves are elves who went down into the deep places of the world: their names keep the elven music, but with sharper, sibilant sounds (z, sz, x, rh). The family names are the noble houses of the underground cities, always spoken with care.'),
  Ghoul: epithets('Gristle|Marrowmaw|Old Gnaw|Pallid Tom|Cryptwick|Sallowjack|Grubb|Mother Scrape|Hollowcheek|Gravelip|Slake|Nettlebone|Ashgut|Widow Crane|Mouldry|Skulk',
    'of the Lych Gate|Who Digs at Midnight|the Hungry Mourner|of the Charnel House|the Grave-Robber|of the Ninth Barrow|Who Waits by the Wall|the Bone-Picker|of the Flooded Crypt|the Grinning|of the Paupers’ Field|Who Smells of Lilies',
    'Ghouls come from the ghūl of Arabic folklore, a desert spirit that lured travellers and haunted graveyards; later tales made them corpse-eaters. These names are the nicknames gravediggers give them.'),
  Gorgon: character(
    'Phorkys|Stheneus|Ladon|Keton|Ophion|Drakon|Ekhidnos|Skylax|Thoas|Nerion',
    'Sthenara|Euryale|Kerkyra|Ophira|Lethaia|Khalkeia|Skiapheia|Erebessa|Lithandra|Thessaly|Drakaina|Petraia|Kerasta|Glaukis|Aspis|Ekhis|Herpyle|Lamprete',
    'Stone|Serpent|Bronze|Coil|Glare|Marble|Venom|Scale',
    'gaze|eye|lock|crown|hiss|fang|brow|hair',
    'The Gorgons of Greek myth were three sisters, Stheno, Euryale and Medusa, with living snakes for hair and a gaze that turned people to stone. Their names are Greek for strength and wide-leaping; these follow that pattern, with stony family names.'),
  Lamia: character(
    'Lamion|Serpentus|Sybaris|Ophis|Ekhion|Libys',
    'Lamysse|Sybarra|Ekhidna|Vaelith|Mormolyke|Ophelys|Sereth|Nagaira|Kythera|Lysimache|Azhara|Serafine|Libyssa|Zethra|Coralith',
    'Golden|Silk|Coil|Sand|Jade|Ruby|Sun|Moon',
    'scale|coil|tail|song|smile|ring|veil|whisper',
    'Lamia was a queen of Libya in Greek myth who became a child-stealing monster; later stories made lamiae half-woman, half-serpent, beautiful above and coiled below. Their names hiss a little, and their family names are their scales.'),
  Nephilim: character(
    'Azazel|Shemyaza|Ohyah|Hahyah|Baraqel|Kokabiel|Tamiel|Ramiel|Zaqiel|Armaros|Sariel|Penemue|Yomiel|Turiel|Asael|Arakiel|Gadreel',
    'Naamah|Ishara|Zerah|Abiela|Ophrah|Shiriel|Adina|Merav|Keziah|Ariela|Tamarel|Nahara|Yaelith|Serafel|Liorah|Elisheva',
    'Star|Sun|Ash|Cedar|Bronze|Silver|Storm|Dawn',
    'fallen|born|watch|wing|crown|light|height|forge',
    'In Genesis and the Book of Enoch, the Nephilim were the giant children of the Watchers, angels who came down to earth. Enoch names Watchers such as Shemyaza, Azazel and Kokabiel; the sons’ names Ohyah and Hahyah come from the Book of Giants. Their family names recall the fall.')
});
Object.assign(catalog.Mythology, {
  Valkyrie: {
    female: words('Brynhild|Sigrun|Hildr|Hrist|Mist|Skeggjold|Skogul|Gondul|Geirskogul|Herfjotur|Randgrid|Reginleif|Svipul|Thrudr|Gunnr|Rota|Skuld|Goll|Geirahod|Hlokk|Svava|Kara|Eir|Olrun|Hervor|Sigrdrifa|Kreppvor|Thogn'),
    femaleLast: words('Spear-Bearer|of the Shield Wall|Chooser of the Slain|Swan-Cloak|Storm-Rider|of the Burning Hall|Raven-Sister|the Sword-Song|Oath-Keeper|of Odin’s Host|Battle-Bright|the Wolf-Rider|of the Grey Mail|Helm-Shining'),
    genders: ['female'], keepGiven: true,
    aliases: 'valkyrie valkyries norse viking choosers of the slain valhalla odin shieldmaiden',
    scene: 'thunderhead',
    note: 'Valkyries, “choosers of the slain”, rode over battlefields for Odin and carried fallen heroes to Valhalla. The given names here are from the Eddas and the old valkyrie lists (Hildr means battle, Mist cloud, Skuld what must be); the bynames are invented.'
  },
  'Loch Monster': epithets('Old Morag|Greymane|the Lady of the Loch|Big Hamish|Nessa|Lochie|the Kelpie of Dunmore|Blackwater Bess|Old Fergus|the Dark Horse|Mhairi|Torvach',
    'of Loch Morrach|Who Rises at Dusk|the Long-Necked|of the Peat-Dark Water|Seen by the Ferryman|of the Drowned Castle|the Shy One|Who Swallowed the Boat|of the Hundred Sightings|the Water-Horse',
    'Scottish lochs are said to hide water-beasts: the kelpie, a water-horse that drags riders under, and lake monsters known by fond nicknames such as Morag. Locals name them like an awkward old neighbour, by place and by habit.')
});
Object.assign(catalog.Hero, {
  Wuxia: {
    male: words('Jinlong|Tianyu|Feng|Yunlong|Chengzhi|Haoran|Jinyu|Shaobo|Zhanpeng|Wenqing|Yifeng|Luohan|Tieshan|Jianguo|Kaiwen|Qingyun|Zhiyuan|Mingxuan'),
    female: words('Yuxin|Lianhua|Mingyue|Ruolan|Shuang|Qiuyue|Hanxue|Feiyan|Xueqin|Meiling|Ziyi|Chunhua|Yanlin|Suyin|Wenjun|Yuerong|Jinhua|Hongxiu'),
    last: words('Li|Wang|Zhang|Chen|Yang|Zhao|Huang|Zhou|Wu|Xu|Sun|Hu|Zhu|Gao|Lin|He|Guo|Ma|Luo|Liang|Song|Zheng|Xie|Han|Tang|Feng|Yu|Dong|Xiao|Cheng|Murong|Ouyang|Shangguan|Situ|Zhuge'),
    familyFirst: true, fixed: true,
    aliases: 'wuxia martial arts martial hero jianghu kung fu swordsman chinese hero xia',
    scene: 'lanternnight',
    note: 'Wuxia (“martial heroes”) are the wandering fighters of Chinese adventure stories, roaming the jianghu, the world of rivers and lakes. Names put the family first; heroes often earn a sobriquet as well, such as Iron Palm or Swallow in the Wind.'
  },
  Xianxia: {
    male: words('Xuanji|Changsheng|Lingyun|Tianxuan|Mobai|Qingxuan|Hanyu|Zhenyuan|Shenxiu|Yuanchen|Taixu|Jingxuan|Xingchen|Yunhe|Wuya|Lingfeng|Xuanming|Jiuyou'),
    female: words('Lingxi|Yaoguang|Xianyue|Bingxin|Qinghan|Yunshang|Ziyan|Hanshuang|Xuelian|Qianyu|Xinyao|Jingyi|Yuehua|Lanxin|Mengyao|Shuangyue|Ruoxi|Huaying'),
    last: words('Lin|Ye|Su|Mu|Bai|Jiang|Qin|Shen|Yun|Ling|Xiao|Chu|Gu|Lu|Ning|Feng|Long|Xuan|Mo|Tian|Murong|Nangong|Dongfang|Ximen|Huangfu|Linghu|Zhongli|Baili'),
    familyFirst: true, fixed: true,
    aliases: 'xianxia cultivation cultivator immortal immortals sect daoist chinese fantasy xian',
    scene: 'lotuspond',
    note: 'Xianxia (“immortal heroes”) are cultivators who train their qi to climb towards immortality. Their names, family first, lean on clouds, stars, jade, frost and the mysterious (xuan); the rarer double family names suit old sect bloodlines.'
  }
});
Object.assign(catalog['Sci Fi'], {
  Mecha: themedTitles({
    model: ['Aegis|Sabre|Titan|Ronin|Seraph|Bastion|Halberd|Garuda|Raijin|Ares|Vanguard|Paladin|Kestrel|Cyclone|Ironclad|Tempest', 'Mk II|Mk III|Zero|Prime|Custom|Type-7|EX|Omega|Alpha|Kai|Rev. 4'],
    serial: ['KR|GX|AX|ZR|TX|HM|BR|LX', '-01|-07|-12|-77|-09|-99|-21|-42', ''],
    heavy: ['Iron|Crimson|Thunder|Steel|Azure|Obsidian|Solar|Grave|Storm|Blue', 'Colossus|Warden|Bulwark|Juggernaut|Knight|Sentinel|Lancer|Reaver|Guardian|Goliath']
  }, 'Mecha are piloted giant robots. Their names sound like military hardware: a model name and a mark, a hull serial (KR-07), or a heavy-sounding title. Invented, with famous series’ designations left out.'),
  Rocket: themedTitles({
    named: ['Aurora|Odyssey|Pioneer|Endeavour|Vanguard|Horizon|Meridian|Halcyon|Zenith|Perseus|Corvus|Kestrel|Talon|Sparrowhawk|Ember|Starling', 'I|II|III|IV|V|VII|IX|Heavy|Light|Block 2'],
    the: ['The', 'Long Leap|Silver Arrow|Red Comet|Last Leap|Bright Lance|Steady Hand|Lucky Penny|Night Swift|Morning Star|Brass Kettle']
  }, 'Rockets are named for heroes, birds and stars, with a number for each version (Aurora IV) or a “Heavy” for the big ones. Crews give the small ones nicknames.'),
  Void: themedTitles({
    reach: ['The Silent|The Starless|The Hollow|The Drowned|The Black|The Unlit|The Endless|The Cold|The Forgotten|The Outer', 'Gulf|Expanse|Deep|Reach|Abyss|Dark|Stretch|Wastes|Sea|Nothing'],
    of: ['The Gulf of|The Long Dark of|The Gap of|The Abyss of|The Rift of', 'Whispers|No Return|Lost Ships|Echoes|Sleeping Stars|Broken Light|Teeth|Ashes']
  }, 'The void is the empty dark between the stars. Pilots name its worst stretches the way sailors once named dangerous waters: by silence, cold and the ships that never came back.')
});
Object.assign(catalog.Pet, {
  Fish: {titles: words('Bubbles|Finn|Goldie|Finnegan|Sushi|Pebble|Splash|Marlowe|Nibbles|Swims-a-Lot|Gill|Bloop|Tangerine|Coral|Zippy|Gulp|Fishy|Neptune|Puddle|Biscuit|Sunny|Ripple|Fishstick|Glimmer|Bubba|Pickles|Doubloon|Kipper|Salty|Rainbow|Squishy|Wiggles|Admiral|Guppy|Sardine|Minnow|Periwinkle')},
  Familiar: {titles: words('Grimalkin|Pyewacket|Sootkin|Mothwing|Nettle|Hob|Inkpot|Tallow|Brimble|Whisker|Corvin|Sable|Hemlock|Quill|Ember|Mugwort|Bramble|Smudge|Noctis|Pip|Cinders|Thistle|Wormwood|Gloam|Jinx|Bartholomew|Hollow|Fennel|Shade|Vervain|Toadflax|Rook|Wick|Sorrel|Pennyroyal')}
});

// ---------- Places ----------
Object.assign(catalog.Place, {
  Beach: themedTitles({
    named: ['Silver|Golden|Coral|Driftwood|Seashell|Moonlit|Pebble|Whitesand|Sunset|Mermaid|Smuggler’s|Turtle|Starfish|Kelp|Lantern|Shipwreck', 'Beach|Sands|Strand|Cove|Shore|Bay'],
    of: ['The Beach of|The Sands of|The Shore of', 'Singing Shells|Lost Anchors|a Thousand Gulls|Black Glass|the Drowned Bell|Sleeping Turtles']
  }, 'Beaches are named for their sand and shells, for what washes up on them, and for the smugglers and sailors who used them.'),
  Cliff: themedTitles({
    named: ['Raven|Gull|Widow’s|Thunder|Chalk|Black|Eagle|Sorrow|Lantern|Giant’s|Storm|Hangman’s|Red|Falcon|Shepherd’s|Lovers’', 'Cliffs|Head|Crag|Bluff|Scar|Edge|Rock|Point|Leap'],
    of: ['The Cliffs of|The Edge of|The Leap of', 'Broken Oaths|Last Light|the Seven Sisters|Weeping Stone|the Falling King|Gulls']
  }, 'Cliffs are named for the birds that nest on them, their colour, and the old stories of who fell, jumped or kept watch there.'),
  Fjord: themedTitles({
    joined: ['Ulf|Ravn|Is|Storm|Djup|Myrk|Kald|Sol|Hval|Orm|Bjorn|Grå|Sval|Ask|Hvit|Draug', 'fjord|vik|sund|fjorden|vågen', ''],
    english: ['The Grey|The Whale|The Long|The Silent|The Frozen|The Serpent|The Raven|The Deep', 'Fjord|Sound|Water|Inlet']
  }, 'Fjords are long sea-lakes cut by glaciers between steep mountains. Their names come from Old Norse: wolf (ulf), raven (ravn), ice (is), deep (djup), whale (hval) and serpent (orm), with -fjord, -vik (bay) or -sund (strait).'),
  'Coral Reef': themedTitles({
    named: ['Rainbow|Sunken|Pearl|Turtle|Angelfish|Sapphire|Lantern|Shark’s|Mermaid’s|Starlight|Sea-Fan|Parrotfish|Velvet|Moonwater|Garden|Jewel', 'Reef|Shoals|Bank|Atoll|Gardens|Shelf|Ridge'],
    the: ['The', 'Living Wall|Painted Deep|Hundred Colours|Coral Cathedral|Drowned Garden|Sleeping Ridge|Glass Shallows|Turtle Nursery']
  }, 'Coral reefs are named for their colours and the creatures that crowd them, and by divers for their best and most dangerous spots.'),
  Wasteland: themedTitles({
    named: ['The Ash|The Salt|The Bone|The Glass|The Rust|The Dust|The Scorched|The Bleached|The Cracked|The Dead|The Howling|The Grey', 'Wastes|Barrens|Flats|Expanse|Desolation|Badlands|Plains|Reach'],
    of: ['The Waste of|The Barrens of|The Desolation of', 'Broken Kings|Sorrow|Silence|the Last Battle|Burnt Bridges|Empty Wells|the Iron Wind']
  }, 'Wastelands are named for what is left on them (ash, salt, glass and bone) or for the disaster that made them.'),
  Jungle: themedTitles({
    named: ['The Emerald|The Green|The Howling|The Jade|The Serpent|The Steaming|The Endless|The Tangled|The Orchid|The Jaguar|The Monkey|The Ancient', 'Jungle|Wilds|Canopy|Tangle|Deep|Rainforest|Green|Thicket'],
    of: ['The Jungle of|The Green Hell of|The Canopy of', 'a Thousand Eyes|Lost Temples|Whispering Vines|the Sleeping God|Red Flowers|Endless Rain']
  }, 'Jungles are named for their colour, their animals, the heat and the temples swallowed by them.'),
  Pond: themedTitles({
    named: ['Duck|Lily|Frog|Willow|Mill|Goose|Dragonfly|Moon|Heron|Wishing|Mossy|Reed|Kingfisher|Toad|Newt|Cherry', 'Pond|Pool|Mere|Tarn|Dew Pond|Puddle'],
    the: ['The', 'Witch’s Pool|Green Eye|Bottomless Pond|Old Mill Pond|Silver Penny|Sleeping Pool|Lady’s Mirror|Frog Parliament']
  }, 'Ponds are small and well loved, named for the ducks, lilies, frogs and mills around them, or for the wishes and stories that ended up at the bottom.'),
  Oasis: themedTitles({
    named: ['Palm|Date|Mirage|Jasmine|Sapphire|Moon|Gazelle|Caravan|Lotus|Golden|Hidden|Falcon', 'Oasis|Spring|Wells|Pool|Garden|Haven'],
    joined: ['Ain|Bir|Wadi|Ras|Umm|Qasr', ' Zahra| Nakhla| Qamar| Ghazal| Sabr| Layla| Amal| Najma', ''],
    of: ['The Oasis of|The Wells of|The Springs of', 'the Seven Palms|Sweet Water|the Last Caravan|Mercy|the Blue Tents|Whispers']
  }, 'Oases are islands of water in the desert, named for palms, wells and rest. The joined names use desert place-words such as ain (spring), bir (well) and wadi (valley).'),
  'Mountain Pass': themedTitles({
    named: ['Eagle|Wolf|Frost|Giant’s|Kings’|Thunder|Raven|Iron|Bone|Widow’s|Pilgrim’s|Cloud|Dragon’s|Smuggler’s|Grey|High', 'Pass|Gap|Notch|Saddle|Col|Gate|Way|Neck'],
    of: ['The Pass of|The Gate of|The High Road of', 'Seven Winds|Lost Armies|the Silent Monk|Sorrow|the Old King|Bells']
  }, 'Mountain passes are the gaps where roads, armies and smugglers cross. They are named for the weather, the beasts, and the battles fought there.'),
  Graveyard: themedTitles({
    named: ['St. Agatha’s|Hollowbrook|Ravenhill|Old Yew|Thornfield|Blackthorn|Weeping Willow|Lantern Hill|Greymoor|Ashgrove|Mourning Dove|Paupers’', 'Graveyard|Cemetery|Churchyard|Burial Ground|Necropolis|Boneyard|Barrows'],
    the: ['The', 'Quiet Acre|Silent Garden|Yew Walk|Hill of Stones|Last Field|Crooked Gate|Sleeping Hill|Lych Gate']
  }, 'Graveyards are named for their saint, their trees (yews, willows), their hill, or kindly euphemisms for the dead: the quiet acre, the sleeping hill.'),
  Harbour: themedTitles({
    named: ['Saltwick|Gullhaven|Anchor|Lantern|King’s|Merchant’s|Kingfisher|Copperport|Storm|Herring|Seal|Ropewalk|Old|Blackwater|Pelican|Driftwood', 'Harbour|Haven|Port|Quay|Bay|Moorings'],
    the: ['The', 'Safe Haven|Old Harbour|Lantern Quay|Crooked Moorings|Fisher’s Rest|Hook and Anchor|Seven Masts|Sailor’s Return']
  }, 'Harbours are named for safety (haven), trade, fish and the lights that guide ships home.'),
  Dock: themedTitles({
    named: ['Ropewalk|Tar|Coal|Salt|Iron|Victoria|Albert|Wharf Street|Herring|Timber|Cannery|Pier 9|East|West|Grain|Ferry', 'Dock|Docks|Wharf|Pier|Landing|Quay|Jetty|Slip'],
    the: ['The', 'Long Wharf|Dry Dock|Old Pier|Rotten Jetty|Fishmarket Steps|Coal Landing|Graving Dock|Smugglers’ Slip']
  }, 'Docks and wharves are working places named for what was unloaded there (coal, salt, timber), the trade that built them, or a monarch who opened them.'),
  Dungeon: themedTitles({
    named: ['The Black|The Deep|The Weeping|The Sunless|The Iron|The Forgotten|The Drowned|The Bone|The Screaming|The Red|The Silent|The Endless', 'Dungeon|Pit|Oubliette|Vaults|Cells|Halls|Depths|Catacombs|Labyrinth'],
    of: ['The Dungeon of|The Pits of|The Vaults of|The Halls of', 'the Mad King|Lost Souls|Chains|the Drowned King|Whispers|Ten Thousand Steps|the Hungry Dark|No Return']
  }, 'Dungeons were the prison cells beneath castles; in adventure stories they became whole underworlds. Their names promise darkness, chains and a long way down.'),
  Castle: themedTitles({
    named: ['Raven|Black|Storm|Eagle|Dragon|Lion|Wolf|Iron|Rose|Thorn|Grey|High|Swan|Stag|Ember', 'holt|keep|guard|crag|watch|wall|spire|mont|moor', ''],
    castle: ['Castle', 'Dunmore|Ravensworth|Ashcombe|Blackmere|Highcliff|Thornbury|Greystone|Wolfhaven|Stormholt|Kingsbridge|Morwick|Falconridge'],
    of: ['The Castle of|The Keep of|The Fortress of', 'Seven Towers|the Winter King|Lost Banners|the Red Queen|a Hundred Bells|the Northern March']
  }, 'Castles take their names from their crags and their beasts (Ravenhold, Wolfkeep), or from the estate they guard, with “Castle” in front, as in Castle Dunmore.'),
  Bridge: themedTitles({
    named: ['Old|King’s|Stone|Iron|Rope|Moon|Devil’s|Pilgrim’s|Troll|Silver|Kissing|Hangman’s|Toll|Weeping|Seven Arch|Chain', 'Bridge|Crossing|Span|Arch|Ford Bridge|Viaduct'],
    of: ['The Bridge of|The Crossing of', 'Sighs|Swords|No Return|the Two Kings|Lanterns|a Thousand Locks|Ravens']
  }, 'Bridges are named for what they are made of, who built or guards them, and the legends of who crossed, kissed or fought there.'),
  Farm: themedTitles({
    named: ['Willow|Apple|Clover|Honeybee|Meadow|Oak|Brook|Barley|Sunflower|Hawthorn|Primrose|Fox|Hilltop|Mill|Elm|Cherry', 'Farm|Farmstead|Acres|Orchard|Fields|Homestead|Croft|Ranch|Holdings|Grange'],
    end: ['Green|Long|Upper|Lower|Old|Little|Windy|Muddy', 'Gables Farm|Lane Farm|Acre|Hollow Farm|Bottom Farm|End Farm']
  }, 'Farms are named for their trees and crops, their brook or hill, and very often for exactly where they are: Upper, Lower, Long or Windy.'),
  Camp: themedTitles({
    named: ['Camp', 'Pinecrest|Bluewater|Eagle Rock|Cedar Hollow|Fox Run|Lakeview|Moose Lodge|Silver Birch|Bear Creek|Sunrise|Thunder Lake|Owl’s Nest'],
    war: ['The Iron|The Red|The Wolf|The Last|The Burning|The Frozen|The King’s|The Rebel', 'Camp|Encampment|Bivouac|Laager|Stockade|Outpost'],
    of: ['The Camp of|The Fires of', 'the Wandering Folk|a Hundred Tents|the Grey Banner|the Exiles|Last Hope']
  }, 'Camps can be summer camps by the lake, army encampments or the tents of wandering folk; summer camps borrow lakes, trees and animals, war camps borrow banners.')
});
if (window.LANDFORMS) window.LANDFORMS.push('Beach', 'Cliff', 'Fjord', 'Coral Reef', 'Wasteland', 'Jungle', 'Pond', 'Oasis', 'Mountain Pass', 'Graveyard', 'Harbour', 'Dock', 'Dungeon', 'Castle', 'Bridge', 'Farm', 'Camp');

// ---------- Shops, schools and towers (a section of their own) ----------
catalog.Building = {
  Blacksmith: themedTitles({
    named: ['The Anvil|The Hammer|The Bellows|The Iron|The Red|The Black|The Hot|The Tempered|The Ringing|The Sparking', 'Forge|Smithy|Hearth|Anvil|Works|Shop'],
    of: ['Hammer &|Anvil &|Iron &|Fire &|Steel &|Tongs &', 'Ember|Anvil|Hammer|Sons|Daughters|Coal|Tongs|Flame']
  }, 'Smithies are named for their tools (the anvil, the hammer, the bellows) and their fire, or for the family that has kept the forge for generations.'),
  Bookstore: themedTitles({
    named: ['The Dog-Eared|The Crooked|The Dusty|The Wandering|The Lantern|The Owl|The Inkwell|The Quiet|The Paper|The Velvet|The Last|The Second-Hand', 'Page|Bookshop|Shelf|Spine|Chapter|Bookcase|Book Nook|Leaf|Quill'],
    of: ['Spines &|Pages &|Ink &|Tea &|Books &|Dust &', 'Tea|Toast|Thistles|Cats|Candles|Crumbs|Spines|Stars']
  }, 'Bookshops love cosy, bookish names: the parts of a book (page, spine, chapter), a lantern or an owl, or two things paired with an ampersand.'),
  Laboratory: themedTitles({
    named: ['Helix|Quantum|Meridian|Halcyon|Northlight|Ironwood|Vector|Prism|Cobalt|Aurora|Orion|Tesla Park', 'Laboratories|Labs|Research Institute|Research Station|Institute|Facility|Lab'],
    site: ['Site|Station|Lab|Bunker|Level|Sector', '7|13|42|Omega|Zero|Delta-9|B|Theta']
  }, 'Laboratories pick names that sound clever (helix, quantum, prism), a star or a hill, or keep themselves secret behind a site number.'),
  Library: themedTitles({
    named: ['The Great|The Royal|The Hidden|The Silent|The Endless|The Sunken|The Lantern|The Moonlit|The Old|The Grand|The Spiral|The Founders’', 'Library|Archive|Athenaeum|Reading Room|Repository|Stacks|Scriptorium'],
    of: ['The Library of|The Archive of|The Athenaeum of', 'Lost Things|Ten Thousand Scrolls|the Last Word|Whispers|the Seven Sages|Forgotten Tongues|Candlelight|the Turning Page']
  }, 'Libraries are named grandly for their patrons, their size and the treasures they keep; an athenaeum is named for Athena, goddess of wisdom.'),
  Lighthouse: themedTitles({
    named: ['Gullrock|Saltmarsh|Widow’s Point|North Head|Storm Point|Beacon Hill|Seal Rock|Lantern Isle|Crow Ness|Black Skerry|Wreckers’ Reef|Mariner’s Rest', 'Lighthouse|Light|Beacon|Lamp|Tower'],
    the: ['The', 'Lonely Light|Last Lamp|Faithful Flame|Keeper’s Eye|Storm Lantern|Northern Star|Guiding Light|Old Watch']
  }, 'Lighthouses take the name of the rock, point or headland they stand on; keepers and sailors give them nicknames for how faithfully they burn.'),
  'Mage Tower': themedTitles({
    named: ['The Azure|The Crimson|The Obsidian|The Ivory|The Silver|The Astral|The Ninth|The Crooked|The Leaning|The Starlit|The Whispering|The Glass', 'Tower|Spire|Sanctum|Pinnacle|Observatory|Needle|Steeple'],
    of: ['The Tower of|The Spire of|The Sanctum of', 'Stars|the Archmage|Seven Winds|the Eternal Flame|Echoes|Mirrors|the Moon|a Thousand Stairs']
  }, 'Wizards’ towers are named for their colour and their stone, the stars they watch, and the magic they keep.'),
  'Magic School': themedTitles({
    named: ['Ravenmoor|Stormhaven|Silverspire|Moonbrook|Thornwood|Brightwater|Emberly|Larkhollow|Hollowmere|Glimmerford|Oakenhurst|Mistvale', 'Academy|College|School of Magic|Conservatory|Institute of the Arcane|Seminary|Collegium'],
    of: ['The Academy of|The College of|The School of', 'Arcane Arts|Wonders|the Seven Circles|Starlight|Spellcraft|Mysteries|the Open Book|Wands and Wisdom']
  }, 'Magic schools take the name of their valley, hill or founder, with Academy or College after it, or the arts they teach after “The School of”. Invented, with famous fictional schools left out.'),
  'Magic Shop': themedTitles({
    named: ['The Curious|The Crooked|The Gilded|The Bottled|The Twisted|The Moonlit|The Sleeping|The Hidden|The Wandering|The Glimmering', 'Cauldron|Wand|Lantern|Emporium|Curio Shop|Trinket|Bazaar|Apothecary|Spellshop'],
    of: ['Hex &|Charms &|Wands &|Moon &|Bones &|Spells &', 'Charms|Candles|Curios|Cauldrons|Sundries|Mischief|Stars|Wonders']
  }, 'Magic shops use cosy, curious names (the bottled, the crooked, the gilded) and pairs of things they sell, joined with an ampersand.'),
  School: themedTitles({
    named: ['Oakfield|Riverside|Hillcrest|St. Mary’s|Westbrook|Kingsley|Elmwood|Meadowbank|Northgate|Ashford|Fairview|Brookside|Greenhill|Lakeside|Woodlands|Highfield', 'Primary School|High School|Academy|Grammar School|Elementary|Middle School|College|School'],
    the: ['The', 'Lantern School|Little Acorns|Village School|Old Schoolhouse|Open Door School|Bright Futures Academy']
  }, 'Schools are named for where they are (a hill, a river, a meadow), for a saint or a founder, with a word that says how old the pupils are.')
};

// ---------- Cafes, breweries and casinos ----------
Object.assign(catalog.Tavern, {
  Cafe: themedTitles({
    named: ['The Copper|The Little|The Cosy|The Sleepy|The Blue|The Daily|The Corner|The Velvet|The Sunny|The Rainy Day|The Lazy|The Honey', 'Kettle|Cup|Bean|Spoon|Teapot|Crumb|Fox|Bee|Saucer|Biscuit|Grind|Pot'],
    of: ['Bean &|Crumbs &|Cups &|Toast &|Sugar &|Steam &', 'Leaf|Crumb|Saucer|Spoon|Jam|Honey|Kettle|Co.']
  }, 'Cafes pick cosy names: a cup, a kettle or a spoon, a warm colour, or two good things joined by an ampersand.'),
  Brewery: themedTitles({
    named: ['Hopwood|Barrel Hill|Old Mill|Stag|Copper Kettle|Black Dog|Three Crows|Iron Gate|Wild Hare|Owl’s Head|Saltmarsh|Red Kite|Greywolf|Hollow Oak|Ferryman’s|Broken Anchor', 'Brewery|Brewing Co.|Brewhouse|Ales|Beer Works|Brew Co.|Malthouse'],
    the: ['The', 'Hop Barn|Mash Tun|Thirsty Monk|Foaming Flagon|Last Barrel|Merry Maltster|Copper Still']
  }, 'Breweries take the name of their town, an old mill or a local animal, with Brewing Co. or Ales after it; hops, barrels and monks are favourites.'),
  Casino: themedTitles({
    named: ['The Golden|The Royal|The Lucky|The Grand|The Diamond|The Silver|The Crimson|The Velvet|The Gilded|The Neon', 'Ace|Dice|Crown|Palace|Lounge|Wheel|Horseshoe|Jackpot|Peacock|Clover|Comet|Coin'],
    place: ['Casino|Club|Palace|Hotel and Casino', ' Lucerne| Monte Rosa| Starlight| Belle Époque| Seven Stars| Riviera| Midas| Eldorado', '']
  }, 'Casinos promise luck and riches: gold, crowns, diamonds, aces and clovers, or the glamour of a Riviera resort.')
});

// ---------- Holy and cursed artifacts ----------
Object.assign(catalog.Artifact, {
  'Holy Artifact': themedTitles({
    named: ['The Radiant|The Blessed|The Sacred|The Holy|The Shining|The Golden|The Martyr’s|The Pilgrim’s|The Saint’s|The Dawn', 'Chalice|Reliquary|Censer|Crown|Lance|Shroud|Bell|Lamp|Circlet|Sceptre|Mantle|Rosary'],
    of: ['The Chalice of|The Lamp of|The Crown of|The Lance of|The Bell of|The Seal of', 'St. Aldhelm|Mercy|Dawn|the First Prayer|the Seven Saints|Holy Light|the Morning Choir|Grace']
  }, 'Holy artifacts are named for their light, the saint who carried them and the grace they are said to give: a chalice, a lamp or a bell, blessed.'),
  'Cursed Artifact': themedTitles({
    named: ['The Tarnished|The Weeping|The Cracked|The Bleeding|The Whispering|The Hungry|The Widow’s|The Traitor’s|The Drowned|The Ashen', 'Mirror|Crown|Locket|Mask|Dagger|Doll|Music Box|Ring|Lantern|Compass|Hand|Idol'],
    of: ['The Mask of|The Ring of|The Mirror of|The Idol of|The Crown of|The Locket of', 'Sorrows|the Damned|Endless Hunger|Seven Deaths|Lost Names|Regret|the Last Heir|Grief']
  }, 'Cursed artifacts are named for the grief they bring: weeping mirrors, hungry crowns and traitors’ daggers, or for the sorrows that follow them.')
});

// ---------- Books (a section of their own) ----------
catalog.Book = {
  Book: themedTitles({
    the: ['The', 'Cartographer’s Apprentice|Last Summer at Wren Hall|Glass Orchard|Bees of Hollow Lane|Lantern Season|Winter Guest|Quiet Hours|Orchard Thief|Map of Small Things|Weather Diary|Clockmaker’s Niece|Borrowed Sky'],
    of: ['A Season of|The Year of|A History of|The Weight of|The Garden of|The Sound of', 'Small Mercies|Lost Letters|Unfinished Things|Kindness|Paper Boats|Falling Stars|Second Chances|Far Islands'],
    simple: ['Before the|After the|Beneath the|Beyond the|Under a|All the', 'Rain|Tide|Harvest|Silence|Lanterns|Wild Moon|Last Train|Orchard']
  }, 'Novel titles promise a feeling more than a plot: a person and a place (The Cartographer’s Apprentice), “a season of” something, or a moment before, after or beneath something.'),
  'Magic Book': themedTitles({
    named: ['The Codex|The Grimoire|The Tome|The Book|The Libram|The Compendium|The Folio|The Scrolls', ' of Endless Stars| of the Ninth Circle| of Binding| of Whispers| of the Arcane Flame| of Hidden Doors| of Seven Seals| of the Moon’s Children| of Shifting Pages| of the Astral Sea', ''],
    adj: ['The Azure|The Gilded|The Silver|The Starbound|The Ever-Burning|The Crystal|The Wandering|The Living', 'Grimoire|Codex|Tome|Libram|Almanac|Spellbook']
  }, 'Spellbooks call themselves a codex, grimoire, tome or libram, “of” the magic inside: binding, stars, hidden doors.'),
  'Holy Book': themedTitles({
    named: ['The Book of|The Gospel of|The Hymns of|The Psalms of|The Sayings of|The Testament of|The Scrolls of|The Sutra of', 'Dawn|the First Light|the Shepherd|Mercy|the Prophet Aldren|the Seven Stars|the Open Hand|the Long Road|Still Waters|the Morning Bell'],
    the: ['The', 'Golden Verses|Lantern Scriptures|Pilgrim’s Psalter|Book of Hours|Silent Teachings|Eternal Word|White Scrolls|Hymnal of the Hearth']
  }, 'Holy books are “the book”, gospel, hymns, sayings or scrolls of a prophet, a virtue or a sacred light. Invented, with the names of real scriptures left out.'),
  'Cursed Book': themedTitles({
    named: ['The Book of|The Codex of|The Tome of|The Pages of|The Diary of|The Ledger of', 'Black Hours|the Drowned|Unspeakable Names|the Last Breath|Hungry Shadows|Broken Seals|Teeth|the Nameless|the Dead Moon|Screams'],
    the: ['The', 'Bleeding Grimoire|Unread Book|Weeping Folio|Skin-Bound Codex|Book Without End|Burnt Library’s Last Book|Whispering Diary|Book That Reads You']
  }, 'Cursed books carry their warning in the title: books of black hours, drowned names and broken seals, or the diary nobody should finish.')
};

// ---------- Potions and poisons (a section of their own) ----------
catalog.Alchemy = {
  Potion: themedTitles({
    named: ['Elixir|Draught|Tonic|Philtre|Brew|Tincture|Essence|Cordial', ' of Swiftness| of Giant’s Strength| of Clear Sight| of Second Wind| of Moonlit Sleep| of Courage| of Water Breathing| of True Speech| of Fading| of Healing| of Featherfall| of Starlight', ''],
    the: ['The', 'Dragon’s Breath Tonic|Thunder Tonic|Bottled Sunrise|Phoenix Tears|Mermaid’s Kiss|Giant’s Draught|Owl-Eye Drops|Golden Remedy']
  }, 'Potions are an elixir, draught, tonic or philtre “of” whatever they do: swiftness, courage, clear sight. Alchemists also give their best a showy name.'),
  Poison: themedTitles({
    named: ['Widow’s|Viper’s|Nightshade|Hemlock|Foxglove|Asp|Wolfsbane|Spider|Toad|Deadman’s|Raven|Ashen', ' Kiss| Tears| Dust| Honey| Wine| Sleep| Draught| Breath| Bite| Bloom| Drops| Venom', ''],
    the: ['The', 'Final Sleep|Quiet Death|Inheritance Powder|Last Supper|Grey Sleep|Silent Cup|Mourning Dew|Long Goodbye']
  }, 'Poisons are named for the plant or creature they come from (hemlock, nightshade, viper), with a deceptively gentle word after it: kiss, tears, honey or sleep. Poisoners have a dark sense of humour.'),
  'Alchemy Ingredient': themedTitles({
    named: ['Dragon|Phoenix|Wyvern|Basilisk|Unicorn|Troll|Mandrake|Moon|Star|Ghost|Salamander|Griffin|Kraken|Wisp|Fairy|Mermaid', ' Scale| Ash| Feather| Root| Tooth| Dust| Ink| Bone| Moss| Pearl| Salt| Tears| Blood| Silk| Eye| Bile', ''],
    plant: ['Moon|Night|Blood|Frost|Silver|Gloom|Witch|Ghost|Ember|Dew', 'cap|thistle|wort|bloom|moss|root|bane|weed|berry|leaf', '']
  }, 'Alchemy ingredients are named plainly for where they came from: a creature and the part that was taken (dragon scale, phoenix ash), or a herb named for when and how it grows.')
};

// ---------- Curses, blessings and enchantments ----------
// Curses already have a page (Pathogen › Magical Curse); these join it as two more themes.
{
  const more = themedTitles({
    witch: ['The Witch’s|The Black|The Withering|The Sleeping|The Endless|The Mirror|The Stone', 'Curse|Hex|Blight|Bane|Doom|Jinx'],
    of: ['The Curse of|The Hex of|The Mark of|The Bane of', 'Endless Sleep|the Seventh Son|Broken Mirrors|the Frog Prince|Forgotten Names|the Wolf Moon|Stone Hearts|Bad Luck|Thirst']
  });
  const curse = catalog.Pathogen.Curse;
  Object.assign(curse.themes, more.themes);
  curse.titles = [...new Set([...curse.titles, ...more.titles])];
  curse.aliases += ' hex hexes jinx malediction cursed';
}
Object.assign(catalog.Spell, {
  Blessing: themedTitles({
    named: ['The Saint’s|The Dawn|The Hearth|The Harvest|The Traveller’s|The Mother’s|The Healer’s|The Sun’s|The Shepherd’s|The Star', 'Blessing|Grace|Boon|Benediction|Favour|Gift|Embrace|Ward'],
    of: ['The Blessing of|The Grace of|The Gift of|The Boon of', 'Safe Roads|Full Granaries|a Long Life|Fair Winds|Quiet Sleep|Many Children|Second Chances|Good Fortune|Healing Hands|Clear Skies']
  }, 'Blessings name what they bring (safe roads, a full harvest, quiet sleep) or the saint, hearth or star that gives them.'),
  Enchantment: themedTitles({
    named: ['Glamour|Charm|Enchantment|Rune|Sigil|Weave|Bewitchment|Ward', ' of Featherweight| of Keen Edges| of Unending Light| of Silent Steps| of the Hidden Pocket| of Returning| of Warmth| of True North| of Unbreaking| of Glimmering', ''],
    the: ['The', 'Lover’s Glamour|Moonsilver Weave|Ever-Sharp Rune|Hearthfire Charm|Feather Sigil|Starlight Ward|Echoing Bell Charm|Wanderer’s Thread']
  }, 'Enchantments are lasting spells laid on a thing: a glamour, charm, rune or sigil “of” what it now does: keeping an edge sharp, a lamp lit, a step silent.')
});

// ---------- Armies and treaties ----------
Object.assign(catalog.Faction, {
  Army: themedTitles({
    named: ['The Iron|The Crimson|The Silver|The Golden|The Northern|The Royal|The Free|The Eternal|The Storm|The Bronze|The Ashen|The Azure', 'Legion|Host|Army|Brigade|Battalion|Vanguard|Cohort|Regiment'],
    of: ['The Army of|The Host of|The Legion of|The Grand Army of', 'the North|the Rising Sun|the Red Banner|the Seven Rivers|the Free Cities|the Iron Crown|the Dawn|Last Hope'],
    number: ['The First|The Third|The Seventh|The Ninth|The Twelfth|The Twentieth', 'Legion|Army|Lancers|Foot|Dragoons|Rangers']
  }, 'Armies are named for colours, metals and banners (the Iron Legion), for the land they defend, or simply by number, as legions and regiments always have been.'),
  Treaty: themedTitles({
    named: ['The Treaty of|The Pact of|The Accord of|The Peace of|The Concord of|The Compact of|The Covenant of|The Truce of', 'Silverbrook|Ravensgate|the Seven Rivers|Ashford|Highmoor|the White Tower|Kingsbridge|Thornwall|the Broken Spear|Midwinter|Saltmere|the Two Crowns'],
    the: ['The', 'Midwinter Accord|Long Peace|River Pact|Iron Concord|Treaty of Lanterns|Grain Compact|Oath of the Bridge|Last Truce']
  }, 'Treaties are almost always named for the place they were signed (the Peace of Ashford), sometimes for the season, or for what was promised.')
});

// ---------- Languages (a section of their own) ----------
catalog.Language = {
  Language: themedTitles({
    old: ['Old|High|Low|Middle|Ancient|Common|Court|Trade|Mountain|River|Sea|Desert', 'Valdric|Aelish|Tharic|Sorrin|Elvaric|Morrish|Kethic|Ondari|Vessic|Lunar|Runic|Imperial'],
    joined: ['Val|Ael|Thar|Sor|Kesh|Ond|Myr|Zhal|Ith|Bren|Quor|Dun', 'ric|ish|ese|ari|ic|ian|ani|en|ol|ith|uun|ese', ''],
    tongue: ['The Tongue of|The Speech of|The Language of', 'Birds|the Old Kings|Stones|the Deep|the Wind|the Dead|Dreams|the Sea Folk']
  }, 'Languages are named for their people with an ending such as -ic, -ish or -ese, and given Old, High or Common for their age and use; fantasy adds “the tongue of” birds, stones or the dead.')
};

// ---------- Nations after the end of the world ----------
catalog.Apocalypse['Post-Apocalyptic Nation'] = themedTitles({
  named: ['The Ash|The Rust|The Salt|The Glass|The Iron|The Free|The Scrap|The Dust|The Bone|The Sunburnt|The Mended|The Walled', 'Republic|Dominion|Confederacy|Kingdom|Commonwealth|Territories|Union|Protectorate|Clans|Reach'],
  new: ['New|Free|Greater|United|Sovereign|Last', ' Cascadia| Avalon| Ozarka| Albion| Appalachia| Haven| Eden| Arcadia| Columbia', ''],
  of: ['The Republic of|The Kingdom of|The Free State of|The Dominion of', 'the Wastes|Clean Water|the Last Road|the Wall|Sunrise|the Bunker|Scrap|the Dam']
}, 'Nations raised from the ruins of the old world are named for what they were built on (ash, rust, scrap), for what they guard (clean water, the dam), or for the old names, made new.');

// ---------- Search words and backgrounds ----------
for (const [section, key, aliases, scene] of [
  ['Fantasy', 'Barbarian', 'barbarian barbarians warrior berserker horde tribe savage raider', 'highpeaks'],
  ['Fantasy', 'Dark Elf', 'dark elf dark elves shadow elf deep elf underground elf', 'glowcave'],
  ['Fantasy', 'Ghoul', 'ghoul ghouls ghul graveyard corpse eater undead', 'gravemist'],
  ['Fantasy', 'Gorgon', 'gorgon gorgons medusa snake hair stone gaze', 'stonemaze'],
  ['Fantasy', 'Lamia', 'lamia lamiae snake woman serpent woman naga', 'dunes'],
  ['Fantasy', 'Nephilim', 'nephilim nephil giants watchers fallen angels enoch half angel', 'godrays'],
  ['Mythology', 'Loch Monster', 'loch monster loch ness nessie lake monster kelpie water horse scottish', 'fjord'],
  ['Sci Fi', 'Mecha', 'mecha mech mechs giant robot robots battle suit', 'neonrain'],
  ['Sci Fi', 'Rocket', 'rocket rockets launch spacecraft booster', 'lunarscape'],
  ['Sci Fi', 'Void', 'void the void empty space deep space abyss darkness', 'voidrift'],
  ['Pet', 'Fish', 'fish goldfish betta aquarium pet fish', 'coral'],
  ['Pet', 'Familiar', 'familiar familiars witch cat witch pet animal companion magic pet', 'witchhut'],
  ['Place', 'Beach', 'beach beaches sand shore seaside bay cove', 'tideline'],
  ['Place', 'Cliff', 'cliff cliffs crag bluff headland precipice', 'crags'],
  ['Place', 'Fjord', 'fjord fjords norway inlet sea loch', 'fjord'],
  ['Place', 'Coral Reef', 'coral reef reefs atoll underwater coral', 'coral'],
  ['Place', 'Wasteland', 'wasteland wastelands badlands barren waste desolation', 'dustdusk'],
  ['Place', 'Jungle', 'jungle jungles rainforest tropical forest', 'deepwood'],
  ['Place', 'Pond', 'pond ponds pool tarn mere', 'lotuspond'],
  ['Place', 'Oasis', 'oasis oases desert spring wells', 'dunes'],
  ['Place', 'Mountain Pass', 'mountain pass passes gap col high road', 'highpeaks'],
  ['Place', 'Graveyard', 'graveyard graveyards cemetery cemeteries churchyard necropolis', 'gravemist'],
  ['Place', 'Harbour', 'harbour harbor harbours port haven', 'fogvillage'],
  ['Place', 'Dock', 'dock docks wharf pier quay jetty', 'tideline'],
  ['Place', 'Dungeon', 'dungeon dungeons prison oubliette catacombs crawl', 'crypt'],
  ['Place', 'Castle', 'castle castles keep fortress stronghold', 'castlehill'],
  ['Place', 'Bridge', 'bridge bridges crossing viaduct', 'riverbend'],
  ['Place', 'Farm', 'farm farms farmstead ranch homestead', 'farmland'],
  ['Place', 'Camp', 'camp camps summer camp campsite encampment war camp', 'firelight'],
  ['Building', 'Blacksmith', 'blacksmith smithy forge smith shop', 'emberforge'],
  ['Building', 'Bookstore', 'bookstore bookshop books shop store', 'rainwindow'],
  ['Building', 'Laboratory', 'laboratory lab labs research science facility', 'smokestacks'],
  ['Building', 'Library', 'library libraries archive athenaeum', 'dustbeams'],
  ['Building', 'Lighthouse', 'lighthouse lighthouses beacon light', 'tideline'],
  ['Building', 'Mage Tower', 'mage tower wizard tower sorcerer tower spire', 'arcane'],
  ['Building', 'Magic School', 'magic school wizard school academy of magic college', 'castlehill'],
  ['Building', 'Magic Shop', 'magic shop wand shop curio shop potion shop', 'witchhut'],
  ['Building', 'School', 'school schools academy high school primary', 'greenpark'],
  ['Tavern', 'Cafe', 'cafe café cafes coffee shop tea room coffeehouse', 'rainwindow'],
  ['Tavern', 'Brewery', 'brewery breweries brewhouse beer ale craft beer', 'firelight'],
  ['Tavern', 'Casino', 'casino casinos gambling poker roulette', 'stagelights'],
  ['Artifact', 'Holy Artifact', 'holy artifact relic sacred blessed artefact', 'godrays'],
  ['Artifact', 'Cursed Artifact', 'cursed artifact cursed item haunted object artefact', 'hellfire'],
  ['Book', 'Book', 'book books novel title novels', 'dustbeams'],
  ['Book', 'Magic Book', 'magic book spellbook grimoire tome codex', 'arcane'],
  ['Book', 'Holy Book', 'holy book scripture sacred text bible', 'spirecloud'],
  ['Book', 'Cursed Book', 'cursed book forbidden book dark tome', 'crypt'],
  ['Alchemy', 'Potion', 'potion potions elixir brew draught', 'herbgarden'],
  ['Alchemy', 'Poison', 'poison poisons toxin venom', 'bogmire'],
  ['Alchemy', 'Alchemy Ingredient', 'alchemy ingredient ingredients reagent component', 'herbgarden'],
  ['Spell', 'Blessing', 'blessing blessings boon benediction', 'godrays'],
  ['Spell', 'Enchantment', 'enchantment enchantments charm glamour rune', 'mooncircle'],
  ['Faction', 'Army', 'army armies legion host military', 'castlehill'],
  ['Faction', 'Treaty', 'treaty treaties pact accord peace', 'contract'],
  ['Language', 'Language', 'language languages tongue conlang dialect', 'runes'],
  ['Apocalypse', 'Post-Apocalyptic Nation', 'post apocalyptic nation wasteland country survivor state', 'dustdusk']
]) Object.assign(catalog[section][key], {aliases, scene});

// ---------- Marks for the new sections (simple filled shapes on a 512 grid) ----------
if (typeof sectionMarks !== 'undefined') Object.assign(sectionMarks, {
  Building: ['M96 448V224L256 96l160 128v224H312V328H200v120z'],
  Book: ['M48 112c72-24 144-16 196 24v312c-52-40-124-48-196-24zM464 112c-72-24-144-16-196 24v312c52-40 124-48 196-24z'],
  Alchemy: ['M208 48h96v32h-16v112l120 208c16 28-4 64-36 64H140c-32 0-52-36-36-64l120-208V80h-16z'],
  Language: ['M96 96h320c22 0 40 18 40 40v176c0 22-18 40-40 40H232l-104 88v-88H96c-22 0-40-18-40-40V136c0-22 18-40 40-40z']
});

{
  // The last categories on the oldest scenes each get one of the newer scenes that fits them.
  const MOVED = {
    Fantasy: {Griffin: 'highpeaks', Elf: 'greentree', 'High Elf': 'elftree', Angel: 'angel', Devil: 'emberforge', Demon: 'caldera', Chimera: 'dragonlair', 'Hell Hound': 'caldera',
      'Dwarven Names': 'runes', Wizard: 'lunarscape', Gargoyle: 'gravemist', Giant: 'dustdusk', Goblin: 'firelight', Harpy: 'spirecloud', Troll: 'thornwall', Wyvern: 'skydragon'},
    Artifact: {'Cursed Artifact': 'gravemist', Dwarven: 'runes', Enchanted: 'faeglade', Alien: 'voidrift'},
    Faction: {Treaty: 'castlehill'},
    City: {Dwarven: 'runes', Alien: 'redplanet'},
    Spell: {Warding: 'thornwall'}, Caster: {Warden: 'dustbeams', Illusionist: 'stagelights'}, Language: {Language: 'worldglobe'},
    Pathogen: {Curse: 'gravemist', Virus: 'neonrain'}, Government: {Magical: 'mooncircle', Star: 'nebula'},
    Building: {'Mage Tower': 'spirecloud'}, Book: {'Magic Book': 'dustbeams'},
    'Sci Fi': {Spacefarer: 'hyperspace', Alien: 'nebula', Starship: 'hyperspace', 'Solar System': 'nebula', 'Black Hole': 'voidrift', Android: 'datagrid', 'Artificial Intelligence': 'datagrid'},
    Place: {Spaceport: 'redplanet', Cliff: 'tideline', Dungeon: 'stonemaze', Harbour: 'dockside', Volcano: 'emberforge', Country: 'cloudshade'},
    Town: {Alien: 'redplanet'}, Monster: {Alien: 'nebula', Mountain: 'fjord', Sky: 'thunderhead'}, Company: {Technology: 'datagrid'},
    Mythology: {'Arthurian Legend': 'camelot', Cyclops: 'crags', 'Loch Monster': 'stillglade', Wendigo: 'deepwood'},
    Hero: {Superhero: 'smokestacks', Villain: 'backstreet', Xianxia: 'toriimist'}
  };
  for (const [section, moves] of Object.entries(MOVED)) for (const [name, scene] of Object.entries(moves)) { const e = catalog[section]?.[name]; if (!e) throw new Error('MOVED: no ' + section + ' > ' + name); e.scene = scene; }
}

// ---------- The Sunstone Folk: an invented jungle people of stepped temples, their cities and their villages ----------
// (World's "Sunstone folk": names from Fantasy > Sunstone Folk, capitals from City > Jungle, villages from Town > Jungle.)
catalog.Fantasy['Sunstone Folk'] = people(
  'Tzalcoc|Yaxtecan|Huitzaman|Ocelan|Cuetlac|Atzcal|Nexoc|Tozcan|Itzmalac|Quilotzin|Mazcuin|Chaxtli|Telcoan|Xantlac|Coyaltec|Ahuetlac|Ixcotal|Yolcan|' +
  'Tzinoc|Ocomac|Huetzal|Pochal|Quetlan|Xicoal|Mixtaltzin|Zotlac|Tecalan|Cizal|Ayoxan|Chiloc|Itzcan|Tlacoxin|Xelocan|Atzolin|Coxcal|Yaxcotzin|Pilotec|' +
  'Tzomal|Huexoc|Nantlac|Oztal|Cualtzin|Ichtac|Xomecan|Tepoxal|Zaltec|Malxoc|Chantec|Etzal|Tlaxomac|Quitlac|Ihuan|Cotzin|Yaxun|Ocotzal|Tzicoc|Xalmic|' +
  'Huacoal|Amoxtec|Itzolac|Cuixan|Tlilac|Zacoal|Ehuan|Chicotl|Ixtzal|Tonxal|Mecal|Olcan|Pantzin|Yoxan|Xopal|Teczin|Huitlac|Cozcal|Amexal|Tizal|Acoltzin|' +
  'Mixan|Chamoc|Tlexic|Quiyan|Ocuxtli|Ayacal|Necoxtli|Tepilan|Zolcan|Caxtlac|Huelac|Iztoc|Matzoc|Xicamal|Tochal|Yacaltzin|Cuezal|Ilcan|Nauxoc|Pazcal|' +
  'Tleyan|Ozomac|Yeztac|Coltzin|Xoctlan|Tzicuan|Ahmal|Quexoc|Tlamac|Uxcal|Chicaxtli|Mazoc|Itzoxal|Nemotzin|Tecuix|Oxtal|Yalotzin|Hueyac|Patzal|Zinacoc|' +
  'Xalan|Calmetzin|Ocualtzin|Coyamac|Acaxtli|Mitzal|Quilmac|Tozal|Xocan|Chiltzin|Iyac|Tecolan|Tzonoc|Huictzal|Emac|Atlaxoc|Yaxpoc',
  'Tzaliya|Yaxili|Ixcalli|Ocelli|Cuetzi|Nexalli|Tozeli|Itzmaya|Quiloya|Mazali|Chaxia|Telxi|Xantli|Coyali|Ahuetzi|Ixcoya|Yolixa|Tzinali|Ocoyel|Huetzi|' +
  'Pochitza|Queli|Xicaya|Mixeli|Zotlali|Tecaxi|Cizali|Ayoxi|Chilitza|Itzaya|Tlacoli|Xeloya|Atzoli|Coxitza|Yaxcalli|Pilxi|Tzomali|Huexi|Nantli|Oztaya|' +
  'Cualya|Ichtaya|Xomeli|Tepoxi|Zalia|Malxi|Chantli|Etzali|Tlaxoya|Quilxi|Ihuali|Cotzi|Yaxuli|Ocotzi|Tzicali|Xalmia|Huacoli|Amoxi|Itzolya|Cuixa|Tlilia|' +
  'Zacoli|Ehuali|Chicoya|Ixtzali|Tonxi|Mecali|Olcaya|Pantzi|Yoxali|Xopali|Huitlali|Cozeli|Amexi|Tizali|Acoli|Mixaya|Chamixa|Tlexia|Quiyali|Itzanoya|Ocuxi|' +
  'Ayacali|Necoxi|Tepili|Zolya|Caxtli|Huelaya|Iztali|Matzi|Xicamali|Tochali|Yacalxi|Cuezali|Ilxi|Nauxi|Pazcali|Tleya|Ozomali|Yezali|Coltzi|Xoctli|Tzicuxa|' +
  'Ahmali|Quexi|Tlamaya|Uxcali|Chicaxi|Mazoya|Itzumi|Nemoxi|Tecuixa|Oxtali|Yalotzi|Hueyali|Patzi|Zinaxa|Xalia|Calmexi|Ocualxi|Coyamali|Acaxi|Mitzali|' +
  'Quilmaya|Tozali|Xocali|Chiltzi|Iyali|Tecoli|Tzonaxi|Huictzi|Emaya|Atlaxi|Yaxpeli',
  'of the Jade Step|Jaguar-Tongue|of the Ninth Stair|Sun-Carver|of the Black Glass|Feather-Cloak|of the Deep Well|Cacao-Keeper|of the Red Terrace|' +
  'Rain-Caller|of the Turquoise Gate|Serpent-Step|of the Hundred Stairs|Macaw-Voice|of the Morning Altar|of the Golden Canopy|Sunstone-Bearer|' +
  'of the Fallen Star|Vine-Walker|of the Long Calendar|Stone-Reader|of the Painted Book|Jade-Hand|of the Eastern Stair|Cloud-Drinker|of the Smoking Hill|' +
  'Copal-Bearer|of the River of Reeds|Quill-Holder|of the Four Winds|of the Ballcourt|Jaguar-Shadow|of the Seventh Sun|Flint-Heart|of the Green Steps|' +
  'Sky-Watcher|of the Waterfall Temple|Monkey-Laugh|of the Sun Throne|Gold-Sandal|of the Moon Pool|Hummingbird-Quick|of the Night Market|Thunder-Drum|' +
  'of the Red Macaw|Maize-Keeper|of the White Causeway|Ash-Painted|of the Twin Pyramids|Bright-Feather|of the Lower Terraces|Fire-Dancer|Ocelcatl|' +
  'Tzaltecatl|Yaxpanoc|Huitzcalco|Cuetlaxco|Atzimal|Nexocal|Itzpanac|Quilmecatl|Chaxotzin|Telpixco|Xantecatl|Coyalco|Ixcuetla|Yolmacan|Tzinapan|Ocomaxtli|' +
  'Huetzicalli|Pochtlan|Mixcalco|Zotlaxtli|Tecalmac|Ayocuitl|Chilcatl|Tlacoxtli|Xelpanoc|Atzocalli|Coxtecatl|Tepoxco|Zaltepan|Malxitlan|Etzacalli|' +
  'Quitlaxco|Ihuacatl|Yaxuncal|Tzicomal|Xalmecatl|Amoxcal|Cuixtepan|Tlilcatl|Zacomal|Chicotlan|Tonxalco|Olcamac|Pantecatl|Xopalco|Tizcalli|Nauxtecatl',
  'The Sunstone Folk are an invented people of the deep jungle who build stepped temples to the sun. A child is given one name, soft or sharp by its sounds (tz, tl, x, ch); -tzin on the end of a name is a mark of respect. The family name is the clan’s: an old clan word such as Ocelcatl or Huitzcalco, or a title the clan earned long ago, such as of the Jade Step or Jaguar-Tongue. The names take their sound from Nahuatl and Maya, but none of them is a real name.',
  {aliases: 'sunstone jungle people jungle folk temple builders stepped temple pyramid rainforest mesoamerican aztec maya inspired', scene: 'deepwood'});
catalog.City.Jungle = themedTitles({
  stepped: ['Tzala|Yaxi|Huitza|Cuetzi|Itzo|Atzi|Nexa|Zotla|Coxi|Mazi|Chaxa|Quilo|Telpa|Xanqui|Tozi|Ocama|Pilo|Ehua|Cuixa|Yame', 'pan|tlan|co|xco|tepec|huac|cal|mal|tzalan|nalco', ''],
  carved: ['Tzal|Ocel|Yax|Huetz|Nex|Xem|Coyal|Zot|Tepox|Itzal|Mazt|Olc|Tlax|Pochit', 'apan|oc|ixco|itlan|alco|ahuac|amal|aya', ''],
  old: ['Itzapan|Tzalmocan|Huexolan|Ocomatlan|Xantepetl|Cuixacalli|Atzcalpan|Nexquetla|Coxitzalan|Mazatepoc|Ixtlamal|Yaxumal|Tzicapan|Ocelhuacan|Quilmaxtla|' +
    'Chaxitepec|Telcomal|Zotlapan|Ayoxtla|Tecalxco|Huetzacoc|Xomitlan|Pochicalco|Ilcamapan|Tlacomal|Ehuatepec|Cozcuixtla|Amextlan|Ocuixco|Yacapantli|' +
    'Tozamalco|Chiloxtla|Zinacomal|Itzcualtepec|Matzapan|Uxtecal|Necoxtlan|Huictepan|Xalmocan|Oztoyac', '', '']
}, 'The temple cities of the Sunstone Folk are named the way real cities of Mexico and Central America were: a root and an ending that means a place, such as -pan (upon), -tlan (beside), -co (in) or -tepec (at the hill). The old names belong to the oldest stepped cities. All of them are invented.');
catalog.Town.Jungle = themedTitles({
  clearing: ['Tzime|Yaxu|Huipa|Ocuxa|Nemi|Coya|Zoli|Tepu|Ixa|Malo|Chilo|Quixa|Xami|Tola|Pazu|Amil', 'tla|co|pan|ya|tzin|loc|nal|chi|xa|mic', ''],
  named: ['Jaguar|Macaw|Monkey|Cacao|Vine|Jade|Feather|Orchid|Rain|Howler|Firefly|Turtle|Hummingbird|Kapok', 'Clearing|Spring|Steps|Ford|Hollow|Mound|Well|Grove|Pool|Terrace|Landing|Shrine']
}, 'Jungle villages are clearings cut from the forest around the temple cities. Some have short invented names in the same sound (-tla, -co, -pan, -tzin), and some are simply named for what is found there: Macaw Spring, Jaguar Steps, Cacao Landing. None is a real place.');
Object.assign(catalog.City.Jungle, {displayName: 'Jungle City', aliases: 'jungle city temple city rainforest city stepped pyramid sunstone mesoamerican aztec maya inspired', scene: 'deepwood'});
Object.assign(catalog.Town.Jungle, {displayName: 'Jungle Village', aliases: 'town towns village villages settlement jungle rainforest clearing tropical sunstone', scene: 'deepwood'});

// ---------- The Cinderblood: an invented people of the volcanic lands and fire islands who tame and ride dragons, their cities and their villages ----------
// (World's "Cinderblood": names from Fantasy > Cinderblood, capitals from City > Volcanic, villages from Town > Volcanic.)
catalog.Fantasy.Cinderblood = people(
  'Isvaran|Thessor|Orvanel|Zethiran|Kyvoran|Savoreth|Corvessan|Ithovran|Ralvesh|Vorasel|Esmorran|Talvesk|Syrovan|Ozmeren|Halvoreth|Nesthoran|Orisseth|' +
  'Belvorran|Quessath|Zarvelin|Seloran|Vostarin|Ezhovan|Kalvessar|Thylvaren|Ulmesh|Iverath|Sorvallin|Mezoran|Evrathan|Ossavir|Yssavor|Cyrvorn|Heskaran|' +
  'Olmirreth|Rusvane|Syvaron|Tovessin|Nyvorath|Ilthesar|Arvessin|Thorvesh|Ilvanor|Kethsaran|Orrivel|Savothan|Zelvoran|Ithessor|Vorrayn|Esthavel|Ulvaren|' +
  'Telvoran|Ozzarin|Hyrrath|Mirvessan|Sathovar|Zevrasul|Ormeth|Kyrresh|Talmirren|Vessoran|Uthravel|Selvarin|Rasthovan|Ithyrran|Novessar|Zarethos|Olvessan|' +
  'Thyrevar|Quorvaran|Esvoryn|Halvessin|Morvethan|Ezrasil|Tavirreth|Sorethan|Yvoran|Ilvessar|Kesthoran|Orvanthis|Vyssaran|Zolvereth|Athravel|Cyrrovan|' +
  'Isthemar|Rhovaran|Rhessil|Rhothan|Thessavrin|Ulrovan|Vashmere|Ozereth|Kalthoran|Ithmarrel|Elvosh|Syrrath|Tarvessil|Voreth|Zethovan|Neshavar|Orrovel|' +
  'Iskavor|Thalvessin|Corthavel|Oszamir|Savrethis|Tyvrass|Hessovar|Ivramel|Zarthellin|Olvaresh|Kestrevar|Ruvessan|Esmavor|Thoravin|Ylvessar|Vossamir|' +
  'Isveth|Arrothan|Selvaresh|Nythoran|Quorvel|Zavirrin|Othessan|Halmiresh|Velkorran|Iravossan|Torvessil|Ezmarrin|Sarvanthel|Thyssoran|Orzavel|Ilmerrath|Kavorreth',
  'Isvira|Orvessa|Zethira|Kyvella|Savrielle|Corvenne|Ithyra|Ralvessa|Vorasha|Esmirelle|Talvisse|Syrova|Ozmerra|Halvessa|Nesthira|Orissande|Belvirra|' +
  'Quessira|Zarvelle|Selvanne|Vostarra|Ezhora|Kalvessa|Thylmira|Ulmisse|Ivessa|Sorvalla|Mezora|Evrathe|Ossavire|Cyrvessa|Heskara|Rusvanne|Syvarel|' +
  'Tovessa|Nyvorra|Ilthenne|Arvessa|Thorvisse|Ilvanne|Kethsara|Orrivelle|Savotha|Ithesse|Vorrisse|Esthavelle|Ulvarre|Telvora|Ozzarine|Hyrrathe|Mirvessa|' +
  'Sathova|Zevrassa|Ormethe|Kyrressa|Talmirra|Vessora|Uthravelle|Selvarine|Rasthova|Ithyrra|Novessa|Zarethe|Olvessa|Thyreva|Quorvella|Esvorra|Halvisse|' +
  'Morvetha|Ezrasille|Tavirre|Soretha|Yvora|Ilvessa|Kesthora|Orvanthe|Vyssara|Zolvere|Athravelle|Cyrrova|Isthemara|Rhovarra|Rhessiel|Rhothene|' +
  'Thessarine|Ulrova|Vashelle|Ozerethe|Kalthora|Ithmarra|Elvosha|Syrrathe|Tarvessa|Vorethe|Zethova|Neshava|Orrovelle|Iskara|Thalvessa|Corthavelle|' +
  'Oszamira|Savrethe|Tyvrassa|Hessova|Ivramelle|Zarthelle|Olvaressa|Kestrielle|Ruvessa|Esmavora|Thoravelle|Ylvessa|Vossamire|Isvethe|Arrothene|' +
  'Selvaressa|Nythora|Zavirre|Othessa|Velkorra|Iravossa|Torvesse|Ezmarre|Sarvanthe|Thyssora|Orzavelle|Ilmerra|Kyvessine|Ulthava|Kavorre|Seravine',
  'Ostravel|Sevrathis|Kyronesh|Zalvothe|Ithmarren|Orvessant|Corvanthe|Halveresh|Eskarrow|Quessaril|Vorzanne|Thalessor|Ossarin|Ilvathe|Nethuras|Sarvoth|' +
  'Tyvaresh|Uzrathel|Belmorrin|Arrovane|Esthiriel|Mirrosk|Zethvane|Ulvarrin|Isthoran|Kyrvalle|Sorrenthal|Vassarik|Olthenne|Rhovessar|Rhyssamar|' +
  'Thovarrin|Ezravane|Ithelsk|Calvessor|Morvasse|Tyrrhavel|Zorvathe|Essivane|Hyrrovan|Orrathis|Velkarran|Quorvessil|Sathmere|Ilmoreth|Vossarine|' +
  'Nysserath|Askavel|Torrasvane|Uthmerran|Kethsavor|Ozrethis|Syvanthor|Ivossane|Thessavor|Cyrvallis|Halmoreth|Errathiel|Ormavane|Zessaroth|' +
  'of the Black Caldera|Ember-Crowned|of the Obsidian Gate|Wing-Sworn|of the Red Vent|Ash-Walker|of the Burning Stair|Scale-Bound|of the Ninefold Peak|' +
  'Smoke-Tongued|of the Glass Shore|Cinder-Eyed|of the Molten Crown|Wyrm-Rider|of the Sunken Forge|Flame-Touched|of the Seven Vents|Basalt-Hand|' +
  'of the Hollow Mountain|Brood-Keeper|of the White Ash|Spark-Singer|of the Eastern Fires|Ember-Hand|of the Long Flight|Egg-Warden|of the Tall Smoke|' +
  'Wing-Shadow|of the Last Eruption|Gold-Scaled|of the Steaming Bay|Sky-Burner|of the Red Glass|Coal-Hearted|of the High Roost|Fire-Speaker|' +
  'of the Old Brood|Heat-Walker|of the Twin Cones|Lava-Tamer',
  'The Cinderblood are an invented people of the volcanic lands and fire islands, proud and very old, who hatch dragons in the warm ash and ride them to war. A child is given one long, flowing name (v, th, s, rh and doubled r are loved); boys’ names often end in -an, -or or -esh, girls’ in -a, -e or -elle. The family name is the house’s: a great house of dragonlords, such as House Ostravel or House Sevrathis, or a title a rider earned long ago, such as of the Black Caldera or Wing-Sworn. None of them is a real name.',
  {aliases: 'cinderblood cinder blood dragon riders dragonriders dragon lords dragonlords dragon tamers fire people volcano people volcanic people ash fire islands', scene: 'skydragon'});
catalog.City.Volcanic = themedTitles({
  high: ['Isva|Thessa|Orva|Zethi|Kyvo|Sarva|Corve|Itho|Ralve|Vosa|Esmo|Talve|Ozre|Halvo|Nestho|Quorve|Zarve|Selo|Ezra|Kalve', 'ryn|thal|vesh|moris|sarra|vane|thos|reth|zan|dell', ''],
  plain: ['Ember|Ashen|Cinder|Obsidian|Basalt|Smoke|Flame|Glass|Pyre|Scorch|Wyrm|Scale', 'hold|roost|hall|ward|fast|court|seat|stair', ''],
  old: ['Ossavarre|Thyrrimor|Isthavel|Zethmoris|Kyrvallon|Ilvathenne|Sarvoreth|Corvemoris|Ithessavar|Ralvanthos|Vosamirre|Esthorrin|Talvessaryn|Ozrathel|' +
    'Halvemoor|Nesthavane|Quorvenell|Zarvessath|Selomirre|Ezravell|Kalvithos|Ulmavarre|Tyvessoran|Rhovamoris|Isvathyr|Mezzaroth|Ossithel|Yssamorre|' +
    'Hyrrovell|Orvassane|Iskarrath|Zolvenreth|Ilmeroth|Sorrathys|Esmavell|Cyrrothal|Vessamire|Arrothenne|Uthravane|Kesthamor', '', '']
}, 'The cities of the Cinderblood stand on the slopes of fire mountains and on the black isles of the burning seas. Most have long names in the old tongue, a root and an ending such as -moris (high seat), -vane (roost) or -thal (hearth); the oldest names belong to the first dragon roosts. Others are plain names for what they are built of or built for: Obsidianhall, Wyrmroost, Ashenseat. All of them are invented.');
catalog.Town.Volcanic = themedTitles({
  small: ['Isvi|Thesse|Orvi|Zeth|Kyva|Sova|Corva|Ithe|Ralvi|Vosse|Esmi|Talvo|Ozzi|Halve|Nethe|Selvi', 'mar|rin|sel|tha|van|lisk|dun|nor|vel|ros', ''],
  named: ['Ash|Cinder|Ember|Obsidian|Basalt|Pumice|Sulphur|Smoke|Steam|Glass|Lava|Scoria|Tephra|Wyrm', 'Slope|Terrace|Spring|Vent|Hollow|Ledge|Landing|Field|Steps|Crossing|Well|Roost']
}, 'Villages on the warm slopes and fire islands grow grapes and grain in the rich black soil, and dig sulphur and obsidian. Some have short names in the Cinderblood tongue (-mar, -sel, -van), and some are simply named for what is found there: Pumice Ledge, Steam Spring, Wyrm Roost. None is a real place.');
Object.assign(catalog.City.Volcanic, {displayName: 'Volcanic City', aliases: 'volcanic city volcano city fire mountain city lava ash obsidian basalt dragon roost cinderblood fire islands', scene: 'caldera'});
Object.assign(catalog.Town.Volcanic, {displayName: 'Volcanic Village', aliases: 'town towns village villages settlement volcanic volcano slope lava ash sulphur fire islands cinderblood', scene: 'caldera'});
// The World's volcanic lands and fire-island chains, and its great frozen wastes (Place > Volcano names one mountain, Place > Glacier one ice field).
catalog.Place.Volcanic = themedTitles({
  named: ['The Smouldering|The Kindled|The Cinder|The Ash-Grey|The Glowing|The Obsidian|The Restless|The Thundering|The Sulphur|The Scorched|The Steaming|The Molten', 'Isles|Islands|Archipelago|Lands|Chain|Cones|Spine|Coast'],
  of: ['The Isles of|The Burning Shores of|The Calderas of', 'Ten Thousand Vents|the Sleeping Wyrm|Red Glass|Black Sand|Endless Smoke|the Molten Crown']
}, 'Volcanic lands and chains of fire islands are named for their smoke, their heat and the black glass and sand they make, and sometimes for the dragons said to sleep under them.');
catalog.Place.Frozen = themedTitles({
  named: ['The White|The Frozen|The Endless|The Silent|The Pale|The Wind-Torn|The Starless|The Bitter|The Blue|The Shrouded|The Sleeping|The Iron-Cold', 'Snowlands|North|South|Frostlands|Winterlands|Kingdom|Lands|Dark'],
  of: ['The Land of|The Kingdom of|The White Desert of', 'Endless Night|the Ice Mothers|White Bears|Frozen Stars|the Sunless Months|the Buried Kings']
}, 'The great frozen lands at the ends of the world are named for their whiteness, their cold and their silence, and for the long dark of their winters.');
Object.assign(catalog.Place.Volcanic, {displayName: 'Volcanic Land', aliases: 'volcanic land volcanic lands volcanic islands fire islands island chain archipelago lava fields ash land landscape geography', scene: 'caldera'});
Object.assign(catalog.Place.Frozen, {displayName: 'Frozen Land', aliases: 'frozen land frozen lands frozen waste ice land icy north polar arctic antarctic snow land landscape geography', scene: 'fjord'});
