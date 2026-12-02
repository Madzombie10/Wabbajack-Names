// More invented and legendary names.
// Where a name comes from old myth or literature (the Norse Dvergatal, the Ars Goetia, Le Fanu's Carmilla) it is public domain.
// Fantasy peoples also get names in their own tongues: Elvish built from flowing word-roots, Dwarvish from hard runic syllables,
// Orcish from guttural ones. They are new names made the way those invented languages make words, not copies of characters.
function more(group, style, pools) {
  const entry = catalog[group][style];
  for (const [pool, text] of Object.entries(pools)) entry[pool] = [...new Set([...(entry[pool] || []), ...text.split('|')])];
}
function drop(group, style, pool, names) {
  const gone = new Set(names.split('|'));
  catalog[group][style][pool] = catalog[group][style][pool].filter(name => !gone.has(name));
  const profile = blendProfiles.get(catalog[group][style]);
  if (profile && typeof profile[pool] === 'string') profile[pool] = profile[pool].split(' ').filter(seed => !gone.has(seed.replace('/', ''))).join(' ');
}

// ---------- Dwarves ----------
more('Fantasy', 'Dwarven Names', {
  // From the Dvergatal, the roll of dwarves in the Old Norse Völuspá, and other dwarves of Norse myth (Brokk, Eitri, Sindri, Andvari).
  male: 'Nali|Loni|Nar|Nyrad|Regin|Frar|Har|Hornbori|Haugspori|Draupnir|Dolgthrasir|Fjalar|Frosti|Ginnar|Skirfir|Virfir|Vindalf|' +
    'Austri|Vestri|Nordri|Sudri|Andvari|Alviss|Brokk|Eitri|Sindri|Ivaldi|Hepti|Vili|Hanar|Sviur|Aurvang|Iari|' +
    // Mountain-hall names: hard consonants, Norse and Scots sounds.
    'Brodrik|Dolgrin|Fargrim|Gimbrin|Harbrand|Kragnar|Lodrin|Magnar|Ornrik|Rangrim|Torgar|Brannoc|Durgan|Kazrik|Belgar|Thrandor|Bromli|Haldor|' +
    // In Dwarvish: runic syllables (kibil silver, zigil grey, baraz red, gabil great, bund head, felak hewing, tharg beard).
    'Azbaraz|Gabilbund|Kibilnâr|Zigilthar|Tharkzir|Barazgun|Nalgabil|Felakzir|Uzbadkhel|Khelzigil|Azgunbar|Kharzûl|Tarbund|Zirgamal|Narbaz|' +
    'Bundûr|Gamilzar|Kheldûr|Uzgarak|Zirbund',
  female: 'Asdis|Bardis|Brunvor|Dagrun|Dolga|Durna|Embrin|Fenna|Fjola|Gerdrun|Gimla|Hekla|Hlif|Ingrun|Ivra|Kaldra|Kolfinna|Malgrid|Morgra|' +
    'Nordis|Norra|Ragna|Skalda|Thrunna|Ulda|Ulfhild|Vorna|Brisa|Dwalda|Grimhild|Hildur|Thyra|' +
    'Zigilda|Kibilna|Barazûn|Nalgûna|Felaka|Tharzûn|Gabilda|Uzbâna|Kheldra|Narbaza|Azbara|Zirgûn',
  last: 'Stoutarm|Barrelbrow|Coalbeard|Deepdelver|Flintheart|Gravelgut|Hammerhand|Ironbelly|Kegsworth|Thunderhelm|Rockbottom|Silverthread|' +
    'Anvilborn|Forgeheart|Orebreaker|Steelbraid|Copperkettle|Boulderbrow|Reginsson|Brokksson|Sindrisson|Eitrisson|' +
    'Kibil-Gund|Zigil-Thar|Baraz-Bund|Gabil-Nâl|Felak-Zir'
});
// Names that point straight at well-known books and games.
drop('Fantasy', 'Dwarven Names', 'male', 'Thrain');

// ---------- Elves ----------
// Woodland elves, in Elvish: names from flowing word-roots (gil star, las leaf, nim white, loth flower, mir jewel, eryn forest, sîr river).
more('Fantasy', 'Elf', {
  male: 'Aranor|Belthil|Calendir|Edhelion|Faelas|Galdir|Haldorin|Ithilas|Lothmir|Nimlas|Rhovan|Sarnion|Talathil|Thalion|Elerion|Nendil|' +
    'Tavaron|Fennor|Ruindor|Gilvarin|Lasgaron|Mirthalas|Ilthalas|Kaelor|Shalandris|Varethos|Morandris|Aldrannis|Ferolan|Dorlindë|' +
    'Lasdir|Malthir|Ornedir|Rossion|Sirvorn|Faendir|Glinthal|Erynion|Nimrion|Talagdir|Gwaithion|Lômbor|Hîrlas|Mallothion|Galathir|Sîrandil|Ornthal',
  female: 'Alphiel|Belwen|Calenwen|Celebrel|Edhelwen|Faenil|Gwirith|Ithilwen|Laerwen|Lothiel|Mirwen|Nimriel|Rhosiel|Sarniel|Tinuwen|' +
    'Elewen|Anoriel|Haldiel|Faeriel|Lasriel|Shalara|Ilyndra|Tyrissa|Myrandel|Selanna|Ashlandra|Navaria|Elithra|Lindoriel|Gilwen|' +
    'Lasiel|Malwen|Ornieth|Rossiel|Sîrwen|Faeniel|Glinneth|Erynwen|Nimeth|Lômiel|Gwaithiel|Mírieth|Ruineth|Talithil|Aearwen|Hîthiel',
  last: 'Leafwhisper|Silverbough|Dawnthistle|Thornweave|Mossgleam|Fernwhisper|Brightbrook|Willowshade|Sunpetal|Nightsong|Starbloom|' +
    'Greenleaf|Moonbrook|Dewdancer|Oakensong|Wildrose|Hollowglen|Rainleaf|Swiftbrook|Erynlas|Sîrlinn|Lothglas|Nimloss'
});
// High elves, in High Elvish: longer, courtly names (anar sun, isil moon, elen star, ilma starlight, alda tree, tinwë spark),
// alongside apostrophe names and the long-vowelled names of island elves.
more('Fantasy', 'High Elf', {
  male: 'Calimon|Elendar|Faelindor|Lindorion|Menelvar|Ingoldar|Aracandil|Elemmir|Ondravar|Orandil|Elenmar|Taarelmo|' +
    'Ael\'thandor|Vel\'dorin|Sil\'aran|Thal\'serin|Val\'tharion|Ithar\'quel|Lor\'anthis|Vael\'varis|' +
    'Ilmarion|Anarwë|Calantir|Isilmon|Lótemir|Nárindo|Tinwëmir|Elenthor|Arcalimo|Ilmendur|Anarcalmo|Alcarindo|Aldamir|Isilthor',
  female: 'Faniel|Lirimë|Menelwen|Tarinwë|Vanimelda|Aracaniel|Ondaria|Orendil|Celemir|' +
    'Lir\'anna|Vel\'essa|Syl\'thara|Ael\'wyn|Ithri\'el|Sun\'aria|Vael\'issa|Thal\'enna|' +
    'Ilmiel|Anarwen|Lótiwen|Tinwiel|Calimírë|Anarindë|Alcarissë|Nárwen|Isilindë|Elenquessë|Aldariel|Ilmarindë',
  last: 'Dawnflame|Sunweaver|Brightwing|Goldspire|Phoenixheart|Lightblade|Starsong|Sunspire|Dawnstrider|Goldenbough|Silverlance|' +
    'Moonspire|Brightvale|Daybloom|Sunlance|Starvale|Anarion|Isilmaril|Elentári|Calaquen'
});
drop('Fantasy', 'High Elf', 'female', 'Elenwe');
drop('Fantasy', 'High Elf', 'male', 'Aerendil');

