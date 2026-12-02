// More creatures, ancient Greece, bands and fantasy plants. Loaded after fiction.js (it uses character, epithets, titles and themedTitles).
const starPick = list => list[Math.floor(Math.random() * list.length)];
// Names from old myth and folklore (Greek, Norse, Irish, Japanese, Arabian and Indian tradition, Shakespeare's fairies) are public domain.
const people = (male, female, last, note, extra = {}) => ({male: male ? words(male) : [], female: words(female), last: words(last), note, ...extra});

// ---------- Fantasy ----------
Object.assign(catalog.Fantasy, {
  Fishfolk: character('Mrglor|Blurgo|Glubbek|Murgal|Grulbo|Flurgo|Brugl|Skurgle|Mlubbo|Gorbl|Plurk|Glorp|Snurgle|Wublo|Burble|Glimbo|Rrglek|Grubbo|Mudgulp|Splorg',
    'Mlurga|Glibba|Blurbi|Grula|Shloopa|Glurgi|Murla|Bubbla|Plinka|Wublet|Glipsa|Mrgla|Splishi|Gurgla|Fluppa|Bloopi|Nibbla|Rrgla',
    'Mud|Reef|Bog|Splash|Gill|Fin|Kelp|Muck|Bubble|Silt|Tide|Pond', 'gurgle|fin|scale|splash|gill|blub|gulp|flop',
    'Small amphibious fishfolk of tide pools and reefs, named in gurgles and bubbles. Their family names come from the muck, kelp and splashes of home.'),
  Gnoll: character('Gnashk|Yarrik|Hruuk|Skagg|Brakki|Ghurk|Yeekar|Snaggrit|Rrakh|Tekkar|Vorrik|Hekkar|Gharl|Krikkit|Yipgar|Shrakk|Gorrash|Hyekk',
    'Yeena|Shrikka|Kekka|Hyssa|Gakka|Rhenna|Shakra|Yipsa|Ghessa|Krissa|Vekka|Hyrra|Skeela|Yarra|Kreesha|Grinna',
    'Bone|Dust|Gut|Spot|Mange|Carrion|Laugh|Red|Scrub|Rot|Grin|Howl', 'gnaw|snout|fang|cackle|paw|hide|ear|maw',
    'Hyena-folk of the dry scrublands, whose names yelp and snarl. Their bynames tell of the pack’s laughter, its scavenging and the spotted hides they are proud of.'),
  Unicorn: titles('Moon|Star|Silver|Pearl|Dawn|Frost|Mist|Snow|Crystal|Glimmer|Dream|Lily|Opal|Sun|Wish|Velvet', 'mane|horn|hoof|whisper|light|song|dancer|gleam|shine|heart', '',
    'Shimmering one-word names for unicorns, built from moonlight, pearls and frost and the mane, horn and hoof they belong to.'),
  Devil: epithets('Malphazar|Vexaroth|Corvinax|Sulkoth|Mordessa|Belphira|Azgarath|Nethrax|Ozruth|Valtheris|Scarzeth|Mammora|Grimsel|Pyrrhox|Xalvadeth|Varrogan|Ixthelia',
    'Notary of the Ninth Circle|Collector of Souls|the Silver-Tongued|Duke of Fine Print|Keeper of the Red Ledger|the Smiling Bargain|Warden of Brimstone Gate|Lord of Broken Oaths|the Patient Creditor|Prince of the Crossroads|Clerk of Damnation|the Honest Liar',
    'Devils, unlike demons, are said to keep their word to the letter. These invented names come with titles of contracts, ledgers and bargains struck at the crossroads.'),
  Fae: character('Oberon|Puck|Fennick|Bramble|Hob|Tamlin|Finvarra|Rue|Larkspur|Corrigan|Gwyn|Sorrel|Wisp|Fernan|Hawthorn|Elder|Pip|Kestrel|Briar',
    'Titania|Mab|Oonagh|Nimue|Peaseblossom|Bryony|Primrose|Elowen|Wren|Saffron|Tansy|Pipistrelle|Clover|Lark|Willa|Snowdrop|Bluebell|Meadowsweet',
    'Dew|Moon|Thistle|Bramble|Moss|Glimmer|Hollow|Foxglove|Starling|Acorn|Mist|Fern', 'wing|dancer|whistle|glen|down|ring|light|drop',
    'Fairy and fae names drawn from Shakespeare’s Oberon, Titania and Puck, the ballad of Tam Lin, Irish fairy royalty such as Oonagh and Finvarra, and the hedgerow flowers fairies are said to keep.'),
  Wraith: epithets('Morvath|Velketh|Grimaud|Nythra|Saelith|Oskorvan|Thessul|Vorna|Lirreth|Mournel|Sythe|Dravenna|Ulmoth|Keshra|Wennick|Corvell',
    'the Hollow Voice|of the Drowned Bell|Who Walks Unseen|the Last Breath|Shade of the Barrow|the Unforgiven|Echo of a Fallen King|of the Grey March|the Cold Hand|Who Waits by the Well|the Unquiet Guest|Mourner of the Moor',
    'A wraith is what lingers when a spirit will not rest. These invented names carry epithets of barrows, bells and cold places where the dead are said to walk.'),
  'Incubus and Succubus': character('Velaric|Damarion|Casimor|Sorvane|Azrien|Morvaine|Thessian|Corvane|Malachar|Severan|Valcian|Dorien|Lucarion|Sablen|Viktorin|Ezrael',
    'Lilitu|Velvessa|Morvianne|Seraphine|Nyxara|Valessa|Calyssia|Lysandra|Mirelle|Zephyrine|Carmessa|Sabrielle|Desira|Vexelle|Amarante|Isobeau|Noctessa',
    'Velvet|Rose|Silk|Ember|Dream|Night|Honey|Crimson|Whisper|Moon|Satin|Midnight', 'kiss|veil|sigh|thorn|lure|charm|vow|song',
    'In medieval lore, incubi and succubi visited sleepers in their dreams. Incubi fill the men’s side and succubi the women’s, with velvet-and-thorn family names.'),
  Elemental: themedTitles({
    fire: ['Ignarok|Pyraxis|Cindrel|Embrael|Solvane|Kalthir|Brazzik|Flarion|Vulcara|Searix', 'the Living Flame|Heart of the Furnace|Born of Cinders|the Unquenched|Lord of Embers|Who Burns Twice', ', '],
    water: ['Aquilon|Marenth|Thalassa|Undrel|Neryth|Brinor|Oceane|Tidrel|Sypheris|Nerivane', 'the Tidecaller|Heart of the Deep|the Drowning Song|Keeper of Currents|Born of Rain|the Endless Wave', ', '],
    earth: ['Terragor|Granitor|Basaltus|Ostrum|Gravellan|Korrum|Lithia|Bouldra|Morrask|Petrain', 'the Unbroken Stone|Heart of the Mountain|the Slow Avalanche|Keeper of Roots|Born of Bedrock|the Grinding Deep', ', '],
    air: ['Zephyrel|Sylphara|Aerolin|Ventara|Cirrus|Galewin|Whistrel|Nimbara|Skyrrin|Tempeste', 'Breath of Storms|the Unseen Gale|Keeper of Clouds|the Howling Sky|Born of Thunderheads|the Whispering Wind', ', '],
    ice: ['Glacira|Frosteth|Rimeveil|Hiemal|Boreon|Kryssa|Algor|Sleetha|Nivalis|Winterrow', 'Heart of Frost|the Silent Snow|Keeper of the Long Night|Born of Glaciers|the Rime Crown|the Biting Cold', ', '],
    storm: ['Voltrix|Fulgora|Tharrok|Arcanth|Skarnis|Zarrek|Brontae|Keraunos|Stormvael|Joltrin', 'the Spark Eternal|Heart of the Storm|Born of Lightning|the Thunderclap|the Living Charge|Who Splits the Sky', ', '],
    magma: ['Magmaron|Obsidrax|Pyroclast|Calderon|Scorrith|Lavrenth|Fumarix|Tephra|Ashgorn|Sulvaren', 'Born of Magma|the Molten Heart|the Smouldering Deep|Keeper of Vents|the Black Glass|Who Walks in Ash', ', ']
  }, 'Elementals are spirits made of the elements themselves. Every name and epithet belongs to one element, fire, water, earth, air, ice, storm or magma, and they only mix within it.'),
  Gargoyle: epithets('Grisholm|Corvax|Basalric|Cragwell|Slateborne|Gorvane|Ravelin|Ashlar|Quoin|Plinth|Corbel|Merlon|Finial|Crocket|Spandrel|Lintel',
    'Watcher of the North Spire|the Rain-Spout|Keeper of the Bell Tower|Who Wakes at Dusk|the Stone Sentinel|Guardian of the Rose Window|the Last to Sleep|the Grinning Spout|Warden of the Belfry|the Moss-Backed',
    'Gargoyles began as carved waterspouts on medieval churches. Many of these names are stonemasons’ words, such as ashlar, quoin and corbel, paired with the posts they guard.'),
  Giant: character('Bergelmir|Hrungnir|Thrym|Gorm|Brannoc|Cormoran|Blunderbore|Gogmagog|Ascapart|Trond|Ulfgar|Hroth|Bolverk|Galligantus|Skrymir|Geirrod|Vasthor',
    'Gerd|Skadi|Angrboda|Gunnlod|Hyrrokkin|Jarnsaxa|Grima|Hulda|Ragna|Thorga|Bestla|Gjalp|Greip|Hrimgerd|Bergdis',
    'Mountain|Stone|Thunder|Cloud|Boulder|Frost|Hill|Oak|Iron|Storm', 'shoulder|stride|fist|crusher|breaker|born|beard|back',
    'Giants loom large in Norse myth and British folklore alike. Hrungnir, Skadi and Cormoran come from those old tales; the bynames measure a giant by the mountains and storms it resembles.')
});
catalog.Fantasy.Fishfolk.aliases = 'murloc murlocs fish frog amphibian';
catalog.Fantasy.Gnoll.aliases = 'knoll gnolls hyena';
catalog.Fantasy.Fae.displayName = 'Fairy and Fae';
catalog.Fantasy.Fae.aliases = 'fairy fairies faerie fey pixie sprite';
catalog.Fantasy.Fae.scene = 'faeglade';
catalog.Fantasy['Incubus and Succubus'].aliases = 'incubi succubi';

