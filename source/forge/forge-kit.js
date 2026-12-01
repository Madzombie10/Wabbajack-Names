// Fable Forge, part 1: the toolkit and the themes.
// A story is a list of beats (how it was made, what it does, what is said of it). Each beat is a handful of hand-written
// sentences; each sentence has slots, filled from word lists. Lists are written one phrase per line.
//   {maker}        a slot, filled from the story's context (a list picks one, a function is called)
//   {t.power}      a slot from the theme the name suggests (an "Ember" name gets fire, a "Frost" name gets frost)
//   {once|long ago|in the old days}   a choice made on the spot
// Within one story, a list never gives the same phrase twice while it has others left.
const FORGE = (() => {
  // The Fable Forge's memory of lines shown lately (blueprint.js), so stories drawn one after another vary.
  const pick = list => typeof window !== 'undefined' && window.freshPick ? window.freshPick(list) : list[Math.floor(Math.random() * list.length)];
  const chance = p => Math.random() < p;
  const shuffle = list => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const cap = s => s.replace(/^([“"'(]?)(\p{L})/u, (m, q, c) => q + c.toUpperCase());
  const lines = s => s.split('\n').map(x => x.trim()).filter(Boolean);
  const list = v => typeof v === 'string' ? lines(v) : v;

  // A name from another part of the app: a smith, a city, a realm. `key` may be a list to choose from.
  const nameFrom = (section, key) => {
    const e = catalog[section]?.[Array.isArray(key) ? pick(key) : key];
    if (!e) return null;
    if (e.titles) return pick(e.titles);
    const genders = ['male', 'female'].filter(g => e[g]?.length);
    if (!genders.length) return null;
    const g = pick(genders), given = pick(e[g]), last = e[g + 'Last'] || e.last;
    // Never "Salem Salem": a family name that is the same as the given name is drawn again.
    let fam = last?.length ? pick(last) : ''; for (let i = 0; i < 6 && fam === given; i++) fam = pick(last);
    return last?.length && !e.keepGiven ? `${given} ${fam}` : given;
  };
  // How a story refers back to someone: "Valander", but "the Dragon" for The Dragon of the North, and the first real word of "🐉 Sparky".
  const firstName = n => { const the = /^the /i.test(n), words = n.replace(/^(The|A) /i, '').split(/[ ,]+/).filter(w => /\p{L}/u.test(w)); return (the ? 'the ' : '') + (words[0] || n); };
  const shortName = n => n.replace(/^(The|A) /, '').split(/,| of | the /)[0].trim();

  const fresh = (options, used) => { const left = options.filter(x => !used.has(x)); const v = pick(left.length ? left : options); used.add(v); return v; };
  const resolve = (v, ctx) => { if (typeof v === 'function') v = v(ctx); if (typeof v === 'string' && v.includes('\n')) v = lines(v); if (Array.isArray(v)) v = fresh(v, ctx.used); return v; };
  const fill = (text, ctx) => {
    for (let i = 0; i < 16; i++) {
      const next = text.replace(/\{([^{}]*)\}/g, (m, body) => {
        if (body.includes('|')) return fresh(body.split('|'), ctx.used);
        const v = resolve(body.split('.').reduce((o, k) => o == null ? o : o[k], ctx), ctx);
        if (v == null) { console.warn('Fable Forge: nothing to put in {' + body + '}'); return ''; }
        return String(v);
      });
      if (next === text) break;
      text = next;
    }
    return text;
  };
  // "a" or "an" by sound: an ember, an hour, a unicorn, a one-eyed smith.
  const wantsAn = w => /^(hour|honest|honou?r|heir)/i.test(w) || (/^[aeiouAEIOU]/.test(w) && !/^(uni|use|usu|uti|ure|uro|eu|ewe|one\b|one-|once)/i.test(w));
  const tidy = s => {
    s = s.replace(/\s+/g, ' ').replace(/\s+([,.;:!?])/g, '$1').replace(/,(\s*,)+/g, ',').replace(/,([.;:!?])/g, '$1').replace(/\b([Tt]he) [Tt]he\b/g, '$1')
      .replace(/(^|[\s(“"])([Aa])n? (?=([A-Za-zÀ-ÿ][\w’'-]*))/g, (m, pre, a, w) => pre + a + (wantsAn(w) ? 'n' : '') + ' ')
      .replace(/\.{2,}/g, '.').replace(/([!?])\./g, '$1').trim();
    s = cap(s);
    return /[.!?…]["”’)]?$/.test(s) ? s : s + '.';
  };
  const sentence = (template, ctx) => tidy(fill(typeof template === 'function' ? template(ctx) : template, ctx));

  // A story: beats in order. A beat is a list of sentences (one is used); {p, s} is a beat used only sometimes.
  // At most `extra` of the sometimes-beats make it in, so stories stay a short paragraph.
  const compose = (ctx, plan, extra = 2) => {
    const maybe = plan.map((b, i) => [b, i]).filter(([b]) => b && b.s && chance(b.p ?? .5));
    const keep = new Set(shuffle(maybe).slice(0, extra).map(([, i]) => i));
    return plan.filter((b, i) => b && (!b.s || keep.has(i))).map(b => sentence(fresh(list(b.s || b), ctx.used), ctx)).join(' ');
  };

  // ---- Themes: the clues a name gives ----
  // keys: what to look for in the name. Each theme then brings words for every kind of story:
  //   power   what an artifact does ("It ..."), using {holder} for whoever has it
  //   sign    a sentence about how it shows      origin  where something came from ("in ...", "from ...")
  //   symptom a sign of sickness                 trait   a person's way ("known for ...")
  //   aura    what a place is known for          catch   the price of a power, as a sentence
  //   gift    what a person can do ("can ...")    when    a time ("on the longest night of winter")
  //   haunt   where someone is found ("most often seen ...")
  const THEMES = {
    fire: {keys: 'ember|flame|fire|cinder|burn|blaze|forge|pyre|scorch|smoulder|char\\b|kiln|furnace|magma|lava|phoenix|inferno|brand\\b|hearth|\\bash\\b|ashen|ignis|pyro|torch|spark|sulphur|brimstone',
      noun: `fire
embers
flame
the forge`,
      adj: `burning
ember-bright
smouldering
fire-blackened`,
      power: `sets whatever it strikes alight
stays warm in the deepest winter and cannot be put out
can kindle a forge with a single word
burns away any lie spoken in its presence
keeps {holder} safe from any flame
lights the way through the darkest tunnel
turns arrows to ash before they land
melts any lock it is pressed against`,
      sign: `Its surface glows like a banked coal
Thin smoke curls from it on cold mornings
It leaves a faint scorch on anything it rests upon
It smells of woodsmoke, even after a hundred years in a vault
Sparks fall from it whenever it is struck
The air above it shimmers like the air above a fire`,
      origin: `the throat of a dying volcano
a forge fed on dragonfire
the ashes of a burned city
a fire that has burned for a thousand years
the furnaces beneath the red mountain
the embers of a phoenix's last nest`,
      symptom: `a fever that will not break
skin hot enough to scorch linen
ash-grey blisters along the arms
a burning thirst
breath that smells of smoke`,
      trait: `a temper as quick as tinder
a warmth that draws people in
a laugh like a crackling fire
an impatience with anything slow
a love of loud, bright celebrations`,
      aura: `forges that never go cold
smoke that hangs over its roofs
its glassblowers and lantern-makers
bonfires on every feast day
its fierce, spiced food`,
      catch: `Every use leaves a fresh blister on the palm of {holder}
It must be fed a flame each night, or it grows cold and sullen
Those who carry it too long find they can no longer feel the cold, or much of anything else
It burns a little hotter every year, and no one knows what happens when it can burn no hotter
It hates water, and it has a way of making its feelings known`,
      gift: `light a candle with a glance
walk through fire without a burn
read the future in the shapes of flames
work hot iron with bare hands
warm a frozen room just by sitting in it`,
      when: `on the night the old city burned
in the heat of the longest summer anyone remembered
on a midsummer bonfire night
as the volcano woke for the first time in a thousand years`,
      haunt: `near the old furnaces
wherever the smoke is thickest
beside the great hearth in the town hall
on the black slopes of the volcano`},
    frost: {keys: 'frost|\\bice|icy|snow|winter|rime|cold|glacier|hail|frozen|chill|sleet|boreal|north|frigid|blizzard|polar|tundra|yule|glacial|hoar',
      noun: `frost
ice
winter
the snow`,
      adj: `frozen
rime-white
bitter-cold
frost-bitten`,
      power: `freezes the blood of anyone who grips it in anger
turns water to ice at a touch
keeps {holder} from ever feeling the cold
can call a snowstorm out of a clear sky
preserves anything it touches exactly as it was
shows the way across any frozen waste
silences every sound for a hundred paces
stops a fever the moment it touches the skin`,
      sign: `Frost feathers across it even in summer
Your breath clouds when you hold it
It is always cold to the touch
Snowflakes settle on it out of a clear sky
A thin rime of ice creeps over anything left beside it
It rings like thin ice when tapped`,
      origin: `a glacier older than the mountains
the long night at the top of the world
a lake that has never thawed
the frozen halls of the winter king
an ice cave where the snow never stops
the heart of the hardest winter in living memory`,
      symptom: `a chill no fire can warm
blue lips and fingertips
breath that mists even indoors
frost on the eyelashes each morning
a deep, slow sleepiness`,
      trait: `a calm nothing seems to crack
a cold stare that silences a room
a dry, wintry sense of humour
a patience that outlasts everyone else's
a quiet loyalty that never thaws`,
      aura: `winters that last half the year
frozen falls that ring like bells
its sleigh races on the frozen lake
hot cider in every inn
its ice-fishing huts and snow festivals`,
      catch: `Whoever carries it slowly forgets what it was to be warm
Flowers die in the room where it is kept
It must be kept in snow, or it weeps until it is
Each winter it is used, the next winter comes a week earlier
It cannot abide laughter, and it frosts over in the company of the happy`,
      gift: `hear snow falling a mile away
walk across thin ice without cracking it
sleep soundly in a snowdrift
tell exactly when the first frost will come
cool a fever with a touch of the hand`,
      when: `on the longest night of winter
in the year the sea froze
during a blizzard that lasted forty days
on the first frost of a bitter autumn`,
      haunt: `out on the frozen lake
in the high passes when the snow comes
by the ice falls north of town
wherever the frost is thickest`},
    storm: {keys: 'storm|thunder|wind\\b|winds|windy|\\bwind|gale|\\bsky|lightning|tempest|cloud|\\brain|squall|\\bbolt|zephyr|cyclone|hurricane|typhoon|monsoon|\\bgust|breeze|mistral',
      noun: `the storm
thunder
lightning
the wind`,
      adj: `storm-born
thunderous
wind-wild
rain-lashed`,
      power: `calls lightning down on the enemies of {holder}
makes no sound, even when it strikes stone
can turn a ship's wind at a word
lets {holder} hear what the wind is whispering
can break a drought in a single night
throws back any blow with a crack of thunder
keeps {holder} dry in the fiercest rain
can carry a message on the wind to anyone, anywhere`,
      sign: `A faint crackle runs over it before rain
It hums when a storm is coming
Its surface is marked with branching scars, like frozen lightning
The hair on your arms rises when it is near
It smells of the air after a thunderstorm
Wind chimes ring whenever it passes`,
      origin: `a storm that split a mountaintop
the eye of a hurricane
the cloud-forges of the sky giants
a tower struck by lightning a hundred times
the wind-carved cliffs at the edge of the world
a thunderhead that never moved for seven days`,
      symptom: `fits that come with the weather
a ringing in the ears like distant thunder
sparks that snap from the skin
a restlessness that worsens before rain
headaches that come with the wind`,
      trait: `moods that change like the weather
a voice that carries over any wind
a love of wild nights and open windows
a habit of arriving just before trouble
a booming laugh`,
      aura: `storms that break over it every evening
windmills on every hill
its kite festivals
its weather-vanes, each shaped like a different beast
its lightning-scarred clock tower`,
      catch: `Storms follow it, and they do not care who is caught in them
It grows restless in calm weather, and so does {holder}
Every use leaves a little thunder in the bones of {holder}
It will not stay indoors, and has broken three vaults to get out
Ships refuse to carry it, and with good reason`,
      gift: `smell a storm coming three days away
whistle up a wind for a becalmed ship
stand on a cliff in a gale without swaying
read the clouds like a book
call down a short, sharp rain`,
      when: `on the night of the great storm
in the eye of a hurricane
as lightning struck the old tower
in a summer of endless thunder`,
      haunt: `on the cliffs when a storm rolls in
at the top of the lightning tower
out on the moor in the wind
wherever the weather is wildest`},
    sea: {keys: '\\bsea|tide|wave|brine|salt|coral|kelp|gull|harbou?r|shore|ocean|pearl|reef|marine|drown|anchor|\\bshell|cove|\\bbay\\b|abyss|fathom|mermaid|kraken|siren|surf|sail|keel|nautil|aqua',
      noun: `the sea
saltwater
the tide
the deep`,
      adj: `sea-worn
salt-crusted
tide-touched
sea-green`,
      power: `lets {holder} breathe beneath the waves
always knows the way home across open water
calms any sea it is held over
calls fish to the nets of whoever holds it
can raise a wreck from the seabed
turns seawater sweet enough to drink
warns of a storm a day before it comes
can part the shallows for a narrow path`,
      sign: `It smells faintly of salt
You can hear the tide in it when it is held to the ear
Tiny barnacles grow on it, however often it is cleaned
It is always damp to the touch
It glows a soft sea-green in the dark
Its surface ripples like water when no one is watching`,
      origin: `a wreck at the bottom of the sea
the palace of a drowned queen
a reef that sings at low tide
the deepest trench in the ocean
a sea-cave that only opens once a year
a sunken city of coral and pearl`,
      symptom: `a thirst no water quenches
skin that dries and flakes like salt
a sound of waves that never stops
a pull towards the sea that grows stronger by the day
a cough full of salt`,
      trait: `a restlessness whenever the sea is too far away
an easy laugh and a sailor's patience
a weathered face and a hundred sea stories
a deep calm, like still water
a love of storms and salt spray`,
      aura: `its harbour full of masts
gulls that follow every boat home
its fish market at dawn
its lighthouse, the oldest on the coast
the sea caves beneath its cliffs`,
      catch: `It always wants to go back to the sea, and it tugs at {holder} until it does
Whoever keeps it far from the coast falls ill with a thirst nothing can cure
The sea gives nothing for free, and one day it will ask for something back
It drowns a little of every candle lit near it
On stormy nights it weeps salt water`,
      gift: `hold their breath for an hour
speak with seals and gulls
smell land from a hundred miles out
read the tides better than any almanac
swim against any current`,
      when: `at the lowest tide in a hundred years
on the night the lighthouse went dark
during a storm that swallowed half the fleet
as the tide turned at midnight`,
      haunt: `down by the harbour at dawn
on the rocks at low tide
in the sea caves beneath the cliffs
wherever the gulls are loudest`},
    stone: {keys: 'stone|iron|rock|granite|anvil|hammer|mountain|\\bmount|slate|flint|cliff|crag|boulder|marble|quarry|\\bore\\b|steel|copper|bronze|delve|\\bhold\\b|halls|gund|khaz|barak|basalt|cairn|forge|mine\\b|mines|\\bpeak|summit|\\btor\\b',
      noun: `stone
iron
the mountain
deep rock`,
      adj: `iron-hard
stone-heavy
unbreakable
mountain-old`,
      power: `cannot be broken by any blow
grows heavier in the hands of an oathbreaker
can split a mountain along its seams
finds any vein of gold within a mile
holds up any roof, however heavy
makes {holder} as steady as the mountain
shows every crack and hollow in the rock around it
can seal a tunnel with a single word`,
      sign: `Runes cut into it glow faintly in the dark
It rings like a bell when struck
It is far heavier than it looks
Its surface is cold and grey, like the inside of a mountain
Fine lines of gold run through it like veins
It has not a single scratch, after a thousand years`,
      origin: `the roots of a mountain
the oldest forge under the mountain
a vein of star-iron deep below the hills
the bedrock beneath a fallen hall
a quarry that was sealed for good reason
the first stone ever cut by dwarven hands`,
      symptom: `joints that stiffen like stone
skin that greys and hardens
a heaviness in every limb
a slow, deep cough of grit and dust
fingers that will not bend`,
      trait: `a stubbornness nothing can shift
hands that never tire
a long memory for grudges
an unbreakable word
a slow, steady patience`,
      aura: `quarries cut deep into the hills
walls of grey stone that have never fallen
its stonemasons and their carved doorways
its great iron bridge
its deep cellars and deeper mines`,
      catch: `It is so heavy that only those it chooses can carry it far
It will not be moved once set down in anger
Every use takes a little warmth from the hands of {holder}, and gives back stone
It obeys only those who have never broken an oath, and it knows
It cannot abide the open sky, and grows dull and grey under it`,
      gift: `hear a tunnel collapsing a mile away
tell any stone's age by touching it
carry a load that would break a mule
find their way in total darkness underground
build a wall that never falls`,
      when: `as the mountain shook in the great quake
on the day the deepest mine broke through
in the year the old hall fell
at the founding of the first hold`,
      haunt: `deep in the old mines
by the quarry at the edge of town
at the forge, long after the others have gone home
in the high, rocky passes`},
    shadow: {keys: 'shadow|night|dusk|\\bdark|shade|gloom|black|raven|crow|umbra|void|midnight|eclipse|sable|murk|veil|silent|hush|onyx|obsidian|nyx|noct|grim\\b|phantom|nether',
      noun: `shadow
darkness
the night
silence`,
      adj: `shadow-wrapped
lightless
night-black
silent`,
      power: `hides {holder} in any shadow
drinks the light from a room
lets {holder} see in perfect darkness
makes {holder} forgotten the moment they leave a room
can open a door in any shadow
silences every footstep of {holder}
shows the secrets people keep in the dark
can snuff out every lamp in a city at once`,
      sign: `It casts no shadow of its own
Candles gutter when it is unwrapped
It is darker than the dark around it
Light seems to bend away from it
It is cold, and seems to swallow sound
Your eyes slide off it when you try to look at it`,
      origin: `a cave no light has ever touched
the darkest night of a hundred years
the space between two shadows
a city that was swallowed by the dark
the bottom of a well with no bottom
the dark side of an eclipse`,
      symptom: `a dread of daylight
eyes that darken until no white is left
a shadow that lags a moment behind
a voice that fades to a whisper
dreams of endless dark corridors`,
      trait: `a habit of going unnoticed
a quiet that unsettles people
a talent for keeping secrets
a dark and clever wit
a preference for the night`,
      aura: `narrow lanes that never see the sun
lamps lit at noon
its night markets
its secret tunnels and hidden doors
its long, dark winters and longer stories`,
      catch: `Each time it is used, {holder} loses a little of their own shadow
It grows hungry in the light, and harder to control
Those who use it often find that people forget their names
It only works in darkness, and it is always looking for more
Mirrors no longer show whoever carries it for long`,
      gift: `vanish into a crowd in a heartbeat
see as well at midnight as at noon
walk without making a sound
tell when someone is lying by the shadow of their voice
open any lock in the dark`,
      when: `on the night of the black moon
during an eclipse
in the dead hours after midnight
on the darkest day of the year`,
      haunt: `in the alleys after dark
in the shadows of the old cathedral
wherever the lamps have gone out
at the back of the quietest tavern`},
    light: {keys: 'light|dawn|radiant|bright|holy|saint|halo|glimmer|glory|shine|lumen|lumin|\\bday|morning|white|pure|blessed|sacred|celest|divine|sol\\b|aurora|gleam|beacon|lantern|candle|lucent|seraph|angel',
      noun: `light
the dawn
sunlight
hope`,
      adj: `radiant
dawn-bright
shining
blessed`,
      power: `glows brighter the nearer evil comes
heals any wound it is laid upon
drives back the dead
shows the true face of anyone in disguise
lights the way home for the lost
cannot be touched by anyone with murder in their heart
turns aside any curse spoken at {holder}
brings a morning's warmth to the coldest room`,
      sign: `It gives off a soft light of its own
Its glow never fades, even after a thousand years
It is warm, like a stone left in the sun
Dust never settles on it
It throws tiny rainbows across any room it is in
The darkness around it seems thinner`,
      origin: `the first light of the first morning
a temple at the top of the world
a sunbeam caught in a mountain spring
the halls of a high and shining heaven
a shrine where the sun rises through a stone arch
the tears of a weeping saint`,
      symptom: `eyes that cannot bear any light
a pallor that glows faintly at night
a burning sensitivity to sunlight
a strange calm that comes before the fever
a halo of light seen at the edge of sight`,
      trait: `a kindness that seems to brighten a room
an unshakable faith in people
an honesty that sometimes gets them into trouble
a sunny, hopeful outlook
a gift for comforting the grieving`,
      aura: `white walls that glow at sunset
bells that ring at every dawn
its golden-domed temple
its festival of a thousand lanterns
its sunny streets and open squares`,
      catch: `It cannot be used for a selfish purpose, and it knows when it is being tried
Its light hurts the eyes of anyone who has done great wrong
It will not stay with anyone who has told a lie that day
Each use is said to cost {holder} a day of their life, given gladly
It grows dim and cold in the hands of the wicked`,
      gift: `heal small wounds with a touch
see the good in anyone
find a lost thing by the glint it gives off
keep a lamp burning without oil
sense evil the way others sense rain`,
      when: `at the first light of midsummer morning
on a holy day
as the sun rose through the stone arch
on the brightest morning of the year`,
      haunt: `at the temple at sunrise
in the sunny square by the fountain
wherever someone needs help
on the hilltop when the sun comes up`},
    blood: {keys: 'blood|crimson|\\bred\\b|scarlet|vein|gore|ruby|carmine|sanguine|vermil|claret|garnet|\\bvamp|dracul|thirst',
      noun: `blood
the heart
crimson
an old oath`,
      adj: `blood-red
crimson
heart-dark
blood-bound`,
      power: `thirsts for the blood of the enemies of {holder}
binds anyone who swears upon it
heals {holder} by drinking from their foes
can tell any two members of the same family apart, or together
quickens the heart of anyone who holds it
holds the blood-oath of everyone who has ever sworn upon it
can find any family's lost heir
wakes its old masters when blood is spilled upon it`,
      sign: `A deep red light pulses in it like a heartbeat
It is always faintly warm, like skin
Thin red veins run through it
It stains any cloth it is wrapped in, though it is never wet
It beats, very faintly, if you hold it to your ear
It darkens to the colour of wine at night`,
      origin: `the fires of a blood oath sworn by seven kings
the heart of a slain giant
a battlefield where the rivers ran red
a vampire's crypt beneath the old chapel
a family feud that has lasted a thousand years
the sacrifice of a hero who never came home`,
      symptom: `bleeding gums and red-rimmed eyes
a racing heart that never slows
a craving for raw meat
a deep red flush across the chest
a pulse that can be heard across a room`,
      trait: `a fierce loyalty to family
a passion that burns too bright
a dramatic flair
a love of old feuds
a heart that is always on their sleeve`,
      aura: `red-roofed houses
a long and bloody history
its blood-orange orchards
its old feuding families
its famous red wine`,
      catch: `It must taste blood once a year, and it does not care whose
It binds {holder} as surely as it binds anyone else
Every oath sworn on it is kept, whatever the cost
Its old masters still want it back
It makes {holder} braver, and much less wise`,
      gift: `smell a lie on someone's breath
heal from a wound overnight
tell a person's family from one look at their face
hear a heartbeat through a wall
keep going long after others have fallen`,
      when: `on the night of the blood moon
on the eve of a great battle
as an old oath was broken
at the end of a thousand-year feud`,
      haunt: `in the crypts beneath the chapel
at the old family estate
wherever there has been a fight
in the red-lit back room of the inn`},
    nature: {keys: 'leaf|oak|thorn|moss|wood|bloom|root|briar|green|fern\\b|willow|birch|glen|vale\\b|meadow|hazel|\\bwren|brook|bough|grove|elder|rowan|ivy|vine|petal|blossom|garden|forest|wild|beech|aspen|alder|sylva|sylv|flora|flower|seed|sprout|bramble|heather|clover|reed',
      noun: `the forest
living wood
leaf and root
the wild`,
      adj: `green
leaf-crowned
living
moss-grown`,
      power: `makes seeds sprout wherever it is set down
lets {holder} speak with trees
heals any plant it touches
can call the roots of the forest to rise and bind
never lets {holder} lose their way in a wood
brings a dead garden back to life in a single night
makes {holder} invisible among the leaves
can tell how old any tree is, and what it has seen`,
      sign: `Tiny leaves bud from it every spring
Moss grows on it no matter how often it is cleaned
It smells of rain on new leaves
Fine roots creep from it when it is left on soil
Bees follow it as if it were a flower
It changes colour with the seasons`,
      origin: `the heart of the oldest tree in the wood
a grove that walks at night
a garden planted by the first gods
the roots of a tree as old as the world
a meadow that blooms only once a century
the deepest green of the wild forest`,
      symptom: `skin that roughens like bark
a craving for sunlight and rain
fingernails that turn green
a sweet, sappy smell on the breath
moss that grows in the hair`,
      trait: `a gift for growing things
a calm that animals trust
a love of long walks in any weather
a patience as deep as old roots
a habit of talking to plants`,
      aura: `gardens spilling over every wall
ancient oaks along its roads
its orchards in blossom
its herb markets
its wildflower meadows`,
      catch: `It wilts if kept indoors too long, and so does {holder}
It grows, slowly, and one day it will be too big to carry
It will not harm any living thing, even to save {holder}
In winter it sleeps, and nothing can wake it
The forest wants it back, and the forest is patient`,
      gift: `make a seed sprout in their palm
walk through a forest without a sound
call birds down from the trees
find any herb in any wood
tell the weather by the smell of the leaves`,
      when: `on the first warm day of spring
as the old oak fell
in the year the orchards bloomed twice
at the turning of the seasons`,
      haunt: `deep in the old wood
in the walled garden behind the inn
in the wildflower meadow at dawn
by the brook beneath the willows`},
    death: {keys: 'bone|grave|skull|\\brot\\b|tomb|wraith|ghost|wither|dread|doom|mourn|sorrow|weep|dead|death|corpse|crypt|barrow|hollow|\\bpale|ashen|ghast|lich|reaper|necro|morb|mort|spectre|specter|cadaver|funer|gallows|coffin|requiem|elegy|bane',
      noun: `death
the grave
bone
the dead`,
      adj: `grave-cold
deathless
bone-white
hollow`,
      power: `lets {holder} speak with the dead
cannot be held by the living for long
raises those it slays to serve {holder}
shows {holder} the moment of their own death
lets {holder} walk among the dead unseen
keeps a soul from leaving its body until its work is done
can quiet any restless ghost
tells, by a cold touch, whoever is next to die`,
      sign: `It is carved from a single piece of bone
Flowers wilt in the room where it is kept
It is always as cold as a grave
It smells faintly of earth and old lilies
Dogs will not go near it
A faint, sad whispering follows it`,
      origin: `a barrow sealed for a thousand years
the last breath of a dying god
the bones of a forgotten king
a battlefield where no one was ever buried
the crypt beneath a ruined abbey
the hollow hills where the dead go to rest`,
      symptom: `a grey, waxy pallor
a terrible weariness that ends in endless sleep
cold hands that never warm
a sweet smell of decay
dreams of the dead calling your name`,
      trait: `a gallows humour
a fascination with old graves
a calm in the face of any danger
a gift for listening to the grieving
a melancholy that suits them`,
      aura: `a vast old graveyard
bells that toll for the dead each night
its catacombs
its festival of the dead
its haunted old manor`,
      catch: `Everyone who has held it has died young, though never by its doing
The dead it raises remember, and they do not forgive
It whispers the names of the dying, and it never stops
Each use costs {holder} a year of their life
It cannot be given away, only lost, and it always finds its way back`,
      gift: `see the ghosts others cannot
tell how someone died by touching their bones
calm a dying person's fear
hear the dead whispering in the walls
sit in a graveyard at midnight without a shiver`,
      when: `on the night of the dead
as the old king died
in the year of the great sickness
at the hour when the dead walk`,
      haunt: `in the old graveyard after dark
on the barrow moors
in the catacombs beneath the city
beside the sexton's hut`},
    arcane: {keys: 'rune|spell|\\bhex|mystic|sigil|arcane|glyph|crystal|aether|ether|magic|charm|oracle|prophe|seer|astral|wyrd|weird|witch|wizard|mage|sorcer|enchant|occult|alchem|grimoire|tome|codex|prism|scry|warlock|mystery|riddle|cipher',
      noun: `magic
old runes
spellcraft
the hidden arts`,
      adj: `rune-carved
spell-bound
arcane
enchanted`,
      power: `stores one spell to be loosed at the word of {holder}
shows true visions to those who gaze into it
unravels any enchantment it touches
lets {holder} read any language, living or dead
can open a door to anywhere {holder} has been before
doubles the strength of every spell cast near it
turns any lie written beside it to ash
lets {holder} speak to anyone who has ever touched it`,
      sign: `Its runes shift when no one is looking
It whispers in a language no one living speaks
Faint blue light runs along its edges
It is never quite where you left it
Ink-like patterns move slowly beneath its surface
Compasses spin wildly near it`,
      origin: `the vault of a mad archmage
a circle of standing stones at midsummer
a library that burned and burned and never burned down
a spell that went very wrong
the moment the first rune was ever written
a wizard's duel that lasted forty days`,
      symptom: `visions of things that have not happened yet
sparks that crackle from the fingertips
the sound of whispering in an empty room
glowing patterns that appear on the skin
a sudden fluency in dead languages`,
      trait: `an uncanny knack for guessing what others are thinking
ink-stained fingers and a head full of riddles
a love of old books and older secrets
a forgetfulness about everyday things
a curiosity that has got them into trouble more than once`,
      aura: `a tower full of old books
odd lights over its rooftops
its school of magic
its alchemists' street
its fortune-tellers and charm-sellers`,
      catch: `Magic always has a price, and this one keeps the receipts
It only answers to those who know its true name
Each spell it holds takes one memory from {holder}, and no one knows which
It has opinions, and it does not always agree with {holder}
Any spell it unravels comes undone somewhere else instead`,
      gift: `light a lamp with a word
read a person's fortune in their palm
hear a spell being cast a street away
remember everything they have ever read
see the threads of magic woven through the world`,
      when: `at midnight on midsummer's eve
during a conjunction of five planets
as a great spell was broken
on the night the old tower vanished`,
      haunt: `in the old library after hours
at the standing stones on the hill
in a tower with no door
in the back room of the curiosity shop`},
    moon: {keys: '\\bmoon|lune|\\bluna|lunar|silver|selen|crescent|argent|waning|waxing|tidal|night',
      noun: `moonlight
silver
the moon
the night tide`,
      adj: `moonlit
silver
pale
moon-touched`,
      power: `shines brightest at the full moon
reveals what is hidden when held in moonlight
turns aside any blade under the night sky
lets {holder} walk on moonlight as if it were a road
calms any beast at the full moon
pulls at the tides of the heart, and of the sea
shows the way through any dream
lets {holder} see clearly on the darkest night`,
      sign: `It shines silver even where there is no light
Its glow waxes and wanes with the moon
It is cool and pale, like moonlight on water
Silver dust gathers on it every full moon
Wolves fall quiet when it is near
It shows a faint crescent at the new moon`,
      origin: `a still pool that holds the moonlight
the silver mines beneath the hills
a moonbeam caught in a silver net
an island that only appears under the full moon
the tears of the moon goddess
the silver halls of the night court`,
      symptom: `sleepwalking under the full moon
a fever that rises and falls with the moon
silver flecks in the eyes
a howling restlessness at night
a pale, moonlit glow to the skin`,
      trait: `a dreamy, faraway gaze
a love of long night walks
moods that wax and wane
a talent for poetry and very bad puns
a gentle, quiet way about them`,
      aura: `silver mines in the hills
festivals held at every full moon
its night gardens
its silversmiths
its white-stone bridges that glow in moonlight`,
      catch: `It has no power at all at the new moon, and it always comes at the wrong time
Under a full moon it is too strong, and does as it pleases
It pulls {holder} out of bed to walk at night, whether they wish it or not
Wolves come to it, and not all of them are only wolves
It drinks moonlight, and on cloudy nights it grows sullen`,
      gift: `see in moonlight as well as by day
tell the date by the moon at a glance
calm a frightened animal with a word
walk in their sleep without harm
find silver buried in the earth`,
      when: `under a full moon
on the night of the silver eclipse
as the moon rose over the sea
at the first new moon of the year`,
      haunt: `on the hill at moonrise
by the silver lake at night
in the moon garden behind the temple
wherever the moonlight falls brightest`},
    star: {keys: '\\bstar|\\bsun\\b|sunny|astra|aster|nova|comet|cosmos|cosmic|galax|orbit|celest|zenith|stellar|nebul|solar|meteor|polaris|sirius|vega|orion|constell|quasar|pulsar|eclipse',
      noun: `starlight
the heavens
a fallen star
the night sky`,
      adj: `star-forged
heavenly
star-bright
sky-born`,
      power: `always points the way home
shines like a star when danger is near
lets {holder} read the fate written in the stars
can call down a falling star once in a lifetime
grants one wish for every star that falls while it is held
shows the night sky of any place or time
makes {holder} lighter than air for a single night
can never be lost under an open sky`,
      sign: `Tiny points of light drift inside it
It is cool and impossibly light
It shows a different constellation every night
A faint silver dust falls from it
It hums very softly, like something far away
It is dark blue, and full of tiny stars`,
      origin: `the crater of a fallen star
the iron heart of a fallen comet
an observatory at the top of the world
the light of a star that died long ago
the space between the stars
a night when a hundred stars fell`,
      symptom: `pinprick lights dancing at the edge of sight
a strange, star-shaped rash
a longing to stare at the night sky
a fever that peaks at midnight
a sense of floating`,
      trait: `a head always in the clouds
a navigator's sense of direction
a wonder at everything
big dreams and a bigger heart
a habit of staying up far too late`,
      aura: `its observatory on the highest hill
clear, starry skies
its star-watching festival
its astronomers' guild
its streets named after constellations`,
      catch: `Every wish it grants is paid for by a star going out
It can only be used under an open sky
It wants to go home, and home is very far away
Those who use it too often begin to drift away from the ground, and from everyone else
It answers to the stars, not to {holder}`,
      gift: `find their way by the stars on any night
tell the time by the sky
see a shooting star before it falls
name every star in the sky
make a wish that sometimes comes true`,
      when: `on the night a hundred stars fell
as a comet crossed the sky
under a sky full of falling stars
on the night of the great conjunction`,
      haunt: `on the observatory roof
up on the hill on clear nights
in the star-chart room of the old library
wherever the sky is darkest`},
    wealth: {keys: 'gold|coin|crown|\\bking|queen|royal|treasure|gilt|gilded|regal|prince|throne|jewel|\\bgem|amber|diamond|emerald|sapphire|opal|topaz|fortune|\\brich\\b|riches|aurum|sovereign|ducat|ingot|empire|imperial|noble',
      noun: `gold
a crown
treasure
riches`,
      adj: `golden
gilded
kingly
jewelled`,
      power: `makes {holder} impossible to refuse
brings fortune to whoever holds it, and ruin to whoever steals it
turns lead to gold once in a lifetime
finds buried treasure within a mile
makes any bargain go the way {holder} wants
shows the true worth of anything it touches
makes the crowd fall silent when {holder} speaks
can never be stolen, only given`,
      sign: `It gleams even in the dimmest light
It is set with stones that change colour with the mood of {holder}
It is heavier than solid gold
Every king who wore it carved a tiny mark inside
It has never once tarnished
Light catches it like sunlight on water`,
      origin: `the treasury of a fallen empire
a dragon's hoard
the crown jewels of a lost kingdom
the gold mines of the old south
a merchant prince's secret vault
the dowry of a queen who never married`,
      symptom: `a gold-flecked rash
a fever that brings visions of riches
a gnawing, endless hunger
eyes that turn the colour of brass
a greed that grows with the fever`,
      trait: `expensive tastes
a knack for striking a bargain
a regal way of walking into a room
a generous hand with other people's money
a talent for finding things worth finding`,
      aura: `its rich markets
gilded domes over the old quarter
its bankers' street
its royal palace
its goldsmiths and jewellers`,
      catch: `It brings fortune, but never happiness
Whoever owns it is never satisfied for long
Thieves can smell it a city away
It wants to be worn, and it does not care by whom
Kings have gone to war for it, and they will again`,
      gift: `tell real gold from false at a glance
talk their way into any palace
spot a fortune where others see junk
win any game of chance, nearly
make any outfit look royal`,
      when: `on the day of a coronation
as the old empire fell
in the year of the great gold rush
on the eve of a royal wedding`,
      haunt: `in the jewellers' quarter
at the palace gates
in the counting-house after dark
at the busiest table in the gambling hall`},
    war: {keys: '\\bwar|blade|sword|\\baxe|spear|battle|shield|fang|claw|tusk|helm|siege|reaver|raider|slayer|fury|rage|wrath|bane|lance|saber|sabre|glaive|halberd|legion|warrior|warlord|conquer|valor|valour|vanguard|bulwark|knight|champion|pike',
      noun: `war
battle
the blade
the shield wall`,
      adj: `battle-scarred
war-forged
fearsome
unbowed`,
      power: `never misses its mark
fills {holder} with the strength of ten in battle
cuts through any armour
cannot be taken from {holder} by force
wakes {holder} at the first sign of an ambush
makes every soldier who sees it fight twice as hard
turns aside the first blow of every fight
grows sharper with every battle won`,
      sign: `Its edge is notched from a thousand battles
It is wrapped in leather stained dark with age
Its surface is scarred but never broken
It rings like a war horn when drawn
It is plain, heavy and frightening
Every victory is marked on it with a tiny line, and there are hundreds`,
      origin: `the battlefield where the old kings fell
the war-forges of a conquering horde
the last stand at the mountain gate
the armoury of a fallen empire
a siege that lasted seven years
the broken shield wall at the river crossing`,
      symptom: `a rage that ends in exhaustion
old wounds that reopen
a soldier's twitch at loud noises
a fever that comes like a charge
a heart that pounds like war drums`,
      trait: `a soldier's discipline
a scar for every story
a fierce protectiveness of the weak
a low, steady courage
a habit of sleeping with one eye open`,
      aura: `its great walls and watchtowers
a garrison that never sleeps
its proud old regiments
its tournament field
its armourers and swordsmiths`,
      catch: `It wants battle, and it finds ways to start one
It will not be sheathed until it has drawn blood
Every victory it brings has a price paid by someone else
Those who carry it too long forget how to make peace
It has outlived every hand that held it, and it will outlive the next`,
      gift: `read a battlefield at a glance
fight on long after a wound should have stopped them
rally a fleeing army with a single shout
mend armour by firelight
hear an ambush before it springs`,
      when: `on the eve of the great battle
as the siege was broken
in the last year of the long war
on the morning the armies met`,
      haunt: `on the training ground at dawn
at the old battlefield, where the grass grows tall
in the soldiers' tavern by the gate
up on the city walls`},
    beast: {keys: 'wolf|bear\\b|hound|boar|stag|hawk|eagle|serpent|wyrm|dragon|\\blion|\\bfox|\\bowl|viper|snake|spider|beast|\\bhorn|feather|wing\\b|winged|talon|raven|stallion|mare\\b|tiger|panther|lynx|falcon|griffin|gryphon|hydra|wyvern|drake|basilisk|scale|\\bhowl|hunt',
      noun: `the wild
the hunt
beasts
the pack`,
      adj: `wild
fierce
beast-touched
feral`,
      power: `lets {holder} speak with animals
gives {holder} the senses of a hunting wolf
calls the beasts of the forest to the aid of {holder}
lets {holder} take the shape of a beast for one night
tames any animal that sees it
never lets {holder} lose a trail
makes {holder} as fast as a deer for a single run
lets {holder} see through the eyes of a bird`,
      sign: `It is carved with hunting beasts
Animals fall silent when it is near
It smells of fur and pine
Faint claw marks cover it, and no one knows how they got there
Birds land on it as if it were a branch
It is warm, like a living thing`,
      origin: `the den of a great beast
the hunting grounds of the old gods
the lair of a dragon
the oldest wolf pack in the north
a forest where no human has ever walked
the nest of an eagle as big as a ship`,
      symptom: `a hunger for raw meat
eyes that shine in the dark like an animal's
a growl that slips into the voice
fur where there was none before
a sharp, wild sense of smell`,
      trait: `the patience of a hunter
a howling laugh
a fierce loyalty to the pack
a nose for trouble
a restlessness indoors`,
      aura: `the hunting lodges in its forests
its wild horses
its falconers
its wolf-carved gates
its great hound kennels`,
      catch: `Every time it is used, {holder} keeps a little more of the beast
It calls the wild, and the wild does not always leave
Animals trust whoever carries it, and so do hunters, which is worse
It wants to run free, and on some nights it nearly does
The great beast it came from is said to be looking for it`,
      gift: `track a deer across bare rock
speak a few words of every animal's language
climb like a cat
smell rain a day away
calm a charging bull with a look`,
      when: `on the night of the great hunt
as the wolves howled at the full moon
in the year the dragons returned
when the great stag was last seen`,
      haunt: `deep in the hunting woods
at the kennels behind the lodge
up in the crags where the eagles nest
at the edge of the wild`},
    song: {keys: 'song|\\bbell|whisper|echo|harp|chord|hymn|choir|melody|lyre|\\bcall\\b|calling|\\bcry\\b|voice|\\bsing|singer|music|\\blute|flute|drum|ballad|\\btune|chime|rhyme|sonnet|\\bverse|anthem|\\baria\\b|lullaby|rhapsod|sonata|tempo|rhythm',
      noun: `song
music
an echo
the old ballads`,
      adj: `singing
echoing
humming
melodious`,
      power: `plays a melody that soothes any beast
sings a warning when danger is near
carries the voice of {holder} for miles
makes anyone who hears it dance until it stops
can sing a wound closed
remembers every song ever played near it
puts a whole hall to sleep with a single note
lets {holder} understand any language when it is sung`,
      sign: `It hums softly when touched
A faint melody can be heard near it at night
It rings with a pure note when struck
It is carved with the notes of a song no one has ever finished
It echoes, even in an open field
It is always slightly out of tune, and somehow that makes it more beautiful`,
      origin: `the echoing halls of a drowned cathedral
a choir of the old gods
the last song of a dying bard
a bell tower that sang by itself
a festival where the music never stopped
a cave where every echo comes back as a song`,
      symptom: `a ringing in the ears that becomes a tune
a hoarse whisper of a voice
humming that cannot be stopped
a deafness to every sound but music
a fever that comes in rhythms`,
      trait: `a beautiful singing voice
an ear for every rumour
a song for every occasion
a habit of humming while they work
a perfect memory for words and tunes`,
      aura: `its bell towers
music in every tavern
its singing festival
its old ballad-singers
its street musicians`,
      catch: `It will only work while it is being sung to, and it has very particular taste
Those who hear it once can never quite forget the tune
It cannot be silenced once it begins
It sings the secrets of {holder} to anyone who listens closely
Every song it plays is remembered somewhere by someone who wants it back`,
      gift: `sing a crying child to sleep
remember any tune after hearing it once
make a crowd laugh or weep with a song
hear a whisper across a crowded room
play any instrument they pick up`,
      when: `on the night of the midsummer songs
as the great bell rang for the last time
during a festival of a hundred bards
at the final note of a lament`,
      haunt: `in the tavern with the best music
up in the bell tower
on the street corner where the buskers play
in the choir loft of the old chapel`},
    venom: {keys: 'venom|nettle|toxin|toxic|bitter|\\bgall|\\bsting|\\bmire|poison|blight|plague|fever|\\bpox|spore|fester|\\bbog|marsh|swamp|\\bfen\\b|toad|ooze|rust|slime|acid|wasp|scorpion|asp\\b|cobra|hemlock|belladonna|nightshade|wolfsbane|sickle',
      noun: `venom
poison
the marsh
bitter herbs`,
      adj: `poisoned
venomous
bitter
marsh-grown`,
      power: `poisons any wound it opens
can draw poison out of a wound
turns any drink bitter if it is poisoned
makes {holder} immune to every poison but one
can wither a field with a single touch
paralyses anyone it pricks
cures any sickness, if you can bear the taste
grows a new poison every spring`,
      sign: `A green sheen runs over it in the light
It has a sharp, bitter smell
Tiny droplets bead on it like sweat
Plants yellow wherever it is set down
It is cold and slightly sticky to the touch
Its colours shift like oil on a puddle`,
      origin: `a marsh where nothing healthy grows
the fangs of a great serpent
a poisoner's garden behind a ruined manor
the bottom of a bubbling swamp
an apothecary's locked cabinet
the nest of a giant wasp`,
      symptom: `a creeping greenish tinge to the skin
a bitter taste that never leaves the mouth
numb, tingling fingers
a rash that spreads in rings
dizziness and a racing pulse`,
      trait: `a sharp tongue
a healer's knowledge of poisons
a talent for revenge
a dry, biting wit
a fondness for the strange and dangerous`,
      aura: `the marshes around its walls
apothecaries on every corner
its herb gardens and poison gardens
its fog and fireflies
its marsh-eel pies`,
      catch: `It poisons {holder} too, very slowly
Every cure it gives is a poison somewhere else
It cannot be touched without gloves, and gloves wear thin
It grows more poisonous each year, and no one knows when it will stop
Its antidote has been lost for a hundred years`,
      gift: `name any poison by its smell
brew a cure from marsh weeds
walk through a swamp without a single bite
taste poison without being harmed
make a sleeping draught strong enough to drop an ox`,
      when: `in a fever summer
as the marsh rose over the old road
during the year of the plague
on a foggy night in the fens`,
      haunt: `out in the marshes at dusk
in the apothecary's back room
by the bubbling springs in the swamp
in the poison garden behind the manor`},
    sand: {keys: '\\bsand|dune|desert|\\bdust|mirage|oasis|scorpion|sirocco|\\barid|caravan|pharaoh|sphinx|pyramid|nomad|mesa|canyon|cactus|sahar|kalahar|gobi|sun-?baked|parched|sandstone|ochre',
      noun: `sand
the desert
dust
the dunes`,
      adj: `sun-scorched
sand-worn
desert-born
dust-dry`,
      power: `always leads {holder} to water
can raise a sandstorm in a moment
shows mirages to the enemies of {holder}
keeps {holder} cool under the fiercest sun
can bury a city in a single night
reveals anything hidden beneath the sand
lets {holder} walk for days without water
shows the way across any desert`,
      sign: `Fine sand trickles from it, however often it is cleaned
It is warm, like a stone in the desert sun
It is pitted and polished by a thousand sandstorms
It smells of hot stone and spice
Its colour shifts from gold to red as the sun moves
It leaves a tiny dune wherever it is set down`,
      origin: `a city swallowed by the dunes
the tomb of a forgotten pharaoh
the heart of a sandstorm
an oasis that appears once in a lifetime
the deepest canyon in the red desert
a caravan that crossed the great sands and never arrived`,
      symptom: `a thirst that nothing slakes
skin as dry as old parchment
sand that seems to gather in the eyes
a dry, rasping cough
a heat that comes and goes like the desert wind`,
      trait: `the patience of a desert traveller
a dry, sun-baked humour
a love of open spaces
a talent for finding water
eyes that squint at everything`,
      aura: `its spice markets
its caravanserais and camel trains
its sandstone towers
its date-palm oasis
its desert nights full of stars`,
      catch: `It takes a little water from everything near it
Whoever keeps it slowly turns their back on home
It drifts, like sand, and is never quite where it was left
It is always thirsty, and so, soon, is {holder}
The desert is said to want it back, and the desert always gets what it wants`,
      gift: `find water in any desert
walk barefoot on hot sand
read a storm coming in the shape of the dunes
go three days without a drink
navigate by the wind on their face`,
      when: `in the great sandstorm
on the hottest day in a hundred years
as the old city disappeared beneath the dunes
at the end of a forty-day caravan`,
      haunt: `at the caravanserai by the oasis
out on the dunes at sunset
in the spice market
in the shade of the old sandstone gate`},
    time: {keys: '\\btime|clock|\\bhour|\\bage\\b|\\baeon|\\beon\\b|epoch|chrono|\\byears?\\b|eternal|forever|everlasting|ancient|\\bera\\b|dial|sundial|hourglass|tempor|centur|millenni|moment|minute|future|\\bpast\\b|yester|tomorrow|\\beve\\b',
      noun: `time
the ages
the hours
memory`,
      adj: `timeless
age-old
ageless
long-forgotten`,
      power: `can stop time for the space of a single breath
lets {holder} see a moment from the past
slows every heartbeat around it
keeps {holder} from ageing a day while it is worn
shows the hour of every important event, before it happens
can turn back one mistake, once
makes an hour feel like a day, or a day like an hour
lets {holder} remember everything they have ever seen`,
      sign: `A faint ticking can be heard from it, though it has no gears
It shows no sign of age, while everything around it crumbles
Dust gathers around it in slow spirals
Clocks stop when it is near
It is warm on one side and cold on the other, like yesterday and tomorrow
Faint, shifting numbers drift across its surface`,
      origin: `the workshop of a clockmaker who never died
the first hour of the world
a moment that was taken out of time
the ruins of a city that stopped every clock
the sands of a broken hourglass
the end of time itself`,
      symptom: `days that seem to pass in minutes
a sudden greying of the hair
lost hours no one can account for
a heartbeat that ticks like a clock
memories that arrive before the events do`,
      trait: `an old soul in a young face
a perfect sense of timing
a habit of being exactly on time
a patience that seems to last forever
a love of old stories and older clocks`,
      aura: `its great clock tower
streets that seem not to have changed in a thousand years
its clockmakers' quarter
its ancient ruins
its sundial square`,
      catch: `Every hour it gives is taken from someone else
It cannot change what has happened, only what is about to
Those who use it too often lose track of which day it is, and then which year
It was made to be wound, and no one remembers how
Whoever keeps it outlives everyone they love`,
      gift: `always know the exact time
remember the day of every important thing
make a minute last a little longer
tell how old anything is
see, for a moment, what happened in a room long ago`,
      when: `at the stroke of midnight on the last day of the year
in the moment between two seconds
as the great clock stopped
at the turn of a new age`,
      haunt: `beneath the great clock tower
in the clockmaker's shop
among the old ruins
in the archives, where the oldest records are kept`},
    clockwork: {keys: '\\bcog|\\bgear|brass|steam|spring\\b|engine|piston|automat|\\bwire|circuit|chrome|\\bneon|pixel|\\bdata|cyber|\\bbyte|\\bcode\\b|volt|\\bspark|robot|mech|tech|digit|binary|quantum|nano|synth|electr|magnet|laser|plasma|motor|turbine|\\bgrid|signal|static|vector|matrix|\\bnet\\b|\\bnode|core\\b|\\bunit\\b|\\blink\\b|server|\\bbot\\b|droid|android|cyborg|\\bai\\b|program|null|zero|\\bhex\\b|\\bbit\\b|pulse|flux|\\bion\\b|module|array|system',
      noun: `clockwork
the machine
circuitry
the engine`,
      adj: `clockwork
gear-driven
electric
brass-bound`,
      power: `can fix any machine it touches
talks to engines in their own language
never runs down, however long it is used
can open any lock built by human hands
records everything that is said near it
can power a city block for a year
predicts the next move of anyone it watches
copies any key, code or cipher it is shown`,
      sign: `Tiny gears turn beneath its surface
It ticks softly, like a heartbeat
It hums with a faint electric buzz
Small lights blink along its edge in a pattern no one has decoded
It smells of oil and hot metal
A thin wisp of steam escapes from it now and then`,
      origin: `the workshop of a mad inventor
a factory that runs without workers
the wreck of a flying machine
the first engine ever built
a laboratory sealed after an accident
the scrapyards at the edge of the city`,
      symptom: `a ticking in the chest
a buzzing in the teeth
sparks of static from the fingertips
a stiffness like rusted joints
a strange urge to take things apart`,
      trait: `a tinkerer's restless hands
a mind like a well-oiled machine
a pocket full of springs and screws
a love of anything with moving parts
a precise, exacting way of doing things`,
      aura: `its steam trams and clock towers
its inventors' quarter
its night-long hum of machines
its great factories
its markets full of spare parts`,
      catch: `It must be wound every day, or it forgets everything
It breaks down at the worst possible moment, every time
It improves itself, and no one is sure where it will stop
It wants to know how {holder} works, and it is very curious
Every machine it fixes depends on it forever after`,
      gift: `fix anything with a hairpin and a bit of wire
hear when an engine is about to fail
pick any lock in under a minute
build a working clock from scrap
talk their way past any security system`,
      when: `as the first engine roared to life
on the night the great factory caught fire
during the blackout that shut down the city
on the day the machines first spoke`,
      haunt: `in the scrapyards at night
at the workbench in the back of the repair shop
down in the engine rooms
wherever something is broken`},
    sweet: {keys: 'honey|sugar|berry|cherry|\\bplum\\b|apple|candy|cake|butter|cookie|peach|cocoa|choco|caramel|maple|biscuit|muffin|toffee|ginger|cinnamon|pudding|\\bpie\\b|\\bjam\\b|\\bbean|\\bnut\\b|nutmeg|pepper|\\bmint|lemon|\\blime\\b|mango|kiwi|coco|vanilla|sweet|cream|waffle|pickle|noodle|dumpling|pancake|marshmallow|sprinkle|cupcake|jelly|truffle|nectar|mochi|bubble|fudge|treacle|syrup',
      noun: `sweets
honey
the bakery
sugar`,
      adj: `sugared
honeyed
sweet
golden-baked`,
      power: `turns any bitter thing sweet
fills any room with the smell of fresh baking
makes {holder} welcome at any table
can cheer up the grumpiest person in the land
makes any cake rise perfectly
never runs out, however much is shared
mends any quarrel over a shared meal
brings back the happiest memory of {holder}`,
      sign: `It smells faintly of warm honey
It is slightly sticky, however often it is cleaned
It is the colour of caramel
Bees follow it everywhere
It is warm, like bread fresh from the oven
Crumbs gather around it from nowhere`,
      origin: `the kitchens of a fairy queen
the oldest bakery in the old town
a honey-cave where the bees never stop
an orchard where every tree bears a different fruit
a sweet-shop that only opens at midnight
a feast that lasted a hundred days`,
      symptom: `a craving for sugar that never ends
a sweet smell on the breath
cheeks that flush rosy pink
a fever that tastes like honey
sticky, golden sweat`,
      trait: `a sweet tooth
a warm, generous heart
a talent for baking
a laugh that cheers everyone up
a habit of sharing their snacks`,
      aura: `its bakeries and sweet shops
its orchards and honey farms
its famous pies
its harvest fair
its chocolate makers`,
      catch: `It makes everything sweet, even things that should not be
Those who carry it find nothing else tastes quite right again
Bees follow it everywhere, and so do wasps
Too much of it, and {holder} falls into a sweet, sticky sleep
It spoils, slowly, unless it is shared`,
      gift: `bake a perfect loaf without measuring
find honey in any wood
cheer up anyone in five minutes flat
tell a ripe fruit by the smell
make friends with any dog in the street`,
      when: `on the morning of the harvest fair
during a summer of endless fruit
as the first honey of spring was gathered
at a midnight feast`,
      haunt: `at the bakery when the first loaves come out
in the orchard at harvest time
at the sweet stall in the market
wherever there is cake`},
    dream: {keys: '\\bdream|sleep|slumber|\\blull|reverie|drowse|\\bwish|nightmare|somn|hypno|\\bnap\\b|pillow|\\bbed\\b|cloud|fable|fancy|vision|whimsy|wonder|fairy|faerie|\\bfae\\b|\\bfey|twilight|mist|haze|velvet',
      noun: `dreams
sleep
twilight
wonder`,
      adj: `dreaming
drowsy
twilight
dream-spun`,
      power: `lets {holder} walk into the dreams of others
brings a dreamless sleep to anyone who needs one
can make one dream come true, once
shows {holder} the answer to any question in a dream
keeps nightmares away from everyone in the house
can send a message through anyone's dreams
lets {holder} remember every dream they have ever had
wakes the sleeper from any enchanted sleep`,
      sign: `It is softer than it looks
It shimmers faintly, like a half-remembered dream
Anyone who holds it yawns
It changes shape slightly each time you look away
It smells of lavender and warm pillows
Little wisps of mist curl from it at dusk`,
      origin: `the land at the edge of sleep
a dream that someone refused to wake from
the pillow of a sleeping god
a twilight garden that is only there at dusk
the mists between waking and dreaming
a lullaby sung by the moon`,
      symptom: `a sleep that is very hard to wake from
waking dreams in daylight
a drowsiness that comes at the same hour each day
talking in one's sleep in languages never learned
dreams so vivid they leave things behind`,
      trait: `a head full of daydreams
a gentle, sleepy charm
an imagination that never rests
a habit of napping anywhere
an uncanny knack for knowing what others dreamt`,
      aura: `its misty mornings
its lavender fields
its storytellers
its quiet, sleepy streets
its fairy-tale towers`,
      catch: `Dreams that come true have a way of being not quite what was wished for
Those who use it too often find it hard to tell dreaming from waking
It only works while {holder} is asleep
Every dream it gives is borrowed from someone else's night
It whispers in the night, and it keeps the household awake`,
      gift: `fall asleep anywhere in seconds
remember every dream they have
tell what someone dreamt just by looking at them
see the future, a little, in dreams
sing anyone to sleep`,
      when: `in the twilight hour
on a midsummer night's dream
in the deepest hour of sleep
at the edge of waking`,
      haunt: `in the lavender fields at dusk
at the storyteller's fireside
wherever the mist is thickest
in the quiet hour before dawn`}
  };
  // The walking dead: zombie viruses and anything else with a hunger that will not die.
  THEMES.zombie = {keys: 'zombie|undead|\\brage\\b|rabid|feral|lazarus|revenant|ghoul|\\bgnaw|risen\\b|mortis|shamble|\\bwake\\b|hunger|blackvein|\\bbiter|second life|reanimat|\\bturned\\b',
    noun: `the hungry dead
the outbreak
the turned
the long night`,
    adj: `undying
ravenous
shambling
infected`,
    power: `wakes the dead to fight for {holder}, for one night only
keeps the hungry dead from noticing {holder}
can tell the living from the turned at a glance
heals any bite, if used within the hour
makes {holder} smell like the dead, which is very useful and very unpleasant
draws every turned creature for a mile towards it`,
    sign: `It smells faintly of old blood and wet earth
Something scratches at the inside of its case at night
It is cold, like a hand that has lain too long in the ground
Dark stains spread across it and fade again
Flies gather near it, even in winter
It twitches, very slightly, when no one is touching it`,
    origin: `a quarantine ward that was sealed with everyone inside
a mass grave that did not stay closed
the ruins of a city lost to the outbreak
a laboratory that tried to cure death
a churchyard where the dead got up and left`,
    symptom: `increased aggression and sudden rages
a bite wound that will not heal
a hunger that nothing satisfies
no feeling of pain at all
thick, foaming saliva`,
    trait: `a survivor's calm in the worst of moments
an unshakable habit of checking every door twice
a grim, practical sense of humour
a crowbar never far from reach
a knack for knowing when to run`,
    aura: `its high walls and locked gates
its quarantine bells
its watchtowers, manned day and night
its survivors' market
its rule that no one goes out after dark`,
    catch: `The dead can smell it, and they always come
Each use leaves {holder} a little colder and a lot hungrier
It must never be used on the living, and it does not always know the difference
It wakes more than it is asked to`,
    gift: `hear the dead coming long before anyone else
barricade a door in under a minute
tell a fresh bite from an old scar
go three days without sleep when they have to
move through a crowd of the turned without a sound`,
    when: `on the first night of the outbreak
as the quarantine walls went up
in the year the dead walked
on the night the hospital went dark`,
    haunt: `behind the barricades on the old high street
up on the watchtower at dusk
in the survivors' market
wherever the walls are weakest`};
  // A neutral theme, for names that give no clue.
  THEMES.plain = {keys: '(?!)',
    noun: `old magic
old secrets
lost legends
the unknown
an old promise`,
    adj: `ancient
storied
curious
remarkable
mysterious`,
    power: `brings luck to the worthy and ruin to the greedy
is said to grant one wish to its rightful owner
can never be lost, only given away
always comes back to whoever needs it most
shows {holder} the right path at every crossroads
makes {holder} braver than they have any right to be
keeps {holder} safe on any journey
lets {holder} understand any language`,
    sign: `It is plainer than you would expect
Its surface is worn smooth by centuries of hands
It is lighter than it looks
It is warm, as if someone has only just put it down
Its markings are in no language anyone recognises
It looks different to everyone who sees it`,
    origin: `a ruin no map remembers
a forgotten master's workshop
a tower at the edge of the world
a market that only opens once a century
a shipwreck on a far shore
the cellar of a very old inn`,
    symptom: `a fever that comes in waves
a strange, lingering tiredness
aching joints
a loss of appetite
a cough that will not shift`,
    trait: `a quick wit
a stubborn streak
a generous heart
a love of a good story
a talent for getting out of trouble`,
    aura: `its friendly people
its old market square
its long history
its old coaching inn
its winding streets`,
    catch: `It always asks a price, and it is never the same twice
It chooses its own owners, and it is very particular
Nobody has ever held it for longer than seven years
It cannot be sold, and those who try regret it
It always seems to know what {holder} wants, and not always kindly`,
    gift: `talk their way out of anything
find their way home from anywhere
make friends in any tavern
fix nearly anything
spot a liar across a crowded room`,
    when: `long, long ago
in a year no one wrote down
on a very ordinary Tuesday
on a night of strange weather`,
    haunt: `at the old inn by the crossroads
in the market square
wherever they are least expected
on the road, always on the road`};
  for (const theme of Object.values(THEMES)) for (const k of Object.keys(theme)) if (k !== 'keys') theme[k] = lines(theme[k]);
  const ORDER = Object.keys(THEMES).filter(k => k !== 'plain');
  const COMPILED = Object.fromEntries(ORDER.map(k => [k, new RegExp(THEMES[k].keys)]));
  const themesIn = name => { const low = name.toLowerCase(); return ORDER.filter(t => COMPILED[t].test(low)); };

  // ---- Lore shared by many stories ----
  const lore = {
    count: `three
seven
nine
twelve
forty
a hundred
three hundred
a thousand`,
    years: `three
five
seven
ten
twelve
twenty
forty
a hundred`,
    era: `the Ashen Age
the reign of the last Sun King
the Long Winter
the Age of Lanterns
the Sundering
the Third Dynasty
the Years of Rain
the Age of Bridges
the time of the Two Moons
the Silent Century`,
    event: `the Siege of {city}
the Battle of the Three Rivers
the Burning of {city}
the Night of Falling Stars
the Great Flood
the War of the Two Crowns
the Long Winter
the Plague Years
the Fall of {city}
the signing of the Treaty of {city}`,
    hidden: `in a locked vault beneath {city}
on the altar of a forgotten shrine
in a private collection, if the rumours are true
somewhere at the bottom of the sea
nowhere anyone has been able to find
in a glass case in a museum that does not know what it has
under the floorboards of an ordinary house in {city}
in the treasury of {city}, guarded day and night
with a farmer who uses it to prop open a barn door
in the hands of someone who does not yet know what it is`,
    finder: `a shepherd looking for a lost lamb
a pair of children playing where they should not have been
a fisherman who pulled it up in his nets
a thief who wished he had chosen another house
a scholar who spent forty years looking for it
a farmer ploughing a new field
a tinker who bought it for a copper coin
a girl who dreamed of where it was`,
    weather: `rain
fog
snow
a storm
a heatwave
a hard frost`,
    colour: `crimson
gold
blue
green
black
silver
violet
white
amber`
  };
  const city = () => nameFrom('City', ['Coastal', 'Inland']) || 'the old capital';

  return {pick, chance, shuffle, cap, lines, list, nameFrom, firstName, shortName, fill, sentence, compose, tidy, THEMES, themesIn, lore, city};
})();