// ---------- Others of the old stories ----------
more('Fantasy', 'Orc', {
  // Apostrophe war-names, and names in Orcish: guttural syllables (ghâsh fire, búrz dark, durb rule, krimp bind, skai scorn, lug tower).
  male: 'Azgrak|Dragmar|Gor\'mak|Krogath|Lurgash|Mauhzag|Narzug|Rakgul|Skarrok|Thokmar|Ugrash|Vorgak|Zugrath|Gar\'thok|Mok\'dar|Ruk\'tar|' +
    'Zar\'gul|Bolgrim|Grashnak|Hurgrom|Lugdak|Ozgul|Shakgar|Throgg|Dur\'zog|' +
    'Ghâshbur|Durbagh|Gimbrak|Thrakul|Krimpaz|Pushdag|Skaigor|Lugbash|Golgrak|Sharkûl|Olgath|Búrzag|Ishgrob|Ashnak|Gharzûk|Lûgnakh|Muzgrod|Ukhbar',
  female: 'Agra|Bashka|Dura|Ghora|Kurla|Mogra|Rasha|Shakra|Ugra|Vashka|Zura|Throkka|Azka|Lagra|Mor\'gra|Zug\'ra|Rogga|' +
    'Ghâsha|Durbka|Krimpa|Skaiga|Lugra|Búrzka|Ishna|Ashka|Gharza|Muzgra',
  last: 'Skullsplitter|Bonegnasher|Stormtusk|Rockgrinder|Ashmaw|Bloodtusk|Ironjaw|Warfist|Gutripper|Stonejaw|Wolfbane|Blackfang|' +
    'Cragcleaver|Doomhowl|Fireclaw|Thunderhoof|Bladefang|Ghâsh-Durb|Búrz-Lug|Krimp-Skai'
});
more('Fantasy', 'Goblin', {
  // Tinkering goblins with workshop surnames.
  male: 'Zapnozzle|Grizzlecog|Sprocket|Nixwiggle|Gizzik|Razzle|Snikket|Fizzwick|Blotto|Krikket|Dribble|Pockle|Squiggs|Wrenk|Zib',
  female: 'Fizzy|Nettle|Sprinkla|Tazzi|Wizzle|Pipsa|Kribble|Glitzi|Mozzy|Zinny|Tikka|Brizzle|Snippa|Gizzy|Pockla',
  last: 'Coggrinder|Gearspark|Sparkfuse|Fizzbang|Wrenchwhistle|Rustbolt|Copperpocket|Boltwhistle|Gadgetwick|Sprocketeer|Tinkerbottom|' +
    'Fusewhisker|Gearwobble|Cogswaddle|Blastcap'
});
more('Fantasy', 'Vampire', {
  // From classic vampire fiction now in the public domain: Le Fanu's Carmilla and Mircalla Karnstein, Polidori's Lord Ruthven,
  // Varney the Vampire, Gautier's Clarimonde, Count Orlok, and the real Báthory and Drăculești houses.
  male: 'Ruthven|Varney|Orlok|Vlad|Radu|Mihnea|Vladislav|Anton|Alaric|Bogdan|Casimir|Ignatius|Lucius|Malachai|Nicodemus|Sebastian|Stellan|Vasil',
  female: 'Carmilla|Mircalla|Clarimonde|Erzsébet|Ilona|Ecaterina|Anastasia|Drusilla|Ileana|Morwenna|Nadja|Ravenna|Seraphine|Valentina|Viorica|Zorana',
  last: 'Karnstein|Báthory|Corvinus|Draculesti|Szekely|Nightshade|Bloodmoor|Grimsby|Vesperhall|Ashgrave|Duskmoor|Mortlake|Blackmere'
});
more('Fantasy', 'Werewolf', {
  // Lycaon of Greek myth, Bisclavret from Marie de France's twelfth-century lay, and real surnames meaning "wolf" in other languages,
  // among them Farkas (Hungarian) and Vilkas (Lithuanian), the werewolf brothers of Skyrim.
  male: 'Lycaon|Bisclavret|Garou|Farkas|Vilkas|Ulric|Wolfric|Lowell|Conan|Faolan|Varg|Ylvar|Bran|Cormac|Fenrick|Rudolf|Wolfgang|Lupin',
  female: 'Lupa|Ylva|Faoiltiarna|Lowena|Velka|Ulfhild|Vuka|Louve|Lycia|Rhona|Sigrun|Tala|Wolfrun|Ylfa',
  last: 'Volkov|Vukovic|Lupescu|Lobo|Wolff|Ulfsson|Farkas|Vilkas|Lowell|Wolfe|Fangmoor|Moonfang|Silverpelt|Howlridge|Nightpaw'
});
more('Fantasy', 'Lizardmen', {
  // Deed-names in the manner of The Elder Scrolls' Argonians, worn by any lizardfolk.
  male: 'Hides-Under-Reeds|Swims-Against-Tide|Counts-Many-Shells|Basks-In-Sun|Waits-For-Rain|Sings-To-Moons|Teesh-Ra|Okan-Ei|Vazeek|Jaxar|Seethes-Quietly|Sleeps-On-Stones',
  female: 'Hides-Under-Reeds|Swims-Against-Tide|Counts-Many-Shells|Basks-In-Sun|Waits-For-Rain|Sings-To-Moons|Neesha-Ra|Weeta-Ei|Shuzi|Talzi|Dances-In-Mud|Hums-At-Dusk',
  last: 'Mudscale|Reedtail|Sunbask|Swampfang|Marshcoil|Greenhide|Tidecrest|Silttongue|Mirefin'
});
more('Fantasy', 'Dragon', {
  // The serpents and dragons of Norse myth (Fafnir, Nidhogg and the wyrms beneath Yggdrasil), and three-beat names in the manner of
  // Skyrim's dragons.
  male: 'Fafnir|Nidhogg|Grafvitnir|Goin|Moin|Ofnir|Svafnir|Grabak|Vulkaarnax|Mirdovahl|Kaalvunir|Odvahrin|Sahrunax|Thurnahkar|Grahvorn|' +
    'Krivahnir|Zuldrovaak|Ahnvulmir|Faasdrinax|Ruthkaalor',
  female: 'Nahvaari|Livsenna|Mirvahla|Zeymaara|Krisah|Odahvi|Sahleera|Vulnaara|Thuursa|Ahnvira|Lokhrina|Faasvenna',
  last: 'Worldeater|Skyrender|Ashwing|Doomscale|Stormbringer|Frostmaw|Cinderwyrm|Goldhoard|Mountainheart|Nightwing|Stonewing|Ironhide'
});