// ---------- Mythology ----------
Object.assign(catalog.Mythology, {
  Demigod: {male: words('Alkaios|Theron|Lykos|Kassandros|Damon|Leandros|Pallas|Kyros|Aristaios|Phoibos|Nikandros|Alkeides|Akastos|Thrasos|Kleon|Evandros|Magnar|Ragnvald'),
    female: words('Ione|Kallisto|Thaleia|Eirene|Melina|Lysandra|Danaë|Phaedra|Xanthe|Iolanthe|Atalanta|Penthesilea|Kyrene|Astra|Rhodia|Sigrun|Brynja'),
    maleLast: words('son of Zeus|son of Poseidon|son of Ares|son of Apollo|son of Hermes|son of Hephaestus|son of Helios|son of Thor|son of Odin|son of Tyr|son of Freyr|son of Ra|son of Horus|son of Mars|son of Neptune|son of the Sea|son of Thunder|son of the Sun|son of the Moon'),
    femaleLast: words('daughter of Zeus|daughter of Poseidon|daughter of Athena|daughter of Artemis|daughter of Aphrodite|daughter of Demeter|daughter of Hecate|daughter of Selene|daughter of Freyja|daughter of Frigg|daughter of Isis|daughter of Bastet|daughter of Venus|daughter of Minerva|daughter of the Sea|daughter of Thunder|daughter of the Sun|daughter of the Moon'),
    note: 'Demigods are the children of a god and a mortal, like Herakles and Perseus. Their names follow the old way of naming a hero by a parent, here a god from Greek, Norse, Egyptian or Roman myth.'},
  Centaur: character('Chiron|Pholos|Nessos|Eurytion|Rhoetus|Asbolos|Kallistor|Thessamon|Pelagon|Agrion|Melanor|Xanthos|Dorylas|Hylaios|Amykos|Kyllaros|Petraios|Orneus',
    'Hylonome|Ocyrhoe|Melanippe|Philyra|Euippe|Kallirhoe|Nephele|Ianthe|Leukippe|Arete|Eudora|Chloris',
    'Swift|Star|Storm|Oak|Green|Wind|River|Hill|Moon|Thunder|Bow|Grass', 'hoof|runner|mane|stride|gallop|flank|song',
    'Centaurs of Greek myth were wild hunters and, in Chiron, a wise teacher of heroes. Some names here are mythic centaurs such as Pholos and Hylonome; the bynames fit a life spent running the hills.'),
  Minotaur: character('Asterion|Taurok|Bovrak|Kragoth|Mardok|Brakkus|Tauron|Hornar|Rhaxus|Durak|Kordath|Gorvan|Thulgar|Bullgrim|Maztorr|Hurnak',
    'Taura|Korrha|Taurisa|Mavra|Dagra|Bralla|Asteria|Vorrha|Halmira|Kezra|Torva|Rugga|Hesska',
    'Bronze|Iron|Blood|Stone|Maze|Bull|Red|Great|Black', 'horn|hoof|hide|bellow|charge|mane|brow',
    'The Minotaur of Crete was called Asterion, the starry one. These names give his kind a heavy, horned sound, with bynames from the bronze, blood and stone of the labyrinth.'),
  Cyclops: character('Brontes|Steropes|Arges|Polyphemos|Orbax|Glaukon|Lyktor|Pyrkon|Akmon|Kaminos|Sideros|Chalkon|Monoros',
    'Argeia|Lampetia|Pyrrha|Kyklia|Akmene|Sidera|Photeine|Selas|Orphne|Lychnis',
    'Forge|Anvil|Thunder|Lightning|Ember|Bronze|Iron|Spark|Furnace|Crag', 'eye|hand|hammer|bellow|gaze|smith|brow',
    'In Hesiod the first Cyclopes, Brontes, Steropes and Arges, were smiths who forged Zeus’s thunderbolts; Homer’s Polyphemos was a shepherd. These names keep to the forge, the anvil and that single eye.'),
  Siren: people('', 'Thelxiope|Molpe|Ligeia|Parthenope|Leukosia|Aglaope|Peisinoe|Raidne|Teles|Nerissa|Coralie|Thalassa|Calliandra|Ondine|Maristella|Melusine|Lorelei|Seren|Oceane|Delphine',
    'Coralsong|Pearlvoice|Tidecall|Saltlure|Foamhymn|Wavesong|Reefcall|Drownhymn|Shellvoice|Brinelure|Moontide|Stormsong|Pearlhymn|Foamcall|Tidesong|Reefvoice|Saltsong|Coralhymn',
    'Ancient writers named the sirens Thelxiope, Molpe, Ligeia and Parthenope, names about charm and song; Melusine and Lorelei come from later European legend. The family names are all lures and sea-songs.', {genders: ['female']}),
  Phoenix: epithets('Pyrrhia|Ashveil|Cindris|Solenne|Aurelion|Ignavel|Emberis|Kalanthe|Vermillia|Solaris|Flaress|Aithon|Phaenor|Rubeus|Heliora|Fenghua|Bennu|Simurra',
    'the Undying Ember|Twice-Risen|of the Seventh Pyre|the Dawn Reborn|Ash and Song|Keeper of the Last Flame|the Sun’s Herald|Who Rises at Dusk|of the Thousand Lives|Herald of Rebirth|the Golden Cinder|Born of the Pyre',
    'The phoenix burns and rises again from its ashes, in Greek tales and as the Bennu of Egypt and the fenghuang of China. These names pair fire-bright names with titles of rebirth.'),
  Kitsune: character('Genkuro|Hakuzosu|Akio|Hayato|Kaito|Ren|Shin|Sora|Takeru|Yoru|Kurogane|Hikaru|Kohei|Tsubasa|Kazuki|Haru|Shinobu',
    'Kuzunoha|Tamamo|Akane|Hana|Kaede|Kohaku|Mizuki|Sakura|Tsukiko|Yuzuki|Hotaru|Ayame|Kiri|Yoshino|Chiyo|Midori|Rin|Suzu',
    'Kitsune|Tsuki|Kage|Hoshi|Kiri|Yuki|Hi|Akai|Kin|Gin|Kaze|Yoru', 'bi|mori|kaze|ha|zuka|bayashi',
    'Kitsune are the fox spirits of Japanese folklore, who grow a new tail with each century of age. Kuzunoha and Tamamo are famous foxes of legend; family names here mean things like foxfire, moon forest and shadow wind.'),
  Djinn: people('Zafiran|Qasimar|Kalidar|Rashaan|Tariqan|Marzban|Azhar|Sahrim|Idrimar|Khazir|Jahzar|Barzak|Samrun|Hazim|Faruzan',
    'Azhara|Nuraya|Samirah|Sahirah|Yasmeen|Zumurrud|Shahrazar|Lailani|Parisa|Marjana|Zarina|Nadira|Soraya|Feyrouz|Dunya',
    'of the Brass Lamp|of the Smokeless Fire|of the Seventh Sand|of the Copper Ring|of the Burning Wind|of the Sealed Jar|of the Mirage|of the Thousand Wishes|of the Red Dunes|of the Jade Oasis|of the Hidden Spring|of the Starless Desert',
    'In Arabian lore the djinn are beings of smokeless fire, sometimes bound to rings and lamps as in the Thousand and One Nights. These names borrow the sound of Arabic and Persian, with titles of the lamp, the ring or the desert that holds them.'),
  Naga: character('Takshan|Kaliyan|Manidra|Sarpesh|Varunesh|Hiranyak|Ashvasen|Ravik|Indrajal|Phanidhar|Nagesh|Kundal|Vasuman|Airavan|Dhanvik',
    'Manasi|Ulupira|Sarpika|Vasudha|Ishani|Padmavi|Suvarna|Nilaya|Kadrika|Nagaveni|Phanika|Ratnavali|Uragi|Sunanda|Kalindi',
    'Mani|Swarna|Neela|Padma|Hira|Jala|Ratna|Chandra|Megha', 'phana|kundala|sarpa|vasa|dhara|netra',
    'Nagas are the serpent people of Hindu and Buddhist tradition, guardians of rivers, wells and hidden treasure. These names borrow the sound of Sanskrit; the family names mean things like jewel-hood, blue coil and lotus-bearer.'),
  Banshee: people('', 'Áine|Aoibheann|Bríd|Caoimhe|Clíodhna|Deirdre|Éabha|Fionnuala|Gráinne|Máire|Niamh|Nuala|Órla|Róisín|Sorcha|Úna|Siobhán|Aoibheall|Maeve|Muireann',
    'Mistweep|Moorsong|Greyveil|Ashcry|Hollowshroud|Paleford|Sorrowsong|Keencall|Wailweep|Bogveil|Nightcry|Ravenshroud|Mistcall|Greysong|Keenveil|Sorrowcry|Moorweep|Ashveil',
    'In Irish tradition the bean sí, the woman of the fairy mound, keens to foretell a death in old families. Clíodhna and Aoibheall were banshee queens; the family names here are all mourning and mist.', {genders: ['female']}),
  Kraken: epithets('Hafgufa|Lyngbakr|Skreeth|Vorgulf|Thalassor|Grothmaw|Abyssor|Nykraal|Tidebane|Ulvaroth|Kelgrath|Morrowdeep|Brinegrasp|Scylla|Draumgul',
    'the Deep Hunger|Breaker of Hulls|of the Black Trench|Who Swallows Lighthouses|the Drowned Crown|Terror of the Ninth Sea|the Coiling Dark|of a Hundred Arms|the Ship-Eater|Sleeper Below the Ice|the Tide That Grasps|Doom of Sailors',
    'The kraken comes from Norwegian sailors’ tales; Hafgufa and Lyngbakr are sea monsters from Old Norse sources. Here they sit beside invented names and the epithets a terrified crew might give them.'),
  Dryad: people('', 'Daphne|Myrtle|Hazel|Willow|Linden|Briony|Elmira|Sylva|Fernella|Laurel|Juniper|Aspen|Hamadryas|Karya|Balanis|Melia|Ptelea|Aigeiros|Morea|Syke|Rowan',
    'Oakheart|Ashwhisper|Birchbough|Elmbloom|Willowroot|Yewleaf|Hazelsong|Alderheart|Lindenwhisper|Rowanbough|Mossbloom|Barkroot|Oaksong|Ashleaf|Birchwhisper|Elmheart|Willowsong|Yewbough',
    'Dryads are the tree nymphs of Greek myth; the hamadryads Karya, Balanis, Ptelea and Syke were the walnut, oak, elm and fig. Their family names come from the tree each dryad lives and dies with.', {genders: ['female']})
});
// Given names from real languages and old myth are kept whole by the Fragment Engine.
for (const [section, key] of [['Fantasy', 'Fae'], ['Fantasy', 'Giant'], ['Mythology', 'Demigod'], ['Mythology', 'Centaur'], ['Mythology', 'Cyclops'], ['Mythology', 'Siren'], ['Mythology', 'Kitsune'],
  ['Mythology', 'Djinn'], ['Mythology', 'Naga'], ['Mythology', 'Banshee'], ['Mythology', 'Dryad']]) catalog[section][key].keepGiven = true;
