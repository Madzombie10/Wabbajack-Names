// More categories: Vikings and shieldmaidens (Mythology), synthwave and metal bands, and sports teams (a section of its own).
// Loaded after landforms.js. Their Fable Forge stories are in source/forge (forge-folk.js and forge-lands.js).

// ---------- Vikings ----------
// Old Norse given names are recorded on runestones and in the sagas (public domain). Families go by patronymics, the
// father's name with -son or -dóttir (Thorsson, Bjarnadóttir), or by a byname earned in life. The famous saga and screen Vikings are left out.
{
  // The father's name as Old Norse says "of": Thor's, Bjarni's (Bjarna-), Hakon's (Hakonar-).
  const fathers = words('Thors|Ulfs|Bjarna|Sigurds|Hallvards|Gunnars|Arna|Ketils|Orms|Ragnars|Steins|Grims|Hrafns|Thorkels|Eyvinds|Kols|Hakonar|Asgeirs|Svens|Thorvalds|Einars|Ingolfs|Vigfusar|Odds');
  const bynames = 'the Tall|the Quiet|Sea-Wolf|Fair-Hair|Broad-Shoulder|Long-Axe|the Far-Traveller|Silver-Beard|Raven-Eye|the Unbowed|Storm-Rider|the Peacemaker|Iron-Hand|Red-Cloak|the Shipwright|Frost-Beard|the Ring-Giver|the Wanderer';
  catalog.Mythology.Viking = {
    male: words('Arne|Asgeir|Bjarni|Eyvind|Gunnar|Hallvard|Hakon|Ingolf|Ketil|Kol|Orm|Sigurd|Snorri|Steinar|Sven|Thorkel|Thorvald|Ulf|Vigfus|Grim|Hrafn|Halfdan|Torstein|Eilif|Gisli|Hjalti|Kjartan|Ottar|Rognvald|Skeggi'),
    female: words('Asa|Astrid|Bergljot|Dagny|Freydis|Gudrun|Gyda|Halla|Helga|Hild|Ingrid|Jorunn|Ragna|Ragnhild|Sigrid|Solveig|Thora|Thordis|Thurid|Una|Vigdis|Yrsa|Alfhild|Asgerd|Gunnhild|Hallgerd|Ingunn|Osk|Rannveig|Svala'),
    maleLast: [...fathers.map(f => f + 'son'), ...words(bynames)],
    femaleLast: [...fathers.map(f => f + 'dóttir'), ...words(bynames)],
    keepGiven: true,
    displayName: 'Viking',
    aliases: 'viking vikings norse norsemen old norse saga raider raiders longship scandinavian',
    scene: 'fishingvillage',
    note: 'Viking names come from Old Norse, recorded on runestones and in the sagas. A family name was the father’s name with -son (son) or -dóttir (daughter), or a byname earned in life, such as Sea-Wolf or the Far-Traveller.'
  };
  catalog.Mythology.Shieldmaiden = {
    female: words('Alfhild|Asa|Astrid|Brynja|Dagny|Eira|Freydis|Gudrun|Gunnhild|Hervor|Hild|Hildigunn|Ingrid|Jorunn|Ragna|Randi|Sigrid|Solveig|Svanhild|Thyra|Ulfhild|Vigdis|Visna|Yrsa|Geirhild|Thorgerd|Saldis|Hjordis'),
    femaleLast: [...fathers.map(f => f + 'dóttir'),
      ...words('Shield-Breaker|Spear-Sister|the Unyielding|Iron-Braid|Wolf-Heart|Storm-Shield|the Grey Shield|Swan-White|Battle-Bright|the Linden Shield|Oath-Sworn|Red-Spear')],
    genders: ['female'],
    keepGiven: true,
    displayName: 'Shieldmaiden',
    aliases: 'shieldmaiden shield maiden shieldmaidens viking vikings norse warrior woman valkyrie saga',
    scene: 'snow',
    note: 'The sagas tell of shieldmaidens such as Hervor, who took up sword and shield beside the men. Their names are Old Norse, often with battle in them (hild means battle, gunn war), and their family names are -dóttir or a byname from the shield wall.'
  };
}

// ---------- More bands ----------
// Invented names only; the words were checked against well-known acts of each kind.
Object.assign(catalog.Band, {
  Synthwave: themedTitles({
    night: ['Neon|Chrome|Midnight|Laser|Sunset|Vapor|Retro|Cyber|Pastel|Turbo|Analog|Velvet|Starlight|Digital|Magenta|Ultra', 'Drive|Highway|Arcade|Horizon|Cruiser|Runner|Grid|Boulevard|Dreams|Pulse|Coast|Motel|Signal|Skyline|Palms|Overdrive'],
    year: ['Neon|Chrome|Sunset|Laser|Turbo|Arcade|Velvet|Pastel|Ocean', '84|85|86|87|88|89|1983|1986|1987|1989'],
    radio: ['Ocean|Velvet|Midnight|Pastel|Coastal|Starlight|Neon|Palm|Sunset', 'FM|Radio|Cassette|VHS|Tapes|Hotline']
  }, 'Synthwave and retrowave acts name themselves after an 1980s that never quite existed: neon, chrome, night drives, cassettes and a year on the end.'),
  Metal: titles('Iron|Black|Blood|Doom|Grave|Steel|Thunder|Frost|Venom|Skull|Raven|Storm|Bone|Night|Ash|Obsidian',
    'Crypt|Serpent|Sepulchre|Legion|Fang|Reaper|Blade|Tyrant|Wolf|Requiem|Pyre|Gallows|Covenant|Monolith', ' ',
    'Metal bands go for weight and doom: iron, blood, graves and serpents, a crypt or a legion to finish.')
});
Object.assign(catalog.Band.Synthwave, {displayName: 'Synthwave Band', aliases: 'band bands music group synth synthwave retrowave outrun 80s eighties electronic', scene: 'neon'});
Object.assign(catalog.Band.Metal, {displayName: 'Metal Band', aliases: 'band bands music group metal heavy metal doom thrash', scene: 'stage'});