// ---------- Witches and wizards of legend ----------
more('Fantasy', 'Witch', {
  // Folk-tale and trial names: Alizon Device and the Pendle witches of 1612, Isobel Gowdie, Mother Shipton.
  female: 'Alizon|Isobel|Jennet|Circe|Hecate|Medea|Grizel|Annis|Lilith|Maud|Meg|Nan|Old Mab|Wenna|Gwenllian|Malkin|Tamsin|Ysolde',
  last: 'Device|Demdike|Gowdie|Shipton|Redferne|Pendle|Cauldwell|Ravensbane|Toadflax|Moonwort|Henbane|Wolfsbane|Bramblewitch|Crookback'
});
more('Fantasy', 'Wizard', {
  // Wizards and magi of legend and history: Merlin, Taliesin and Gwydion of Welsh myth, Faustus, Agrippa, Albertus Magnus, Simon Magus.
  male: 'Merlin|Taliesin|Gwydion|Math|Faustus|Agrippa|Albertus|Simon|Ambrosius|Bartimus|Cadwallon|Elidor|Hesperus|Ingram|Jasperion|' +
    'Kelemvar|Lysander|Myrddin|Norbert|Orlin|Quillon|Radigan|Tybalt|Uthric|Vespian|Wendal|Yarrow',
  last: 'Starmantle|Runecaster|Moonscribe|Spellweaver|Grimoire|Arcanum|Silverstaff|Tomeward|Mistcloak|Owlwise|Sagebrook|Emberquill|' +
    'Crystalgaze|Stormcaller|Wyrmbane|Thornwood|Inkfinger|Glimmerglass|Hexley|Whitlock'
});

// ---------- Angels, demons, ents and gods ----------
// Angels named in Jewish and Christian tradition, and demons from the seventeenth-century Ars Goetia.
expandTitles('Fantasy', 'Angel',
  'Raziel|Uriel|Zadkiel|Jophiel|Barachiel|Sariel|Remiel|Haniel|Azrael|Camael|Raguel|Jehudiel|Selaphiel|Cassiel|Sachiel|Anael|Phanuel|Israfil|Ariel|Zerachiel',
  'Keeper of the Book|the Morning Herald|Angel of Mercy|of the Burning Sword|Watcher of the Gate|the Lightbringer|Voice of the Choir|Warden of Souls');
expandTitles('Fantasy', 'Demon',
  'Bael|Agares|Vassago|Samigina|Marbas|Valefor|Amon|Barbatos|Paimon|Buer|Gusion|Sitri|Beleth|Leraje|Eligos|Zepar|Botis|Bathin|Purson|Marax|' +
  'Naberius|Ronove|Berith|Astaroth|Forneus|Foras|Asmoday|Gaap|Furfur|Marchosias|Stolas|Phenex|Halphas|Malphas|Raum|Focalor|Vepar|Sabnock|Shax|' +
  'Bifrons|Crocell|Furcas|Balam|Alloces|Caim|Murmur|Orobas|Gremory|Orias|Vapula|Zagan|Valac|Andras|Andrealphus|Kimaris|Amdusias|Belial|' +
  'Decarabia|Seere|Dantalion|Andromalius',
  'Prince of Flies|the Smiling Liar|Duke of the Abyss|Keeper of Broken Oaths|the Hunger Below|Lord of Smoke|the Seventh Seal|Marquis of Ash');
expandTitles('Fantasy', 'Ent',
  'Blackthorn|Greybark|Ironoak|Longroot|Rowanshade|Elmshadow|Mossbeard|Barkwalker|Leafsinger|Cedarheart',
  'Elder of the Wood|who Remembers the Fire|the Stone Listener|Shepherd of Saplings');
expandTitles('Mythology', 'God',
  'Ashkarra|Belisaur|Cendra|Dovran|Elyth|Faranor|Galeth|Hyrune|Iskara|Jorvane|Kaltheon|Lunaris|Morvath|Nerith|Ostara|Pyrrhon',
  'Lord of the Deep Forge|Mother of Rivers|the Hunter in the Stars|Keeper of the Dead|Bringer of Spring|the Lightning Hand');