// Eastern dragons: names from Chinese, Japanese, Korean, Vietnamese and other Southeast Asian lore. Many are built the way those
// languages name dragons, a colour, element or direction joined to the word for dragon (long, ryū, ryong), and each carries its meaning.
{
  const named = (word, pairs) => pairs.map(([part, meaning]) => `${word(part)}, ${meaning}`);
  catalog.Mythology['Eastern Dragon'] = {titles: [
    // Chinese: the five dragon kings of the directions, dragons of the elements and of old lore, and the dragon kings of the four seas.
    ...named(p => p + 'long', [['Qing', 'the Azure Dragon of the East'], ['Chi', 'the Red Dragon of the South'], ['Bai', 'the White Dragon of the West'], ['Hei', 'the Black Dragon of the North'],
      ['Huang', 'the Yellow Dragon of the Centre'], ['Jin', 'the Golden Dragon'], ['Yu', 'the Jade Dragon'], ['Shui', 'the Water Dragon'], ['Huo', 'the Fire Dragon'], ['Lei', 'the Thunder Dragon'],
      ['Yun', 'the Cloud Dragon'], ['Feng', 'the Wind Dragon'], ['Tian', 'the Heavenly Dragon'], ['Di', 'the Earth Dragon'], ['Shen', 'the Spirit Dragon'], ['Hai', 'the Sea Dragon'],
      ['Xue', 'the Snow Dragon'], ['Zhu', 'the Torch Dragon'], ['Ying', 'the Winged Dragon'], ['Pan', 'the Coiled Dragon'], ['Jiao', 'the Flood Dragon'], ['Fucang', 'Keeper of Hidden Treasure']]),
    'Ao Guang, Dragon King of the Eastern Sea', 'Ao Qin, Dragon King of the Southern Sea', 'Ao Run, Dragon King of the Western Sea', 'Ao Shun, Dragon King of the Northern Sea', 'Ao Bing, Third Prince of the Eastern Sea',
    ...named(p => 'Ao ' + p, [['Yu', 'Lord of the Rains'], ['Lei', 'Voice of Thunder'], ['Ming', 'Bearer of the Bright Pearl'], ['Lan', 'Rider of the Billows'], ['Xuan', 'of the Dark Deep'],
      ['Chao', 'Master of the Tides'], ['Yun', 'Shepherd of Clouds'], ['Feng', 'Breath of the Wind'], ['Xiao', 'Herald of Dawn'], ['Han', 'of the Cold River']]),
    // Japanese: dragons of colour and element, and the dragon gods and princesses of the old chronicles.
    ...named(p => p + 'ryū', [['Sei', 'the Azure Dragon of the East'], ['Haku', 'the White Dragon'], ['Koku', 'the Black Dragon'], ['Seki', 'the Red Dragon'], ['Kō', 'the Yellow Dragon'],
      ['Kin', 'the Golden Dragon'], ['Gin', 'the Silver Dragon'], ['Sui', 'the Water Dragon'], ['Ka', 'the Fire Dragon'], ['Rai', 'the Thunder Dragon'], ['Un', 'the Cloud Dragon'],
      ['Ten', 'the Heavenly Dragon'], ['Kai', 'the Sea Dragon'], ['Setsu', 'the Snow Dragon'], ['Getsu', 'the Moon Dragon']]),
    'Ryūjin, Dragon God of the Sea', 'Watatsumi, Lord of the Sea', 'Kuraokami, Bringer of Rain and Snow', 'Mizuchi, Spirit of the River', 'Toyotama-hime, Daughter of the Dragon King',
    'Otohime, Princess of the Dragon Palace', 'Zennyo Ryūō, the Rain-Bringing Dragon King', 'Yamata no Orochi, the Eight-Headed Serpent',
    // Korean
    'Cheongnyong, the Blue Dragon of the East', 'Hwangnyong, the Yellow Dragon of the Centre', 'Baengnyong, the White Dragon', 'Heungnyong, the Black Dragon', 'Jeongnyong, the Red Dragon',
    'Geumnyong, the Golden Dragon', 'Biryong, the Flying Dragon', 'Suryong, the Water Dragon', 'Hwaryong, the Fire Dragon', 'Ullyong, the Cloud Dragon', 'Cheollyong, the Heavenly Dragon',
    'Haeryong, the Sea Dragon', 'Banryong, the Coiled Dragon', 'Gyoryong, the Flood Dragon', 'Yongwang, the Dragon King of the Sea', 'Imugi, the Serpent Who Would Be a Dragon', 'Mireu, the Dragon of the Old Tongue',
    // Vietnamese
    'Lạc Long Quân, Dragon Lord of the Lạc', 'Thanh Long, the Azure Dragon', 'Hoàng Long, the Yellow Dragon', 'Bạch Long, the White Dragon', 'Hắc Long, the Black Dragon', 'Xích Long, the Red Dragon',
    'Kim Long, the Golden Dragon', 'Thủy Long, the Water Dragon', 'Hỏa Long, the Fire Dragon', 'Vân Long, the Cloud Dragon', 'Thăng Long, the Ascending Dragon', 'Hạ Long, the Descending Dragon',
    'Cửu Long, the Nine Dragons', 'Long Vương, the Dragon King',
    // Thai, Lao, Khmer, Malay, Indonesian and Philippine serpent-dragons
    'Phaya Nak, Naga King of the Mekong', 'Bakunawa, Who Swallows the Moon', 'Antaboga, the World Serpent', 'Naga Basuki, Guardian of the Earth’s Treasure', 'Sri Gumum, Dragon of the Lake',
    'Laho, the Moon-Eater', 'Naga Padoha, Serpent of the Underworld', 'Neak, the Seven-Headed Serpent'
  ], fixed: true,
  note: 'Eastern dragon names come from Chinese, Japanese, Korean and Southeast Asian mythology, often reflecting elements, directions or specific traits: Qinglong is the azure dragon of the east, Hakuryū the white dragon, and Bakunawa the serpent who swallows the moon.'};
}
catalog.Mythology['Eastern Dragon'].aliases = 'chinese dragon japanese korean vietnamese lung long ryu ryong naga';
catalog.Mythology.Siren.aliases = 'sirens mermaid';
catalog.Mythology.Djinn.aliases = 'djinni genie jinn';
catalog.Mythology.Dryad.aliases = 'dryads nymph tree';

