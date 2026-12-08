// Fable Forge stories for Governments (loaded the first time a story is forged; see lazy.js).
(() => {
  const {pick, W, place, COINED} = GOV_SHARED;
  // ---- Fable Forge: a short history of the nation, and its character sheet (type, ruler, capital, motto) ----
  const {nameFrom, compose} = FORGE;
  // A ruler with a known gender, so their title can match: Queen Hitomi Watanabe, King Dominik Klimaszewski.
  const personOf = (section, keys) => {
    const e = catalog[section]?.[Array.isArray(keys) ? pick(keys) : keys];
    if (!e || e.titles) return null;
    const g = pick(['male', 'female'].filter(x => e[x]?.length)), last = e[g + 'Last'] || e.last;
    return {name: pick(e[g]) + (last?.length ? ' ' + pick(last) : ''), g};
  };
  const PAIRS = [['King', 'Queen'], ['Emperor', 'Empress'], ['Grand Duke', 'Grand Duchess'], ['Prince Regent', 'Princess Regent'], ['Fae King', 'Fae Queen'], ['Lich-King', 'Lich-Queen'],
    ['Lich-Lord', 'Lich-Lady'], ['High Priest', 'High Priestess'], ['Chairman', 'Chairwoman'], ['Grand Abbot', 'Grand Abbess'], ['Holy Father', 'Holy Mother']];
  const titleFor = (title, g) => { for (const [m, f] of PAIRS) if (title === m || title === f) return g === 'female' ? f : m; return title; };
  const rulerOf = kind => kind === 'Magical' ? personOf('Caster', ['Wizard', 'Necromancer', 'Seer', 'Druid', 'Warden'].filter(k => catalog.Caster?.[k])) || personOf('Fantasy', 'Wizard')
    : kind === 'Star' ? personOf('Sci Fi', ['Spacefarer', 'Cyberpunk']) : personOf('Real Names', ['United Kingdom', 'France', 'Germany', 'Italy', 'Spain', 'Poland', 'Brazil', 'Nigeria', 'Japan', 'India', 'Mexico', 'Sweden', 'Greece', 'Egypt', 'Iran', 'Kenya', 'Argentina', 'Türkiye'].filter(k => catalog['Real Names'][k]));
  const person = kind => kind === 'Magical' ? nameFrom('Caster', ['Wizard', 'Necromancer', 'Seer', 'Druid', 'Warden'].filter(k => catalog.Caster?.[k])) || nameFrom('Fantasy', 'Wizard')
    : kind === 'Star' ? nameFrom('Sci Fi', ['Spacefarer', 'Cyberpunk']) : nameFrom('Real Names', ['United Kingdom', 'France', 'Germany', 'Italy', 'Spain', 'Poland', 'Brazil', 'Nigeria', 'Japan', 'India', 'Mexico', 'Sweden', 'Greece', 'Egypt', 'Iran', 'Kenya', 'Argentina', 'Türkiye'].filter(k => catalog['Real Names'][k]));
  const LORE = {
    Monarchy: {ruler: 'Sovereign|High Monarch|Emperor|Grand Duke|Prince Regent|King|King', how: `the crown passes to the eldest heir, and has done for eleven generations
the nobles choose a new monarch from among the royal cousins
the heir must first pull the old sword from the palace steps
the crown goes to whoever the old monarch named, which has caused three civil wars`,
      founded: `after a duke crowned himself in a borrowed crown
when three rival houses were united by a marriage
after the old empire fell apart
when the first king drove the raiders from the valley`, life: `Its people love a royal wedding and complain about the taxes
Every town has a statue of the founding monarch, most of them unflattering
Court is all ceremony, gossip and very tall hats`, trouble: `the heir has run off to become a sailor
two cousins both claim the throne, and both have armies
the treasury is empty and the palace roof leaks
a prophecy says the dynasty will end with this monarch`,
      motto: 'Crown and Country|By Right and By Blood|The Throne Endures|Steadfast in Storm|One Crown, One Realm'},
    Republic: {ruler: 'President|First Consul|Chancellor|Speaker|Doge|Prime Minister', how: `elections are held every five years, and are taken very seriously
the parliament chooses a leader, who can be voted out at any time
two consuls rule together for one year, then step down
the Doge is chosen by a lottery so complicated nobody can bribe it`, founded: `after the last king was politely asked to leave
when the merchants bought the city's freedom
after a revolution that is still celebrated with fireworks
when the provinces wrote a constitution in a single night`,
      life: `Its people argue about politics in every café
Newspapers are many, loud and very rude about the government
Every citizen is expected to vote, and most actually do`, trouble: `the election was won by a single, disputed vote
the senate has not agreed on anything in three years
a popular general is talking about "restoring order"
corruption scandals keep sinking one leader after another`,
      motto: 'Liberty and Law|Many Voices, One Voice|For the Common Good|Free and Faithful|By the People'},
    Dictatorship: {ruler: 'Supreme Leader|Protector|First Marshal|Chairman|Director|General-President|Leader', how: `the leader rules for life, and names a successor in a sealed letter
power passes to whoever controls the army
officially there are elections, but there is only one name on the ballot
nobody has ever found out, because the leader has never died, officially`,
      founded: `after a general marched on the capital
when emergency powers were granted, and never given back
after a revolution that went very differently than promised
when a popular party won an election and then cancelled all the others`, life: `Portraits of the leader hang in every room, by law
Its people speak carefully, especially on the telephone
The parades are enormous, and attendance is not optional
Its newspapers all say the same thing, in the same order`,
      trouble: `the leader has not been seen in public for months
an underground press is printing jokes about the leader
the army is quietly unhappy
a famous poet has gone missing`, motto: 'Order Above All|One Will, One Nation|Strength Through Unity|Vigilance Is Freedom|Iron Before Gold'},
    Theocracy: {ruler: 'High Priest|Oracle|Archprelate|Prophet|Grand Abbot|Holy Father', how: `the oracle names the next ruler while in a trance
the priests elect one of their own, by sending up coloured smoke
the next high priest is found by a sign: a dream, a birthmark, or a white bird landing on their shoulder
the gods choose, by means of a very old and very complicated dice game`,
      founded: `after a prophet walked out of the desert with a set of laws
when the temple was the only thing left standing after the flood
after a miracle at the city gates, which is still debated
when the monasteries united against a tyrant`, life: `Bells mark every hour of the day, and everyone stops to pray
Every law begins with a quotation from scripture
Pilgrims arrive by the thousand every spring`, trouble: `two factions of priests disagree about a single word of scripture
a new prophet has appeared in the countryside
the holy relic in the cathedral has been found to be a fake
the oracle has been silent for a year`, motto: 'By Grace Alone|The Light Leads|Faith and Fire|As It Is Written|Kneel and Be Lifted'},
    Oligarchy: {ruler: 'First Merchant|Chairman of the Board|Guildmaster|Treasurer|Council of Nine', how: `seats on the council are bought, and very expensive
the richest family names the next chairman
the guilds vote, one vote per thousand gold crowns
the council chooses its own new members, always from the same families`, founded: `when the trading companies bought out the old prince
after the guilds took over the city to stop a war that was bad for business
when the bank called in the king's debts
after a charter was signed by the twelve richest families`,
      life: `Everything has a price, including justice
Its markets are the busiest in the world
Its people are either very rich or very busy`, trouble: `two great families are fighting a trade war
a crash on the exchange has ruined half the council
the dockworkers are on strike
the treasury has been quietly emptied by its own treasurer`, motto: 'Profit and Prudence|Gold Speaks|Every Debt Repaid|Trade Brings Peace|What Is Weighed Is True'},
    Collective: {ruler: 'Assembly|Council of Delegates|Rotating Speaker|People’s Committee|Moot', how: `every adult has a vote in the great assembly
delegates are chosen by lot and serve for one season
decisions are made by consensus, which can take weeks
the speaker changes every day, alphabetically`, founded: `after the workers took over the mills
when the villages stopped paying taxes to a distant lord
after the old government simply collapsed and nobody missed it
when a strike that was supposed to last a week lasted forever`,
      life: `Meetings are long, passionate and fuelled by soup
Everyone takes a turn at every job, including the unpleasant ones
Its people own almost nothing, and share almost everything`, trouble: `the assembly has been arguing about a bridge for three years
a neighbouring kingdom is massing troops on the border
a faction wants to elect a single leader, just for emergencies
nobody can agree who left the barn door open`, motto: 'Together|Bread and Roses|Each to Each|No Masters|Many Hands'},
    Federation: {ruler: 'Federal Chancellor|High Commissioner|Council of Members|Speaker of the League|Grand Marshal', how: `each member state takes a turn at leading, for one year each
the member states vote, weighted by population
the leader is chosen at a great congress every seven years
the oldest member state always leads, which the others resent`, founded: `when seven cities signed a pact against the pirates
after a war that every member lost
when the river towns agreed to share one toll
after a long winter forced the clans to work together`, life: `Every member keeps its own laws, language and food, and argues about the others
The great congress is part politics, part festival
Its people are proud of their town first and the union second`,
      trouble: `one member state is threatening to leave
the members cannot agree on a common coin
the smallest member has the deciding vote, and knows it
an old border dispute between two members has turned nasty`, motto: 'Stronger Together|Many Banners, One Road|From Many, One|In Union, Strength|The Bond Holds'},
    Magical: {ruler: 'Archmage|Dragon-Sovereign|Lich-Lord|Fae King|Grand Druid|First Witch', how: `the most powerful mage rules until a stronger one challenges them
the dragon rules until it sleeps, which can be a few centuries
the ruler is already dead, and intends to stay in charge
power passes at midsummer to whoever the fae court chooses`, founded: `after the mages' tower survived a war that flattened the rest
when a dragon decided it would rather rule than burn
after a ritual went wrong in an interesting way
when the old forest woke up and took back its land`,
      life: `Magic is taxed, licensed and used for everything, including the plumbing
Its people are polite to anything that might be a disguised wizard
Odd things happen on its roads after dark, and everyone is used to it`, trouble: `an apprentice has stolen a forbidden spellbook
the ruling dragon is due to wake up soon, in a bad mood
the ley lines are drying up
a rival tower is gathering power across the border`, motto: 'Knowledge Is the Crown|Power Bound by Oath|What Is Woven Holds|We Remember|Ever the Flame'},
    Star: {ruler: 'Director|Prime Node|Chief Executive|First Coordinator|the Consensus', how: `an AI chooses the most suitable candidate, and nobody argues
board seats are held by the largest shareholders
the citizens vote through their neural implants, every hour
the colonies each send one uploaded mind to the senate`, founded: `when the first colony ships declared independence
after a megacorporation bought the whole solar system
when an AI was asked to "fix" a broken government, and did
after the long war between the inner and outer worlds`, life: `Every citizen has a number, a rating and a very long contract
Its stations hum day and night with traffic from a hundred worlds
Life is comfortable, efficient and closely monitored`, trouble: `a colony on the rim has stopped answering calls
the governing AI has started asking philosophical questions
pirates are raiding the outer shipping lanes
a data leak has revealed who really owns the government`, motto: 'Onward and Outward|Optimise|Per Aspera|The Stars Are Ours|Data Is Destiny'}
  };
  // Some types bring their own ruler and their own way of passing power on.
  const BY_TYPE = {
    Magocracy: ['Archmage', 'the most powerful mage rules until a stronger one challenges them to a duel'],
    Dracocracy: ['Dragon-Sovereign', 'the dragon rules until it sleeps, which can be a few centuries, and a regent keeps its seat warm'],
    Necrocracy: ['Lich-Lord', 'the ruler is already dead, and intends to stay in charge'],
    'Lich-kingdom': ['Lich-King', 'nothing ever passes on: the lich-king has ruled for six hundred years and plans to rule for six hundred more'],
    'Fae court': ['Fae Queen|Fae King', 'power passes at midsummer to whoever the court chooses, for reasons no mortal understands'],
    'Druidic circle': ['Grand Druid', 'the oldest oak in the sacred grove is asked, and the druids interpret the rustle of its leaves'],
    'Witch-council': ['First Witch', 'the coven chooses a new First Witch by brewing, and the best potion wins'],
    'Elemental pact': ['Speaker of the Elements', 'the Speaker is whoever the four elementals agree on, which is rare and takes years'],
    Technocracy: ['Chief Engineer|First Scientist', 'the best-qualified expert is chosen by a panel of other experts, after a very long exam'],
    'Algorithmic state': ['the Algorithm', 'an algorithm chooses the next leader, and nobody is quite sure how'],
    'Megacorp charter': ['Chief Executive', 'board seats belong to the largest shareholders, who choose the next chief executive'],
    'Hive mind': ['the Hive', 'there is no single ruler: every citizen is part of the decision, all the time'],
    'Uploaded senate': ['the Senate of Minds', 'each colony sends one uploaded mind to the senate, where they serve forever'],
    'AI regency': ['the Regent Intelligence', 'the AI rules until the heir comes of age, which it keeps postponing'],
    'Military junta': ['First Marshal|General-President', 'power passes to whoever the generals agree on, behind closed doors'],
    'Personality cult': ['Beloved Leader|Eternal Leader', 'the leader rules for life, and the portraits are already being painted for the next one']
  };
  // Invented arrangements: who sits at the top, for "Rotating triumvirate of the Bell" and the like.
  const WHO_RULER = {Monarchy: 'Monarch', Council: 'the Council', Tribunal: 'the Tribunal', Directorate: 'Director', Assembly: 'the Assembly', Regency: 'Regent',
    Triumvirate: 'the Triumvirs', Synod: 'the Synod', Parliament: 'the Parliament', Duumvirate: 'the two Duumvirs', Stewardship: 'Steward', Moot: 'the Moot'};
  const STRANGE_LORE = {how: `nobody fully understands how power passes, including the rulers
the rules for choosing the next ruler fill eleven books, and the books disagree
every few years power changes hands in a ceremony the people call "the Shuffle"
the next ruler is whoever finds the hidden token during the spring festival`,
    founded: `after a bet between two kings went badly for both
when a committee met to fix the old government and never stopped
after a storm destroyed the old capital and nobody wanted to rebuild it the old way
when a philosopher's joke was written into law by mistake`,
    life: `Visitors find the customs baffling, and the locals find the visitors baffling
Its people are fiercely proud of a system they cannot explain
Every law is written twice, once seriously and once as a song`,
    trouble: `neighbouring countries think the whole arrangement is a joke
a reform movement wants something more ordinary
the founders' original rulebook has been lost
a clever lawyer has found a loophole that would make them ruler`, motto: 'Strange but Steady|It Works, Somehow|Odd and Proud|Ask Again Tomorrow|Not Like the Others'};
  // Invented forms take the lore of whatever they resemble most, and explain themselves.
  const loreFor = (kind, type) => {
    if (kind !== 'Strange') return LORE[kind];
    if (/Monarchy|Regency|Stewardship/.test(type)) return LORE.Monarchy;
    if (/Synod|Drowned God|Morning Star|Sacred/.test(type)) return LORE.Theocracy;
    if (/Ledger|Salt Road/.test(type)) return LORE.Oligarchy;
    if (/Assembly|Moot|Parliament|Lottery|Silent Vote/.test(type)) return LORE.Collective;
    return pick([LORE.Monarchy, LORE.Republic, LORE.Collective, LORE.Federation, LORE.Magical]);
  };
  const W2 = s => s.split('\n').map(x => x.trim()).filter(Boolean);
  FORGE.tales.government = (ctx, key, rawName) => {
    // A country of someone's own (Fable Forge, Custom) passes its capital, motto, type and ruler in FORGE.hint, so the story agrees with its sheet.
    const hint = FORGE.hint || {};
    // (If no government list has arrived yet there is nothing to borrow a type from, so it is the category's own name.)
    const type = hint.type || GOV_TYPE[rawName] || pick(Object.values(GOV_TYPE)) || catalog.Government?.[key]?.displayName || key, kind = GOV_KIND[rawName] || key, L = loreFor(kind, type);
    const coined = COINED[type];
    const special = BY_TYPE[type], who = kind === 'Strange' && !coined ? WHO_RULER[(type.match(/\b(Monarchy|Council|Tribunal|Directorate|Assembly|Regency|Triumvirate|Synod|Parliament|Duumvirate|Stewardship|Moot)\b/i) || [])[1]?.replace(/^./, c => c.toUpperCase())] : null;
    const chosen = hint.ruler || rulerOf(kind) || {name: 'Ilsa Varrow', g: 'female'}, ruler = chosen.name, title = titleFor(special ? pick(W(special[0])) : who || pick(W(L.ruler)), chosen.g), capital = hint.capital || (kind === 'Star' ? nameFrom('City', 'Futuristic') : nameFrom('City', ['Coastal', 'Inland'])) || place();
    const motto = hint.motto || pick(W((kind === 'Strange' && Math.random() < .5 ? STRANGE_LORE : L).motto));
    const council = /^the |Council|Assembly|Consensus|Committee|Moot|Members|Delegates/.test(title);
    const group = council ? 'the ' + title.replace(/^the /i, '') : '';
    const strange = kind === 'Strange' ? STRANGE_LORE : null;
    Object.assign(ctx, {type: type.toLowerCase(), founded: W2((strange || L).founded), life: W2((strange || L).life), trouble: W2((strange || L).trouble),
      how: special ? [special[1]] : W2((strange || L).how), motto, capital, ruler: council ? group : title + ' ' + ruler, meaning: coined || ''});
    ctx.govFacts = [
      {label: 'Type', value: type},
      // An invented "-ocracy" is ruled by whatever its name says (unless it has a ruler of its own, like a dracocracy's dragon).
      coined && !special ? {label: 'Ruler', value: coined.charAt(0).toUpperCase() + coined.slice(1)} : {label: 'Ruler', value: council ? group.replace(/^the /, 'The ') : title + ' ' + ruler},
      {label: 'Capital', value: capital},
      {label: 'Motto', value: '“' + motto + '”'}
    ];
    return compose(ctx, [
      `{lead} is a {type}, founded {founded}
{lead}, a {type}, was founded {founded}
Founded {founded}, {name} is a {type}`,
      coined ? `As a {type}, it is ruled by {meaning}` : `It is ruled by {ruler} from the capital, {capital}
{ruler} governs from {capital}
Power sits with {ruler}, in {capital}`,
      `When the time comes, {how}
By law, {how}`,
      {p: .7, s: `{life}`},
      `These days, {trouble}
Lately, {trouble}
The talk in {capital} is that {trouble}`
    ], 1);
  };
})();