// ---------- Mythology ----------
more('Mythology', 'Greek-Inspired', {
  male: 'Ajax|Bellerophon|Cadmus|Daedalus|Icarus|Jason|Laertes|Meleager|Patroclus|Peleus|Pelops|Priam|Tiresias|Orpheus|Pygmalion|Narcissus|' +
    'Endymion|Ganymede|Hyacinthus|Atlas|Prometheus|Hyperion|Helios|Apollo|Ares|Dionysus|Hephaestus|Poseidon|Hades|Kronos|Eros|Pan|Morpheus|Triton',
  female: 'Andromache|Antigone|Atalanta|Briseis|Cassandra|Chloris|Eurydice|Europa|Hippolyta|Iphigenia|Medea|Niobe|Pandora|Persephone|Psyche|' +
    'Rhea|Thetis|Tyche|Nike|Hestia|Aphrodite|Eos|Gaia|Hebe|Nemesis|Echo|Arachne|Calypso|Clytie|Melpomene|Terpsichore|Urania'
});
more('Mythology', 'Norse-Inspired', {
  male: 'Baldr|Bragi|Forseti|Heimdall|Hodr|Loki|Njord|Odin|Thor|Tyr|Ullr|Vali|Frey|Ragnar|Sigmund|Sinfjotli|Starkad|Grettir|Njal|Gunnlaug|' +
    'Hrolf|Hrafnkel|Erik|Thorfinn|Thorgeir|Hjalmar|Volund|Sigurd|Gunnar|Hogni|Atli',
  female: 'Brynhild|Frigg|Idunn|Sif|Skadi|Hel|Nanna|Saga|Gerd|Hervor|Thorgerd|Svanhvit|Hildr|Gondul|Skuld|Urd|Verdandi|Rind|Gna|Sigyn|Lofn|Sjofn'
});
more('Mythology', 'Arthurian Legend', {
  male: 'Bagdemagus|Bleoberis|Breunor|Clegis|Constantine|Dornar|Gingalain|Hoel|Kahedin|Lanval|Lavaine|Marhaus|Meliot|Morholt|Pelles|Safir|Tor|' +
    'Ywain|Yder|Mordred|Uther|Merlin|Lohengrin|Perceval|Tristram|Gorlois|Leodegan|Mark|Rience',
  female: 'Ygraine|Vivien|Clarine|Florete|Anna|Elaine of Astolat|Laudine|Ettarde|Lynette|Morgan le Fay|Nimiane|Sebile|Clarissa|Elizabeth of Lyonesse'
});

// ---------- Sci-fi ----------
more('Sci Fi', 'Cyberpunk', {
  male: 'Razor|Kincaid|Nyx|Glitch|Static|Ronin|Tank|Sly|Vector|Wraith|Cobalt|Kaz|Lazlo|Moss|Nero|Oz|Quill|Ryder|Silas|Torque|Vince',
  female: 'Molly|Zero|Kira|Neon|Halo|Mika|Pix|Raven|Sable|Vex|Yumi|Zoe|Ada|Cass|Dex|Echo|Fen|Ivy|Jinx|Lux|Nova|Roxy|Skye',
  last: 'Kowalski|Tanaka|Okafor|Reyes|Novak|Sato|Ivanova|Mbeki|Chen|Vance|Kurosawa|Delacroix|Hayashi|Morrow|Steele|Voss|Graves|Quinn|Kade|Mercer'
});
more('Sci Fi', 'Spacefarer', {
  male: 'Jax|Rourke|Hale|Kirov|Mal|Rook|Strand|Tycho|Vasquez|Wolfe|Ash|Bishop|Deacon|Ellis|Fletcher|Gage|Ilya|Kade|Nash|Orin|Pike|Reyes|Zane',
  female: 'Kira|Ellen|Starling|Nova|Juno|Vasquez|Lyra|Mae|Quinn|Rhea|Sloane|Tali|Vale|Wren|Yara|Zoe|Indra|Freya|Halley|Lux',
  last: 'Starling|Voidwalker|Cassini|Gagarin|Tereshkova|Armstrong|Leonov|Kepler|Copernicus|Hubble|Sagan|Ride|Glenn|Aldrin|Chawla|Jemison|Hadfield|Tycho'
});
more('Sci Fi', 'Android', {
  male: 'Atlas|Cipher|Echo|Gideon|Hal|Jarvis|Kronos|Lexis|Max|Orion|Proto|Rho|Sigma|Talos|Unit|Vector|Xeno|Zed|Argus|Boolean|Core|Dyson|Ezra',
  female: 'Ava|Aria|Dahlia|Eve|Iris|Juno|Kara|Lumen|Maia|Nyx|Opal|Pixel|Quartz|Rosie|Tess|Una|Vera|Wren|Xyla|Yuki|Zora|Ada',
  last: 'Mk-II|Prime|Unit-7|Series-9|Model-X|Omega|Alpha|Version-3|Build-12|Core-5'
});

// ---------- New: elven cities and dwarven holds ----------
catalog.City.Elven = titles('Ael|Cael|Ithil|Lor|Nim|Sil|Tir|Ys|Aer|Elan|Lin|Mir|Thal|Galan',
  'ondë|ost|thil|dor|ion|wë|alon|enna|aran|essë|indor|thalas|loth|ethil', '',
  'Elven cities named in Elvish: word-roots for star, moon and jewel joined to endings that mean fortress, land or stone.');
catalog.City.Elven.displayName = 'Elven City';
catalog.City.Elven.aliases = 'elf elves elvish';
catalog.City.Dwarven = titles('Kibilgund|Barazul|Zirakgund|Durgrim|Kalgund|Thorzar|Grundal|Morhaz|Azbarak|Gundmor|Ironvein|Stonedeep|Anvilcrag|' +
  'Coppercrown|Emberpeak|Deepmarch|Greyvault|Flinthelm|Hammerdeep|Goldvein',
  'Hold|Deep|Halls|Gate|Forge|Delve|Vault|Mines|Keep|Peak', ' ',
  'Dwarven mountain-holds, some named in Dwarvish runic syllables and some in the plain trade words of the miners who dug them.');