// ---------- Ancient Greece: people and cities ----------
catalog['Real Names']['Ancient Greek'] = people(
  'Sokrates|Perikles|Themistokles|Aristeides|Kleisthenes|Alkibiades|Demosthenes|Xenophon|Thoukydides|Herodotos|Aristophanes|Euripides|Sophokles|Aischylos|Pindaros|Pythagoras|' +
  'Archimedes|Hippokrates|Leonidas|Lysandros|Epameinondas|Pelopidas|Philippos|Alexandros|Ptolemaios|Diogenes|Anaxagoras|Zenon|Kallias|Nikias|Kimon|Miltiades|Solon|Thales|' +
  'Anaximandros|Empedokles|Herakleitos|Demokritos|Theophrastos|Menandros|Polykleitos|Pheidias|Praxiteles|Isokrates|Lysias|Aristoteles|Platon|Eukleides|Eratosthenes|Hipparchos|Strabon|Pausanias',
  'Aspasia|Sappho|Hypatia|Agariste|Kleoboulina|Korinna|Telesilla|Praxilla|Arete|Hipparchia|Theano|Diotima|Gorgo|Kyniska|Elpinike|Phryne|Thais|Lais|Myrtis|Nossis|Anyte|Erinna|' +
  'Olympias|Berenike|Arsinoe|Kleopatra|Thessalonike|Xanthippe|Melissa|Chrysis|Myrrhine|Eurydike|Phila|Laodike|Apama|Archidamia|Agiatis|Aglaonike|Timarete|Hagnodike',
  'of Athens|of Sparta|of Corinth|of Thebes|of Argos|of Miletos|of Samos|of Rhodes|of Syracuse|of Ephesos|of Delphi|of Megara|of Chios|of Lesbos|of Kos|of Knossos|of Halikarnassos|' +
  'of Abdera|of Elea|of Kroton|of Massalia|of Byzantion|of Kyrene|of Smyrna|of Eretria|of Aigina|of Olympia|of Pella|of Mytilene|of Akragas',
  'Ancient Greeks had a single personal name, told apart by a father’s name or a home city: Thales of Miletos, Sappho of Lesbos. These are real names from the Greek world, spelled the Greek way rather than the Latin.',
  {aliases: 'greece hellenic classical antiquity history'});
