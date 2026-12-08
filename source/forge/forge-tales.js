// Fable Forge, part 2: artifacts and pathogens.
FORGE.tales = {};
(() => {
  const {pick, chance, nameFrom, compose, THEMES} = FORGE;
  const lower = s => s.charAt(0).toLowerCase() + s.slice(1);
  // Mid-sentence form of a place: "the Archduchy of Silverfell", "the Chrome District", "Wolfvald".
  const placeMid = n => !n ? 'a land no map remembers' : /^the /i.test(n) ? 'the ' + n.slice(4) : / of /.test(n) ? 'the ' + n : n;
  FORGE.placeMid = placeMid;
  FORGE.lower = lower;

  // ---- Artifacts ----
  // What the name says the thing is: a crown is worn, a tome is read, a horn is played.
  const FORMS = [
    [/\b(sword|blade|sabre|saber|falchion|scimitar|cutlass|rapier|claymore|edge)s?\b/, 'weapon', 'its wielder'],
    [/\b(dagger|knife|dirk|stiletto|kris)s?\b/, 'weapon', 'its wielder'],
    [/\b(axe|hatchet|cleaver|hammer|maul|mace|warhammer|club|flail)s?\b/, 'weapon', 'its wielder'],
    [/\b(spear|lance|pike|glaive|halberd|trident|javelin|bow|longbow|crossbow|sling|arrow)s?\b/, 'weapon', 'its wielder'],
    [/\b(shield|buckler|aegis|helm|helmet|breastplate|cuirass|hauberk|gauntlet|bracer|vambrace|mail)s?\b/, 'armour', 'its wearer'],
    [/\b(crown|diadem|circlet|tiara|coronet|ring|band|signet|amulet|pendant|locket|necklace|torc|talisman|brooch|medallion|chain|choker|earring|bangle|bracelet)s?\b/, 'worn', 'its wearer'],
    [/\b(cloak|mantle|robe|cape|veil|shroud|hood|mask|belt|girdle|sash|glove|boot|slipper)s?\b/, 'worn', 'its wearer'],
    [/\b(tome|book|grimoire|codex|scroll|tablet|map|chart|journal|ledger|manuscript|letter|psalter|almanac|atlas)s?\b/, 'book', 'its reader'],
    [/\b(staff|wand|rod|sceptre|scepter|stave|crook)s?\b/, 'staff', 'its wielder'],
    [/\b(orb|sphere|crystal|prism|lens|eye|mirror|glass|looking-glass|spyglass|monocle)s?\b/, 'seeing', 'whoever looks into it'],
    [/\b(cup|chalice|grail|goblet|cauldron|flask|vial|bowl|urn|ewer|tankard|bottle|decanter|jar)s?\b/, 'vessel', 'whoever drinks from it'],
    [/\b(harp|lyre|lute|flute|horn|bell|drum|pipe|pipes|whistle|fiddle|bagpipe|ocarina|chime)s?\b/, 'instrument', 'whoever plays it'],
    [/\b(lantern|lamp|candle|torch|beacon|brazier|candlestick)s?\b/, 'light', 'whoever carries it'],
    [/\b(key|lock|padlock)s?\b/, 'key', 'its keeper'],
    [/\b(compass|hourglass|astrolabe|sextant|clock|watch|dial|orrery|abacus|scales)\b/, 'device', 'its keeper'],
    [/\b(stone|gem|jewel|shard|heart|pearl|idol|statue|figurine|skull|bone|tooth|feather|seed|egg|coin|die|dice|token|totem|icon|seal|reliquary|casket|box|chest)s?\b/, 'relic', 'its keeper'],
    [/\b(banner|standard|flag|pennant)s?\b/, 'banner', 'whoever carries it'],
    [/\b(needle|spindle|loom|thread|quill|pen|brush|chisel|anvil|tongs|plough|sickle|spade|shovel|net|saddle|bridle|oar|rudder|anchor)s?\b/, 'tool', 'whoever uses it']
  ];
  const FORM_POWERS = {
    weapon: `has never been beaten in a duel
can cut through stone as easily as cloth
returns to the hand of {holder} when thrown
cannot harm the innocent
sings when it is drawn in a just cause
grows heavier against a friend and lighter against a foe
remembers every fighting style it has ever faced
cannot be broken, though many have tried`,
    armour: `turns aside any arrow
cannot be pierced by any blade made by mortal hands
makes {holder} unseen while they stand perfectly still
grows to fit whoever wears it
warns {holder} of danger with a cold shiver
heals its own dents overnight`,
    worn: `lets {holder} understand every language
hides {holder} from anyone who means them harm
makes {holder} remembered by everyone they meet
shows {holder} the true face of a liar
keeps {holder} from harm for one night in every year
grows warm when someone {holder} loves is in danger
lets {holder} change their face for a single day
makes {holder} impossible to forget, or to ignore`,
    book: `writes new pages by itself when no one is watching
answers any question written in its margins
shows each reader a different story
holds a spell on every page, and no two are alike
can never be read in the same order twice
records everything said in the room where it is kept
lets {holder} step into any story it tells`,
    staff: `doubles the strength of any spell cast through it
can split a river or raise a wall of earth
points the way to anything {holder} has lost
calls rain or sunshine at a word
grows a new leaf for every spell it casts
lets {holder} speak with the wind`,
    seeing: `shows whatever is happening anywhere {holder} names
shows the past of anything held up to it
reveals anyone in disguise
shows a glimpse of the future, but never the whole of it
shows the true heart of anyone reflected in it
lets {holder} see through any wall`,
    vessel: `never runs dry
turns water to wine, and wine back to water
cures any sickness of whoever drinks from it
reveals poison by turning black
grants a long life to anyone who drinks from it once a year
makes any drink taste like home`,
    instrument: `can be heard in every corner of the kingdom
puts anyone who hears it into a deep sleep
calls the dead to rise and fight once more
makes anyone who hears it tell the truth
can bring down a wall with a single note
calls every bird for a mile around`,
    light: `never goes out, even underwater
shows the way to whatever {holder} seeks
reveals invisible things in its glow
keeps the dead and the dark at bay
shows writing that cannot be seen by any other light
lights only the path of someone with a true heart`,
    key: `opens any door, but only once
locks a door so that nothing can open it again
opens doors that were never there before
opens the one door {holder} most needs
can open the gates between worlds
opens any heart, which is far more dangerous`,
    device: `always points to what {holder} most desires
can turn back time by a single hour
measures how long anyone has left to live
always shows the way home
counts down to something no one understands
tells {holder} exactly when to act`,
    relic: `heals any wound it is laid upon
brings good harvests to the land it is kept in
protects the city that guards it
speaks aloud once a century
grants a single wish to whoever is worthy
cannot be taken from its shrine against its will`,
    banner: `gives courage to every soldier who sees it
has never been carried in a lost battle
cannot be burned
makes an army seem twice its size`,
    tool: `makes everything it crafts perfect
can mend anything broken
never wears out
does a day's work in an hour
can make things that were never made before`
  };
  const formOf = name => {
    const low = name.toLowerCase();
    for (const [re, kind, holder] of FORMS) { const m = low.match(re); if (m) return {noun: m[1], kind, holder}; }
    return null;
  };

  const CULTURES = {
    Dwarven: {maker: () => nameFrom('Fantasy', 'Dwarven Names'), home: () => nameFrom('City', 'Dwarven'),
      owner: () => nameFrom('Fantasy', 'Dwarven Names'),
      made: `{name} was forged by {maker} in {t.origin}, deep beneath {home}
{name} was hammered out over {count} winters by {maker}, the greatest runesmith {home} has ever known
{name} was cast in the great forge of {home} by {maker}, who swore never to make its equal
{maker} of {home} made {name} {t.when}, working {for {years} years|without rest} by the light of the great forge
The runesmiths of {home} say {name} was {forged|made} by {maker} from {material}, {t.when}
{name} was the masterwork of {maker}, who {worked|beat} it out on the oldest anvil in {home}
Deep under {home}, {maker} spent {years} years making {name}, and would let no one see it until it was done
{name} was made by {maker} as a gift for the king of {home}, {t.when}`,
      material: `star-iron from the deepest mine
moon-silver from beneath the mountain
black steel folded a thousand times
gold from the roots of the mountain
stone harder than any metal
iron that has never known rust`,
      decor: `cut with runes of binding along every edge
set with three uncut gems
banded with gold
marked with the seal of the kings of {home}
engraved with the names of every king of {home}
carved with tiny scenes from the founding of {home}`,
      fate: `The dwarves of {home} still sing of the day it was lost
It is said only a true heir of {home} can lift it
Its maker's rune is cut so small it can only be read by candlelight
The dwarves of {home} have sworn to bring it home, however long it takes
{maker} never made anything again, and would not say why
Every dwarf of {home} knows its song, and none will sing it for outsiders
The forge where it was made has never been lit since
Dwarven merchants still ask after it in every market they visit`},
    Elven: {maker: () => nameFrom('Fantasy', ['Elf', 'High Elf']), home: () => nameFrom('City', 'Elven'),
      owner: () => nameFrom('Fantasy', ['Elf', 'High Elf']),
      made: `{name} was woven from {t.noun} and moonlight by {maker} in the last age of {home}
{name} was grown, not made, by the gardeners of {home}, and finished by {maker}
{name} was shaped by {maker} of {home} to mourn a love lost long ago
{maker} sang {name} into being {t.when}, in the high halls of {home}
{name} was made by {maker} for a mortal friend, {t.when}, and has outlived {count} of them
The elves of {home} say {name} was made from {material} by {maker}, who took a hundred years to finish it
{name} was a gift from the court of {home} to the first human king, carried across the sea by {maker}
{maker} made {name} in a single night, {t.when}, and slept for a year afterwards`,
      material: `silver-white wood that never rots
starlight caught in glass
moonstone and living silver
the bark of a tree as old as the world
pale gold, thin as a leaf
crystal as clear as spring water`,
      decor: `traced with leaves so fine they seem to move
set with a single pale stone
inscribed with a poem in the old tongue
woven through with threads of silver
carved with stars that match no sky anyone knows`,
      fate: `The elves of {home} say it remembers every hand that has held it
It was given to mortals once, and never asked back
Its true name is sung, not spoken
When it is near, the elves of {home} say, the trees lean closer to listen
{maker} still lives, they say, and still waits for it to come home
Elven songs speak of it, but never in front of humans
No elf of {home} will say where it is now, though they all seem to know
It is said to weep when an elf dies, wherever it is`},
    Orcish: {maker: () => nameFrom('Fantasy', 'Orc'), home: () => nameFrom('City', 'Orcish'),
      owner: () => 'the warchief ' + nameFrom('Fantasy', 'Orc'),
      made: `{name} was hacked from the iron of a fallen foe by the warchief {maker} of {home}
{name} was beaten out on a battlefield anvil by {maker}, still wet with the blood of the enemy
{name} was made in the pits of {home} by {maker}, and paid for with a hundred skulls
{maker} of {home} made {name} from {material}, {t.when}
{name} was {forged|made|beaten out} by the shaman-smith {maker} on the night {home} was founded
{maker} made {name} from the weapons of {count} defeated chieftains, melted down together in the great pit of {home}
{name} was a gift from the war-gods, or so {maker} said, and no one in {home} dared argue
{maker} won {name} in a duel with a giant, and carried it home to {home} {t.when}`,
      material: `black iron and bone
the melted blades of a hundred enemies
crude, heavy steel
iron and the tusks of a great boar
stone and sinew
scrap from the armour of fallen knights`,
      decor: `hung with teeth and trophies
daubed with war-paint that is never washed off
notched with a mark for every kill
wrapped in the hide of a great beast
stamped with the fist-mark of {home}`,
      fate: `Every warchief of {home} has fought for it, and most have died for it
It is never cleaned, for the clans say the blood keeps it strong
Its bearer is obeyed without question, until someone takes it from them
The war-drums of {home} beat louder when it is near
Orc mothers in {home} tell their children it will one day come back to lead them
The grave of {maker} is said to be empty, waiting for it to be returned
No orc of {home} will touch it without first drawing their own blood
The clans of {home} have a song about it, with a verse for every one who carried it`},
    Enchanted: {maker: () => nameFrom('Fantasy', ['Wizard', 'Witch']), home: () => placeMid(nameFrom('Place', 'Realm')),
      owner: () => nameFrom('Fantasy', ['Wizard', 'Witch']),
      made: `{name} was bound with {t.noun} by the sorcerer {maker} in {home}
{name} was enchanted by {maker} over a hundred nights, one rune for every night
{name} was made by {maker} to settle a wager with a demon, and the wager was won
{maker} enchanted {name} {t.when}, using a spell no one else has ever managed
{name} was a mistake: {maker} meant to make something else entirely, and has never quite worked out what went right
{maker} made {name} from {material}, then hid it for {years} years until it was ready
{name} began as an ordinary {form}, until {maker} spilled a potion on it {t.when}
{name} was made by {maker}, court enchanter of {home}, for a prince who never came back for it`,
      material: `glass blown with a breath of dragon smoke
silver washed in moonlight
wood from a tree struck by lightning
brass and a single trapped spark
crystal grown in a witch's cauldron
ordinary iron, which makes it all the stranger`,
      decor: `covered in tiny moving runes
set with a stone that changes colour with the weather
etched with a spell that spirals inward
marked with the sigil of {maker}
inlaid with mother-of-pearl in the shape of an eye`,
      fate: `The spell on it is still not fully understood
Its maker vanished the night it was finished
The wizards of {home} would give anything to study it
Three schools of magic claim it, and none of them has it
{maker} left a note with it that says only: do not let it near water
It has been sold at auction {count} times, and has never stayed with its buyer for long
Every attempt to copy it has ended in a small explosion
The witches of {home} still leave it offerings of milk and salt, just in case`},
    'Holy Artifact': {maker: () => (nameFrom('Fantasy', 'Angel') || '').split(', ')[0] || nameFrom('Mythology', 'Arthurian Legend'), home: () => nameFrom('City', ['Inland', 'Coastal']) || 'the old capital',
      owner: () => pick(['the pilgrim ', 'the abbess ', 'the hermit ', 'the healer ', 'the holy knight ']) + nameFrom('Mythology', ['Arthurian Legend', 'Greek-Inspired', 'Norse-Inspired']),
      made: `{name} was blessed by {maker} at the high altar of {home}, {t.when}
{name} was carried down from {t.origin} by {maker}, and set in the great temple of {home}
The priests of {home} say {name} was made by {maker} from {material}, and blessed in a single night of prayer
{name} has been kept in the sanctuary of {home} since {maker} first laid it there
{name} was found by a shepherd in a field of white flowers, and the priests of {home} have guarded it ever since`,
      material: `pure gold, untouched by any other hand
silver from a mountain spring
white stone that is warm to the touch
gold beaten thin as a leaf
crystal clear as rainwater`,
      decor: `set with seven small pearls
engraved with the prayers of a hundred pilgrims
ringed with tiny gold stars
marked with the sign of {home}
wrapped in a cloth that is never dusty`,
      fate: `Pilgrims walk for months just to stand near it
Its light is said to grow brighter when a kind deed is done nearby
The sick who touch it are said to sleep well for the first time in years
It is brought out once a year, and the whole city falls silent
No thief has ever managed to carry it further than the temple steps`},
    'Cursed Artifact': {maker: () => (nameFrom('Fantasy', ['Witch', 'Demon']) || '').split(', ')[0] || nameFrom('Fantasy', 'Wizard'), home: () => placeMid(nameFrom('Place', 'Realm')),
      // "The widow" is a woman and "the duke" a man, so their names come from the matching list (it used to give "the
      // widow Pierre Martin"); the collector, the thief and the heir can be anyone.
      owner: () => {
        const [title, g] = pick([['the duke', 'male'], ['the collector'], ['the widow', 'female'], ['the thief'], ['the heir']]);
        const e = catalog['Real Names']?.[pick(['United Kingdom', 'France', 'Italy'])], gg = g || pick(['female', 'male']), last = e && (e[gg + 'Last'] || e.last);
        return title + ' ' + (e?.[gg]?.length ? pick(e[gg]) + (last?.length ? ' ' + pick(last) : '') : nameFrom('Real Names', ['United Kingdom', 'France', 'Italy']) || 'Marlowe');
      },
      made: `{name} was cursed by {maker}, {t.when}, and has brought grief to every owner since
{maker} made {name} as revenge on the rulers of {home}, and it worked far too well
{name} was dug up in the ruins of {home}, and the diggers' luck turned that same night
{name} was a perfectly ordinary heirloom until {maker} laid a curse on it
Nobody knows who made {name}, only that {maker} was the first to regret owning it`,
      material: `black iron that is always cold
tarnished silver that will not polish
bone, very old and very smooth
dark glass that shows the wrong reflection
gold with a faint smell of smoke`,
      decor: `scratched with a warning in a language nobody reads
set with a single red stone like an eye
wrapped in a ribbon that keeps retying itself
marked with the crest of a family that no longer exists
engraved with the names of every owner, and there is room for one more`,
      fate: `Every owner has tried to throw it away, and every time it came back
It is said to whisper at night to whoever owns it
Its last owner sealed it in a wall, and the wall cracked
It cannot be sold, only given, and nobody wants it
It is kept in a locked box in a museum basement, and the guards will not go near it`},
    Relic: {maker: () => nameFrom('Mythology', ['Arthurian Legend', 'Greek-Inspired', 'Norse-Inspired']), home: () => placeMid(nameFrom('Place', 'Realm')),
      owner: () => pick(['the pilgrim ', 'the knight ', 'the hermit ', 'the healer ', 'the wandering saint ']) + nameFrom('Mythology', ['Arthurian Legend', 'Greek-Inspired', 'Norse-Inspired']),
      made: `Pilgrims carried {name} out of {t.origin}, and say it once belonged to {maker}
{name} was kept for a thousand years in the high sanctuary of {home}, where {maker} first set it down
{name} is all that remains of {maker}, the last saint of {home}
{name} was blessed by {maker} {t.when}, and has been holy ever since
Legend says {name} fell from the sky into the hands of {maker}
{name} was found in {t.origin} by {maker}, who built a shrine around it on the spot
{name} was carried into battle by {maker}, and was the only thing that came back
The monks of {home} say {name} was made by no hand at all, and that {maker} only found it`,
      material: `plain, dark wood worn smooth by prayer
old bronze, green with age
white stone that is warm to the touch
beaten gold over an iron core
something no smith has ever been able to name`,
      decor: `wrapped in faded silk
kept in a reliquary of gold and glass
marked with the sign of the old faith
worn bright where pilgrims have touched it
ringed with tiny carved saints`,
      fate: `Pilgrims still walk barefoot across {home} to touch it
Three thieves have tried to take it; none of them were ever seen again
It is brought out once a year, and the crowd falls silent
Sick children are carried for days to sleep one night beside it
The church and the crown of {home} have argued over it for a century
It is said that if it ever leaves {home}, the kingdom will fall
Its keepers take a vow of silence, and keep it
Miracles are reported near it every year, and some of them are even true`},
    'Ancient Artifact': {maker: () => pick(['the priest-kings of ', 'the sun-priests of ', 'the star-watchers of ', 'the first queen of ', 'the river-lords of ']) + pick(['Ur-Ashan', 'Tal Varesh', 'Kesh', 'Ombra', 'Nhamun', 'Zerath', 'Ilmarra', 'Sethara']),
      home: () => pick(['the buried city of Ur-Ashan', 'the jungle ruins of Tal Varesh', 'the desert tombs of Kesh', 'the drowned temples of Ombra', 'the mountain shrine of Ilmarra']),
      owner: () => pick(['the archaeologist Ada Marsh', 'the tomb-robber Silas Crane', 'the museum curator Imogen Rook', 'the collector Tomas Velde', 'the explorer Kofi Mensah', 'the scholar Leonora Vance']),
      made: `{name} was dug out of {home}, where it had lain since the days of {maker}
{name} was made by {maker}, and buried with them when their city fell
Nobody knows how {maker} made {name}; modern smiths cannot copy it
{name} turned up in a farmer's field, and was traced back to {maker}
{name} was found sealed in a chamber in {home}, untouched for three thousand years
The inscriptions on {name} say it was a gift from {maker} to the gods`,
      material: `green-black bronze, still sharp at the edges
gold so pure it is soft to the touch
polished obsidian that reflects the stars
carved basalt, heavy and cold
fired clay covered in tiny, perfect writing
a blue stone that is found nowhere else on earth`,
      decor: `covered in a script no one has fully read
carved with a procession of animal-headed figures
inlaid with turquoise and shell
marked with the positions of the stars on a single night
worn smooth in one place, as if held for centuries`,
      fate: `It sits in a museum, and the night guards will not walk past it alone
Three expeditions have argued over who found it first
Its inscription has been translated four times, and says something different each time
It is said to bring bad luck to anyone who takes it out of {home}
Scholars are still arguing about what it was for
A copy of it was made once, and the copy cracked in two the same night`}
  };

  const OWNER_FATE = `never lost a battle while it was in their hands
vanished soon afterwards
gave it away on their deathbed
was buried with it, for a while
swore it whispered to them at night
became a legend because of it
regretted it for the rest of their life
used it only once, and never spoke of it again`;
  const DESTINY = `change the fate of {city}
have to pay the price its makers never paid
finally learn its true name
be the last to hold it
wake what sleeps inside it
need it more than anyone ever has`;

  FORGE.tales.artifact = (ctx, key) => {
    const c = CULTURES[key] || CULTURES.Enchanted, form = formOf(ctx.name);
    Object.assign(ctx, {maker: c.maker() || 'a forgotten smith', home: c.home() || 'the old kingdom', owner: c.owner, material: FORGE.fill(pick(FORGE.lines(c.material)), ctx), decor: c.decor, fate: c.fate,
      holder: form ? form.holder : 'its bearer', form: form ? form.noun : 'trinket', thing: form ? form.noun : 'work',
      power: [...ctx.t.power, ...(form ? FORGE.lines(FORM_POWERS[form.kind]) : []), ...(ctx.u !== ctx.t ? ctx.u.power : [])],
      catch: [...ctx.t.catch, ...THEMES.plain.catch], ownerFate: OWNER_FATE, destiny: DESTINY,
      sign: ctx.t !== THEMES.plain ? ctx.t.sign : THEMES.plain.sign, signLow: () => lower(FORGE.fill('{sign}', ctx))});
    return compose(ctx, [
      c.made,
      {p: .6, s: `{sign}
It is {made of|wrought from|cut from|shaped from} {material}, {decor}
The {thing} is {material}, {decor}
{sign}, and it is {decor}
To look at, it is {material}, {decor}; {lower:sign}`.replace('{lower:sign}', '{signLow}')},
      `It {power}
They say it {power}
In the right hands, it {power}
Those who have held it swear that it {power}
{Its makers|The old songs|Every legend about it} {say|claim|swear} that it {power}
Its greatest gift is that it {power}
It is said to be the only {thing} in the world that {power}`,
      {p: .4, s: `{catch}
But it asks a price. {catch}
There is a catch, of course. {catch}`},
      {p: .7, s: `During {event}, it was carried by {owner}, who {ownerFate}
It was lost for {count} years, until {finder} found it {in a ditch by the road|in the roots of a fallen tree|at the bottom of an old well|in a field after the spring floods|inside a hollow wall|in an abandoned dragon's nest|wrapped in rags in a beggar's bundle}
{owner} carried it {in|during} {era}, and {ownerFate}
It has passed through {count} pairs of hands, and {owner} is the only one anyone remembers
It was stolen {once|twice|three times}, and each time it found its way back to {home}
It was given as a wedding gift between two royal houses, and caused a war within the year
For a time it hung above the fireplace of an inn in {city}, and no one knew what it was
A copy of it sits in the museum at {city}; the real one is {hidden}
{owner} won it in a game of dice, and lost everything else the same night`},
      `{fate}
Today it {lies|rests|waits} {hidden}
{fate}. Today it {lies|rests|waits} {hidden}
{Some say|It is said} that whoever holds it next will {destiny}
Where it is now, no one can say for certain; the best guess is that it is {hidden}`
    ], 2);
  };

  // ---- Pathogens ----
  const PATHOGEN = {
    Plague: {
      origin: `{name} first broke out among the river traders of {place}
{name} came ashore at {place} with a ship that carried no living crew
{name} was first recorded in the parish books of {place}, in a year still spoken of in whispers
{name} began in the crowded tenements of {place}, {t.when}
{name} first appeared among the miners of {place}, who had dug too deep
{name} arrived in {place} with a travelling fair, and stayed long after the fair had gone`,
      named: `the colour of the skin in its last days
the town where it first broke out, which has never quite lived it down
the sound of the cough it brings
the doctor who first wrote it down, and who did not survive it
the season it always seems to come back in`,
      spread: `It travels on the fleas of rats and the breath of the sick
It spreads through shared water and crowded markets
It moves along the trade roads, a day ahead of any warning
It hides in bales of cloth, and wakes when they are unpacked
It passes from hand to hand, and from coin to coin
It rides the river barges from town to town`,
      response: `Towns closed their gates to strangers and burned the clothes of the dead
The doctors who fought it wore beaked masks stuffed with herbs
The king fled the capital, and the capital never forgave him
Bonfires of rosemary and juniper burned on every street corner
Whole streets were boarded up, with a red cross painted on every door
Monks nursed the sick in the abbey until there were no monks left`,
      toll: `It took one in {ratio} of those it touched
It emptied {count} villages in a single summer
Half the city's bells rang for the dead at once`,
      outcome: `Most recover within a fortnight; the unlucky never wake
Whole villages were emptied before it burned itself out
It vanished as suddenly as it came, and no one knows why
It returns every {years} years, a little weaker each time
A cure was finally found in a common hedgerow weed, and nobody believed it at first
It still smoulders in the poorest quarters, never quite gone`,
      rumour: `Survivors are said to hear whispers in running water
Some say it was a punishment, and pray it never returns
A song about it is still sung by children, who do not know what it means
The first victim's house still stands, and no one will live in it
Some swear it was brought on purpose, by a rival city
Its survivors all share the same strange dream`},
    Virus: {
      origin: `{name} was first isolated at a research station near {place}
{name} was first identified when a cluster of cases appeared in {place}
{name} jumped from animals to people in the forests outside {place}
{name} was discovered in a routine sample from a hospital in {place}
{name} was found in bats roosting under a bridge near {place}
{name} was first noticed when every patient on one ward in {place} came down with the same strange fever`,
      named: `the river near where it was first found
the researcher who first described it
the code the lab gave it, which stuck
the shape it takes under a microscope
the first patient's hometown`,
      spread: `It spreads through the air in tiny droplets
It spreads through close contact and shared surfaces
It moves silently for days before anyone falls ill
It is carried by mosquitoes in the warm months
It lingers on door handles and handrails for hours
It spreads fastest in crowded trains and busy airports`,
      response: `Labs on three continents raced to sequence it
Schools closed for a month, and then for another
Its genome was shared online within a week, and a test followed soon after
Researchers worked in sealed suits, sleeping in shifts at the lab
A single nurse in {place} spotted the pattern and raised the alarm
Travellers were screened at every border for a year`,
      toll: `Around one in {ratio} cases needed hospital care
It infected an estimated {million} people before it was brought under control
It reached {count2} countries within a year`,
      outcome: `A vaccine was found within two years, but it still flares up each winter
Most cases are mild, but the virus changes faster than anyone can track
It was contained after a long and costly quarantine
It has settled into a mild seasonal illness, like a cold with a long memory
An antiviral works well, if it is taken early
It burned out on its own, and scientists are still not sure why`,
      rumour: `Online rumours still claim it escaped from a lab
Its genome holds a stretch of code no one can explain
Researchers keep one sample frozen, just in case
One strain seems to make its hosts unusually cheerful, and no one knows why
Some patients report a changed sense of taste for years afterwards
A documentary about it won three awards, and got almost everything wrong`},
    Blight: {
      origin: `{name} was first found on the orchards of {place}
{name} crept out of the wet fields around {place} one warm, rainy spring
{name} arrived on a cargo of seed from overseas, landed at {place}
{name} was first seen in the potato fields above {place}
{name} broke out in the vineyards of {place} after a long, wet summer
{name} appeared overnight in a single garden in {place}, and by the end of the month it was everywhere`,
      named: `the colour it leaves on the leaves
the farm where it was first found
the sound the stalks make when it takes them
the smell of a field it has taken
the old farmer who first warned about it, and was laughed at`,
      spread: `Its spores ride the wind from field to field
It moves through the soil, root to root
It spreads on the boots of farmers and the wheels of carts
It travels in water running off the hills after rain
It hides in seed potatoes and wakes when they are planted
It spreads fastest in warm, damp weather`,
      response: `Whole fields were burned to stop it spreading
Every cart leaving the valley was searched and its seed destroyed
A new copper spray was invented to fight it, and turned every leaf blue
The old ways came back: crop rotation, hedgerows, and a lot of praying
The guild of farmers offered a fortune to anyone who could cure it`,
      toll: `It destroyed {pct} of the harvest in its first year
It wiped out every orchard in the valley within {years} years
Bread prices tripled the winter it came`,
      outcome: `It wiped out a whole harvest and left the region hungry for years
Farmers now burn any plant that shows the first signs
Only one hardy strain of crop survived it, and it is grown everywhere now
A cure was found in a fungus that eats the blight, which was lucky
It still returns in wet years, but farmers know what to do now
The valley switched to growing something else entirely, and never looked back`,
      rumour: `Old farmers say it glows faintly on moonless nights
Some say it was planted on purpose by a rival lord
It is still waiting in the soil, some say, for the next wet spring
Children are told not to step on the black patches it leaves
A scarecrow in the first field it took is said to have moved`},
    Curse: {
      origin: `{name} was laid by a witch of {place} on the family that wronged her
{name} was spoken over a stolen crown in {place}, and has followed it ever since
{name} was born from the dying words of a betrayed king of {place}
{name} was carved into a doorframe in {place}, and has never been sanded off
{name} was spoken by a fool who did not know what the words meant, at a fair in {place}
{name} was sealed in a letter, written {t.when} and delivered to a house in {place}`,
      named: `the first family it struck
the mark it leaves on its victims
the words used to cast it, which are never spoken in full
the witch who cast it, whose name is now only whispered`,
      spread: `It passes to anyone who takes something from the cursed
It follows the bloodline, skipping one generation in every three
It spreads to anyone who speaks its name aloud three times
It clings to a house, not a person, and waits for each new family
It passes with any gift given in anger
It travels with a single cursed coin, and that coin is still out there`,
      response: `Priests, witches and wizards have all tried to lift it, at great expense
The family moved {count2} times, and it found them every time
A hedge witch keeps the worst of it away with salt and rowan, for a fee
Scholars have filled a library with theories about it, and none of them work`,
      toll: `It has followed the family for {gens} generations
Every heir of the house has been touched by it
Seven houses in {place} have been abandoned because of it`,
      outcome: `It can be lifted, they say, only by a gift freely given by an enemy
No priest or wizard has ever broken it
Those it touches fade, slowly, until no one remembers their faces
It ends, they say, when the stolen thing is returned, and no one knows where it is
It weakens each time someone forgives the family, which happens rarely
It was half-broken once, by accident, and is now only half as bad`,
      rumour: `A black mark like a thumbprint appears on the palm of each new victim
Mirrors crack in the houses it visits
The family it began with is said to be living still, somewhere
The witch who cast it is said to regret it, though she will not say so
Crows gather on any roof it is under`},
    Parasite: {
      origin: `{name} was first found in the fish of the lakes near {place}
{name} was discovered by a surgeon in {place}, who wished he had never looked
{name} came from the deep caves beneath {place}
{name} was first described by a vet in {place}, who noticed the cattle acting strangely
{name} was found in the water tanks of an old inn in {place}
{name} arrived in {place} in the belly of a fish from a far-off market`,
      named: `the shape it takes in its host
the part of the body it likes best
the scientist who discovered it, who is not proud of it
the lake where it was first found`,
      spread: `Its eggs are carried in untreated water
It is passed on by the bite of insects in the warm months
It waits in raw meat and undercooked fish
It burrows in through bare feet on damp earth
It spreads between animals at the watering hole, and from them to people
It is breathed in as tiny spores in damp cellars`,
      response: `Water is boiled twice in every house in the region now
Health officers went door to door, handing out bitter pills
Fishing was banned in the lakes for a whole year
A cheap pill clears it in a week, and is handed out free`,
      toll: `It is thought to live in one in {ratio} people in the region
Every fish in the lake was found to carry it
It has been found in animals on {three|four|five|six} continents`,
      outcome: `It can live inside its host for twenty years before anyone notices
A bitter herbal draught drives it out, if taken early enough
Hosts slowly change their habits to suit what it needs
It is harmless most of the time, which is somehow worse
It was nearly wiped out, until it learned a new trick
It does no harm to its host at all, as far as anyone can tell, and that makes scientists nervous`,
      rumour: `Some say hosts dream its dreams
It is said to glow in the dark when exposed to air
Sailors swear it can be heard moving at night
Some say hosts can feel each other in a crowded room
A travelling showman once claimed to have trained one`}
  };
  // Zombie viruses: a story of their own, when the name says so ("Lazarus Strain", "Shamble Fever").
  const ZOMBIE = {
    origin: `{name} first appeared at a pharmaceutical lab outside {place}, when a test subject bit a guard
{name} came out of the thawing permafrost near {place}, in the carcass of something long frozen
{name} broke out at a rabies research unit near {place}, where the safety doors failed for eleven minutes
{name} began with a single patient at the hospital in {place}, who woke up in the morgue
{name} jumped from infected bats in the caves near {place}, and from a caver to everyone at the pub that night
{name} was first reported on a cargo ship that drifted into {place} with its crew locked in the hold`,
    named: `the first patient, who was declared dead twice
the lab project that made it, which was meant to cure death
what the infected do, which nobody likes to say aloud
the town where it broke out, which no longer has a sign`,
    response: `{place} was walled off within a week, and the walls are still there
Hospitals were overrun on the first night, so people learned to look after their own
Survivors barricaded themselves into shopping centres, schools and one very well-stocked garden centre
The army set up quarantine camps, and the camps did not hold
Every household was told to keep three days of water, a heavy door and a plan`,
    toll: `Half of {place} had turned within a month
Within a week, the infected outnumbered the living in {place}
No one has an accurate count, and no one wants to make one`,
    outcome: `A cure has never been found, only a vaccine that slows the turning
The infected burn out after a few months, if you can wait that long
It was contained, officially; unofficially, there are still sightings in the hills
A blood test can now spot it within the hour, which has saved more lives than any wall
The turned do not survive a hard winter, so the north was spared the worst of it`,
    rumour: `Some of the infected are said to remember their names
Survivors swear the infected are getting smarter
The lab that made it is said to still be running, somewhere
A few people bitten early on never turned, and nobody knows why
Dogs can smell it in a person a day before the fever starts`
  };
  // Symptoms come in two stages; vectors are how it reaches a new host. Both are shown as short lists under headings.
  const SIGNS = {
    body: {early: `a fever that comes in waves
a dry, rattling cough
a headache behind the eyes
a terrible tiredness
swollen glands and a hoarse voice
aching bones
a thick, sweet taste in the mouth
chills at dusk
a loss of appetite`, late: `dark rings around the eyes
a creeping numbness in the hands
a rash that spreads from the wrists
nightmares so vivid they leave bruises
a grey, waxy pallor
a strange hunger at night
confused, fevered talk
skin that peels in sheets
a slow, shallow breath`},
    zombie: {early: `increased aggression and sudden rages
a bite wound that will not heal
fever and heavy sweating
bloodshot, clouding eyes
a sharpened sense of smell
twitching muscles
a craving for raw meat
irritability that friends notice first`, late: `uncontrollable aggression towards the uninfected
loss of speech, replaced by groaning
no feeling of pain at all
thick, foaming saliva
black veins spreading out from the wound
a hunger that nothing satisfies
no recognition of family or friends
a slack, shambling walk that becomes a run when prey is near`},
    Parasite: {early: `a wriggling feeling under the skin
an appetite that never ends
a craving for salt
a faint itch behind the eyes`, late: `a strange taste for raw food
sleepwalking towards water
sudden changes in habits
weight loss despite eating constantly`},
    Blight: {early: `pale rings on every leaf
leaves that curl and blacken at the edges
a grey fur along the stems
flowers that drop before they open
a black dust on the underside of the leaves`, late: `fruit that rots on the branch
roots that turn soft and sweet-smelling
stalks that bend and fall in the night
a sour smell over the whole field
bark that splits and weeps`},
    Curse: {early: `a black mark on the palm
milk that sours in the house
crows gathering on the roof
dreams of the one who cast it
dogs that will not stop barking`, late: `a cold that settles in the bones
mirrors that crack when the victim passes
bad luck that grows a little worse each day
a shadow that moves on its own
flowers that wilt at a touch`}
  };
  const VECTORS = {
    Plague: `fleas carried by rats
the breath of the sick
shared wells and water butts
bales of cloth from the trade roads
coins passed from hand to hand
river barges between towns`,
    Virus: `airborne droplets from coughs and sneezes
door handles and shared surfaces
mosquito bites in the warm months
close contact with the sick
crowded trains and busy airports
bats roosting near houses`,
    zombie: `bites, as infected saliva gets into the wound
blood on open cuts
scratches from the infected
saliva in the eyes or mouth
shared needles and transfusions
meat from infected animals`,
    Blight: `spores on the wind
the soil, root to root
farmers' boots and cart wheels
run-off after heavy rain
infected seed potatoes`,
    Curse: `anything taken from the cursed
the bloodline, skipping one generation in three
speaking its name aloud three times
living in the cursed house
gifts given in anger
a single cursed coin that is still out there`,
    Parasite: `untreated drinking water
insect bites in the warm months
raw meat and undercooked fish
bare feet on damp earth
animals sharing a watering hole
spores breathed in from damp cellars`
  };
  const HEADINGS = {Blight: ['Signs', 'Spread by'], Curse: ['Signs', 'Passed on by']};
  const some = (list, n, used) => FORGE.shuffle(FORGE.lines(list).filter(x => !used.has(x))).slice(0, n);

  FORGE.tales.pathogen = (ctx, key) => {
    const zombie = key === 'Virus' && FORGE.themesIn(ctx.name).includes('zombie');
    const P = zombie ? {...PATHOGEN.Virus, ...ZOMBIE} : PATHOGEN[key] || PATHOGEN.Plague;
    Object.assign(ctx, {...P,
      place: nameFrom('Town', key === 'Virus' ? ['Rural', 'Coastal'] : ['Medieval', 'Coastal', 'Rural', 'Mountainous']) || nameFrom('City', 'Inland') || 'the old town',
      ratio: 'three|four|five|ten|twenty|a hundred'.split('|'), pct: 'a third|half|two thirds|nine-tenths'.split('|'),
      million: 'two million|ten million|forty million|a hundred million'.split('|'), count2: 'three|five|eight|eleven|forty'.split('|'), gens: 'three|five|seven|nine|twelve'.split('|'),
      lowRumour: () => lower(FORGE.fill('{rumour}', ctx))});
    // The symptom lists: two early, two later. A name that hints at something (a "Frost" fever) adds one of its own.
    const signs = SIGNS[zombie ? 'zombie' : key] || SIGNS.body;
    const early = some(signs.early, 2, ctx.used), late = some(signs.late, 2, ctx.used);
    if (!zombie && !['Blight', 'Curse'].includes(key) && ctx.t !== THEMES.plain && FORGE.chance(.7)) late[1] = pick(ctx.t.symptom);
    const vectors = some(VECTORS[zombie ? 'zombie' : key] || VECTORS.Plague, FORGE.chance(.5) ? 3 : 2, ctx.used);
    // Every zombie strain turns people violent, and spreads by bites and blood.
    if (zombie) {
      if (!early.some(x => /aggression/.test(x))) early[0] = 'increased aggression and sudden rages';
      const bite = 'bites, as infected saliva gets into the wound', blood = 'blood on open cuts';
      for (const v of [blood, bite]) if (!vectors.includes(v)) { vectors.unshift(v); }
      vectors.sort((x, y) => (y === bite) - (x === bite) || (y === blood) - (x === blood));
      vectors.splice(3);
    }
    const [symTitle, vecTitle] = HEADINGS[key] || ['Symptoms', 'Vectors'];
    ctx.notes = [
      {title: symTitle, items: [...early.map(text => ({tag: 'Early', text})), ...late.map(text => ({tag: 'Later', text}))]},
      {title: vecTitle, items: vectors.map(text => ({text}))}
    ];
    if (zombie) ctx.notes.splice(1, 0, {title: 'Turning', items: [{text: pick(['within hours of a bite', 'within a day of a bite', 'two to three days after infection', 'faster in the young and the strong', 'at the moment of death, for anyone carrying it'])}]});
    return compose(ctx, [
      P.origin,
      {p: .5, s: `It takes its name from {named}
Its name comes from {named}
It is named for {named}`},
      {p: .7, s: P.response},
      {p: .55, s: P.toll},
      `{outcome}
{outcome}. {rumour}
{rumour}
{outcome}, and {lowRumour}`
    ], 2);
  };
})();