catalog.City.Dwarven.displayName = 'Dwarven Hold';
catalog.City.Dwarven.aliases = 'dwarf dwarves dwarvish mountain';

// ---------- Places and the rest ----------
expandTitles('Place', 'Continent', 'Aldm|Bryth|Calen|Drav|Elys|Fendr|Gorm|Hyth|Ilth|Jarv', 'and|eria|oth|ussia|ara');
expandTitles('Place', 'Country', 'Ashen|Bryn|Cold|Duns|Eld|Frost|Gold|Hart|Ivory|Kings', 'land|march|moor|reach|shire');
expandTitles('Place', 'World', 'Andr|Bor|Cyr|Dol|Erel|Fyr|Gal|Hal|Ixt|Jun', 'ion|ara|ex|is|onia');
expandTitles('City', 'Coastal', 'Cobble|Fisher|Kelp|Lantern|Mist|Oyster|Rope|Sand', 'cove|harbour|quay|shore');
expandTitles('City', 'Inland', 'Ambers|Badger|Corn|Dale|Ember|Golden|Holly|Mill', 'ton|ham|by|thorpe');
expandTitles('City', 'Futuristic', 'Aurora|Cascade|Helix|Kepler|Lumina|Neo|Omni|Spectra', 'Prime|Gardens|Plaza|Array');
expandTitles('Faction', 'Guild', 'Crimson|Midnight|Silver|Copper|Iron', 'Alchemists|Masons|Tanners|Brewers|Smiths|Thieves');
expandTitles('Faction', 'Order', 'Dawn|Ember|Silver|Storm|Thorn', 'Templars|Paladins|Seekers|Vigil|Watch');
expandTitles('Faction', 'Rebel', 'Ashfall|Broken Chain|Free Harbour|Grey|Last Light', 'Uprising|Resistance|Underground|Insurgency');
expandTitles('Religion', 'Monastic', 'Brotherhood of the|Hermits of the|Contemplatives of the', 'Silent Bell|Hidden Spring|Grey Robe|Mountain Path');
expandTitles('Religion', 'Faith', 'Cult of the|Disciples of the|Followers of the', 'Pale Moon|Eternal Flame|Sleeping God|Open Sky');
expandTitles('Religion', 'Religion', 'Ael|Brin|Cyr|Dov|Eth', 'ism|ian Creed|ic Church|ite Rite');
expandTitles('Company', 'Industrial', 'Ironbridge|Blackwater|Granite|Summit', 'Steel|Mining|Shipbuilding|Chemicals');
expandTitles('Company', 'Technology', 'Quantum|Nimbus|Pixel|Vertex', 'Software|Cloud|Interactive|AI');
expandTitles('Bank', 'Commercial', 'Sterling|Guildhall|Harbourside|Lionheart', 'Bank|Trust|Bancorp');
expandTitles('Bank', 'Cooperative', 'Hearthstone|Mapleton|Oakridge|Riverside', 'Credit Union|Mutual');
expandTitles('Artifact', 'Relic', 'Shroud|Sceptre|Dagger|Chalice|Tome', 'of the Fallen King|of Saint Aldric|of the Last Dawn|of Endless Night');
expandTitles('Artifact', 'Enchanted', 'Moonsilver|Starglass|Runic|Dragonbone|Shadow', 'Amulet|Staff|Blade|Orb|Cloak');

// ---------- Pets: popular names from pet-name surveys ----------
for (const [kind, names] of Object.entries({
  Dog: 'Luna|Bella|Charlie|Max|Cooper|Lucy|Bailey|Rocky|Sadie|Molly|Buddy|Lola|Stella|Tucker|Zoe|Duke|Penny|Riley|Coco|Ruby|Winston|Rosie|Murphy|' +
    'Louie|Ellie|Leo|Lily|Gus|Ziggy|Nala|Rex|Sophie|Benny|Harley|Roxy|Bruno|Lady|Toby|Gracie|Apollo|Ace|Willow|Koda|Moose|Oreo',
  Cat: 'Oliver|Leo|Milo|Charlie|Simba|Max|Jack|Loki|Tiger|Ollie|Oscar|George|Bella|Lily|Lucy|Nala|Kitty|Chloe|Stella|Zoe|Lola|Willow|Shadow|' +
    'Smokey|Felix|Garfield|Binx|Pumpkin|Mochi|Biscuit|Whiskers|Midnight|Sushi|Tigger|Boots|Socks|Marble|Patches|Pebbles|Dusty',
  Companion: 'Hazel|Peanut|Nugget|Bubbles|Coco|Cinnamon|Daisy|Fluffy|Gizmo|Hoppy|Honey|Jelly|Muffin|Nibbles|Oreo|Popcorn|Pudding|Rascal|' +
    'Snowball|Sprinkles|Squeak|Sunny|Thumper|Truffle|Whiskers|Ziggy|Pickles|Doodle|Bean|Peaches'
})) catalog.Pet[kind].titles = [...new Set([...catalog.Pet[kind].titles, ...names.split('|')])];

// Say what kind of name each category gives: Inland City Names, Commercial Bank Names and so on.
for (const [section, names] of Object.entries({
  City: {Coastal: 'Coastal City', Inland: 'Inland City', Futuristic: 'Futuristic City'},
  Faction: {Order: 'Knightly Order'},
  Religion: {Monastic: 'Monastic Order'},
  Company: {Industrial: 'Industrial Company', Technology: 'Tech Company'},
  Bank: {Commercial: 'Commercial Bank', Cooperative: 'Cooperative Bank'},
  Artifact: {Enchanted: 'Enchanted Item'},
  Pet: {Companion: 'Companion Pet'}
})) for (const [key, name] of Object.entries(names)) catalog[section][key].displayName = name;