catalog.City['Ancient Greek'] = themedTitles({
  built: ['Kalli|Nea|Megalo|Helio|Hiero|Theo|Philo|Akro|Chryso|Leuko|Niko|Anti|Dio|Apollo|Hera|Poseido|Thermo|Lyko|Myrto|Aigi', 'polis|pyrgos|limen|potamia|nesos|akte|chora|kome', ''],
  old: ['Athenai|Sparte|Korinthos|Thebai|Argos|Delphoi|Miletos|Ephesos|Syrakousai|Megara|Knossos|Mykenai|Olympia|Eretria|Chalkis|Smyrna|Rhodos|Halikarnassos|Byzantion|Massalia|' +
    'Kyrene|Akragas|Taras|Kroton|Sybaris|Naxos|Paros|Delos|Pylos|Tiryns|Elis|Mantineia|Tegea|Plataiai|Dodona|Pella|Amphipolis|Olynthos|Abdera|Phokaia', '', '']
}, 'A Greek city was a polis, and many names say what a place was: Neapolis, new city; Akropolis, high city. Real ancient cities such as Miletos and Akragas, in their Greek spellings, sit beside new ones built from the same parts.');
catalog.City['Ancient Greek'].displayName = 'Ancient Greek City';
catalog.City['Ancient Greek'].aliases = 'greece greek polis hellenic classical';

// ---------- Bands ----------
catalog.Band = {
  Rock: titles('The Iron|Black|Electric|Thunder|Midnight|Stone|Steel|Wild|Burning|Crimson|Savage|Highway|Neon|Velvet|Rusted|Howling',
    'Wolves|Serpents|Kings|Riders|Engines|Hearts|Rebellion|Jackals|Outlaws|Machine|Revival|Cobras|Prophets|Coyotes', ' ',
    'Rock band names lean on animals, machines and outlaws with a bit of menace, the way the genre has since the 1960s.'),
  Punk: titles('Riot|Rusty|Busted|Angry|Snotty|Toxic|Gutter|Cheap|Static|Broken|Bratty|Spiky|Feral|Sour|Filthy|Rotten',
    'Rats|Pins|Bottles|Youth|Brats|Spit|Noise|Teeth|Crisis|Safety Pins|Dogs|Molotovs|Pigeons|Kids', ' ',
    'Punk band names aim to annoy: cheap, snotty, bratty and loud, with a safety pin through the middle.'),
  Pop: titles('Sugar|Neon|Velvet|Starry|Candy|Glitter|Golden|Cherry|Sunset|Bubblegum|Pastel|Satellite|Honey|Disco|Rose|Lemonade',
    'Hearts|Dreams|Sisters|Kisses|Lights|Avenue|Club|Parade|Daydream|Society|Hotline|Weekend|Riot|Summer', ' ',
    'Pop act names are sweet and shiny: sugar, neon, glitter and a weekend that never ends.'),
  Alternative: titles('Paper|Glass|Hollow|Quiet|Wooden|Silver|Static|Sleepy|Distant|Velvet|Pale|Little|Northern|Cellar|Driftwood|Winter',
    'Lanterns|Coast|Satellites|Echoes|Owls|Orchard|Mountains|Strangers|Radio|Ghosts|Harbour|Moths|Antlers|Tides', ' ',
    'Alternative and indie bands favour quieter, stranger names: paper lanterns, distant coasts and owls in the orchard.')
};
for (const [key, entry] of Object.entries(catalog.Band)) { entry.displayName = key + ' Band'; entry.aliases = 'band bands music group'; }
catalog.Band.Alternative.aliases += ' indie';

// ---------- Fantasy plants ----------
catalog.Plant = {
  Herb: titles('Moon|Dragon|Silver|Ghost|Witch|Frost|Ember|Dream|Wolf|Star|Night|Bitter|Fever|Sleep|Lady|Hollow', 'wort|leaf|bane|sage|root|mint|thyme|weed|balm|seed', '',
    'Old herbals named plants for what they did or looked like: a wort is any herb, and a bane was a poison. These fantasy herbs follow that pattern.'),
  Flower: titles('Starlight|Moon|Ember|Frost|Twilight|Velvet|Dawn|Silver|Blood|Ghost|Whisper|Crystal|Midnight|Fairy|Dragon|Sorrow', 'Lily|Rose|Bloom|Bell|Orchid|Petal|Poppy|Lotus|Blossom|Iris|Violet|Tulip', ' ',
    'Flower names pair a colour, a time of day or a feeling with a familiar bloom, the way many real flowers got their common names.'),
  Tree: titles('Silverbark|Ironwood|Ember|Moon|Star|Weeping|Whispering|Thunder|Ghost|Sky|Elder|Golden|Bleeding|Frostleaf|Dusk|Amber', 'Oak|Willow|Pine|Ash|Birch|Yew|Elm|Cedar|Maple|Aspen|Larch|Cypress', ' ',
    'Fantasy trees named the woodsman’s way: what the bark, leaves or sap look like, and the kind of tree underneath.'),
  Fungus: titles('Glow|Shadow|Ember|Cave|Bone|Moon|Spore|Dream|Velvet|Gloom|Ghost|Blood|Witch|Frost|Toad|Fairy', 'cap|shroom|morel|puff|stool|bell|stalk|truffle|gill|frill', '',
    'Mushroom names describe the cap, the gills or where they grow. Toadstool is old; glowcaps and gloomshrooms are not.'),
  Vine: titles('Thorn|Strangle|Silk|Star|Blood|Whisper|Choke|Serpent|Dusk|Honey|Moon|Snare|Ghost|Rose|Weep|Ember', 'vine|creeper|ivy|tendril|briar|bramble|bind|trail', '',
    'Climbing plants named for how they grab, choke and twine: briars, binds and creepers, the old words for plants that will not let go.')
};
for (const [key, entry] of Object.entries(catalog.Plant)) { entry.displayName = 'Fantasy ' + key; entry.aliases = 'plant plants botany ' + key.toLowerCase(); }
catalog.Plant.Fungus.aliases += ' mushroom mushrooms toadstool';
catalog.Plant.Herb.aliases += ' herbs herbal potion';

