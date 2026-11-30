// Governments: names for invented nations and regimes, each with its type of government (a kingdom, a military junta,
// a merchant oligarchy...). "New & Strange" invents fresh types as it goes: coined words like an ailurocracy (ruled by
// cats) and made-up arrangements like a Rotating Triumvirate of the Bell. All of it is fiction: no real parties, leaders
// or symbols. Each name is stored as "Name|Type"; the list shows the type as a small label beside the name.
(() => {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const W = s => s.split('|');
  // Invented places for the names: "Varrow", "Lowmere", "Keswick"...
  const STEMS = W('Var|Low|Kes|Thal|Bren|Ald|Sel|Cor|Mar|Esk|Dur|Yl|Tav|Hal|Gor|Quel|Ash|Vel|Orm|Wyn|Cael|Drav|Mor|Fen|Lis|Rhen|Tor|Ves');
  const ENDS = W('row|mere|thal|vane|moor|reach|march|holm|gard|ia|ova|esh|ath|en|wick|fell|ara|is|ond|oria');
  // A made-up place: a stem and an ending, never the same sound twice (no Thalthal).
  const place = () => { for (;;) { const a = pick(STEMS), b = pick(ENDS); if (a.toLowerCase() !== b.toLowerCase()) return a + b; } };
  const KINDS = {
    Monarchy: {title: 'Kingdom & Empire', T: 'Kingdom|Empire|Realm|Crown|Grand Duchy|Principality|Archduchy|Sovereignty|Dominion|High Kingdom|Duchy|Throne',
      A: 'Golden|Silver|Ashen|Iron|Northern|Southern|Eternal|United|Old|Crimson|Twin|High|Sunlit|Winter',
      types: 'Absolute monarchy|Constitutional monarchy|Constitutional monarchy|Elective monarchy|Empire|Dual monarchy|Feudal kingdom',
      note: 'Kingdoms and empires take a grand title, a place and often a colour or a metal: the Kingdom of Varrow, the Golden Throne.'},
    Republic: {title: 'Republic', T: 'Republic|Commonwealth|Free State|Union|Consulate|Free City|Sovereign State|Lowlands',
      A: 'Most Serene|Free|United|People’s|New|Grand|Maritime|Federal|First|Second|Third',
      types: 'Parliamentary republic|Presidential republic|Merchant republic|People’s republic|Federal republic|City-state|Semi-presidential republic',
      note: 'Republics like to number themselves (the Second Republic) and to boast: the Most Serene, the Free.'},
    Dictatorship: {title: 'Dictatorship & Junta', T: 'Directorate|Regime|Protectorate|Command|Authority|State|Bastion|Mandate|Order|Supreme Council',
      A: 'Iron|Black|Grey|Vigilant|Unbroken|Steel|Ashen|Supreme|National|New|Granite|Watchful',
      types: 'Dictatorship|Military junta|Fascist state|One-party state|Police state|Personality cult|Martial-law regime|Totalitarian state',
      note: 'Regimes choose hard, watchful words: iron, steel, vigilance, order. The names are invented; any likeness to a real regime is not intended.'},
    Theocracy: {title: 'Theocracy', T: 'Holy See|Temple State|Sacred Realm|Covenant|Hierarchy|Sanctum|Synod|Prophetate|Divine Kingdom|Abbacy',
      A: 'Holy|Blessed|Radiant|Pure|Sacred|Faithful|Shining|Undying|Veiled|Lantern',
      types: 'Theocracy|Clerical council|Prophetic regime|Temple state|Divine monarchy|Monastic order-state|Oracular theocracy',
      note: 'States ruled by faith name themselves for holiness and light, or for the temple at their heart.'},
    Oligarchy: {title: 'Oligarchy & Merchant State', T: 'Concord|Compact|Syndicate|Exchange|Consortium|League|Company|Charter|Guildholds|Ledger',
      A: 'Gilded|Golden|Merchant|Silver|Sterling|Copper|Free|Grand|Chartered|Velvet',
      types: 'Oligarchy|Plutocracy|Merchant oligarchy|Corporate state|Kleptocracy|Aristocracy|Guild republic',
      note: 'Where money rules, the state sounds like a business: a charter, a company, an exchange, gilded and sterling.'},
    Collective: {title: 'Commune & Council', T: 'Commune|Collective|Councils|Free Territory|Cooperative|Federation of Communes|Assembly|Workers’ Union|Commons',
      A: 'Free|Red|Green|People’s|Common|United|Open|Shared|Autonomous',
      types: 'Commune|Anarchist federation|Direct democracy|Council republic|Syndicalist union|Cooperative commonwealth|Village assembly',
      note: 'Self-governing communities name themselves for the people and the land they share.'},
    Federation: {title: 'Federation & League', T: 'Federation|Confederacy|League|Alliance|Union|Compact|Concord|Coalition|Hanse',
      A: 'Grand|Allied|United|Northern|Free|Seven|Twelve|Eastern|Western|River',
      types: 'Federation|Confederation|League of cities|Tribal confederacy|Personal union|Customs union|Defensive alliance',
      note: 'Unions of many states count their members (the Seven) or name the river, coast or road that binds them.'},
    Magical: {title: 'Magical Realm', T: 'Arcanate|Conclave|Circle|Spire|Court|Covenant|Tower-State|Lichdom|Moonthrone|Hoard',
      A: 'Starlit|Arcane|Eldritch|Moonlit|Gilded|Shadowed|Ancient|Silver|Thornbound|Ember',
      types: 'Magocracy|Dracocracy|Necrocracy|Fae court|Druidic circle|Lich-kingdom|Witch-council|Elemental pact',
      note: 'Realms ruled by magic take their names from towers, circles and courts, and from what rules them: mages, dragons, the dead.'},
    Star: {title: 'Star Nation', T: 'Directorate|Hegemony|Collective|Concordat|Mandate|Network|Consensus|Charter|Ascendancy|Sphere',
      A: 'Stellar|Galactic|Orbital|Outer|Solar|Prime|Quantum|Neon|Deep|Interstellar',
      types: 'Technocracy|Algorithmic state|Megacorp charter|Hive mind|Interstellar federation|Uploaded senate|AI regency|Colony charter',
      note: 'Future governments sound like networks and institutions: a directorate, a hegemony, a consensus among the stars.'},
    Strange: {title: 'New & Strange', T: 'Realm|State|Commonwealth|Domain|Polity|Union|Assembly|Court|Order|Accord',
      A: 'Peculiar|Ninefold|Turning|Drowsy|Lantern|Whispering|Velvet|Upside|Clockwork|Honeyed',
      types: '', note: 'Here the Forge invents its own forms of government: new words for who rules (an ailurocracy is ruled by cats) and odd arrangements of power.'}
  };
  // ---- Invented forms of government ----
  // Coined "-ocracy" words, each with what it means for the Fable Forge.
  const COINED = {
    Ailurocracy: 'cats, or at least by whoever the cats approve of', Apiocracy: 'a great hive of bees, whose dances are read as law', Bibliocracy: 'the librarians, who rule by footnote',
    Chronocracy: 'the keepers of the great clock', Hydrocracy: 'whoever controls the wells', Pyrocracy: 'the priests of the eternal flame', Ornithocracy: 'the birds, interpreted by a council of augurs',
    Lycocracy: 'a pack of wolves and those who run with them', Mnemocracy: 'whoever remembers the most', Lexocracy: 'the grammarians, who settle every dispute by the dictionary', Gastrocracy: 'the cooks of the great kitchen',
    Oneirocracy: 'whoever had the most important dream that year', Astrocracy: 'the star-readers', Thalassocracy: 'the captains of the fleet', Mechanocracy: 'the great machines in the capital',
    Mycocracy: 'a vast underground fungus that speaks through its gardeners', Dracocracy: 'dragons', Necrocracy: 'the honoured dead, consulted every full moon', Gerontocracy: 'the eldest, who must be at least a hundred',
    Noocracy: 'the wisest, as decided by riddle contests', Musocracy: 'the musicians, who pass laws as songs', Ludocracy: 'the winner of the yearly great game', Somnocracy: 'whoever can sleep the longest',
    Kleroocracy: 'whoever draws the black stone from the urn', Selenocracy: 'the moon-priests, whose laws change with the phases', Tectocracy: 'the master builders', Cartocracy: 'the map-makers, who decide where the borders are'
  };
  const HOW = W('Hereditary|Elective|Rotating|Absolute|Constitutional|Provisional|Sacred|Perpetual|Lottery-chosen|Masked|Nomadic|Floating|Silent|Twin|Seasonal|Accidental');
  const WHO = W('Monarchy|Council|Tribunal|Directorate|Assembly|Regency|Triumvirate|Synod|Parliament|Duumvirate|Stewardship|Moot');
  const OF = W('of the Bell|of the Ledger|of the Drowned God|of the Seven Masks|of the Unbroken Oath|of the Last Lighthouse|of the Silent Vote|of the Iron Key|of the Long Table|of the Burning Feather|of the Lost Crown|of the Morning Star|of the Salt Road|of the Sleeping Queen');
  const inventType = () => Math.random() < .5 ? pick(Object.keys(COINED)) : pick(HOW) + ' ' + pick(WHO).toLowerCase() + (Math.random() < .55 ? ' ' + pick(OF) : '');
  // ---- The names ----
  const nameFor = k => {
    const T = W(k.T), A = W(k.A), r = Math.random();
    const t = pick(T), p = place();
    let a = pick(A);
    // No "Supreme Supreme Council" or "Moonlit Moonthrone".
    for (let i = 0; i < 8 && t.toLowerCase().includes(a.toLowerCase().slice(0, 4)); i++) a = pick(A);
    if (r < .38) return `${t} of ${p}`;
    if (r < .62) return `The ${a} ${t}`;
    if (r < .8) return `${p} ${t}`;
    return `The ${a} ${t} of ${p}`;
  };
  // Plural words for search, each only for its own kind.
  const PLURALS = {Monarchy: 'kingdoms empires monarchies', Republic: 'republics', Dictatorship: 'dictatorships juntas regimes', Theocracy: 'theocracies',
    Oligarchy: 'oligarchies merchant states', Collective: 'communes councils', Federation: 'federations leagues', Magical: 'realms magic', Star: 'nations stars space'};
  window.GOV_TYPE = {};
  window.GOV_KIND = {};
  catalog.Government = {};
  for (const [key, k] of Object.entries(KINDS)) {
    const types = k.types ? W(k.types) : null, made = new Map();
    // Some titles say what they are: an Empire is usually an empire, a Free City a city-state, a Hoard a dragon's.
    const IMPLIED = [[/Empire/, 'Empire', .75], [/Free City/, 'City-state', .8], [/Hoard/, 'Dracocracy', .8], [/Lichdom/, 'Lich-kingdom', .9], [/Holy See|Abbacy/, 'Theocracy', .5], [/Hanse|League/, 'League of cities', .4]];
    const typeFor = n => { const hit = IMPLIED.find(([re, t, chanceOf]) => re.test(n) && types && types.includes(t) && Math.random() < chanceOf); return hit ? hit[1] : types ? pick(types) : inventType(); };
    for (let i = 0; i < 4000 && made.size < 700; i++) { const n = nameFor(k); if (!made.has(n)) made.set(n, typeFor(n)); }
    const titles = [...made].map(([n, t]) => n + '|' + t);
    for (const [n, t] of made) { GOV_TYPE[n] = t; GOV_KIND[n] = key; }
    catalog.Government[key] = {titles, fixed: true, displayName: k.title, note: k.note,
      aliases: 'government governments nation nations state states regime regimes country politics ' + k.title.toLowerCase() + ' ' + (PLURALS[key] || '') + ' ' + (k.types || '').toLowerCase().replace(/\|/g, ' ')};
  }
  catalog.Government.Strange.aliases += ' ocracy invented new strange weird';
  for (const [key, scene] of [['Theocracy', 'cathedral'], ['Magical', 'arcane'], ['Star', 'data']]) catalog.Government[key].scene = scene;
  // The section's emblem: a capitol dome, from game-icons.net by Lorc (CC BY 3.0).
  if (typeof sectionMarks !== 'undefined') sectionMarks.Government = ['M255.594 19.406l-15.78 59.125c5.184-.58 10.44-.874 15.78-.874 5.338 0 10.595.293 15.78.875l-15.78-59.124zm0 76.97c-57.894 0-106.156 40.154-118.656 94.186H374.25c-12.5-54.032-60.762-94.187-118.656-94.187zM19.406 209.25v33.53h472.406v-33.53H19.406zM71.5 261.47v159.124h50.406V261.47H71.5zm105.97 0v159.124h50.405V261.47H177.47zm105.936 0v159.124h50.406V261.47h-50.406zm105.938 0v159.124h50.406V261.47h-50.406zm-161.78 177.655l-31.658 56.656h120.5l-32.062-56.655h-56.78zm-208.158.156v33.533h167.938l18.72-33.532H19.405zm286.531 0l18.97 33.533h166.906V439.28H305.938z'];
  // Shared with the stories in forge-government.js, which load later.
  window.GOV_SHARED = {pick, W, place, COINED, STEMS, ENDS};
})();