// ---------- Sports teams ----------
// Invented towns, so no team name is a real club's.
{
  const towns = 'Kestrelmoor|Brindlehurst|Ravenholt|Corrowby|Thistlecombe|Marrowgate|Wexmouth|Halvering|Oakrest|Pellingford|Sallowbrook|Fallowmere|Greywick|Hollowford|Linmouth|Northcombe|Stannerley|Tarrowby|Whitlowe|Ambermouth|Copperdale|Duskwater|Elmcaster|Foxbridge';
  catalog.Sport = {
    Soccer: themedTitles({
      club: [towns, 'United|City|Rovers|Wanderers|Athletic|Albion|Town|Rangers|Harriers|Villa|Orient|County|Celtic|Argyle|Borough'],
      prefix: ['FC|AFC|Sporting|Real|Dynamo|Inter|Racing|Atlético|Olympic|Union', towns]
    }, 'Football clubs are named for their town with a word that says how they began: United for merged clubs, Rovers and Wanderers for teams without a ground, Athletic and Sporting for clubs born from athletics societies.'),
    'American Football': titles(towns, 'Ironclads|Thunderhawks|Stallions|Marauders|Bison|Gunslingers|Outlaws|Mustangs|Rattlers|Highlanders|Stormriders|Hammerheads|Pioneers|Renegades|Sentinels|Wildcats|Lumberjacks|Juggernauts', ' ',
      'American football teams pair a city with a tough plural: horses, outlaws, warriors and storms, something to roar from the stands.'),
    Basketball: titles(towns, 'Comets|Thunderbolts|Cyclones|Vipers|Phantoms|Jackrabbits|Express|Flight|Firebirds|Stingers|Skyhawks|Voltage|Blaze|Rhythm|Shockwave|Jetstream|Tempest|Wings', ' ',
      'Basketball teams like names with speed and height in them: comets, jets, wings and lightning, and a few singular words like Flight or Blaze.'),
    Baseball: titles(towns, 'Mudskippers|Barnstormers|Lamplighters|Hayseeds|Muskrats|Night Owls|Moonshiners|Riverbats|Thunderbugs|Sand Crabs|Sluggers|Ironmen|Foghorns|Woodpeckers|Bullfrogs|Steamers', ' ',
      'Baseball, especially in the small-town leagues, loves a playful name: local animals, old trades and things that make a noise at night.'),
    'Ice Hockey': titles(towns, 'Blizzard|Frost Giants|Ice Wolves|Polar Bears|Glaciers|Huskies|Snow Owls|Lynx|Icebreakers|Northern Lights|Yetis|Frostbite|Ice Hawks|Wolverines|Whiteouts|Moose', ' ',
      'Ice hockey teams take their names from winter itself: blizzards, glaciers, wolves and bears, and anything that does well in the cold.'),
    Rugby: themedTitles({
      club: [towns, 'RFC|Rugby Club|Wolves|Rhinos|Warriors|Pirates|Saints|Knights|Bears|Stags|Vikings|Titans'],
      old: ['Old', 'Kestrelmoorians|Brindlehurstians|Ravenholtians|Greywickians|Northcombians|Elmcastrians|Foxbridgians|Wexmouthians']
    }, 'Rugby clubs carry their town and a fierce mascot, or are named for an old school, as the Old Somethings, the club its former pupils started.')
  };
  for (const [key, title, aliases, scene] of [
    ['Soccer', 'Soccer Team', 'soccer football club team sports fc united association', 'park'],
    ['American Football', 'American Football Team', 'american football gridiron nfl team sports', 'park'],
    ['Basketball', 'Basketball Team', 'basketball hoops nba team sports court', 'alley'],
    ['Baseball', 'Baseball Team', 'baseball ballpark team sports minor league', 'farmstead'],
    ['Ice Hockey', 'Ice Hockey Team', 'ice hockey hockey nhl team sports rink', 'alpine'],
    ['Rugby', 'Rugby Team', 'rugby union league team sports club', 'countryside']
  ]) Object.assign(catalog.Sport[key], {displayName: title, aliases, scene, fixed: true});
  // The section's emblem: a ball with its stitched panels (drawn for Wabbajack).
  if (typeof sectionMarks !== 'undefined') sectionMarks.Sport = [
    'M256 24C127.9 24 24 127.9 24 256s103.9 232 232 232 232-103.9 232-232S384.1 24 256 24zm0 40c106 0 192 86 192 192s-86 192-192 192S64 362 64 256 150 64 256 64z',
    'M256 176l76 55-29 90h-94l-29-90z',
    'M246 96h20v84h-20zM344 236l80-26 6 19-80 26zM294 318l49 68-16 12-49-68zM218 318l16 12-49 68-16-12zM168 255l-80-26 6-19 80 26z'
  ];
}