// ---------- More pets ----------
// Call names for small and feathered companions. Names of well-known cartoon and film animals are left out.
const pet = (names, note, aliases) => ({titles: words(names), note, aliases});
Object.assign(catalog.Pet, {
  Bird: pet('Kiwi|Mango|Sunny|Peaches|Polly|Skye|Pepper|Echo|Blue|Coco|Papaya|Lemon|Lime|Sunflower|Chirpy|Tweet|Twiggy|Feather|Piper|Robin|Sparrow|Jay|Phoenix|Rico|Tango|Mojito|' +
    'Calypso|Paco|Pablo|Cloud|Breezy|Whistle|Melody|Harmony|Aria|Sonnet|Trill|Warble|Banjo|Ukulele|Maraca|Kazoo|Pistachio|Cashew|Millet|Sesame|Poppy|Marigold|Saffron|Goldie|' +
    'Butterscotch|Caramel|Plume|Quill|Captain|Admiral|Commodore|Bluebell|Indigo|Cobalt|Teal|Jade|Emerald|Ruby|Coral|Opal|Sunbeam|Dandelion|Biscuit|Pickle|Zephyr|Juno|Rumba|Salsa',
    'Pet birds are often named for their colours, their songs and the fruit they love. Polly has been the parrot’s name of choice for centuries.',
    'parrot parrots budgie budgerigar canary cockatiel parakeet lovebird'),
  'Guinea Pig': pet('Peanut|Popcorn|Nibbles|Squeak|Wheek|Pumpkin|Cinnamon|Nutmeg|Toffee|Fudge|Brownie|Cookie|Muffin|Crumpet|Waffle|Pancake|Truffle|Potato|Tater|Spud|Hashbrown|' +
    'Turnip|Parsnip|Carrot|Radish|Clover|Dandelion|Timothy|Teddy|Fluffy|Fuzzball|Pudding|Custard|Marshmallow|Gingersnap|Snickerdoodle|Domino|Patches|Ziggy|Bubbles|Mochi|Dumpling|' +
    'Bao|Noodle|Pickles|Gherkin|Basil|Parsley|Coriander|Barnaby|Bartholomew|Duchess|Duke|Butterbean|Jellybean|Biscuit|Rolo|Bramble|Hazelnut|Cupcake|Sprout|Cabbage|Lettuce|Beetroot',
    'Guinea pigs squeak, or wheek, whenever they hear the fridge open, so their names tend to come from the kitchen. Popcorn is named for the happy jump they do, known as popcorning.',
    'cavy cavies guinea pigs'),
  Rat: pet('Cheddar|Gouda|Brie|Feta|Edam|Stilton|Gruyère|Parmesan|Mozzarella|Camembert|Halloumi|Ricotta|Roquefort|Scrap|Rascal|Rogue|Bandit|Ninja|Shadow|Sneaky|Pepper|Smudge|' +
    'Socks|Domino|Inky|Soot|Cinder|Pixel|Byte|Chip|Widget|Gadget|Gizmo|Sprocket|Rivet|Professor|Doctor|Einstein|Darwin|Newton|Tesla|Edison|Curie|Ada|Socrates|Plato|Nibbler|Twitch|' +
    'Mischief|Ruckus|Havoc|Chaos|Riddle|Puzzle|Marbles|Noodle|Ramen|Udon|Soba|Walnut|Pistachio|Peanut|Biscuit|Scamp|Whiskers|Rummage|Burrow|Rufus|Archie|Mungo',
    'A group of rats is called a mischief. Pet rats are clever and curious, so their names lean on cheeses, famous scientists and a bit of trouble.',
    'rats'),
  Mouse: pet('Pip|Squeak|Nibbles|Button|Thimble|Teacup|Pebble|Crumb|Speck|Tiny|Acorn|Hazel|Clove|Poppy|Daisy|Buttercup|Primrose|Bluebell|Thistle|Willow|Moss|Fern|Brie|Edam|' +
    'Crumpet|Sprinkles|Jellybean|Gumdrop|Smidge|Tad|Tiddly|Whisper|Tumble|Scamper|Skitter|Dash|Zippy|Flicker|Pipsqueak|Squeaker|Milo|Otis|Ollie|Pippa|Tilly|Millie|Lottie|Dot|' +
    'Pixie|Sprite|Mustard|Cocoa|Mocha|Chai|Taffy|Sugar|Honey|Wisp|Bean|Sesame|Poppyseed|Raisin|Currant|Thimbleberry|Nutkin|Bilberry',
    'Mice suit small names: things that would fit in a thimble, from Crumb and Pebble to Buttercup, and Thimble itself.',
    'mice'),
  Bunny: pet('Flopsy|Mopsy|Cottontail|Benjamin|Velveteen|Clover|Buttercup|Daisy|Dandelion|Bluebell|Snowdrop|Primrose|Marigold|Thistle|Honeysuckle|Lavender|Cocoa|Mocha|Caramel|' +
    'Cinnamon|Nutmeg|Ginger|Biscuit|Cookie|Muffin|Cupcake|Marshmallow|Cotton|Fluff|Puff|Snowball|Snowflake|Pebble|Hopper|Hopscotch|Bounce|Boing|Skip|Bun|Binky|Flop|Lop|Nibbles|' +
    'Nugget|Carrot|Parsnip|Radish|Turnip|Lettuce|Kale|Basil|Sage|Barley|Oats|Juniper|Willow|Hazel|Maple|Acorn|Clementine|Peaches|Apricot|Plum|Duchess|Pudding|Bramble|Whiskers',
    'Rabbit names lean soft and floral. Flopsy, Mopsy and Cottontail come from Beatrix Potter’s tales, and Binky is named for the twisting leap a happy rabbit does.',
    'rabbit rabbits bunnies hare'),
  Lizard: pet('Spike|Rex|Ziggy|Iggy|Draco|Drake|Komodo|Basilisk|Dino|Raptor|Rexy|Fang|Scales|Slinky|Sunny|Sunbeam|Basker|Pebble|Boulder|Rocky|Cactus|Sage|Mesquite|Sandy|Dune|' +
    'Mojave|Sahara|Gobi|Kalahari|Atacama|Mesa|Canyon|Chili|Jalapeño|Habanero|Paprika|Cayenne|Taco|Burrito|Nacho|Salsa|Churro|Mango|Kiwi|Pickle|Olive|Moss|Fern|Jade|Emerald|Peridot|' +
    'Jasper|Onyx|Obsidian|Topaz|Amber|Sergeant|Captain|Major|Professor|Godfrey|Bartholomew|Montgomery|Reginald|Cornelius|Lizzie|Ramses|Pharaoh|Sphinx|Cleopatra|Gizmo|Noodle',
    'Lizards often take names from the deserts their kind come from, the gems their scales resemble, or something grand enough to suit that unblinking stare.',
    'gecko geckos iguana bearded dragon reptile reptiles chameleon skink')
});