// ---------- Places and things in the fantasy tongues ----------
// More Elven cities in Elvish (eryn forest, sîr river, loth flower, aear sea, faen radiant) and Dwarven holds in Dwarvish.
expandTitles('City', 'Elven', 'Eryn|Sîr|Loth|Gwaith|Aear|Calen|Faen|Hîth|Ruin|Lin', 'ost|dor|ion|thil|las|wath|nost|glas|lond|ndë');
expandTitles('City', 'Dwarven', 'Kibilnâl|Zigilbund|Barazkhel|Gabilthar|Felakgund|Tharkzâr|Uzbadgund|Narkibil|Bundzigil|Azgabil', 'Hold|Deep|Halls|Gate');
// Orc strongholds, named in Orcish (ghâsh fire, búrz dark, durb rule, krimp bind, skai scorn, lug tower, gimb find, thrak bring).
catalog.City.Orcish = titles('Ghâshlug|Búrzgrot|Durbdush|Krimpgash|Skaimog|Lugbazg|Gimbthrakh|Thrakûk|Ashgrot|Ukhdush|Mogbûrz|Gorlug|' +
  'Durbkul|Skaigash|Búrzmog|Ghâshûk|Krimpdush|Lugthrakh',
  'Warcamp|Hold|Pit|Spire|Gate|Den|Fort|Maw|Stockade|Lair', ' ',
  'Orc strongholds named in Orcish, a tongue of harsh syllables for fire, darkness, binding and towers, with the kind of place they are.');
catalog.City.Orcish.displayName = 'Orc Stronghold';
catalog.City.Orcish.aliases = 'orc orcs orcish warcamp fortress';

// Named artifacts of each people: a name in their tongue, then what it is.
catalog.Artifact.Elven = epithets('Ithilglas|Galathlas|Aearwen|Lothmírë|Nimloss|Sîrlinn|Calenmir|Elenquessë|Anarcalma|Isilmírë|Tinwëlas|Erynhîr|' +
  'Gwaithrond|Faenglas|Lômhir',
  'the Moon Lantern|Blade of Morning|the Starlit Circlet|Harp of the Western Sea|the Leaf-woven Cloak|Bow of the Silver Wood|the Dawn Jewel|' +
  'Flask of Dewlight|Crown of Spring Rain|the Singing Arrow|Ring of the Quiet River|the Mirror of Stars',
  'Elven treasures named in Elvish, the flowing tongue of star, moon, leaf and sea, each followed by what it is.');
catalog.Artifact.Elven.displayName = 'Elven Artifact';
catalog.Artifact.Elven.aliases = 'elf elves elvish item treasure';
catalog.Artifact.Dwarven = epithets('Kibilzâr|Bundgabil|Zigilthar|Barazûn|Felakhûr|Tharkbund|Uzbadkibil|Gamilzir|Khelgabil|Narbazûl|Azgunbar|Kheldûr|' +
  'Zirgamal|Gabilnâr',
  'the Silver Anvil|Hammer of the Deep|the Runed Axe|Crown of the Seven Halls|the Ever-burning Lantern|Shield of the First Forge|' +
  'the Unbreakable Chain|Pick of the Mountain Heart|the Oath-stone|Helm of the Stone Kings|the Graven Tankard|Key of the Sealed Gate',
  'Dwarven treasures named in Dwarvish, a tongue of hard runic syllables for silver, stone and forge, each followed by what it is.');
catalog.Artifact.Dwarven.displayName = 'Dwarven Artifact';
catalog.Artifact.Dwarven.aliases = 'dwarf dwarves dwarvish item treasure';
catalog.Artifact.Orcish = epithets('Ghâshkrimp|Búrzthrak|Durbgimb|Skaithrak|Ukhgash|Krimpagh|Muzgdur|Ashgrob|Gharzkul|Lugskai|Mogdurb|Thrakbúrz',
  'the Burning Chain|Spear of Night|the Skull Totem|Cleaver of the Pit|the Black Banner|War-drum of the Warcamp|the Iron Maw|Crown of Bones|' +
  'the Blood Horn|Axe of the Broken Tusk|the Shackle of Kings|Brand of the Warlord',
  'Orcish war-relics named in Orcish, a tongue of harsh syllables for fire, darkness and binding, each followed by what it is.');
catalog.Artifact.Orcish.displayName = 'Orcish Artifact';
catalog.Artifact.Orcish.aliases = 'orc orcs orcish item treasure relic';

// Relics and enchanted items borrow from the three tongues too.
expandTitles('Artifact', 'Relic', 'Bell', 'of Kibilgund|of Aelondë|of Ghâshlug|of Isilindë|of Zigilthar|of Durbdush|of Erynlas|of Barazkhel');
expandTitles('Artifact', 'Enchanted', 'Ithil|Galath|Nim|Kibil|Zigil|Baraz|Ghâsh|Búrz|Krimp', 'Compass');

