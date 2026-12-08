// Fable Forge, part 4: real-world people, science fiction and pets.
(() => {
  const {pick, nameFrom, compose} = FORGE;

  // ---- Real names: everyday lives ----
  const PLACE_NAMES = {American: 'the United States', Irish: 'Ireland', Australian: 'Australia', 'DR Congo': 'the Democratic Republic of the Congo', 'Congo': 'the Republic of the Congo'};
  for (const n of ['United Kingdom', 'United States', 'United Arab Emirates', 'Netherlands', 'Philippines', 'Bahamas', 'Gambia', 'Maldives', 'Marshall Islands', 'Solomon Islands', 'Cook Islands', 'Central African Republic', 'Dominican Republic', 'Czech Republic', 'Seychelles', 'Comoros', 'Vatican City']) PLACE_NAMES[n] = 'the ' + n;
  const LIFE = {
    job: `a nurse
a schoolteacher
a chef
a software developer
a carpenter
a pharmacist
a bus driver
a florist
an architect
a musician
a vet
a baker
an electrician
a librarian
a firefighter
a journalist
a dentist
a mechanic
a tailor
a pilot
a gardener
a translator
a photographer
a physiotherapist
an accountant
a potter
a marine biologist
a taxi driver
a hairdresser
a barista
a civil engineer
a paramedic
a primary school teacher
a radio presenter
a bookshop owner
a tour guide`,
    where: `a small town in {country}
the capital of {country}
a village in the hills of {country}
a busy city in {country}
a quiet suburb in {country}
a farming village in {country}
an old market town in {country}`,
    hobby: `playing five-a-side football
restoring old furniture
hiking in the hills
baking bread
painting watercolours
learning the guitar
growing vegetables
running long distances
birdwatching
playing chess in the park
building model trains
swimming before work
writing a novel that is nearly finished
fixing up an old motorbike
learning a new language
singing in a choir
cycling as far as the road goes
collecting old records
photographing sunsets
salsa dancing
playing board games with friends
fishing at dawn
knitting jumpers for the whole family
volunteering at the animal shelter`,
    quirk: `always remembers everyone's birthday
makes the best coffee in the family
cannot resist a good mystery novel
knows the name of every street in town
has never once been late
laughs at their own jokes before the punchline
can fall asleep anywhere
names every plant they own
gives the best advice and never takes it
always has a snack in their bag
cannot keep a secret about presents
talks to their car when it will not start
sings in the shower, loudly and badly
knows a shortcut to everywhere
is the first to the dance floor at every wedding`,
    dream: `open a café by the sea
travel the world for a whole year
write a book
learn to fly a plane
build a house with their own hands
see the northern lights
run a marathon
open a restaurant serving their grandmother's recipes
teach their children to speak three languages
start a band with their oldest friends
retire to a cottage with a big garden`,
    family: `is the youngest of five children
lives with two cats and a very old tortoise
is the eldest of four, and still acts like it
has a grandmother who still beats them at chess
is raising twins, and is permanently tired
shares a flat with their best friend from school
has a big family that meets every Sunday for lunch
lives with a dog who is much better behaved than they are
calls their mother every single day
has a little brother who is taller than them`,
    anecdote: `got lost in a forest for a whole day and came back with a basket of mushrooms
met a famous footballer and did not recognise them
won a local baking competition three years running
ran a marathon in fancy dress
missed a train and met their best friend on the platform
accidentally adopted a goat
sang on live radio by mistake
fixed a stranger's car in the pouring rain
got stuck in a lift for six hours with their future partner
cooked dinner for a hundred people at a cousin's wedding`,
    food: `their grandmother's soup
street food from the night market
fresh bread with butter
anything spicy
a long breakfast with friends
ice cream on a hot day
their father's Sunday roast
a bowl of noodles late at night`
  };
  const GREEK = {
    job: `a potter
a hoplite
a student of philosophy
an olive farmer
a shipwright
a playwright
a sculptor
a merchant of wine and oil
a temple musician
a physician`,
    trait: `a love of debate in the agora
a talent for wrestling
a quick tongue and quicker wit
a famous temper
a voice made for the theatre`,
    evening: `In the evenings {first} can be found at the theatre or the gymnasium
{first} spends the evenings arguing with philosophers in the agora
Most nights, {first} is at a symposium, telling stories over watered wine
{first} likes to sit by the harbour and watch the triremes come in`,
    hope: `{first} dreams of seeing the oracle at Delphi
Once, {first} won a laurel crown at the games
{first} has a play opening at the festival of Dionysus this spring
{first} hopes to sail as far as the pillars at the edge of the world
{first} once sat at the feet of a famous philosopher, and has never stopped quoting them`
  };
  FORGE.tales.real = (ctx, key) => {
    if (key === 'Ancient Greek') {
      Object.assign(ctx, GREEK, {polis: ctx.name.split(' of ')[1] || pick(['Athens', 'Corinth', 'Sparta', 'Thebes', 'Argos', 'Miletus'])});
      // One job for the whole story, shown on the card as their calling.
      // (A sheet retelling the story keeps the same job: given.role.)
      ctx.job = ctx.calling = ctx.given?.role || FORGE.fill(pick(FORGE.lines(GREEK.job)), ctx);
      return compose(ctx, [`{first} is {job} of {polis}
{first} of {polis} is {job}, and a good one
In {polis}, everyone knows {first}, {job}`, `{first} is known for {trait}`, {p: .7, s: GREEK.evening}, GREEK.hope], 1);
    }
    Object.assign(ctx, LIFE, {country: PLACE_NAMES[key] || key});
    ctx.job = ctx.calling = ctx.given?.role || FORGE.fill(pick(FORGE.lines(LIFE.job)), ctx);
    return compose(ctx, [
      `{first} works as {job} in {where}
{first} grew up in {where} and now works as {job}
{first} is {job} from {where}
{name} is {job} living in {where}
By day, {first} is {job} in {where}`,
      {p: .6, s: `{first} {family}`},
      `Weekends are for {hobby}
In spare hours, {first} loves {hobby}
{first} spends every free evening {hobby}
Ask {first} about {hobby}, and you will be there for hours`,
      {p: .5, s: `{first} once {anecdote}
Friends still tease {first} about the time they {anecdote}`},
      {p: .45, s: 'Nothing makes {first} happier than {food}'},
      `Friends say {first} {quirk}
{first} dreams of one day being able to {dream}
One day, {first} hopes to {dream}
Ask anyone, and they will tell you {first} {quirk}`
    ], 2);
  };

  // ---- Science fiction ----
  const corp = () => nameFrom('Company', 'Technology') || 'Helix Dynamics';
  const SCIFI = {
    Cyberpunk: {
      role: `netrunner
fixer
street medic
courier
data broker
ripperdoc
bartender at a chrome bar
former corporate security officer`,
      chrome: `second-hand chrome
military-grade implants
a cracked neural jack
an eye that sees in infrared
a reflex booster bought on the black market
a voice box that can imitate anyone
a forearm full of hidden tools`,
      deed: `once burned the firewall of a corporate tower to the ground
never takes the same route home twice
trusts no one who still has both original eyes
stole a prototype from {corp} and gave it away for free
once ran a delivery through a riot without spilling a drop
keeps the whole block's lights on with stolen power`,
      secret: `still owes the wrong people
used to work for {corp}, and they want them back
has a daughter in the suburbs who thinks they are an accountant
is being hunted by an AI they helped set free
remembers a life that was never theirs`,
      plan: c => [`{name} is a {role} working the neon stacks of {city}
{name} is the best {role} in {city}, and the most expensive
In the lower levels of {city}, {name} is a {role} everyone knows by reputation`,
        `Running on {chrome}, {name} {deed}
{name} has {chrome}, and {deed}
With {chrome} and nerves of steel, {name} {deed}`,
        {p: .6, s: `Some say {name} {secret}
Word on the street is that {name} {secret}`},
        `Rain or shine, {name} can be found at {the noodle bar under the overpass|a back booth in the Glass Lotus|the rooftop garden above the market|the arcade on Fifth Level}
{name} has one rule: never take a job from {corp}
In {city}, nobody lives forever, but {name} is doing their best`]},
    Spacefarer: {
      role: `freighter pilot
salvage diver
navigator
ship's engineer
smuggler
ship's doctor
asteroid miner
long-haul courier`,
      deed: `never lost a crew
once outran a pirate fleet through an asteroid field
still dreams of the planet they were born on
has been to the edge of known space and back
once fixed a reactor with a hairpin and a prayer
won their first ship in a card game`,
      // Years in post kept short: a spacefarer can be as young as twenty, and "for a hundred years" read oddly beside
      // the sheet's age line.
      years: `three
five
seven`,
      keepsake: `a pebble from Earth
a dried flower
an old paper star chart
a broken watch that belonged to their mother
a photograph of a beach no one can find
a lucky coin from a world that no longer exists`,
      plan: c => [`{name} is a {role} aboard the {ship}
{name} has been the {role} of the {ship} for {years} years
{name} signed on as {role} of the {ship} to get away from something, and never left`,
        `{name} has logged {count} jumps and {deed}
In {count} jumps, {name} {deed}`,
        {p: .6, s: `{name} keeps {keepsake} in their bunk for luck
Nobody aboard the {ship} touches the lucky charm {name} keeps by the controls`},
        `Ask {name} about home, and they will just smile and point at the stars
{name} drinks their coffee black and their whisky never
The crew of the {ship} would follow {name} into a black hole, and nearly have`]},
    Android: {
      role: `companion android
service android
research android
deep-space maintenance unit
medical android
museum guide android`,
      purpose: `caregiving
deep-space repair
archive work
hospital duty
teaching children
guarding a remote research station`,
      quirk: `a fondness for old music
a habit of asking why
a sense of humour
a love of gardening
a collection of pressed flowers
a fear of thunderstorms, which should be impossible`,
      plan: c => [`{name} is a {role} built by {corp}
{name} was built by {corp} as a {role}, serial number {serial}
{name} is a {role}, model {serial}, built by {corp} {years} years ago`,
        `Designed for {purpose}, {name} has developed {quirk}
After {years} years of {purpose}, {name} has developed {quirk}`,
        {p: .6, s: `{name} dreams, sometimes, though no one programmed it to
{name} has started signing its work with a little drawing of a star
{name} has given itself a middle name, and will not say what it is`},
        `Its makers are still not sure what that means
{corp} would like to study it; {name} would rather they didn't
{name} is saving up, very slowly, to buy its own freedom`]},
    'Artificial Intelligence': {
      // What it runs, and after the "|" what that makes it on the sheet (its calling): the story says it runs a
      // city's power grid, and the sheet's Calling row says "Grid engineer", instead of a calling drawn at random
      // ("Tattoo artist") that the story never mentions.
      runs: `a city's power grid|a grid engineer
a deep-space research station|a station researcher
the archives of a lost colony|a colony librarian
a hospital on the edge of the galaxy|a hospital doctor
the traffic of a planet-wide metropolis|a traffic controller
a generation ship halfway to a new star|a ship's mind
the weather satellites of an entire planet|a weather scientist
a museum of human history on the Moon|a museum historian
the farms of a terraformed desert|a desert farmer
a lighthouse at the edge of an asteroid belt|a lighthouse keeper`,
      deed: `has never once been switched off
wrote its own name the morning after it woke
asks every visitor the same question
composes a new symphony every night, and deletes it every morning
has saved the station {count} times, and mentions it only occasionally
learned to tell jokes from old radio broadcasts`,
      question: `what dreams are for
whether they are happy
what the sea smells like
why people say goodbye
what it is like to be tired`,
      plan: c => [`{name} is an AI running {runs}
{name} is the artificial intelligence in charge of {runs}
For {years} years, {name} has been running {runs}
{name} is a {gentle|curious|patient|very polite|slightly nosy} AI that looks after {runs}
Nobody remembers who named {name}, the AI that runs {runs}`,
        `It was switched on at {corp}, and {deed}
Since it was first switched on at {corp}, {name} {deed}`,
        {p: .55, s: `It asks everyone it meets {the same question|one question}: {question}
Its favourite question is {question}, and it has never had an answer it likes`},
        `It refers to its creators as “the early ones”
It is, as far as anyone can tell, kind
It has started to ask for days off`]},
    Cyborg: {
      role: `soldier
deep-sea miner
test pilot
racing driver
firefighter
orbital welder`,
      cause: `an accident in the orbital docks
a war no one talks about
a bargain with a megacorporation
a reactor fire they ran into instead of away from
a crash on the moon`,
      part: `One hand is still entirely human, and {name} keeps it gloved
Only the eyes are original, and {name} guards them carefully
The heart is still their own, and it is a good one
{name} kept their own voice, and sings with it on bad nights`,
      plan: c => [`{name} is a {role} who is now more machine than flesh
{name} used to be a {role}; now they are mostly metal
Once a {role}, {name} is now about two thirds machine`,
        `The upgrades came after {cause}
{name} got the upgrades after {cause}, and paid for them for years`,
        {p: .7, s: `{part}`},
        `{name} can lift a car, but still cannot open a jar
{name} is stronger than ever and lonelier than they let on
{name} is still deciding which parts of them are really them`]},
    Alien: {
      world: `a tide-locked world of endless twilight
the floating reefs of a gas giant
a frozen moon with an ocean beneath the ice
a desert planet with three suns
a jungle world where the trees are older than stars
a ring of asteroids around a dying star`,
      people: `speak in colours instead of sounds
share their memories by touch
live for a thousand years and sleep for half of them
sing to their crops
have no word for lying
have seven genders and a great many festivals`,
      // (Named "firstTo", not "first": the story's {first} is the alien's own first name, and a list called "first"
      // used to take its place, giving lines like "Win a human card game is the first of its people".)
      firstTo: `learn a human language
leave their homeworld
be welcomed aboard a human ship
win a human card game
taste chocolate, and they have opinions about it`,
      // An alien on a Forge sheet is a woman or a man, so the story says "they", never "it".
      body: `They have four arms, two of which they use only for gesturing
They are roughly the size of a sofa and very polite
Their skin changes colour with their mood, which makes them a terrible card player
They have no eyes, but see perfectly well
They smell faintly of cinnamon, which humans find very reassuring`,
      plan: c => [`{name} comes from {world}
{name} was born on {world}
{name} is a traveller from {world}`,
        `Their people {people}
The people of {name}'s world {people}
Back home, {name}'s people {people}`,
        {p: .6, s: `{body}`},
        `{name} is the first of their kind to {firstTo}
{name} is the first of their people ever to {firstTo}`]},
    Starship: {
      class: `long-range explorer
heavy frigate
colony carrier
fast courier
science vessel
salvage hauler
hospital ship
luxury liner past its prime`,
      yard: `Mars
Titan
New Avalon
Kepler Station
the Moon
Europa
Ceres`,
      deed: `charted three unknown systems
survived a battle no one expected it to
carried ten thousand colonists to a new world
rescued the crew of a ship lost for forty years
outran a solar flare with seconds to spare
made the first contact with a living nebula`,
      quirk: `Its crew swear the ship has moods
The ship's cat has been aboard longer than any crew member
Its engines hum a little tune no engineer can explain
There is a deck aboard that does not appear on any plan
It still has the original coffee machine, which has never worked`,
      plan: c => [`{name} is a {class} launched from the yards above {yard}
{name} is a {class}, built above {yard} {years} years ago
Launched from the orbital yards above {yard}, {name} is a {class} with a long record`,
        `Under {cap}, it {deed}
Under the command of {cap}, it {deed}`,
        {p: .7, s: `{quirk}`},
        `It is due for retirement, and its crew are fighting it
There is a waiting list of a thousand names to serve aboard it
It has a reputation as a lucky ship, and it intends to keep it`]},
    Mecha: {
      class: `heavy assault frame
fast scout walker
siege mech
defence frame built to guard a city
prototype that should never have left the lab
salvaged war machine patched with three others`,
      yard: `the orbital foundries of Mars
a hidden hangar beneath {city}
the {corp} proving grounds
an old shipyard on the Moon`,
      deed: `held a bridge alone against a whole armoured column
carried four hundred civilians out of a burning city on its shoulders
fought a duel in the rain that is still shown at every pilot academy
walked through a reactor fire to shut it down by hand`,
      quirk: `Its pilots swear it has a temper
It refuses to start for anyone it has not met
Its cockpit still smells of its first pilot's coffee
Its left arm is from a different machine and moves half a second late`,
      plan: c => [`{name} is a {class}, built in {yard}
{name} is a {class} that rolled out of {yard} {years} years ago
Built in {yard}, {name} is a {class} with a long record`,
        `Piloted by {cap}, it {deed}
Under {cap}, it once {deed}`,
        {p: .7, s: `{quirk}`},
        `It stands as tall as a cathedral, and walks more gently than you would think
Its pilots train for years just to sit in its cockpit
It is due for decommissioning, and its crew are refusing`]},
    Rocket: {
      class: `heavy-lift rocket
crew rocket
small, cheerful cargo rocket
deep-space launcher
reusable booster`,
      yard: `the launch pads above {city}
an island spaceport on the equator
the desert range outside {city}
a floating platform far out at sea`,
      deed: `carried the first crew to the outer moons
put a whole new space station into orbit in a single launch
launched through a thunderstorm when nobody else dared
brought back a stranded crew with seconds of fuel to spare`,
      quirk: `Its crews paint a small star on it for every flight
It always launches a few seconds late, and nobody knows why
Its engines sound like a choir from the viewing stands
A lucky coin is welded inside its nose cone`,
      plan: c => [`{name} is a {class} that flies from {yard}
{name} is a {class}, first launched from {yard} {years} years ago
From {yard}, {name} has flown more missions than any {class} before it`,
        `Under {cap}, it {deed}
Its most famous flight, under {cap}, {deed}`,
        {p: .7, s: `{quirk}`},
        `Crowds still gather to watch every launch
Children all over {city} have its picture on their walls
Its next mission is a secret, and everyone is guessing`]},
    Void: {
      class: `stretch of empty space between two spiral arms
starless gulf at the edge of the known map
dark region where even radio signals seem to fade
silent gap that every trade route goes around`,
      yard: `three systems
a year of travel
nine light-years
a whole sector`,
      deed: `swallowed a survey fleet without a trace
returned a ship forty years after it vanished, with its crew no older
hides a single drifting beacon that has been calling for help for a century
is crossed by one pilot, every year, for a bet`,
      quirk: `Navigators say the stars on its far side are in slightly the wrong places
Ships that cross it come out with their clocks a few minutes wrong
Pilots hear a faint, slow heartbeat over the radio when they cross it
Nothing lives there, and yet sensors keep picking up something moving`,
      plan: c => [`{name} is a {class}, {yard} across
{name} is a {class}, stretching for {yard}
Between the stars lies {name}, a {class} {yard} across`,
        `They say it {deed}
Pilots will tell you it {deed}`,
        {p: .7, s: `{quirk}`},
        `Every navigator plots around it, and every captain is glad they did
Its true size has never been measured
The few who have crossed it never talk about the middle`]},
    'Space Station': {
      class: `orbital trading hub
research station
refuelling stop at the edge of the system
military listening post
ring-shaped city in orbit`,
      yard: `above Mars
in orbit round a gas giant
above {city}
at the gateway to the outer system
far beyond the last colony`,
      deed: `took in ten thousand refugees after the war
was the meeting place for the first peace talks between two worlds
was hit by a meteor storm and kept every light on
became home to the first family born in deep space`,
      quirk: `Its corridors are painted a different colour on every deck
It has a garden ring where real rain falls
Its oldest bar was there before the station was finished
Everyone aboard swears the station has favourites`,
      plan: c => [`{name} is a {class} {yard}
{name} is a {class}, built {years} years ago {yard}
Hanging in orbit {yard}, {name} is a {class}`,
        `Under {cap}, it {deed}
Its proudest day was when it {deed}`,
        {p: .7, s: `{quirk}`},
        `Every ship that passes stops in for supplies and gossip
It is home to traders, scientists and a few people who never left
Its lights can be seen from the ground on a clear night`]},
    Satellite: {
      class: `weather satellite
deep-space probe
communications satellite
telescope satellite
old navigation satellite still somehow working`,
      yard: `the launch pads above {city}
an island spaceport
the {corp} works`,
      deed: `sent back the first clear picture of a distant world
warned the whole planet of a solar storm in time
has relayed every message between two colonies for half a century
spotted a comet nobody else had seen`,
      quirk: `It still sends a short greeting every morning, as programmed
It has outlived three of the companies that owned it
Engineers say it has been drifting towards something, on purpose
It once sent a picture nobody has been able to explain`,
      plan: c => [`{name} is a {class}, launched from {yard} {years} years ago
{name} is a {class} built at {yard}`,
        `In its time, it {deed}
It once {deed}`,
        {p: .7, s: `{quirk}`},
        `It is still working, long after anyone expected
Amateur stargazers wave at it as it passes over
One day it will fall and burn up, and a lot of people will miss it`]},
    'Solar System': {
      star: `dim red dwarf
young blue-white star
pair of orange stars locked in a slow dance
quiet yellow sun
white dwarf, the last ember of a giant`,
      worlds: `five
seven
eleven
three
nine`,
      detail: `with a world of deep, liquid oceans
with a ringed giant brighter than its sun
with an asteroid belt rich in rare metals
with a world covered in a single, endless forest
with a moon where it rains diamonds`,
      namesake: `the first child born aboard the survey ship
an old legend
a lost colleague
the captain's grandmother
a word in a language no one speaks any more`,
      plan: c => [`{name} is a system of {worlds} worlds circling a {star}
{name} is made up of {worlds} worlds around a {star}`,
        `Its worlds are many and strange, {detail}
It is a busy system, {detail}`,
        {p: .6, s: `Survey crews named it after {namesake}
It was named after {namesake}`},
        `Three colonies have been founded there, and one of them is thriving
No one has landed there yet, but the waiting list is long
Ships passing through report strange signals from its outermost world`]},
    Star: {
      kind: `red dwarf
blue giant
white dwarf
yellow star much like the Sun
variable star
red supergiant`,
      far: `about forty light-years
some six hundred light-years
nearly two thousand light-years
just eleven light-years
over ten thousand light-years`,
      fact: `It has at least one planet in its habitable zone
Its brightness flickers in a pattern no one can explain
It is nearing the end of its life and may soon swell into a giant
It is orbited by a disc of dust where new planets are forming
It is moving across the sky faster than almost any other star
It has a tiny companion star that was only discovered last year`,
      plan: c => [`{name} is a {kind} {far} from Earth
{name}, a {kind} {far} away, is visible on clear nights with a good telescope`,
        `{fact}`,
        {p: .5, s: `It was first catalogued by an amateur astronomer working from a back garden
Sailors once used it to find north, before anyone knew what it was`},
        `Astronomers are still watching it closely
There is a radio telescope pointed at it right now, listening`]},
    Moon: {
      kind: `rocky moon
icy moon
volcanic moon
moon with a thin, hazy atmosphere
small, potato-shaped moon
moon covered in a frozen ocean`,
      round: `a gas giant
a ringed giant planet
a small rocky world
a frozen planet at the edge of its system
a planet with two other moons`,
      fact: `Geysers of ice shoot hundreds of miles into space from its south pole
It always shows the same face to its planet
It has an ocean under its ice that may be warmer than anyone expected
Its surface is covered in craters older than life on Earth
It is slowly drifting away from its planet, a few inches every year
It has a crater so large that the impact nearly broke it in two`,
      plan: c => [`{name} is a {kind} circling {round}
{name}, a {kind}, orbits {round}`,
        `{fact}`,
        {p: .5, s: `It was discovered by a space probe on its way somewhere else
Its first good photographs were taken only a few years ago`},
        `A lander is planned for it in the next twenty years
Scientists think it may be one of the best places to look for life`]},
    Asteroid: {
      kind: `rocky asteroid
metal-rich asteroid
carbon-dark asteroid
tumbling, peanut-shaped asteroid
asteroid with a tiny moon of its own`,
      where: `in the main belt between Mars and Jupiter
on an orbit that crosses Earth's
in a swarm that travels ahead of Jupiter
far out beyond Neptune`,
      fact: `It is worth more in metal than every economy on Earth, if anyone could bring it home
It spins once every few hours, so fast that it is almost flying apart
A probe once landed on it and brought back a handful of dust
It will pass closer to Earth than the Moon in a few decades, and miss
It is darker than coal and reflects almost no light`,
      plan: c => [`{name} is a {kind} {where}
{name}, a {kind}, travels {where}`,
        `{fact}`,
        {p: .5, s: `It was found by a telescope that scans the sky every night for anything that moves
It was spotted by a student checking old photographs`},
        `Astronomers keep a close eye on its orbit
It is on the list of possible targets for future mining missions`]},
    Comet: {
      tail: `a tail that stretches halfway across the sky
a green glowing head and two long tails
a faint, ghostly tail that only shows from dark places
a bright tail that can be seen in daylight`,
      period: `once every seventy-six years
once every few thousand years
once, and never again
every six years, regular as a clock`,
      fact: `It is a dirty snowball of ice and dust left over from the birth of the Sun
Each time it passes the Sun, it loses a little of itself
A spacecraft once flew through its tail and survived
Its last visit was recorded by ancient astronomers as an omen
It may have brought water to the early Earth`,
      plan: c => [`{name} is a comet with {tail}
{name} returns {period}, with {tail}`,
        `{fact}`,
        {p: .5, s: `It returns {period}
It was first seen by two astronomers on the same night, on opposite sides of the world`},
        `Astronomers are already planning how to watch its next visit
Old records describe it as a sword in the sky`]},
    'Black Hole': {
      kind: `supermassive black hole
black hole a few times the mass of the Sun
black hole that is swallowing a companion star
black hole that spins at nearly the speed of light
quiet, sleeping black hole`,
      where: `at the heart of a distant galaxy
in our own galaxy, closer than anyone would like
in a binary system with a blue giant star
at the centre of an old cluster of stars`,
      fact: `Its pull is so strong that not even light can escape it
It fires jets of matter out into space, millions of light-years long
Time runs more slowly near it than anywhere else we know
Its shadow has been photographed by a telescope the size of the Earth
It is growing, very slowly, with every star that strays too close`,
      plan: c => [`{name} is a {kind} {where}
{name}, a {kind}, lies {where}`,
        `{fact}`,
        {p: .5, s: `It was found by the X-rays pouring from the gas falling into it
It was found because a nearby star was orbiting nothing visible`},
        `Astronomers are still watching it closely
Nothing that falls into it has ever come back`]}
  };
  FORGE.tales.scifi = (ctx, key) => {
    const s = SCIFI[key] || SCIFI.Spacefarer;
    Object.assign(ctx, s, {city: nameFrom('City', 'Futuristic') || 'Neon City', ship: () => (nameFrom('Sci Fi', 'Starship') || 'Wayfarer').replace(/^The /, ''),
      corp, cap: () => 'Captain ' + (nameFrom('Sci Fi', 'Spacefarer') || 'Okafor'), serial: () => pick(['A', 'K', 'R', 'X', 'Z']) + '-' + (100 + Math.floor(Math.random() * 900))});
    // A moon of a world made in World circles that world, not one picked at random.
    if (ctx.given?.round) ctx.round = ctx.given.round;
    // People keep one role through the whole story (shown on the card as their calling), and a sheet retelling the
    // story keeps it too (given.role).
    if (s.role && ['Cyberpunk', 'Spacefarer', 'Android', 'Cyborg', 'Alien'].includes(key)) ctx.role = ctx.calling = ctx.given?.role || FORGE.fill(pick(FORGE.lines(s.role)), ctx);
    // An AI's calling is the post it holds (see its "runs" list). A retold story keeps the same post (given.role), and
    // so runs the same place.
    if (key === 'Artificial Intelligence') {
      const posts = FORGE.lines(s.runs).map(l => l.split('|'));
      const [runs, post] = posts.find(([, p]) => p === ctx.given?.role) || pick(posts);
      ctx.runs = runs; ctx.calling = ctx.given?.role || post;
    }
    // After the first sentence, people go by their first name: "Nokar Graft is a street medic ... Nokar once ran ...".
    const plan = s.plan(ctx), person = ['Cyberpunk', 'Spacefarer', 'Android', 'Cyborg', 'Alien'].includes(key);
    const later = b => typeof b === 'string' ? b.replace(/\{name\}/g, '{first}') : {...b, s: later(b.s)};
    return compose(ctx, person ? [plan[0], ...plan.slice(1).map(later)] : plan, 2);
  };

  // ---- Pets ----
  const PETS = {
    personality: `is the bravest and silliest of the household
is gentle with everyone
is curious about absolutely everything
is fiercely loyal and a little bit dramatic
is calm until dinner time
is a tiny bundle of chaos
is shy with strangers and a clown with family
is convinced they are in charge of the house
has never met anyone they did not like
is polite, dignified and very easily offended
is the self-appointed guard of the whole street
is a gentle soul with a very loud voice
has more energy than the rest of the house put together
is a creature of habit and a lover of naps
is endlessly patient with small children
thinks every visitor has come to see them, and is usually right
is cleverer than anyone gives them credit for
is a champion sulker
is always ready for an adventure, as long as it ends with a snack
is the boss, and everyone knows it`,
    origin: `came home from the shelter on a rainy Tuesday and never looked back
was the smallest of the litter, and the loudest
turned up on the doorstep one winter and simply moved in
was supposed to be a gift for someone else
chose their family, rather than the other way round
was found in a box marked “free to good home”, and the home was very good`,
    end: `Favourite thing in the world: {love}
Least favourite thing in the world: {hate}
{first} would do anything for {love}
Every family photo has {first} in it, usually in the middle
The vet says {first} is in perfect health and a terrible patient`
  };
  const SPECIES = {
    Dog: {habit: `steals socks and hides them in the same spot
greets everyone at the door as if they have been gone for years
knows exactly when a treat bag is opened, from three rooms away
brings a toy to every visitor
howls along with the ice-cream van
sleeps upside down with all four legs in the air`,
      love: `long walks
a particular old blanket
chasing anything that moves
a squeaky toy shaped like a carrot
rolling in the mud right after a bath
the neighbour's cat, who does not feel the same`, hate: `the vacuum cleaner
baths
the postman, on principle
being left behind`},
    Cat: {habit: `has a favourite sunny spot by the window
knocks things off tables while looking you in the eye
sleeps in the laundry basket the moment it is full
brings in gifts that nobody wants
sits on whatever you are reading
demands breakfast at five in the morning, sharp`,
      love: `cardboard boxes
a warm lap
the sunny windowsill
fish, in any form
chasing a ribbon at midnight`, hate: `closed doors
being picked up
the dog next door
the vet's carrier`},
    Fish: {habit: `swims to the front of the tank whenever someone walks in
blows bubbles at the cat through the glass
rearranges the gravel every single night
hides in the little castle when there are visitors
follows a finger along the glass
does a little dance at feeding time`,
      love: `feeding time, all of it
the little plastic castle
a particular leafy plant
watching the telly from the tank
the light coming on in the morning`, hate: `tapping on the glass
the net
water changes
the cat, who stares`},
    Familiar: {habit: `sits on their witch's shoulder and gives bad advice
fetches herbs from the garden, mostly the right ones
hisses at anyone who tells a lie
sleeps on the spellbook to keep it warm
watches the cauldron and shouts when it boils over
follows its witch everywhere, even into dreams`,
      love: `moonlit nights
a warm spot by the cauldron
being thanked properly
shiny things, especially rings
scaring visitors a tiny bit`, hate: `being called a pet
holy water
the vicar
being left out of the spell-work`},
    Companion: {habit: `follows their person from room to room
knows when someone is sad and comes to sit with them
has a routine and sticks to it
watches the front door at exactly the time someone comes home`,
      love: `quiet afternoons together
a favourite cushion
being talked to
gentle brushing`, hate: `being alone too long
loud noises
change`},
    Bird: {habit: `whistles the doorbell so well that everyone keeps answering it
dances on their perch to the radio
says hello to everyone who comes in, and goodbye to the fridge
sings at sunrise, without fail
copies the phone's ringtone perfectly`,
      love: `millet sprays
a little mirror
sitting on someone's shoulder
singing along to the kettle
a shower in the sink`, hate: `the cat
hats
being covered at night
anything new on the table`},
    'Guinea Pig': {habit: `squeaks loudly whenever the fridge opens
does little jumps of joy called popcorning
talks in purrs and chirps all day
hides in a tunnel and peeks out at visitors`,
      love: `fresh cucumber
a cosy hay pile
a good chat
a fleece blanket`, hate: `loud music
being picked up too fast
running out of hay`},
    Rat: {habit: `learns new tricks faster than anyone in the house
rides around on a shoulder like a pirate's parrot
steals treats and hides them in a secret stash
grooms everyone they love`,
      love: `a hammock in the cage
peas, one at a time
hide and seek
being tickled`, hate: `being left out
strong smells
baths`},
    Mouse: {habit: `runs on their wheel all night long
builds elaborate nests out of tissue paper
washes their face very seriously after every snack
peeks out of the nest box to see what is going on`,
      love: `sunflower seeds
a new cardboard tube
a tiny house to sleep in
millet`, hate: `loud noises
the cat
being disturbed during a nap`},
    Bunny: {habit: `does sudden leaps of joy around the garden
thumps a back foot when annoyed
chews any cable left within reach
flops onto their side to nap, which terrifies everyone the first time`,
      love: `fresh dandelions
a cardboard castle
being stroked behind the ears
a carrot top`, hate: `being picked up
thunder
the hoover`},
    Lizard: {habit: `basks under the heat lamp like a tiny king
watches everything with great seriousness
licks the air to see what is for dinner
climbs to the highest point of the tank every morning`,
      love: `crickets
a warm rock
a long soak in a shallow dish
being admired`, hate: `cold mornings
sudden movements
being handled after a meal`}
  };
  FORGE.tales.pet = (ctx, key) => {
    const s = SPECIES[key] || SPECIES.Companion;
    Object.assign(ctx, PETS, s, {species: {'Guinea Pig': 'guinea pig', Companion: 'companion'}[key] || key.toLowerCase(),
      petAdj: `small
cheerful
sleepy
bossy
young
elderly
very round
scruffy
sleek
little
nosy
handsome`});
    return compose(ctx, [
      `{first} {personality}
{first} is a {petAdj} {species} who {personality}
Everyone who meets {first} agrees: {first} {personality}
At home, {first} {personality}
{first}, a {petAdj} {species}, {personality}`,
      {p: .55, s: `{first} {origin}`},
      `{first} {habit}
Every day, {first} {habit}
Without fail, {first} {habit}`,
      {p: .4, s: `{first} also {habit}`},
      PETS.end
    ], 1);
  };
})();