// ---------- More science fiction ----------
// Famous fictional machines and ships (and their registries) are left out; these are new.
Object.assign(catalog['Sci Fi'], {
  'Artificial Intelligence': themedTitles({
    acronym: ['ARIA|ECHO|NOVA|IRIS|ORIN|VEGA|SAGE|ATLAS|LYRA|MIRA|ADA|THEA|JUNO|VESTA|ZETA|CALLA|OSIRIS|PALLAS', '-1|-4|-7|-9|-12|-X|-Prime|-Omega', ''],
    friendly: ['Juniper|Wren|Sable|Quill|Pax|Halcyon|Indigo|Arden|Solace|Lumen|Cassia|Rook|Tessera|Meridian|Hollis|Marlowe|Beacon|Tilly', '', ''],
    grand: ['Overseer|Archivist|Custodian|Arbiter|Cartographer|Gardener|Warden|Oracle|Steward|Chorus', 'Prime|Ascendant|Eternal|Unbound|Absolute|Core', ' '],
    versioned: ['Atlas|Helix|Cipher|Vector|Tensor|Axiom|Quanta|Logos|Nexus|Sentinel|Parallax|Lattice', 'v1.0|v2.3|v3.1|v4.0|v5.5|v7.2|v9.9', ' ']
  }, 'Artificial minds get names four ways: an acronym with a model number, a friendly name chosen to put people at ease, a grand title for something that runs a whole station, or a product name with its version.'),
  Cyborg: character('Kade|Dex|Ryker|Jax|Cole|Riven|Tarek|Silas|Vance|Corin|Zane|Orin|Bastian|Kai|Maddox|Ezra|Brannock|Talon',
    'Nyx|Vera|Kira|Sloane|Juno|Rhea|Tamsin|Lyra|Echo|Sasha|Ines|Nova|Reya|Petra|Zia|Mara|Odessa|Quinn',
    'Chrome|Steel|Wire|Volt|Iron|Titan|Carbon|Neon|Servo|Cobalt|Alloy|Circuit', 'heart|hand|jaw|spine|sight|arm|frame|core',
    'Part human, part machine: cyborg names pair an ordinary given name with a byname for whatever was rebuilt in metal.'),
  Alien: themedTitles({
    breath: ['Zyx|Qel|Vor|Xan|Thul|Ix|Ool|Shra|Vael|Orr|Kal|Tzo|Phae|Ulu|Nesh|Yth', 'thar|lani|vorr|ix|essa|uun|kesh|ari|zeth|ovo', "'"],
    tone: ['Qor|Vash|Tel|Ser|Mak|Dol|Ren|Ash|Ziv|Kho|Pel|Ura', 'Ta|Vir|Ossa|Kel|Um|Rho|Lin|Esh', '-'],
    song: ['Ooma|Aelu|Ilu|Eeva|Uusa|Oolo|Ylia|Aava|Iiro|Oen', 'nari|vani|lumi|soli|rae|thea|muri|leen', ''],
    click: ['Kz|Tch|Xh|Qk|Zr|Vk', 'arrak|ittik|uuk|ezzt|akkra|orrik', '']
  }, 'Alien names are written in sounds no human mouth was built for, so they reach us with apostrophes, hyphens and doubled letters standing in for breaths, tones and clicks.'),
  Starship: themedTitles({
    navy: ['ISV|UES|CSS|TSV|HCS|FSV|RSV|ESV', 'Indomitable|Resolute|Vigilant|Tenacity|Valiant|Dauntless|Steadfast|Audacity|Fortitude|Perseverance|Clemency|Temperance', ' '],
    poetic: ['Quiet|Distant|Silver|Wandering|Last|Endless|Patient|Burning|Hollow|Morning|Second|Little', 'Horizon|Meridian|Lantern|Tide|Promise|Song|Harbour|Ember|Sparrow|Kestrel|Compass|Lighthouse', ' '],
    mythic: ['Argo|Odyssey|Elysium|Icarus|Daedalus|Persephone|Andromeda|Orpheus|Calypso|Atalanta|Penelope|Ariadne', 'Ascendant|Reach|Venture|Dawn|II|IV|VII|Rising', ' '],
    whimsy: ['Probably Fine|Not My Fault|Ask Me Later|Under New Management|Still Thinking|Reasonable Doubt|Polite Disagreement|Second Opinion|Terms and Conditions|Mind the Gap|Just Passing Through|Exact Change Only|No Refunds|Slightly Used|Running Late|Some Assembly Required', '', '']
  }, 'Starships are named like ships at sea: navy vessels for virtues, merchant ships for hopes and far places, old legends for explorers, and a few that clearly let the crew choose.'),
  'Solar System': themedTitles({
    sun: ['Vessar|Orrin|Calyx|Keth|Ondra|Halvane|Ixion|Pellam|Arcturo|Merren|Solace|Tavros|Ysolde|Coranth|Delvane|Peregrine', 'System|Reach|Expanse|Cluster', ' '],
    home: ['New|Far|Second|Little|Greater|Bright|Lesser|Old', 'Terra|Avalon|Haven|Hope|Albion|Arcadia|Gaia|Sol|Horizon|Elysia', ' '],
    suns: ['Hyperion|Tethys|Helios|Selene|Eos|Nyx|Erebus|Aether|Phoebe|Rhea|Theia|Hemera', 'System|Binary|Trinary', ' ']
  }, 'Star systems in fiction are usually named for their sun, settlers like to name a new home after an old one, and a binary or trinary system has two or three suns.'),
});
// Stars, designated the way astronomers really do it. A fresh batch is made each visit; some are real stars, most are not.
{
  const greek = words('Alpha|Beta|Gamma|Delta|Epsilon|Zeta|Eta|Theta|Iota|Kappa|Lambda|Mu|Nu|Xi|Omicron|Pi|Rho|Sigma|Tau|Upsilon|Phi|Chi|Psi|Omega');
  const constellations = words('Andromedae|Aquarii|Aquilae|Arietis|Aurigae|Boötis|Cancri|Canis Majoris|Canis Minoris|Capricorni|Carinae|Cassiopeiae|Centauri|Cephei|Ceti|Columbae|' +
    'Coronae Borealis|Corvi|Crucis|Cygni|Delphini|Draconis|Eridani|Geminorum|Herculis|Hydrae|Leonis|Leporis|Librae|Lyrae|Monocerotis|Ophiuchi|Orionis|Pegasi|Persei|Phoenicis|' +
    'Piscium|Puppis|Sagittarii|Scorpii|Serpentis|Tauri|Ursae Majoris|Ursae Minoris|Velorum|Virginis|Vulpeculae');
  const n = (min, max) => Math.floor(min + Math.random() * (max - min + 1)), scenePick = list => list[Math.floor(Math.random() * list.length)];
  const pad = (value, size) => String(value).padStart(size, '0');
  const coord = () => `${pad(n(0, 23), 2)}${pad(n(0, 59), 2)}${Math.random() < .5 ? '+' : '−'}${pad(n(0, 89), 2)}${pad(n(0, 59), 2)}`;
  const makers = [
    () => `${starPick(greek)} ${starPick(constellations)}`,                         // Bayer: Tau Ceti
    () => `${n(1, 99)} ${starPick(constellations)}`,                                  // Flamsteed: 61 Cygni
    () => `HD ${n(1000, 299999)}`, () => `HIP ${n(1000, 118999)}`, () => `Gliese ${n(1, 999)}`, () => `GJ ${n(1000, 4999)}`,
    () => `Kepler-${n(1, 1999)}`, () => `K2-${n(1, 399)}`, () => `TOI-${n(100, 6999)}`, () => `LHS ${n(1000, 3999)}`, () => `Ross ${n(1, 999)}`, () => `Wolf ${n(1, 1499)}`,
    () => `TYC ${n(1000, 9999)}-${n(100, 9999)}-1`, () => `2MASS J${coord()}`, () => `WISE J${coord()}`,
    () => `V${n(335, 5999)} ${starPick(constellations)}`, () => `${starPick(['R', 'S', 'T', 'U', 'V', 'W', 'X', 'Y', 'Z', 'RR', 'RT', 'SS'])} ${starPick(constellations)}`  // variable stars
  ];
  const stars = new Set();
  while (stars.size < 900) { const kind = Math.random() < .3 ? 0 : Math.random() < .15 ? 1 : 2 + Math.floor(Math.random() * (makers.length - 2)); stars.add(makers[kind]()); }
  catalog['Sci Fi'].Star = {titles: [...stars], fixed: true,
    note: 'Real stars go by catalogue designations. Bayer gave the brightest a Greek letter and their constellation’s Latin name, as in Tau Ceti; Flamsteed numbered them, as in 61 Cygni; modern surveys give the rest numbers, as in HD 189733 or Kepler-452. Some of these are real stars, most are not.'};
}
catalog['Sci Fi']['Artificial Intelligence'].aliases = 'ai a.i. robot computer machine mind';
catalog['Sci Fi'].Cyborg.aliases = 'cyborgs augmented bionic';
catalog['Sci Fi'].Alien.aliases = 'aliens extraterrestrial xeno';
catalog['Sci Fi'].Starship.aliases = 'spaceship spaceships ship spacecraft vessel';
catalog['Sci Fi']['Solar System'].aliases = 'star system planetary system systems';
catalog['Sci Fi'].Star.aliases = 'stars sun designation catalogue astronomy';
// Their scenes (see scenes.js).
Object.assign(catalog['Sci Fi']['Artificial Intelligence'], {scene: 'data'});
Object.assign(catalog['Sci Fi'].Cyborg, {scene: 'neon'});
for (const key of ['Alien', 'Starship', 'Solar System']) catalog['Sci Fi'][key].scene = 'warp';
catalog['Sci Fi'].Star.scene = 'stars';