// ---------- Lands: dimensions and realms ----------
// Each is built from many small themed sets, one for nearly every other kind of name in Wabbajack (elves, dwarves, vampires,
// demons, androids, pets...). The Fragment Engine recombines pieces only within a theme, so a vampire court never meets a neon sprawl.
function themedTitles(themes, note) {
  const sets = {};
  for (const [theme, [left, right, joiner = ' ']] of Object.entries(themes)) sets[theme] = {left: words(left), right: words(right), joiner};
  const titles = [...new Set(Object.values(sets).flatMap(({left, right, joiner}) => left.flatMap(a => right.filter(b => !repeats(a, b)).map(b => a + joiner + b))))];
  return {titles, themes: sets, note};
}
catalog.Place.Dimension = themedTitles({
  elemental: ['Plane of|Sea of|Wells of|Storms of|Furnace of|Heart of', 'Endless Flame|Living Stone|Howling Winds|Drowned Light|Molten Glass|Frozen Lightning|Ash and Cinder|Silent Tides'],
  infernal: ['The Ninth|The Burning|The Hollow|The Brass|The Weeping|The Sunless|The Sulphur', 'Pit|Abyss|Furnace|Gallows|Labyrinth|Pyre|Mire|Depths'],
  celestial: ['The Silver|The Radiant|The Seventh|The Golden|The Crystal|The Singing', 'Heaven|Choir|Firmament|Spheres|Gate|Sanctum|Expanse'],
  elvish: ['Elen|Faer|Sílë|Aear|Calen|Luin|Ithil|Tinu', 'mar|nórë|wen|dhel|essë|ilmë|aran|ríë', ''],
  fae: ['The Twilight|The Thornwood|The Moonlit|The Dreaming|The Gossamer|The Hidden', 'Court|Glade|Wilds|Veil|Hedge|Revel'],
  shadow: ['The Pale|The Grey|The Lightless|The Silent|The Ashen|The Crimson', 'Shroud|Gloaming|Necropolis|Crypts|Requiem|Hush'],
  wild: ['The Howling|The Moonhunt|The Untamed|The Bloodmoon|The Feral|The Elder', 'Wilds|Hunt|Thicket|Moors|Den|Wood'],
  deep: ['The Deep|The Molten|The Under|The Endless|The Iron|The Gem-Lit', 'Delve|Forge|Vaults|Deeps|Tunnels|Hearth'],
  orcish: ['The Blood|The Bone|The Skull|The Black|The Gore|The War', 'Wastes|Pits|Warrens|Grounds|Fields|Spires'],
  dragon: ['The Ember|The Scaled|The Wyrm|The Dragonfire|The Smouldering|The Cinder', 'Peaks|Skies|Hoard|Eyrie|Caldera|Spires'],
  witch: ['The Hag|The Cauldron|The Bramble|The Hex|The Witchlight|The Toadstool', 'Hollow|Bog|Mists|Circle|Wood|Moor'],
  arcane: ['The Astral|The Arcane|The Ethereal|The Sigil|The Mirror|The Prism', 'Plane|Library|Labyrinth|Spiral|Fold|Lattice'],
  goblin: ['The Junk|The Rattle|The Tinker|The Scrap|The Sprocket|The Muck', 'Heap|Warrens|Tumble|Burrows|Bazaar|Pile'],
  serpent: ['The Sunken|The Steaming|The Coiled|The Jade|The Brackish|The Serpent', 'Fens|Marsh|Temple|Bayou|Mire|Jungle'],
  forest: ['The Elder|The Rootbound|The Greenwild|The Mossdeep|The Thousand-Year|The Whispering', 'Grove|Weald|Canopy|Woods|Glade|Thicket'],
  norse: ['Frost|Rune|Ember|Wolf|Raven|Mist|Thunder|Ash', 'heim|gard|fjall|vangr', ''],
  greek: ['Elysian|Stygian|Olympian|Asphodel|Tartarean|Hesperian', 'Fields|Shores|Heights|Meadows|Depths|Gardens'],
  arthurian: ['The Summer|The Glass|The Mist-Wreathed|The Grail|The Faerie|The Apple', 'Isle|Country|Kingdom|Tor|Lake|Shore'],
  voidspace: ['The Outer|The Far|The Starless|The Drifting|The Nebular|The Silent', 'Reaches|Expanse|Deep|Belt|Wake|Void'],
  subspace: ['Subspace|Hyperspace|Nullspace|Darkspace|Deepspace|Overspace', 'Rift|Echo|Drift|Layer|Anomaly|Corridor'],
  cyber: ['Neon|Chrome|Ghost|Mirror|Static|Glitch', 'Net|Layer|Sprawl|Stack|Cache|Grid'],
  machine: ['Simulation|Instance|Partition|Sandbox|Mainframe|Kernel', 'Zero|Omega|Prime|Null|Echo|Theta'],
  earth: ['Earth|Terra|Gaia', 'Prime|Alpha|Two|Seven|Nineteen|Zero|Omega|Echo', '-'],
  madness: ['The Giggling|The Backwards|The Unhinged|The Wobbling|The Sideways|The Babbling|The Inside-Out', 'Asylum|Carnival|Maze|Garden|Spiral|Tea Party|Menagerie'],
  dream: ['The Dreaming|The Waking|The Slumbering|The Lucid|The Drowsing|The Endless', 'Sea|Fields|Shallows|Stair|Lanterns|Tide'],
  time: ['The Clockwork|The Frozen|The Last|The Unwritten|The Forgotten|The Looping', 'Hour|Moment|Tomorrow|Yesterday|Age|Minute'],
  pets: ['Paw|Whisker|Biscuit|Purr|Waggle|Snuggle|Fluff', 'verse|space|haven|realm|plane', ''],
  mundane: ['The Paperwork|The Quarterly|The Bureaucratic|The Ledger|The Overtime|The Waiting-Room', 'Purgatory|Abyss|Annex|Limbo|Hellscape|Plane']
}, 'Other planes of existence: elemental planes, heavens and hells, faerie courts, dream seas, subspace rifts, simulations and stranger places, named in the style of every kind of name in Wabbajack.');
catalog.Place.Dimension.aliases = 'dimensions plane planes multiverse otherworld afterlife';
catalog.Place.Realm = themedTitles({
  kingdom: ['Kingdom of|Duchy of|Principality of|Dominion of|Empire of|Free Realm of|Grand Duchy of|Archduchy of', 'Aldermere|Valecrest|Thornmarch|Brightwater|Highcairn|Westmoor|Silverfell|Ashbourne|Ravensreach|Goldmeadow'],
  elvish: ['Aelin|Calen|Ithil|Faer|Tinu|Mir|Nen|Sil|Elen|Lúth', 'dor|nórë|wen|lindë|endë|oriel|essë|alon', ''],
  dwarvish: ['Baraz|Gund|Zirak|Thrar|Bund|Azmul|Khelg|Dural', 'âl|ûn|bazar|ghal|zahar|grund', ''],
  dwarven: ["The Ironhold|The Deepstone|The Goldvein|The Anvil|The Underking's|The Stonebeard", 'Realm|Holdfast|Kingdom|Dominion|Halls|Deeps'],
  orcish: ['Ghor|Druz|Skarg|Mog|Gruk|Vrash|Gor|Zhul', 'nakh|bul|gash|mog|zug|rak|grat', ''],
  orc: ['The Bloodtusk|The Ironjaw|The Skullcleaver|The Ashfang|The Bonecrusher|The Warmonger', 'Clans|Hordes|Dominion|Wastes|Warlands|Territories'],
  vampire: ['The Sanguine|The Midnight|The Eternal|The Crimson|The Velvet|The Moonless', 'Court|Dominion|Principality|Barony|Demesne|Estates'],
  werewolf: ['The Moonlit|The Howling|The Wildwood|The Silverfang|The Bloodmoon|The Greypelt', 'Territories|Reaches|Marches|Hunting Grounds|Wilds|Packlands'],
  dragon: ['The Wyrm|The Dragonscale|The Emberwing|The Firecrown|The Goldhoard|The Skyscorch', 'Dominion|Throne|Mountains|Highlands|Empire|Peaks'],
  demon: ['The Infernal|The Brimstone|The Ninefold|The Burning|The Shackled|The Obsidian', 'Dominion|Kingdom|Principality|Throne|Wastes|Courts'],
  angel: ['The Celestial|The Shining|The Seraphic|The Dawnlit|The Everlight|The Winged', 'Kingdom|Throne|Citadel|Host|Firmament|Sanctuary'],
  god: ['The Halls of|The Garden of|The Throne of|The Fields of|The Hearth of|The Mountain of', 'Endless Summer|the First Flame|the Quiet Dead|a Thousand Stars|Eternal Rest|the Seven Winds'],
  witch: ['The Coven|The Crooked|The Hedgewitch|The Bramblewood|The Owlhaunt|The Nightshade', 'Lands|Marches|Hollows|Woods|Moors|Vales'],
  wizard: ["The Archmage's|The Tower|The Starlit|The Spellbound|The Runebound|The Moonstone", 'Dominion|Isles|Protectorate|Marches|Realm|Province'],
  goblin: ['The Goblin|The Ramshackle|The Rustbucket|The Muckmire|The Tinkertown|The Scrapheap', 'Kingdom|Warrens|Empire|Free State|Republic|Burrows'],
  serpent: ["The Serpent|The Jade|The Sunscale|The Coiled|The Swampking's|The Hatchling", 'Empire|Dominion|Swamps|Basin|Delta|Kingdom'],
  forest: ['The Elderwood|The Wildwood|The Rootdeep|The Mossbeard|The Evergreen|The Acorn', 'Realm|Dominion|Weald|Marches|Kingdom|Reaches'],
  norse: ['Frost|Iron|Raven|Wolf|Ember|Rune|Mist|Bjorn|Ulf|Sigr', 'heim|gard|mark|vald|stad', ''],
  greek: ['The Hesperian|The Arcadian|The Ionian|The Elysian|The Achaean|The Aegean', 'Kingdom|League|Isles|Realm|Dominion|Tyranny'],
  arthurian: ["The Summer|The Grail|The Lionheart|The Misty|The Round Table's|The Saxon", 'Kingdom|Isle|Realm|Country|March|Lands'],
  stars: ['The Terran|The Centauri|The Altairan|The Lyran|The Draconis|The Sirian|The Andromedan', 'Hegemony|Concord|Compact|Collective|Directorate|Accord|Commonwealth'],
  cyber: ['The Neon|The Chrome|The Megacorp|The Datastream|The Midnight|The Synth', 'Sprawl|Zone|Free City|Arcology|District|Enclave'],
  machine: ['The Machine|The Synthetic|The Silicon|The Binary|The Automaton|The Clockwork', 'Collective|Republic|Network|Consensus|Kingdom|Union'],
  pets: ['Whisker|Paw|Bark|Purr|Fluff|Wag|Snoot|Biscuit|Nibble|Floof', 'sylvania|land|shire|ington|ville|topia', ''],
  nations: ['The Allied|The Federated|The Free|The Royal|The Northern|The Southern', 'Kingdom|Republic|Provinces|Isles|Territories|Commonwealth'],
  madness: ["The Topsy-Turvy|The Giggling|The Mad King's|The Backwards|The Cheese-Loving|The Muttering", 'Kingdom|Realm|Domain|Isles|Court|Queendom'],
  holy: ['The Holy|The Sovereign|The Pilgrim|The Hallowed|The Oathsworn|The Sunblessed', 'Realm|Kingdom|Commonwealth|Theocracy|Marches|Protectorate'],
  merchant: ['The Mercantile|The Gilded|The Coin|The Merchant|The Ledgerbound|The Saltroad', 'Republic|Protectorate|Free State|League|Principality|Isles']
}, 'Kingdoms, empires and domains for every kind of ruler: elven and dwarven realms named in their own tongues, orc warlands, vampire courts, heavens, star-nations, machine republics, and a few kingdoms run entirely by pets.');
catalog.Place.Realm.aliases = 'realms kingdom kingdoms domain empire nation';

