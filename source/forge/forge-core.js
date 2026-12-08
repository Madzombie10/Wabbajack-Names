// Fable Forge, the writer (loaded the first time a story is forged; see lazy.js).
// ---- The writer: picks a theme from the name, works out how to say the name, and hands over to the right story ----
// The stories themselves live in forge-kit.js (toolkit and themes), forge-tales.js, forge-folk.js, forge-world.js and forge-lands.js.
const FableForge = (() => {
  const {THEMES, themesIn, pick, chance, firstName, shortName, lore, cap} = FORGE;
  // When a name gives no clue, the category does: a Dwarven artifact leans to stone and fire, a siren to the sea and song.
  const DEFAULT_THEMES = {"Dwarven":"stone fire","Dwarven Names":"stone fire","Elven":"nature moon star","High Elf":"star moon light","Elf":"nature moon","Orcish":"war blood","Orc":"war blood","Enchanted":"arcane dream","Relic":"light time","Plague":"death venom","Virus":"venom","Blight":"venom nature","Curse":"shadow death","Parasite":"venom","Witch":"venom arcane","Wizard":"arcane star","Vampire":"blood shadow","Werewolf":"moon beast","Dhampir":"blood shadow","Dragon":"fire wealth","Angel":"light","Demon":"fire shadow","Devil":"fire wealth","Fae":"dream nature","Wraith":"death","Incubus and Succubus":"dream shadow","Goblin":"clockwork wealth","Ent":"nature","Lizardmen":"venom sand","Fishfolk":"sea","Gnoll":"beast sand","Unicorn":"light moon","Gargoyle":"stone shadow","Giant":"stone storm","Elemental":"fire frost storm sea stone","God":"light storm star","Demigod":"war light","Siren":"sea song","Kitsune":"arcane moon","Djinn":"fire sand","Phoenix":"fire light","Kraken":"sea","Banshee":"death song","Dryad":"nature","Greek-Inspired":"sea war","Norse-Inspired":"frost war sea","Arthurian Legend":"light war","Centaur":"star beast","Minotaur":"stone beast","Cyclops":"fire stone","Naga":"venom sea","Eastern Dragon":"storm sea","Cyberpunk":"clockwork shadow","Spacefarer":"star","Android":"clockwork","Artificial Intelligence":"clockwork","Cyborg":"clockwork","Alien":"star","Starship":"star","Solar System":"star","Star":"star","Coastal":"sea","Inland":"nature","Futuristic":"clockwork","Ancient Greek":"light sea","Western":"sand","Medieval":"stone","Fantasy":"arcane dream","Sci Fi":"clockwork star","Rural":"nature sweet","Mountainous":"frost stone","World":"star","Dimension":"dream arcane","Guild":"fire stone","Rebel":"fire war","Order":"light war","Religion":"light star","Faith":"light dream","Monastic":"song time","Industrial":"clockwork fire","Technology":"clockwork","Commercial":"wealth","Cooperative":"nature sweet","Rock":"storm fire","Punk":"fire war","Pop":"sweet star","Alternative":"dream moon","Synthwave":"star dream","Metal":"storm death","Country":"nature song","Hip Hop":"fire song","Jazz":"moon dream","Blues":"storm song","Folk":"nature song","Reggae":"sea light","Soul":"sweet fire","Electronic":"star clockwork","Viking":"sea war frost","Shieldmaiden":"war frost","Soccer":"war","American Football":"war storm","Basketball":"storm","Baseball":"nature sweet","Ice Hockey":"frost war","Rugby":"war stone","Superhero":"light storm","Villain":"shadow venom","Medieval Knight":"light war","Wyvern":"venom storm","Eldritch Being":"dream shadow sea","Ocean":"sea","Medieval Kingdom":"stone war","Ancient Civilisation":"sand time","Ancient Artifact":"time sand","Ancient Religion":"light time","Cult":"shadow dream","Bar":"sweet","Cyberpunk Bar":"clockwork shadow","Restaurant":"sweet nature","Cyberpunk Restaurant":"clockwork","Drink":"sweet fire","Cyberpunk Drink":"clockwork","Apocalypse":"death fire storm","Moon":"moon","Asteroid":"stone star","Comet":"star","Black Hole":"star shadow","Herb":"nature","Flower":"nature sweet","Tree":"nature time","Fungus":"death dream","Vine":"nature venom","Fantasy Inn":"fire sweet","Village Pub":"nature sweet","Pirate Tavern":"sea","Dwarven Alehouse":"stone fire","Western Saloon":"sand","Spaceport Bar":"clockwork star","Fire":"fire","Frost":"frost","Storm":"storm","Healing":"light","Shadow":"shadow","Illusion":"dream arcane","Divination":"star arcane","Warding":"arcane stone","Necromancy":"death","Nature":"nature","Pyromancer":"fire","Cryomancer":"frost","Stormcaller":"storm","Healer":"light","Shadowmancer":"shadow","Illusionist":"dream arcane","Seer":"star arcane","Warden":"arcane stone","Necromancer":"death","Druid":"nature","Swamp":"venom","Cave":"stone shadow","Forest":"nature beast","Sea":"sea","Mountain":"frost stone","Undead":"death","Eldritch":"arcane dream shadow","Desert":"sand","Sky":"storm","Amazonian":"war beast","Barbarian":"war frost beast","Dark Elf":"shadow arcane","Ghoul":"death","Gorgon":"stone venom","Lamia":"venom sand","Nephilim":"light war","Valkyrie":"war storm","Loch Monster":"sea","Wuxia":"war storm","Xianxia":"arcane star dream","Mecha":"clockwork war","Rocket":"star fire","Void":"star shadow","Space Station":"star clockwork","Satellite":"star clockwork","Fish":"sea","Familiar":"arcane","Beach":"sea sweet","Cliff":"stone storm","Fjord":"frost sea","Coral Reef":"sea","Wasteland":"sand death","Jungle":"nature beast","Pond":"nature","Oasis":"sand","Mountain Pass":"frost stone","Graveyard":"death","Harbour":"sea wealth","Dock":"sea","Dungeon":"shadow death","Castle":"stone war","Bridge":"stone","Farm":"nature sweet","Camp":"nature fire","Blacksmith":"fire","Bookstore":"dream time","Laboratory":"clockwork","Library":"time arcane","Lighthouse":"sea light","Mage Tower":"arcane star","Magic School":"arcane","Magic Shop":"arcane dream","School":"time","Cafe":"sweet","Brewery":"sweet","Casino":"wealth","Holy Artifact":"light","Cursed Artifact":"shadow death","Book":"dream time","Magic Book":"arcane","Holy Book":"light","Cursed Book":"shadow","Potion":"arcane","Poison":"venom","Alchemy Ingredient":"nature arcane","Blessing":"light","Enchantment":"arcane","Army":"war","Treaty":"time","Language":"song time","Post-Apocalyptic Nation":"death fire"};
  // How the name sits in a sentence: "the Amber Compass", "the Archduchy of Silverfell", "the Iron Smiths", but "Emberfang", "Wolfvald" and "Serenism".
  const sayName = (name, section, key) => {
    if (/^the /i.test(name)) return 'the ' + name.slice(4);
    if (["Real Names","Fantasy","Mythology","Pet","Company","Bank","Band","Sport","Plant","Tavern","Caster","Hero","Drink","Book","Language"].includes(section) || key === 'Alchemy Ingredient') return name;
    const words = name.split(' ').length;
    if (section === 'Artifact') return words > 1 && !name.includes(',') ? 'the ' + name : name;
    if (section === 'Pathogen') return words > 1 && (key === 'Plague' || key === 'Blight' || (key === 'Virus' && themesIn(name).includes('zombie'))) ? 'the ' + name : name;
    if (section === 'Sci Fi') return key === 'Starship' || (key === 'Solar System' && /\b(Expanse|Reach|Cluster|Belt|Drift|Nebula|Rim|Void|Veil|Spiral|Gate|Deep|Run|Arm|Expanse|Cloud|Ring|Chain|Crown|Knot|Field)$/.test(name)) ? 'the ' + name : name;
    if (["Place","City","Town","Building"].includes(section) || key === 'Post-Apocalyptic Nation') return / of /.test(name) ? 'the ' + name : name;
    if (section === 'Religion' && key === 'Religion') return /ism$/.test(name) || !/(Creed|Church|Rite|Covenant|Doctrine|Way|Faith|Path|Order|Temple|Circle)$/.test(name) ? name : 'the ' + name;
    return 'the ' + name;
  };
  // forge() gives the story and, for sicknesses, short lists to show under headings (symptoms, vectors). `given` is
  // what a world already knows about the thing (who speaks a language), so the story does not contradict it.
  function forge(name, section, key, given = null) {
    name = String(name).replace(/[{}]/g, '').replace(/\s+/g, ' ').trim() || 'Nameless';
    const found = themesIn(name), fallback = DEFAULT_THEMES[key] ? DEFAULT_THEMES[key].split(' ') : [];
    const tName = found.length ? pick(found) : fallback.length && chance(.75) ? pick(fallback) : 'plain';
    const others = [...found, ...fallback].filter(x => x !== tName);
    const uName = others.length && chance(.6) ? pick(others) : tName;
    // An epithet needs a closing comma mid-sentence: "Othara, Keeper of Embers, is ...". tidy() drops it before a full stop.
    const mid = sayName(name, section, key) + (/, /.test(name) ? ',' : '');
    const ctx = {...lore, name: mid, mid, lead: cap(mid), first: section === 'Hero' ? shortName(name) : firstName(name), short: shortName(name), t: THEMES[tName], u: THEMES[uName], plain: THEMES.plain,
      holder: 'its bearer', city: () => FORGE.city(), used: new Set(), given: given || {}};
    // A kitsune's tails are counted before its story is told, so the fox in the story has as many as its age line says.
    // (A sheet retelling the story passes the count it already shows, as given.tails.)
    if (key === 'Kitsune') ctx.tails = ctx.given.tails || rint(1, 9);
    // An AI's or an android's years are counted first too, so "For 41 years, CERES-4 has been running ..." agrees with
    // its age line ("Online 41 years"); the story used to pick any number ("For a hundred years"). A retelling passes
    // the number the sheet already shows, as given.online.
    if (key === 'Artificial Intelligence' || key === 'Android') { ctx.online = ctx.given.online || rint(18, 60); ctx.years = String(ctx.online); }
    // "The" in a place name reads "the" mid-sentence ("under the Golden Steeple").
    const text = tell(ctx, name, section, key).replace(/([a-z,;:’'] )The (?=[A-Z])/g, '$1the ');
    // role: the calling the story gave a person, so a sheet can ask for a new story about the same trade (given.role).
    return {text, notes: ctx.notes || [], facts: factsFor(ctx, section, key), role: ctx.calling || null};
  }
  // ---- Age and calling: a little character sheet for people (and folk, and androids) ----
  // [youngest, oldest, what they are] for "young for an elf". Anyone not listed is a person with a human lifespan.
  const LIFESPAN = {
    'Dwarven Names': [40, 350, 'dwarf'], 'High Elf': [120, 900, 'high elf'], Elf: [90, 700, 'elf'], Orc: [18, 60, 'orc'], Ent: [600, 6000, 'ent'],
    Lizardmen: [18, 80, 'one of the lizardfolk'], Fishfolk: [18, 140, 'one of the fishfolk'], Gnoll: [18, 45, 'gnoll'], Goblin: [18, 60, 'goblin'], Giant: [60, 600, 'giant'],
    Gargoyle: [150, 1500, 'gargoyle'], Unicorn: [100, 1200, 'unicorn'], Dragon: [200, 3000, 'dragon'], 'Eastern Dragon': [300, 5000, 'dragon'], Werewolf: [18, 90, 'werewolf'],
    Dhampir: [20, 250, 'dhampir'], Witch: [20, 220, 'witch'], Wizard: [30, 300, 'wizard'], Demigod: [18, 400, 'demigod'], Siren: [80, 900, 'siren'], Djinn: [900, 5000, 'djinn'],
    Kraken: [500, 8000, 'kraken'], Dryad: [50, 1000, 'dryad'], Centaur: [18, 150, 'centaur'], Minotaur: [20, 200, 'minotaur'], Cyclops: [60, 900, 'cyclops'], Naga: [40, 500, 'naga'],
    Cyberpunk: [18, 58], Spacefarer: [20, 72], Cyborg: [22, 80], Alien: [30, 400, 'their kind'],
    Wyvern: [40, 300, 'wyvern'], Superhero: [19, 70], Villain: [24, 80], 'Medieval Knight': [18, 62],
    Amazonian: [18, 70], Barbarian: [18, 65], 'Dark Elf': [90, 700, 'dark elf'], Ghoul: [50, 600, 'ghoul'], Gorgon: [200, 3000, 'gorgon'], Lamia: [100, 1000, 'lamia'],
    Nephilim: [40, 900, 'one of the nephilim'], Valkyrie: [300, 3000, 'valkyrie'], 'Loch Monster': [300, 4000, 'loch monster'], Wuxia: [18, 80], Xianxia: [20, 1200, 'cultivator']
  };
  const CASTER_SPAN = [24, 180, 'mage'];
  const rint = (a, b) => Math.round(a + Math.random() * (b - a));
  const num = n => n.toLocaleString('en-GB');
  // "an elf", "a unicorn", and phrases that bring their own words ("their kind", "one of the fishfolk") as they are.
  const an = w => /^(their|one of|the) /.test(w) ? w : (/^[aeiou]/i.test(w) && !/^(uni|use|eu)/i.test(w) ? 'an ' : 'a ') + w;
  // Ages that are not just a number.
  const SPECIAL_AGE = {
    'Eldritch Being': () => ({value: 'Older than the stars', note: pick(["it remembers the dark before the first light","it counts in aeons, when it counts at all","asking makes the lights flicker"])}),
    Vampire: () => ({value: 'Looks ' + rint(22, 38), note: 'born ' + num(rint(120, 900)) + ' years ago'}),
    Angel: () => ({value: 'Ageless', note: pick(["older than most mountains","was there when the stars were lit","counts time in prayers, not years"])}),
    Demon: () => ({value: 'Ageless', note: pick(["remembers the first fire","older than any name for it","has lost count, and does not care"])}),
    Devil: () => ({value: 'Ageless', note: pick(["remembers the first bargain","older than the contract it carries","will not say, and it is in the small print"])}),
    Fae: () => ({value: 'Unknown', note: pick(["asking is considered very rude","time runs differently under the hill","gives a different answer every time"])}),
    'Incubus and Succubus': () => ({value: 'Ageless', note: 'looks exactly as old as you like'}),
    Wraith: () => ({value: 'Dead ' + num(rint(40, 900)) + ' years', note: 'died at ' + rint(20, 70)}),
    Banshee: () => ({value: 'Dead ' + num(rint(60, 1200)) + ' years', note: 'died at ' + rint(20, 60)}),
    Elemental: () => ({value: rint(2, 40) + ' centuries', note: pick(["as old as the river that made them","born in the first storm of the age","older than the mountain they woke in"])}),
    God: () => ({value: 'Older than the world', note: pick(["or so the priests insist","give or take an age","and does not look a day over forever"])}),
    Kitsune: ctx => { const tails = ctx?.tails || rint(1, 9); return {value: num(tails * 100 + rint(0, 99)), note: tails + (tails === 1 ? ' tail' : ' tails') + (tails === 9 ? ', the most there are' : ' so far')}; },
    Phoenix: () => ({value: rint(18, 90) + ' this time', note: 'reborn ' + rint(4, 60) + ' times'}),
    Android: ctx => ({value: 'Built ' + (ctx?.online || rint(18, 60)) + ' years ago', note: pick(["looks about thirty","last serviced in spring","still under warranty, just"])}),
    'Artificial Intelligence': ctx => ({value: 'Online ' + (ctx?.online || rint(18, 60)) + ' years', note: pick(["which is several lifetimes, to it","first woke during a thunderstorm","has been rebooted twice"])})
  };
  const ageFor = (section, key, ctx) => {
    if (SPECIAL_AGE[key]) return SPECIAL_AGE[key](ctx);
    const span = section === 'Caster' ? CASTER_SPAN : LIFESPAN[key] || [20, 88];
    const [lo, hi, kind] = span, age = rint(lo, hi), f = (age - lo) / (hi - lo);
    if (!kind) {
      // People: plain ages, with a note now and then.
      if (chance(.06)) return {value: 'Claims ' + Math.max(18, age - rint(8, 20)), note: 'which nobody believes'};
      const fits = [age >= 25 && age <= 50 && 'in their prime', age >= 30 && 'old enough to know better', age >= 35 && 'though they look younger', age >= 60 && age <= 78 && 'and wiser for it'].filter(Boolean);
      const note = age < 23 ? pick(["just starting out","young, and in a hurry",""]) : age > 78 ? pick(["still sharp as a tack","and not slowing down","with stories to prove it"]) : chance(.25) && fits.length ? pick(fits) : '';
      return {value: String(age), note};
    }
    const note = f < .15 ? 'young for ' + an(kind) : f < .55 ? 'in their prime' : f < .85 ? 'getting on, for ' + an(kind) : 'ancient, even for ' + an(kind);
    return {value: num(age), note};
  };
  // "a brewer of famous ale" becomes Brewer, of famous ale.
  const callingOf = role => {
    const r = String(role).replace(/^(a|an|the) /i, '').trim();
    // "the child of a god and a fisherman" is about their parents, so the sheet says what they are: a demigod.
    if (/^child of /i.test(r)) return {value: 'Demigod', note: r};
    const m = r.match(/^(.+?)( (?:who|of|with|at|in|aboard|from|for|on|to|that|whose|born) .+)$/);
    const value = m && m[1].split(' ').length <= 4 ? m[1] : r, note = m && m[1].split(' ').length <= 4 ? m[2].trim() : '';
    return {value: cap(value.replace(/,\s*$/, '')), note};
  };
  const PEOPLE_SECTIONS = ["Fantasy","Mythology","Caster","Real Names","Sci Fi","Hero"];
  // Every age is 18 or over (Kindroid does not allow characters under 18), whatever the tables above say.
  const ADULT = 18;
  const adult = fact => /centur|^Dead /.test(fact.value) ? fact : ({...fact, value: String(fact.value).replace(/\d[\d,]*/, n => { const v = +n.replace(/,/g, ''); return v < ADULT ? String(ADULT) : n; })});
  function factsFor(ctx, section, key) {
    if (section === 'Government') return ctx.govFacts || null;
    if (!PEOPLE_SECTIONS.includes(section)) return null;
    if (section === 'Sci Fi' && !["Cyberpunk","Spacefarer","Android","Cyborg","Alien","Artificial Intelligence"].includes(key)) return null;
    const facts = [{label: 'Age', ...adult(ageFor(section, key, ctx))}];
    if (ctx.calling) facts.push({label: 'Calling', ...callingOf(ctx.calling)});
    return facts;
  }
  function tell(ctx, name, section, key) {
    const tales = FORGE.tales;
    // Alien settlements, artifacts, creatures and plants have alien stories (no humans in them).
    if (key === 'Alien' && section !== 'Sci Fi' && tales.alien) return tales.alien(ctx, section);
    if (section === 'Artifact') return tales.artifact(ctx, key);
    if (section === 'Pathogen') return tales.pathogen(ctx, key);
    if (section === 'Real Names') return tales.real(ctx, key);
    if (section === 'Sci Fi') return tales.scifi(ctx, key);
    if (section === 'Pet') return tales.pet(ctx, key);
    if (section === 'Place' && window.LANDFORMS?.includes(key)) return tales.landform(ctx, key);
    if (['Place', 'City', 'Town'].includes(section)) return tales.place(ctx, section, key);
    if (section === 'Building') return tales.landform(ctx, key);
    if (["Faction","Religion","Company","Bank","Band","Sport","Drink","Apocalypse","Book","Alchemy","Language"].includes(section)) return tales.group(ctx, key);
    if (section === 'Plant') return tales.plant(ctx, key);
    if (section === 'Government') return tales.government(ctx, key, name);
    if (section === 'Tavern') return tales.tavern(ctx, key);
    if (section === 'Spell') return tales.spell(ctx, key);
    if (section === 'Monster') return tales.monster(ctx, key);
    if (section === 'Caster') return tales.caster(ctx, key);
    return tales.person(ctx, section, key);
  }
  // write() is the same, as plain text: the story, then each list as a sentence.
  const write = (name, section, key) => { const {text, notes, facts} = forge(name, section, key); return [...(facts || []).map(f => f.label + ': ' + f.value + (f.note ? ', ' + f.note : '') + '.'), text, ...notes.map(n => n.title + ': ' + n.items.map(i => (i.tag ? i.tag.toLowerCase() + ', ' : '') + i.text).join('; ') + '.')].join(' '); };
  // An age the user chose, said the way the Forge says ages for that kind ("300, young for an elf").
  const ageAt = (section, key, n) => {
    const span = section === 'Caster' ? CASTER_SPAN : LIFESPAN[key]; if (!span || !span[2]) return null;
    const [lo, hi, kind] = span, f = (n - lo) / (hi - lo);
    return {value: num(n), note: f < 0 ? 'very young for ' + an(kind) : f < .15 ? 'young for ' + an(kind) : f < .55 ? 'in their prime' : f < .85 ? 'getting on, for ' + an(kind) : f <= 1 ? 'ancient, even for ' + an(kind) : 'older than ' + (/^their /.test(kind) ? kind : 'any ' + kind.replace(/^one of the /, '')) + ' should be'};
  };
  return {write, forge, ageAt};
})();