// ---------- Towns ----------
// Each kind of town mixes a few naming habits; the Fragment Engine only recombines within a habit.
catalog.Town = {
  Western: themedTitles({
    land: ['Dry|Dead Horse|Rattlesnake|Tumbleweed|Coyote|Silver|Copper|Dust|Lone Pine|Buzzard|Whiskey|Gold|Red Rock|Sundown|Bitter|Broken Spur|Hangman’s|Mule|Cactus|Prospect',
      'Gulch|Creek|Springs|Flats|Gap|Bend|Wells|Junction|Crossing|Ridge|Mesa|Butte|Canyon|Hollow'],
    fort: ['Fort', 'Hollister|McAllister|Redding|Callahan|Dawson|Whitmore|Calloway|Mercer|Haskell|Kincaid|Garrison|Pruitt'],
    founder: ['Hollis|Dawson|Garrett|McCoy|Barlow|Tatum|Corbin|Pruitt|Whitlock|Kincaid|Haskell|Rawlins', 'ville|burg|ton|town', ''],
    hope: ['Last Chance|Good Hope|Fair Play|Bonanza|Eureka|Paradise|Promise|Providence|Fortune|Deliverance|Gilded Spur|Second Chance', '', '']
  }, 'Frontier towns were named for what was there (water, gold, a bend in the creek), for whoever arrived first, or for what settlers hoped to find. Last Chance, Fair Play and Eureka were all real.'),
  Medieval: themedTitles({
    english: ['Ash|Brad|Brom|Chel|Ded|Elm|Gold|Hart|Hen|Lang|Mel|Nor|Ox|Rad|Stan|Thorn|Wal|Whit|Ald|Bur', 'ham|ton|ford|bury|by|thorpe|wick|stead|ley|worth|caster|minster|bridge|field|hurst|combe', ''],
    prefixed: ['Market|Kings|Abbots|Bishops|Great|Little|Long|Nether|Upper|Lower', 'Ashby|Weston|Norton|Stoke|Sutton|Hadley|Barton|Compton|Thornbury|Aldford'],
    french: ['Ville|Castel|Mont|Beau|Roche|Fon|Belle|Grand', 'franche|neuve|fort|lieu|mont|val|rive|bois', ''],
    german: ['Alt|Neu|Ober|Unter|Rot|Wald|Stein|Eisen|Hohen|Marien', 'burg|dorf|stadt|hausen|feld|heim|bach|berg', '']
  }, 'Medieval English towns are built from Old English words: -ham a homestead, -ton a farm, -ford a river crossing, -by a Viking village, -wick a trading place. French and German towns follow the same idea with -ville, -neuve, -burg and -dorf.'),
  Fantasy: themedTitles({
    storied: ['Dragon|Wyrm|Raven|Gloom|Mist|Moon|Star|Thorn|Hollow|Elder|Bramble|Ember|Frost|Wraith|Fey|Willow|Glimmer|Wolf|Toad|Lantern',
      'hollow|reach|vale|fall|watch|haven|mere|keep|crossing|rest|barrow|glen|dale|cairn|spire|well', ''],
    odd: ['The Crooked|The Sleeping|The Drowned|The Weeping|The Golden|The Whispering|The Lantern-Lit|The Upside-Down|The Singing|The Sunken', 'Hamlet|Village|Crossroads|Market|Town|Steeple|Mill|Bridge']
  }, 'Fantasy towns borrow the grammar of real place names and swap in the stuff of stories: dragons, ravens, moonlight and mist, and the odd village that sleeps, sings or sank.'),
  'Sci Fi': themedTitles({
    colony: ['New', 'Shanghai|Lagos|Kyoto|Dublin|Lima|Mumbai|Oslo|Nairobi|Glasgow|Seoul|Quito|Perth|Manila|Cairo|Reykjavik|Montreal'],
    outpost: ['Outpost|Camp|Station|Habitat|Dome|Settlement|Relay|Depot', 'Kappa|Sigma|Theta|Omega|Delta|Echo|Tango|Zulu|7|12|19|42'],
    ground: ['Copper|Red|Dust|Ice|Glass|Rust|Crater|Ridge|Ring|Silo|Helium|Basalt', 'town|ville|port|field|haven|stead|landing|works', ''],
    hope: ['Prosperity|Endeavour|Harmony|Concord|Providence|Liberty|Tranquillity|Resolve|Fortitude|Second Dawn|Firstlight|Waypoint', '', '']
  }, 'Colony towns on far worlds are named after the cities settlers left, for the job they were built to do (Relay 42, Dome Theta), for the ground they stand on, or for what everyone hoped they would become.'),
  Rural: themedTitles({
    crops: ['Barley|Hay|Wheat|Oat|Clover|Hollyhock|Apple|Cherry|Plum|Bramble|Meadow|Mill|Lamb|Goose|Hen|Honey|Turnip|Barn|Cowslip|Linseed',
      'field|cross|ford|bottom|end|green|lea|stead|wick|combe|ton|worth|thorpe', ''],
    english: ['Little|Lower|Upper|Much|Nether|Long|Great|Steeple|Chipping|Kings', 'Snoring|Wallop|Puddleby|Muddleford|Bumpstead|Tidmarsh|Noggin|Bramley|Hinton|Sodbury|Dribble|Wigglesworth'],
    corners: ['Miller’s|Hubbard’s|Tucker’s|Baker’s|Dawes’s|Pickett’s|Shelby’s|Grover’s|Pruitt’s|Wheeler’s', 'Corners|Hollow|Mill|Crossing|Station|Grove']
  }, 'Country villages are named for their crops, mills and livestock. Some English ones sound like jokes but are real, like Great Snoring and Nether Wallop, and many an American crossroads town is just somebody’s corner.'),
  Coastal: themedTitles({
    shore: ['Gull|Herring|Crab|Lobster|Shell|Salt|Brine|Kelp|Cockle|Mussel|Pebble|Sand|Gannet|Puffin|Tern|Driftwood|Seal|Anchor|Net|Oyster',
      'cove|haven|bay|mouth|port|wick|sands|point|head|harbour|ness|strand|quay|hithe', ''],
    cornish: ['Pol|Port|Porth|Pen|Tre|Mor|Lan|Ros', 'wenna|perro|leven|zance|dennis|kerris|gwarra|tallon|craddock|ruan', '']
  }, 'Fishing villages take their names from what comes out of the sea and the shape of the shore: a cove, a ness (headland) or a hithe (landing place). In Cornwall, pol means a pool or harbour, porth a cove and pen a headland.'),
  Mountainous: themedTitles({
    crag: ['Crag|Stone|High|Peak|Cliff|Ridge|Pine|Snow|Eagle|Granite|Frost|Cloud|Summit|Echo|Rock|Glacier', 'fell|pass|top|reach|crest|cairn|scar|gill|thwaite|dale|rise|ledge', ''],
    alpine: ['Ober|Hoch|Berg|Schnee|Alp|Fels|Grat|Tann|Matt|Gletsch', 'alp|berg|egg|horn|wald|matt|stein|tal|joch|bühl', '']
  }, 'Mountain towns are named for the crag, pass or snowline they cling to. In northern England fell, scar and gill mean hill, cliff and ravine, and alpine villages use Swiss-German words: Alp for high pasture, Horn for peak, Joch for pass.')
};
for (const [key, label] of [['Western', 'Western Town'], ['Medieval', 'Medieval Town'], ['Fantasy', 'Fantasy Town'], ['Sci Fi', 'Sci-Fi Town'], ['Rural', 'Rural Village'], ['Coastal', 'Coastal Town'], ['Mountainous', 'Mountain Town']]) {
  catalog.Town[key].displayName = label;
  catalog.Town[key].aliases = 'town towns village villages settlement ' + key.toLowerCase();
}
catalog.Town.Western.aliases += ' wild west cowboy frontier';
catalog.Town['Sci Fi'].aliases += ' colony space future';
catalog.Town.Mountainous.aliases += ' mountain alpine';

// Scenes from scenes2.js.
catalog.Fantasy.Fishfolk.scene = 'reef';
catalog.Mythology.Siren.scene = 'siren';
catalog.Mythology.Dryad.scene = 'grove';
catalog.Mythology['Arthurian Legend'].scene = 'camelot';