// Category scenes (see scenes.js): a little animation that plays behind a category while it is open.
{
  const scenes = {
    howl: [['Fantasy', 'Werewolf']],
    crypt: [['Fantasy', 'Vampire'], ['Fantasy', 'Dhampir']],
    runes: [['Fantasy', 'Dwarven Names'], ['City', 'Dwarven'], ['Artifact', 'Dwarven']],
    dragonlair: [['Fantasy', 'Dragon']],
    orcfort: [['Fantasy', 'Orc'], ['City', 'Orcish'], ['Artifact', 'Orcish']],
    hellfire: [['Fantasy', 'Demon']],
    witchhut: [['Fantasy', 'Witch']],
    leaves: [['Fantasy', 'Ent'], ['City', 'Elven']],
    greentree: [['Fantasy', 'Elf']],
    elftree: [['Fantasy', 'High Elf']],
    motes: [['Artifact', 'Elven']],
    radiance: [['Mythology', 'God']],
    feathers: [['Fantasy', 'Angel']],
    arcane: [['Fantasy', 'Wizard'], ['Artifact', 'Enchanted']],
    faeglade: [['Fantasy', 'Fae']],
    gears: [['Fantasy', 'Goblin'], ['Company', 'Industrial']],
    snow: [['Mythology', 'Norse-Inspired']],
    warp: [['Sci Fi', 'Spacefarer']],
    stars: [['Place', 'World']],
    neon: [['Sci Fi', 'Cyberpunk'], ['City', 'Futuristic']],
    data: [['Sci Fi', 'Android'], ['Company', 'Technology']]
  };
  for (const [scene, places] of Object.entries(scenes)) for (const [section, key] of places) catalog[section][key].scene = scene;
}
