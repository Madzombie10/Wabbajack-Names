// Fable Forge, part 5: places, groups and plants.
(() => {
  const {pick, nameFrom, compose} = FORGE;

  // ---- Places, cities and towns ----
  // desc: what kind of place it is. sight: something to see there. custom: a local habit. dish: something to eat.
  const PLACES = {
    Continent: {kind: 'land', flavour: 'fantasy', history: `Its oldest kingdom was founded {ago} by {founder}, who {why}
The first great road across it was built {ago} by {founder}, who {why}
It was first mapped {ago} by {founder}, who {why}`, intro: `{lead} is a vast land of {land}
Maps show {mid} as a great sprawl of {land}
{lead} stretches from {edge} to {edge}, a land of {land}`,
      land: `mountains, forests and endless plains
deserts and great river valleys
frozen tundra in the north and jungle in the south
rolling hills and a hundred kingdoms
salt flats, volcanoes and hidden green valleys
ancient forests and wide, windy grasslands`,
      sight: `a mountain range so tall it makes its own weather
a river that takes a year to sail from source to sea
the ruins of an empire that once ruled all of it
a forest that covers a third of it
an inland sea so salty that nothing sinks`,
      custom: `Travellers greet each other by sharing a pinch of salt
Every kingdom sends a gift to the others at midwinter, to keep the peace`},
    Country: {kind: 'country', flavour: 'real', intro: `{lead} is {g} known for {t.aura}
Ask anyone in {mid} and they will tell you it is {g}, famous for {t.aura}
{lead} is {g}, proud of {t.aura}`,
      g: `a small mountain kingdom
a proud seafaring nation
an old and quiet republic
a sprawling empire
a young island nation
a land of farmers and poets`,
      sight: `a royal palace with a thousand windows
a cathedral that took four hundred years to build
the great wall along its northern border
a harbour that has never frozen
a castle on a lake, perfectly reflected on still days`,
      custom: `Everyone takes a long nap after lunch, including the king
On the first day of spring, the whole country eats outdoors
Every child plants a tree on their seventh birthday`},
    World: {kind: 'world', flavour: 'scifi', history: `It was first settled {ago} by {founder}, who {why}
The first landing was made {ago} by {founder}, who {why}
Its first colony was founded {ago} by {founder}, who {why}`, intro: `{lead} is a world of {land}
Seen from orbit, {mid} is all {land}
{lead} is a far-off world of {land}`,
      land: `twin suns and violet seas
endless storms and floating islands
deep forests that cover every continent
red deserts and glass canyons
shallow seas and drifting coral cities
ice, geysers and auroras that never fade`,
      sight: `a single mountain that reaches beyond the clouds
an ocean that glows at night
the wreck of a ship from another world
a city built in the canopy of the great forest
a canyon so deep it reaches warmer air`,
      custom: `Its people measure their age in storms rather than years
Every settlement keeps a beacon lit for travellers lost between the stars`},
    Dimension: {kind: 'realm', flavour: 'fantasy', history: `It was first discovered {ago} by {founder}, who {why}
The first person to come back from it was {founder}, who {why}
{founder} found the way there {ago}, after they {why}`, intro: `{lead} is a realm beyond the edge of the world, where {land}
Past the edge of every map lies {mid}, where {land}
{lead} can be reached only through a door that is never in the same place twice; there, {land}`,
      land: `time runs backwards
the sky is an ocean
every thought takes shape
the dead walk and remember
it is always the hour before dawn
gravity is a matter of opinion`,
      sight: `a staircase that goes up forever
a library that holds every book never written
a lake that reflects other worlds
a palace that rebuilds itself each night
a forest of glass trees that chime in the wind`,
      custom: `Visitors are asked to leave their names at the door, and to collect them on the way out
Nobody there ever says goodbye, only “until the next time”`},
    Realm: {kind: 'realm', flavour: 'fantasy', history: `Its first ruler was {founder}, who {why}
It was won {ago} by {founder}, who {why}
The first crown of the realm was worn by {founder}, who {why}`, intro: `{lead} is an old realm ruled from {seat}
For a thousand years, {mid} has been ruled from the halls of {seat}
{lead} is a kingdom of {land}, ruled from {seat}`,
      land: `green valleys and stone castles
dark forests and high, windy moors
lakes, mountains and old roads
golden fields and walled towns`,
      sight: `the great throne hall of {seat}
the old border stones, carved with the names of forgotten kings
a bridge said to have been built by giants
the royal forest, where only the monarch may hunt
a tower that is taller on the inside`,
      custom: `Every new ruler must spend a night alone in the old forest before they are crowned
The people elect a fool each spring, who may say anything to the crown without punishment`},
    Coastal: {kind: 'port', flavour: 'real', desc: `a bustling port
a fishing town of steep streets and bright houses
a harbour city of fish markets and sea walls
a little port at the foot of tall white cliffs
a sailors' city of taverns, ropeworks and shipyards
a port where three rivers meet the sea`,
      sight: `the lighthouse at the end of the harbour wall
the fish market at dawn
the old smugglers' caves beneath the cliffs
a long pier with a carousel at the end`,
      custom: `Every boat is blessed before the season begins
The whole town stops work to watch the boats come home on stormy days
Fishermen paint an eye on their boats for luck`, dish: `smoked fish
crab stew
fried squid with lemon
mussels in cider`},
    Inland: {kind: 'city', flavour: 'real', desc: `a river city
a market city of old bridges and wide squares
a busy crossroads city at the heart of the country
a city of canals, mills and red-brick warehouses
a cathedral city on a bend in the river
a university city of old stone colleges`,
      sight: `the seven bridges over the river
the old covered market
a cathedral with a crooked spire
the clock tower in the main square`,
      custom: `Everyone walks the river path on Sunday afternoons
The market bell rings at dawn, and the city wakes up all at once`, dish: `river trout
the meat pies
honey cakes from the market
thick bean stew`},
    Futuristic: {kind: 'city', flavour: 'scifi', desc: `a city of towers and sky-trains
a glittering arcology under a glass dome
a floating city anchored above the clouds
a city of light that never sleeps`,
      sight: `the tallest tower on the planet
a park on the roof of the clouds
the old launch pad, now a museum
a waterfall that falls upwards`,
      custom: `Every citizen gets one free hour of real sunlight a day
The lights dim for a minute each midnight, so everyone can see the stars`, dish: `noodles from the vending stalls
lab-grown steak that tastes almost right
algae dumplings
real strawberries, at a terrible price`},
    Elven: {kind: 'city', flavour: 'fantasy', founder: () => nameFrom('Fantasy', ['Elf', 'High Elf']), desc: `an elven city of white stone and silver leaves
a city built among the branches of giant trees
an elven city of bridges and waterfalls
a hidden city in a valley of eternal spring`,
      sight: `the great hall built around a living tree
a library of songs that are never written down
the moonlit gardens
the bridge of a thousand lanterns`,
      custom: `Nothing in the city is ever built by cutting down a living tree
Every child is given a song on the day they are born`, dish: `honeyed bread
wild mushroom broth
spiced wine
star-shaped cakes`},
    Dwarven: {kind: 'hold', flavour: 'fantasy', founder: () => nameFrom('Fantasy', 'Dwarven Names'), desc: `a dwarven hold carved into the mountain
a dwarven city of deep halls and roaring forges
a mountain fortress with a thousand doors
a dwarven mining city lit by lava and lanterns`,
      sight: `the great forge at the heart of the mountain
the hall of kings, carved from a single stone
the deep mines, which have no bottom
the gate that has never been broken`,
      custom: `Every dwarf of the hold carves their name somewhere in its walls before they die
Guests must bring a stone from their own country as a gift`, dish: `dark ale
mushroom pie
roasted cave fish
stone-baked bread`},
    Orcish: {kind: 'warcamp', flavour: 'fantasy', founder: () => nameFrom('Fantasy', 'Orc'), desc: `an orcish warcamp of iron and bone
an orc stronghold behind walls of black stone
a sprawling orc fortress on a scorched plain
a city of war-drums and hide tents`,
      sight: `the fighting pits
the great war-drum, as big as a house
the wall of trophies
the warchief's throne of iron`,
      custom: `Disputes are settled with an arm-wrestling match in the square
Every new warrior must run the walls at night without being caught`, dish: `roast boar
fire-root stew
blackened bread
fire-ale`},
    'Ancient Greek': {kind: 'city', flavour: 'greek', desc: `a city-state of marble temples
a harbour city of traders and philosophers
a walled city on a hill above the wine-dark sea
a city of theatres and olive groves`,
      sight: `the temple on the hill
the great theatre cut into the hillside
the agora, loud from dawn until dusk
the harbour full of triremes`,
      custom: `Citizens vote by dropping pebbles into a jar
Every spring, the whole city goes to the theatre for three days`, dish: `olives and fresh bread
grilled fish
honey and figs
watered wine`},
    Western: {kind: 'town', flavour: 'western', desc: `a dusty frontier town
a railroad town on the edge of the desert
a cattle town where the saloon never closes
a gold-rush town that kept going after the gold ran out
a one-street town with a church, a saloon and not much else
a stagecoach stop that grew into a town`,
      sight: `the old saloon, with bullet holes in the bar
the train station where the railroad ends
the sheriff's office
the gallows hill, now a picnic spot`,
      // Its own things to be known for: a desert theme's "caravanserais and camel trains" do not fit a cattle town.
      aura: `its cattle drives
its Saturday-night dances
its stagecoach inn
the best horses in the territory
its sheriff, who has never drawn first`,
      custom: `Everyone tips their hat to the oldest resident
The whole town turns out for the Saturday dance`, dish: `beans and cornbread
chilli that could strip paint
apple pie
strong black coffee`},
    Medieval: {kind: 'town', flavour: 'real', desc: `a walled market town
a castle town of crooked lanes
a market town on an old pilgrim road
a cathedral town of half-timbered houses`,
      sight: `the castle on the hill
the cathedral with its famous stained glass
the old town walls, still walkable
the market cross in the main square`,
      custom: `A town crier still reads the news every morning
The whole town processes around the walls each midsummer`, dish: `pork pie
spiced ale
mutton stew
fresh cheese from the market`},
    Fantasy: {kind: 'town', flavour: 'fantasy', desc: `a crooked little town full of magic
a town where the houses rearrange themselves at night
a market town of wizards, witches and very nervous cats
a town built on the back of a sleeping giant`,
      sight: `the wishing well in the square
the wizard's crooked tower
the market of strange things
the bridge where the troll still collects tolls`,
      custom: `Everyone leaves a saucer of milk out for the fairies
Nobody in town says the word “dragon” out loud`, dish: `toadstool pie
glowing jam
pumpkin bread
fairy cakes, which are not for fairies`},
    'Sci Fi': {kind: 'colony', flavour: 'scifi', desc: `a colony outpost on a distant world
a mining town under a pressure dome
a frontier settlement on the edge of explored space
a research outpost that grew into a town`,
      sight: `the landing pad where the first ship came down
the great dome, glowing at night
the hydroponic gardens
the old ship, now the town hall`,
      custom: `Everyone gathers to watch the supply ship land
The first child born in the colony rings the bell every new year`, dish: `hydroponic salad
recycled-water tea
protein noodles
the first real apple of the season`},
    Rural: {kind: 'village', flavour: 'real', desc: `a sleepy farming village
a village of thatched cottages and muddy lanes
a little village among the wheat fields
a village with more sheep than people`,
      sight: `the village pond and its very bad-tempered swan
the old church with the leaning tower
the pub on the green
the village hall, which has a new roof at last`,
      custom: `The whole village helps bring in the harvest
Every summer there is a giant vegetable competition, and it is taken very seriously`, dish: `fresh eggs
ploughman's lunch
blackberry crumble
cider from the farm`},
    Mountainous: {kind: 'village', flavour: 'real', desc: `a village high in the mountains
a cliff-side village of wooden chalets
a mountain town at the head of a valley
a village above the clouds`,
      sight: `the frozen waterfall
the cable car to the summit
the old monastery on the ridge
a view of seven peaks from the church steps`,
      custom: `Bells are hung on every door to scare away avalanches
Everyone climbs to the summit on the first day of summer`, dish: `melted cheese on bread
hot chocolate
dried meat and pickles
apple strudel`},
    'Medieval Kingdom': {kind: 'kingdom', flavour: 'fantasy', history: `Its first king was {founder}, who {why}
It was carved out {ago} by {founder}, who {why}
The crown was first worn {ago} by {founder}, who {why}`, intro: `{lead} is an old kingdom ruled from {seat}
For three hundred years, {mid} has been ruled from the castle of {seat}
{lead} is a kingdom of {land}, ruled from {seat}`,
      land: `walled towns and wide, ploughed fields
forests, abbeys and old stone bridges
rivers, castles and market towns
green hills and windswept moors`,
      sight: `the great hall of {seat}, where the king hears petitions every spring
an abbey whose bells can be heard in three valleys
a tournament field where knights come from every kingdom to joust
the old stone bridge where a famous treaty was signed
a royal forest where only the monarch may hunt`,
      custom: `Every harvest, the king eats one meal at a farmer's table
Each new knight must keep a night's vigil in the old chapel before they are dubbed
Market day is a holiday, and nobody may be arrested on it`},
    'Ancient Civilisation': {kind: 'civilisation', flavour: 'fantasy', history: `It rose {ago} under {founder}, who {why}
Its first great city was founded {ago} by {founder}, who {why}
Its oldest records name {founder} as its first ruler, who {why}`, intro: `{lead} was a great civilisation of {land}
Long ago, {mid} ruled a land of {land}
{lead} built its cities among {land}`,
      land: `river valleys and floodplains
jungle-covered hills
desert oases and salt lakes
islands and warm, shallow seas`,
      sight: `the ruins of a stepped pyramid swallowed by the jungle
a road of fitted stones that runs straight for a hundred miles
an observatory built to catch the midsummer sunrise
great stone heads half-buried in the sand
a library of clay tablets nobody can yet read`,
      custom: `Its priests counted time in great cycles, and the last one ended the year it vanished
Its rulers were buried with their favourite boats
Its writing has never been fully read, though scholars are getting close`}
  };
  // Places whose stories must not borrow modern-day lines (no car parks in a walled town, no mayor under the sea).
  Object.assign(PLACES, {
    Medieval: {...PLACES.Medieval, flavour: 'medieval'},
    Underwater: {kind: 'city', flavour: 'deep', desc: `a city of coral towers under the warm sea
a domed city on the sea floor, lit by glowing kelp
a sunken city whose streets are currents
a city of pearl and shell in a drowned valley
a city built inside the shell of a long-dead sea giant`,
      sight: `the great pearl gate, which opens only for the tide
the kelp gardens, where the fish are herded like sheep
the drowned palace of the first sea queen
the singing trench at the city's edge`,
      aura: `its glass domes
its kelp gardens
its pearl divers
the whales that pass overhead
its deep, blue quiet`,
      custom: `Every child is given a shell on their first swim, and keeps it for life
Nobody speaks above a whisper when the whales pass over
The whole city rises to the surface on the night of the full moon`, dish: `kelp bread
raw sea urchin with lime
smoked eel
pearl-oyster stew`},
    Water: {kind: 'city', flavour: 'medieval', desc: `a city of canals and painted boats
a city of stilt houses over a wide lake
a river city where every street is water
a city of floating markets and rope bridges
a lagoon city of bell towers and gondolas`,
      sight: `the floating market at dawn
the bridge of a hundred lanterns
the old water-gate, still guarded
the drowned church whose bell can be heard at low water`,
      custom: `Every household keeps a boat, and names it after a grandmother
Weddings are held on rafts in the middle of the lake
Nobody builds on the water without first throwing a coin in`, dish: `eel pie
grilled lake fish with herbs
crayfish stew
rice cakes sold from boats`},
    Arcology: {kind: 'city', flavour: 'scifi', desc: `a single tower that holds a whole city
a sealed arcology under a dome of smart glass
a mile-high hive of homes, farms and factories
a city-building where nobody has been outside in a generation`,
      sight: `the hydroponic farms on the hundredth floor
the atrium that runs the full height of the tower
the observation deck where you can see real weather
the old maintenance shafts, where nobody is supposed to go`,
      custom: `Each floor votes for its own council, and they all argue
The air system plays birdsong at dawn
People are born, live and die without ever touching soil`, dish: `vat-grown noodles
rooftop tomatoes, at a premium
protein cakes in six flavours
algae tea`},
    'Chinese-Inspired': {kind: 'town', flavour: 'east', founder: () => nameFrom('Real Names', 'China'), desc: `a town of tiled roofs and red lanterns
a river town of stone bridges and willow trees
a market town at the foot of a sacred mountain
a terraced village among tea fields`,
      sight: `the temple at the top of a thousand steps
the stone bridge with nine arches
the tea gardens on the hillside
the old magistrate's hall`,
      custom: `Every household hangs red lanterns at the new year
Elders play board games under the great banyan every afternoon
The whole town climbs the mountain on the ninth day of the ninth month`, dish: `hand-pulled noodles
steamed buns
mooncakes
green tea from the hillside`},
    'Japanese-Inspired': {kind: 'town', flavour: 'east', founder: () => nameFrom('Real Names', 'Japan'), desc: `a castle town of narrow streets and wooden houses
a hot-spring town in the mountains
a fishing village beneath a red shrine gate
a post town on the old mountain road`,
      sight: `the shrine gate standing in the water
the castle with white walls and black roofs
the hot springs steaming in the snow
the cherry trees along the river`,
      custom: `The whole town turns out to watch the cherry blossom
Lanterns are floated on the river for the festival of the dead
Every traveller is offered tea at the town gate`, dish: `grilled river fish on skewers
rice balls wrapped in seaweed
buckwheat noodles
sweet bean cakes`}
  });
  const FLAVOUR = {
    real: {ago: `three centuries ago
in the twelfth century
within living memory
five hundred years ago
long before anyone thought to write it down`, founder: () => nameFrom('Real Names', ['American', 'Irish', 'United Kingdom', 'Australian', 'Italy', 'Germany']),
      why: `followed a dream there
fled a war elsewhere
struck gold in the hills
lost a bet
built the first inn at the crossroads
washed up there from a shipwreck and never left
liked the view
fell in love with a local
got tired of walking`,
      festival: `the summer fair
the harvest festival
the lantern parade
a cheese-rolling race down the steepest hill
the midwinter market
the regatta`,
      legend: `the river ran silver
the bells rang on their own
every dog in town howled at once
the statue in the square turned its head
it snowed in midsummer
the mayor vanished and a goat was found in his chair`,
      trouble: `Lately, the river has been rising a little higher every spring
These days, the young people keep leaving for the city
There is a long-running argument about where to put the new bridge
The mayor and the baker have not spoken in a year, and everyone has taken sides
A developer wants to build a car park on the green`,
      taboo: `whistle on the bridge
ask about the old mayor
mention the rival town
park in the baker's spot`},
    fantasy: {ago: `in a forgotten age
a thousand years ago
in the days of the first kings
before the stars had names
three centuries ago`, founder: () => nameFrom('Fantasy', ['Wizard', 'Elf', 'Dwarven Names', 'High Elf']),
      why: `followed a dream there
took advice from a talking crow
chased a white stag there and never found it
won the land from a giant in a game of riddles
saw the spot in a vision
built the first wall to keep out the dragons
wanted somewhere quiet to practise magic`,
      festival: `the night of a thousand fires
the dragon parade
the feast of the first snow
the festival of masks
the midsummer revels`,
      legend: `the river ran silver
a stranger brought a dragon's egg to market
the stars came down to dance in the square
the old wizard turned the whole council into geese
the dead marched through the streets and back into the sea
the moon came so close you could hear it hum`,
      trouble: `Lately, something has been taking sheep from the high fields
There are rumours of a dragon in the hills, again
The old wards around the walls are weakening
The fairies have stopped answering, and no one knows why`,
      taboo: `step inside a fairy ring
whistle after dark
thank a goblin
take the shortcut through the woods`},
    scifi: {ago: `a hundred years ago
in the first wave of settlers
forty years ago
just after the great migration`, founder: () => nameFrom('Sci Fi', 'Spacefarer'),
      why: `found water under the ice
crash-landed and decided to stay
picked the spot by throwing a dart at a star map
needed somewhere to fix the ship
followed a signal no one else could hear`,
      festival: `the landing day parade
the night the moons align
the festival of first light
the long-dark party`,
      legend: `the sky turned green
every screen in town showed the same face
the dome lights went out and the stars came in
a ship landed with nobody aboard`,
      trouble: `The air recyclers are overdue for repair
A mining company wants the land under the town
The supply ships have been late three months running
The old terraforming engines have started making strange noises`,
      taboo: `open an airlock without asking
mention the first colony
drink the tap water
touch the old ship's controls`},
    western: {ago: `in the gold rush days
a hundred and fifty years ago
when the railroad first came through
in the year of the great drought`, founder: () => nameFrom('Real Names', 'American'),
      why: `struck gold in the creek
won the land in a poker game
ran from the law and kept going until the road ran out
built the first saloon
followed the railroad and stopped where it stopped`,
      festival: `the rodeo
the Fourth of July picnic
the chilli cook-off
the founders' day horse race`,
      legend: `the ghost train came through
the bank was robbed by a man with no shadow
it rained for forty days in the desert
the sheriff and the outlaw shook hands`,
      trouble: `The well is running low
The railroad wants to move the station
A stranger with a lot of money has been buying up land`,
      taboo: `sit in the sheriff's chair
ask about the gold
play cards with the barber`},
    greek: {ago: `in the age of heroes
when the gods still walked among people
seven hundred years ago
after the great flood`, founder: () => nameFrom('Real Names', 'Ancient Greek'),
      why: `asked the oracle where to build it
followed a white bull to the spot
sailed from a war and never went home
won the land from the gods with a great deed`,
      festival: `the games in honour of the gods
the festival of Dionysus
the harvest of olives
the night of torches`,
      legend: `the goddess walked through the market
the statue of the hero wept
a dolphin carried a drowning boy into the harbour
the oracle's smoke turned gold`,
      trouble: `A rival city has been eyeing the harbour
The philosophers are arguing again, loudly
The silver mine is running dry`,
      taboo: `insult the goddess of the city
forget to pour a little wine for the gods
argue with a philosopher before breakfast`}
  };
  Object.assign(FLAVOUR, {
    medieval: {ago: `three centuries ago
in the days of the old king
before the abbey was built
in the year of the great plague
long before anyone thought to write it down`,
      founder: () => nameFrom('Real Names', ['United Kingdom', 'France', 'Germany', 'Italy']),
      why: `followed a pilgrim road and stopped where it forked
fled a war elsewhere
earned the land from the king with service in battle
built the first mill on the river
washed up there from a shipwreck and never left
found a holy spring and built a chapel beside it
won the land in a game of dice with a lord`,
      festival: `the midsummer fair
the harvest festival
the feast of the town's saint
the horse fair
the midwinter market
the mystery plays in the square`,
      legend: `the river ran red
the bells rang on their own
every dog in town howled at once
the saint's statue wept
it snowed in midsummer
the lord's hounds hunted something nobody could see`,
      trouble: `Lately, the river has been rising a little higher every spring
The lord has raised the taxes again, and the market is muttering
There is a long-running quarrel about where to build the new bridge
The abbot and the guild master have not spoken in a year, and everyone has taken sides
A band of outlaws has been robbing travellers on the forest road`,
      taboo: `whistle on the bridge
ask about the old lord
mention the rival town
sit in the abbot's pew`},
    deep: {ago: `when the sea was young
in the age of the first sea queen
before the great flood
three hundred years ago`,
      founder: () => nameFrom('Fantasy', ['Merfolk', 'Fishfolk']),
      why: `followed the whale-song to the warm deep
fled the ships above
found a pearl the size of a fist and built a city around it
followed a giant turtle there`,
      festival: `the night of the rising
the feast of the coral bloom
the whale migration
the procession of the tides`,
      legend: `the sea went still for a day
a ship sank gently into the main square, with its crew still asleep
the sea queen's crown was seen glowing in the trench
the whales sang a song nobody had heard before`,
      trouble: `Lately, ships above have been dropping nets too close
The coral on the eastern reef has started to pale
Something in the trench has started to stir
The tide-priests and the queen have quarrelled over the old law`,
      taboo: `swim above the city at noon
speak the name of the drowned king
take a pearl from the gate
call a shark by its name`},
    east: {ago: `in the reign of a forgotten emperor
five hundred years ago
in the age of the warring states
when the old road was first paved`,
      founder: () => nameFrom('Real Names', ['China', 'Japan']),
      why: `came to guard the pass and never left
found a hot spring and built an inn beside it
followed a white crane to the valley
planted the first tea bushes, as a young monk
fled the capital after a scandal at court`,
      festival: `the lantern festival
the dragon boat races
the cherry blossom viewing
the autumn moon festival
the festival of the dead`,
      legend: `the river ran gold
a fox spirit married the magistrate's son
the temple bell rang by itself
a dragon was seen in the clouds over the mountain
the old pine on the hill bloomed in winter`,
      trouble: `Lately, bandits have been seen on the mountain road
The new magistrate is stricter than the last
The rice harvest has failed two years running
The temple and the merchants are quarrelling over the old festival`,
      taboo: `whistle at night
point at the moon
step on the threshold of the temple
cut the old pine`}
  });
  FORGE.tales.place = (ctx, section, key) => {
    // A town of an old or medieval world is told in the medieval voice (given.flavour), so no car park on the green
    // or cable car to the summit turns up in an age of kings.
    const p = PLACES[key] || PLACES.Inland, f = (p.flavour === 'real' && FLAVOUR[ctx.given?.flavour]) || FLAVOUR[p.flavour] || FLAVOUR.real;
    const later = f !== FLAVOUR[p.flavour] ? /cable car|carousel/ : null, sights = FORGE.lines(p.sight).filter(s => !later?.test(s));
    Object.assign(ctx, p, f, {
      founder: () => (p.founder || f.founder)() || 'a wandering founder', seat: nameFrom('City', ['Inland', 'Elven', 'Dwarven']) || 'the old capital',
      edge: `the frozen north
the burning south
the Glass Sea
the Thousand Isles
the Wall of Storms
the Sunset Coast`,
      ago: f.ago,
      season: `spring\nsummer\nautumn\nwinter`, sight: sights});
    // A place with its own things to be known for (a city under the sea) uses those, not the plain ones (an old coaching inn).
    if (p.aura) ctx.t = {...ctx.t, aura: p.aura};
    const intro = p.intro || `{lead} is {desc}, known for {t.aura}
{lead} is {desc}, famous for {t.aura}
Known far and wide for {t.aura}, {mid} is {desc}
Ask any traveller about {mid}, and they will tell you it is {desc}, known for {t.aura}
{lead}, {desc}, is best known for {t.aura}
Few places are as {loved|talked about|easy to fall for} as {mid}, {desc}, known for {t.aura}`;
    return compose(ctx, [
      intro,
      {p: .65, s: `At its heart you will find {sight}
Its best-known sight is {sight}
Every visitor goes to see {sight}
Nobody leaves without seeing {sight}`},
      p.history || `It was founded {ago} by {founder}, who {why}
{founder} founded it {ago}, after they {why}
The first settlers came {ago}, led by {founder}, who {why}`,
      {p: .6, s: ['Travellers come for {t.aura}, and stay for {festival}', 'Every year, the whole {kind} turns out for {festival}', 'Locals are proud of {t.aura}, and prouder still of {festival}',
        ...(p.custom ? FORGE.lines(p.custom) : []), ...(p.dish ? ['Everyone raves about the local {dish}, and nobody will tell you the recipe', 'Nobody should leave without trying the {dish}'] : [])]},
      {p: .4, s: f.trouble},
      `Locals still tell of the night {legend}
Ask a local about the night {legend}, and watch them change the subject
If you visit, never {taboo}
If you visit, go in {season}, and see {sight}
Old people there still remember the night {legend}`
    ], 2);
  };

  // ---- Groups: factions, faiths, companies, banks, bands ----
  const GROUPS = {
    Guild: {
      start: `{lead} were founded by {who} to protect the secrets of their craft
{lead} began {ago} as a handful of {members} meeting in the back room of a tavern in {city}
{lead} have controlled their trade in {city} for {years} generations
{lead} were granted a royal charter after {who} {saved the king's life|mended the king's crown|fed the city through the siege}`,
      core: `Members swear an oath on {t.noun} and wear a {colour} ribbon
Every apprentice must spend {years} years learning before they may join
Their guildhall in {city} has a door that only opens for members
They meet on the first night of every month, and nobody else may know where`,
      mark: `Their badge is a {colour} {emblem}
Their motto is “{motto}”
Every member carries a {colour} token in the shape of a {emblem}`,
      trouble: `They have been feuding with a rival guild for {count} years
A scandal over forged goods nearly broke them {ago}
There are whispers that the guildmaster, {who}, is not who they seem`,
      end: `A member can always find a bed for the night in any city
Their oldest member is ninety-seven, and still the best of them
Their greatest secret is so well kept that even some members do not know it
To this day, no one in {city} will buy from anyone else`},
    Alliance: {
      start: `{lead} was signed {ago} in a tent between two armies, after a war nobody won
{lead} began as a marriage between two royal houses and grew into something bigger
{lead} was sealed by {who} with a handshake and a hostage on each side
{lead} was formed the year {spark}, when the small realms learned they could not stand alone`,
      core: `Its members swear to treat an attack on one as an attack on all
Its council meets once a year in {city}, and argues for most of it
Each member sends a son or daughter to the others' courts, as a promise
Its members share roads, markets and enemies, and grumble about all three`,
      mark: `Its banner is a {colour} {emblem} on a field of many colours, one for each member
Its oath ends with the words “{motto}”
Its envoys carry a {colour} seal that opens any border between members`,
      trouble: `One member has been talking quietly to the enemy
The largest member pays for most of it and reminds everyone at every meeting
An old border quarrel between two members has never really been settled
{who} wants to lead it, and not everyone agrees`,
      end: `It has outlasted three wars and two kings who wanted to end it
Nobody remembers exactly what the first treaty said, and nobody dares read it
Every member claims they could manage without it, and none of them try
It is the only reason a great war has not come, so far`},
    'Goblin Clan': {
      start: `{lead} crept out of the deep tunnels {ago}, following the smell of {city}'s bakeries
{lead} were founded when a goblin called {who} stole a crown and refused to give it back
{lead} have lived in the same hole for {years} generations, and are very proud of it
{lead} began as three goblins and a stolen goat, and have grown, a little`,
      core: `They elect a new chief every spring by seeing who can shout the loudest
Everything shiny they find goes on the great pile, and nobody may touch it but the chief
They trade mushrooms and gossip with anyone brave enough to visit
They sleep all day and steal all night, but always leave a thank-you note`,
      mark: `Their banner is a {colour} sock on a stick
Their war cry is “{motto}”
Every member wears a {colour} button, stolen of course`,
      trouble: `They have been feuding with the clan next door over a cooking pot for {count} years
The farmers of {city} have finally had enough of them
Their chief, {who}, has started to believe their own legend`,
      end: `Nobody has ever counted them correctly, including them
Every child in {city} is told to lock the larder because of them
They have a treasure hidden somewhere, though most of it is spoons
They are smaller than their stories, and much louder`},
    Rebel: {
      start: `{lead} rose up against {foe} after {spark}
{lead} began in a cellar in {city}, with {count2} friends and one printing press
{lead} were formed the night {spark}, and have been fighting ever since
{lead} started as a protest song, and grew into an army`,
      core: `Their symbol is painted on walls overnight across the city
They move through the city's old sewers and forgotten tunnels
They live by one rule: no one is left behind
They pass messages hidden in bread loaves and nursery rhymes`,
      mark: `Their sign is a {colour} {emblem}, painted in a single stroke
Their rallying cry is “{motto}”
Members recognise each other by a {colour} thread tied around the wrist`,
      trouble: `{foe} would pay a fortune for the name of their leader
A traitor in their ranks has cost them dearly
They are split over whether to fight or to talk`,
      end: `No one knows who truly leads them
Every year, there are more of them
Some say they have already won, and simply have not told anyone
The children of {city} play at being them in the streets`},
    Order: {
      start: `{lead} are knights sworn to guard {relic}
{lead} were founded {ago} by {who}, the last survivor of {event}
{lead} have guarded the road to {city} for {years} generations
{lead} began as a band of {count2} knights who refused to retreat`,
      core: `Every member kneels for a night in silence before taking the vow
Their knights swear to protect the weak, and to never tell a lie
They train from childhood in a fortress high above {city}
Their oath is spoken only once, and never written down`,
      mark: `Their crest is a {colour} {emblem} on a field of white
Their motto is “{motto}”
Their armour is painted {colour}, so their enemies can see them coming`,
      trouble: `Their grandmaster has not been seen in a year
A dark rumour about their founding refuses to die
They have grown rich, and some say they have forgotten their vow`,
      end: `They have not lost a battle in {count} years
Their halls are open to anyone in need, no questions asked
Their oldest knight is said to remember the founding
Every child in {city} dreams of joining them`},
    Religion: {
      start: `{lead} teaches that {belief}
{lead} began {ago}, when a shepherd heard a voice in the hills above {city}
{lead} is one of the oldest faiths in the land, and one of the quietest
{lead} spread along the trade roads, carried by merchants and pilgrims`,
      core: `Its followers gather at dawn and dusk to {rite}
Its priests {rite} every morning before speaking a word
Every follower must {rite} once a day, wherever they are
Its holy book is short, and ends with a question`,
      mark: `Its sign is a {colour} {emblem}
Its blessing is “{motto}”
Its followers wear a {colour} cord as a sign of their faith`,
      trouble: `Two branches of the faith have argued over a single word for {count} years
Its high temple is in need of repair, and the collection plates are thin`,
      end: `Its oldest temple stands in {city}
Its great festival lasts {count2} days and ends in silence
Pilgrims walk barefoot to its holy mountain each spring
It has no priests at the top, only a very old gardener`},
    Faith: {
      start: `Those who follow {mid} believe {belief}
{lead} began with a single traveller who {spark2}
{lead} is a small faith, but a very stubborn one
{lead} was born in the deserts beyond {city}, {ago}`,
      core: `They {rite} and keep no priests
Followers {rite} at every full moon
They {rite}, and give a tenth of everything they have to strangers
They meet in each other's kitchens, never in temples`,
      mark: `Their sign is a {colour} {emblem}
Their greeting is “{motto}”
They carry a {colour} stone as a reminder of their vows`,
      trouble: `They have been driven out of {city} twice, and returned both times
A new prophet claims to speak for them, and most of them disagree`,
      end: `It began with a single traveller who {spark2}
Their hymns are sung in no other language
They are known for their kindness, and for their very good bread
Nobody has ever seen one of their followers in a hurry`},
    Monastic: {
      start: c => /^(The )?(Abbey|Temple|Monastery|Priory|Cloister|Hermitage|Sanctuary|Shrine|House)\b/.test(c.name) ? `{lead} stands high on {mount}
{lead} was built {ago} on a crag above {mount}, where only goats could reach it` : `{lead} keep a monastery high on {mount}
{lead} were founded {ago} by {who}, who walked away from a crown to join them`,
      core: `Its monks {rite} and speak only at sunset
Its monks rise at three in the morning to {rite}
Everyone who lives there takes a vow of silence, apart from the cook
Its brothers and sisters spend their days copying books by hand`,
      mark: `Their habit is plain {colour}, patched many times
Their rule is a single line: “{motto}”`,
      trouble: 'The road to the monastery washed away last spring, and they have not noticed',
      end: `Its library holds books found nowhere else
It brews a famous honey wine, and sells just enough to mend the roof
Travellers lost in the mountains are always welcome there
Its bells can be heard three valleys away`},
    Industrial: {
      start: `{name} began as a single {shop} in {city}
{name} was founded {ago} by {who}, with a loan from their grandmother
{name} started in a shed behind a pub in {city}, making {product} by hand
{name} grew out of the great railway boom, and never stopped growing`,
      // ("where it began", not "in {city}": every {city} is a new town, so it read "began in Flaxwold ... still makes
      // everything in Saltreach".)
      core: `Today it makes {product} for half the continent
Its factories run day and night, and the whistle can be heard for miles
It still makes everything in the town where it began, and is proud of it`,
      mark: `Its logo, a {colour} {emblem}, is stamped on every piece it makes
Its old slogan was “{motto}”, and nobody has thought of a better one`,
      trouble: `It is fighting a takeover by a rival from overseas
A strike last winter shut it down for a month`,
      end: `The founder's portrait still hangs in every factory
Every worker gets the day off on the founder's birthday
Three generations of the same families have worked there`},
    Technology: {
      start: `{name} was founded in a garage by two friends who {spark2b}
{name} began as a student project in {city} that got out of hand
{name} was started by {who}, who was fired from a much bigger company and wanted to prove a point
{name} began with a single app, made over one sleepless weekend`,
      core: `It is best known for {product2}
Its biggest hit is {product2}
Its engineers are famous for {product2}, and for very long lunches`,
      mark: `Its logo is a {colour} {emblem}
Its motto, painted on the office wall, is “{motto}”`,
      trouble: `A rival is suing it over who invented what
Its newest product launch went very badly, and the internet has not forgotten`,
      end: `Its offices are famous for their rooftop gardens
Everyone in the company, including the boss, takes a turn making the coffee
It still keeps the original garage, with the original broken chair`},
    // A cyberpunk megacorporation: towers, implants and private security, not a garage start-up.
    Megacorp: {
      start: `{name} began as a defence contractor and simply never stopped growing
{name} was a shipping line until it bought the ports, then the roads, then the city council
{name} was founded by {who}, who sold the first cybernetic arm and the subscription that keeps it moving
{name} grew out of a data-broker that knew too much to be closed down`,
      core: `It owns the arcology over {city}, and most of the people who sleep in it
Its private security answers calls faster than the police, for members only
Its implants are in half the eyes and spines in {city}, each with a licence that expires
Its logo is on the water, the power, the trains and the hospital wristbands`,
      mark: `Its tower is lit {colour} all night, and the clouds glow with it
Employees are paid partly in company scrip, spendable only in company shops
Its board meets in a room no camera has ever seen`,
      trouble: `Its last data breach put a million citizens’ dreams up for sale
A street gang has been wearing its stolen security drones as trophies
A rival corporation is quietly buying up its debts, one floor at a time`,
      end: `Its founder’s mind is said to be kept on a server in the tower’s basement, still voting
It has more lawyers than the city has police
Nobody quits; contracts are simply transferred`},
    Commercial: {
      start: `{name} opened its first branch in {city} {ago}
{name} was founded {ago} by {who}, a merchant who was tired of being cheated
{name} began with a single strongbox in the back of a shop in {city}`,
      core: `It is known for its marble halls and its patience with small savers
It has lent money to kings, cities and at least one dragon
Its clerks are famous for their tidy handwriting and their total discretion`,
      mark: `Its emblem is a {colour} {emblem} over the door of every branch
Its motto is carved above the vault: “{motto}”`,
      trouble: `A run on the bank {ago} nearly ruined it
A missing ledger has been the subject of rumours for years`,
      end: `Its vault has never been broken into
Its founder's first coin is still kept in a glass case in the main hall
It still sends a birthday card to every customer`},
    Cooperative: {
      start: `{name} is owned by the people who bank with it
{name} was founded by {who} so local farmers could borrow fairly
{name} began when {count2} neighbours in {city} pooled their savings in a biscuit tin`,
      core: `Every member has an equal vote, from the mayor to the milkman
It lends to anyone with a good idea and an honest face
Its profits go back to its members every winter`,
      mark: `Its sign is a {colour} {emblem}, painted by a member's child
Its motto is “{motto}”`,
      trouble: 'A big bank keeps trying to buy it, and the members keep voting no',
      end: `It has never lost a penny of its members' money
The annual meeting is held in the village hall, with tea and cake
The original biscuit tin is still on display`},
    Rock: {
      start: `{name} formed in a garage in {city} and played their first gig to eleven people
{name} met at school in {city}, and have been playing loud music ever since
{name} started as a covers band in the back of a pub in {city}`,
      core: `Their sound is loud guitars and big choruses about {t.noun}
Their songs are about {t.noun}, long drives and getting out of {city}
They are famous for very long guitar solos`,
      mark: `Their third album went gold
Their biggest hit is a song about {t.noun} that everyone knows the chorus to
Their fans always bring {colour} scarves to the shows`,
      trouble: `The drummer and the singer have not spoken since the last tour
They nearly broke up over a song about a cat`,
      end: `They still finish every show with the first song they ever wrote
They once played a gig so loud it set off car alarms three streets away
They are planning a reunion tour, even though they never split up`},
    Punk: {
      start: `{name} play fast, loud and short songs about {t.noun} and everything wrong with the world
{name} formed in the back room of a pub in {city}
{name} started the week they were all fired from the same job`,
      core: `Their longest song lasts ninety seconds
They record everything in one take, mistakes and all
Their songs are about {t.noun}, the rent, and the people in charge`,
      mark: `Their first album cost forty pounds to make
They print their own posters and give away their own records
Their logo is a {colour} {emblem}, drawn in marker pen`,
      trouble: 'They were banned from three venues in {city} in a single month',
      end: `No gig ends without a stage invasion
They still play for free in the town square every summer
They are, against all odds, very polite in person`},
    // (The last line used to send them back to "the school where it all began" in some new town, which never matched
    // how they started: a producer in another city, or a talent show.)
    Pop: {
      start: `{name} are known for glittering hooks and dance routines
{name} were put together by a producer in {city}, and quickly became bigger than the producer
{name} met at a talent show, where none of them won`,
      core: `Their breakthrough single about {t.noun} topped the charts for nine weeks
Their songs are about {t.noun}, first love and dancing until sunrise
Every one of their videos has a costume change`,
      mark: `Their fans call themselves the {fans}
Their tour sold out in four minutes
They wear {colour} on stage, and so does every fan`,
      trouble: 'A rumour about a solo career has their fans very worried',
      end: `Their dance routine is performed at every wedding in the country
They still go back home every summer to play the little hall where it all began
Their newest single is out next week, and the internet is ready`},
    Alternative: {
      start: `{name} make dreamy, layered songs recorded in a farmhouse outside {city}
{name} began as a bedroom project and slowly took over the whole house
{name} formed in a record shop in {city}, after an argument about an album`,
      core: `Their lyrics are full of {t.noun} and half-remembered dreams
Their songs are slow, strange and about {t.noun}
They record on old tape machines in a converted church`,
      mark: `Their cult album sold almost nothing, and now everyone says they own it
Their album covers are always photos of empty rooms
Their fans leave {colour} flowers at the stage door`,
      trouble: 'Their singer once disappeared for a year to live in a lighthouse',
      end: `They have never played the same setlist twice
They only tour in winter
Their next album is rumoured to be recorded entirely underwater`},
    Synthwave: {
      start: `{name} began as one person, a second-hand synthesizer and a bedroom full of old video tapes
{name} make music for driving through a city at night that only exists in the 1980s
{name} started by scoring imaginary films about {t.noun}`,
      core: `Every song sounds like a sunset seen through a car windscreen
Their tracks are long, slow-building and full of glittering synthesizers
Their songs are about {t.noun}, neon signs and the last train home`,
      mark: `They only release their music on cassette, then everywhere else a week later
Their album covers are always a {colour} sunset over a grid
They play live in sunglasses, whatever the time of day`,
      trouble: 'Their best synthesizer is older than the whole band and breaks down at every gig',
      end: `Fans say their music sounds better after midnight
Their concerts end with every light in the room turned {colour}
Their next album is about a road trip that never ends`},
    Metal: {
      start: `{name} formed in a freezing rehearsal room with walls lined with egg boxes
{name} play heavy, crushing songs about {t.noun} and the end of the world
{name} began as a school band and simply never turned the volume down`,
      core: `Their guitars are tuned so low the windows rattle
Their songs are long, thunderous and about {t.noun}
Their drummer is said to have worn out eleven bass drum pedals`,
      mark: `Their logo is so spiky that nobody can read it
Their stage show has more fire than some volcanoes
Their fans travel to every show in battered {colour} jackets covered in patches`,
      trouble: 'Their singer lost their voice for a whole tour and they played it all as instrumentals',
      end: `Off stage they are known for being extremely gentle and fond of gardening
They once played a show in a thunderstorm and the crowd swore the band made it
Their next album is a double, about {t.noun}, and three years late`},
    Country: {
      start: `{name} started out playing for tips at a roadside diner outside {city}
{name} met at a county fair, in the line for the last funnel cake
{name} began as a family band, playing every church social within fifty miles of {city}`,
      core: `Their songs are about {t.noun}, small towns and the ones who left them
Their sound is steel guitar, fiddle and a voice that sounds like a long drive home
They write every song on the back porch of the same old farmhouse`,
      mark: `Their biggest hit is played at every wedding, every funeral and every county fair
They tour in a converted school bus painted {colour}
Their fans throw {colour} cowboy hats onto the stage at the end of every show`,
      trouble: `Their lead singer once forgot the words to their own anthem in front of twenty thousand people
They spent a whole tour arguing over whose truck the song was really about`,
      end: `They still play the diner where they started, once a year, for tips
Every album ends with a song for the singer's grandmother
Their next record was made in a barn, with the cows listening`},
    'Hip Hop': {
      start: `{name} started rapping in a stairwell in {city}, because the echo was free
{name} met at a lunch-room freestyle battle that nobody officially won
{name} began with one borrowed microphone and a beat made on a school computer`,
      core: `Their rhymes are fast, clever and about {t.noun} and growing up in {city}
Their beats are built from old records, street noise and the sound of trains
They write every verse on their phones on the night bus home`,
      mark: `Their first mixtape was copied hand to hand until the whole of {city} knew it
Their crew all wear {colour} on stage, down to the shoelaces
Every show ends with the crowd shouting the last line back at them`,
      trouble: `Two of them have been feuding in their lyrics for a year, and the fans love it
Their best verse was nearly lost when a phone fell in a puddle`,
      end: `They run free workshops for kids in the neighbourhood where they grew up
They still record in the same tiny studio above a laundrette
Their next album is a love letter to {city}, block by block`},
    Jazz: {
      start: `{name} began as the house band of a basement club in {city} that never closes before three
{name} met at music school and left before graduating, to play every night instead
{name} started as a trio and grew one player at a time, like a good stew`,
      core: `They play long, winding tunes about {t.noun} and the hours after midnight
Their sound is brushed drums, a walking bass and a horn that sounds like it is telling a secret
No two of their shows have ever been the same`,
      mark: `Their best record was made in a single take, with the rain audible on the roof
They always play in {colour} suits, however hot the room
Their pianist hums along so loudly it is on every recording`,
      trouble: `Their saxophonist once wandered off stage mid-solo and came back with a sandwich
They have argued for eight years about whether to play the old standards`,
      end: `The club where they started has a plaque by the stage
They end every night with the same slow ballad, and the room always goes quiet
Their next album is a suite about {t.noun}, in four long movements`},
    Blues: {
      start: `{name} started on a back porch outside {city}, with a cigar-box guitar and a harmonica
{name} learned their trade in the juke joints along the river road
{name} began when an old bluesman sold one of them his guitar for a dollar and a promise`,
      core: `Their songs are about {t.noun}, hard luck and the trains that never stop
Their sound is slide guitar, a stomping foot and a voice like gravel in honey
They play every song a little slower than you expect, and it works`,
      mark: `Their guitarist plays slide with the neck of an old {colour} bottle
They have played the same juke joint every Friday for twenty years
Their first record was cut in a hotel room in {city}, and you can hear the traffic`,
      trouble: `Their singer swears the old guitar is cursed, and won't play anything else
They once lost every instrument in a flood and played the whole tour on borrowed ones`,
      end: `Young players come from all over to learn their licks
They still finish every night with the first song the old bluesman taught them
Their next album is about {t.noun}, recorded live on a riverboat`},
    Folk: {
      start: `{name} started singing old songs around a kitchen table in a cottage outside {city}
{name} met at a folk festival in a muddy field, sharing the only dry tent
{name} began as a family of fiddlers, and gathered friends along the way`,
      core: `They sing about {t.noun}, the turning of the seasons and the people who came before
Their sound is acoustic guitars, a banjo, a fiddle and close harmonies
They collect old songs from grandparents and sing them back to their towns`,
      mark: `Their album covers are always hand-drawn by one of their mothers
They play in {colour} jumpers knitted by their fans
Every show ends with everyone singing, band and audience, with no microphones at all`,
      trouble: `Their banjo player went missing for a week and turned up having learned forty new songs
They nearly split up over whether to add a drummer`,
      end: `They have helped save a dozen old songs from being forgotten
They walk between the villages on their spring tour, carrying everything they need
Their next record is a book of songs about {t.noun}, with the words printed inside`},
    Reggae: {
      start: `{name} started playing on the harbour wall in {city}, with a borrowed bass and a lot of patience
{name} grew out of a neighbourhood sound system that ran every weekend for ten years
{name} began in a church youth group and took the harmonies out into the streets`,
      core: `Their songs are about {t.noun}, unity and standing up for the people
Their sound is offbeat guitar, deep bass and sweet three-part harmonies
They play slow and steady, and the whole crowd sways like the sea`,
      mark: `Their stage is always hung with {colour}, gold and green flags
Their bass player's speaker cabinet is older than the band
Their biggest song is sung at every protest and every party in {city}`,
      trouble: `They once played for six hours straight because nobody wanted to go home
Their singer gives away so many tickets that the shows never make money`,
      end: `They run a free music school by the harbour
They finish every show with a song for the fishermen
Their next album is about {t.noun}, recorded in a shack by the sea`},
    Soul: {
      start: `{name} started in the choir of a little church in {city}, and never stopped singing
{name} met on a factory line, harmonising over the noise of the machines
{name} began as a vocal group singing on street corners for whoever would listen`,
      core: `Their songs are about {t.noun}, heartbreak and the kind of love that lasts
Their sound is a horn section, a tight groove and voices that can make a room cry
They rehearse their dance steps as hard as their songs`,
      mark: `They always perform in matching {colour} suits and dresses
Their lead singer can hold a note for so long that audiences start to worry
Their records are played at every wedding in {city}`,
      trouble: `Their organ player and their drummer have been in love for years, and pretend not to be
They once sang an encore so long that the venue's lights were turned off around them`,
      end: `They still sing at the little church on the first Sunday of every month
Their old songs are being found by a whole new generation
Their next album is about {t.noun}, and the horn section is twice as big`},
    Electronic: {
      start: `{name} began as one person with a laptop, in a bedroom in {city}, at three in the morning
{name} started throwing parties in an empty warehouse in {city} that the landlord forgot about
{name} met at a club where they were the last two people dancing when the lights came up`,
      core: `Their tracks are built from {t.noun}, field recordings and a kick drum that never lets up
Their sound is synthesizers, pounding bass and a drop that shakes the floor
Their live shows are improvised from a wall of blinking machines`,
      mark: `Their light shows turn the whole room {colour}
They play behind masks, and nobody knows what they look like
Their longest set lasted eleven hours, and the crowd stayed for all of it`,
      trouble: `A power cut once ended a festival set, and they finished it with a single battery speaker
They spent a year making an album, then lost it, and made a better one in a month`,
      end: `Their tracks are played in clubs on every continent
They still put out a free track every full moon
Their next album is about {t.noun}, made only from sounds recorded in {city}`},
    Soccer: {
      start: `{name} were founded by the workers of the town's mill, who wanted something to do on Saturdays
{name} began in a pub back room, with a borrowed ball and a set of {colour} shirts
{name} were formed when two rival clubs merged, and their fans still argue about it`,
      core: `They have played in {colour} shirts since their very first match
Their ground is small, loud and tucked behind the railway station
They are famous for scrappy, never-give-up football and late goals`,
      mark: `Their crest is a {colour} {emblem}
Their supporters sing the same song, word for word, every match for a hundred years
They once knocked a much bigger club out of the cup, and the town still talks about it`,
      trouble: 'They have been promoted and relegated so often their fans have stopped counting',
      end: `Their oldest supporter has not missed a home match in sixty years
Every season starts with the whole town sure this is their year
The club cat has a season ticket`},
    'American Football': {
      start: `{name} were founded by a group of factory workers who played on Sunday afternoons
{name} began as a college team that never wanted to stop playing
{name} rose from a small-town team to the biggest show in the region`,
      core: `They are known for a fierce defence and a quarterback who never panics
Their stadium is packed every game, whatever the weather
They play hard-running, old-fashioned football and are proud of it`,
      mark: `Their helmets carry a {colour} {emblem}
Their marching band is almost as famous as the team
Their fans tailgate for hours before every home game`,
      trouble: 'They lost a championship game on the last play, and the town has never quite forgiven the referee',
      end: `Every home game ends with the whole stadium singing the team song
Their oldest rivalry is with the team from the next town over
Their mascot once ran the wrong way with the ball, and the crowd loved it`},
    Basketball: {
      start: `{name} began on an outdoor court with no nets and a lot of ambition
{name} were founded by a coach who wanted a team that never stopped running
{name} grew from a youth programme into the pride of the town`,
      core: `They play fast, with quick passes and lots of three-pointers
Their arena is small and so loud the floor shakes
They are famous for comebacks in the final minute`,
      mark: `Their jerseys are {colour} with a bold {emblem} on the front
Their halftime show is a fan favourite of its own
Their best shooter practises five hundred shots a day`,
      trouble: 'They once lost a game when the scoreboard broke and nobody could agree on the score',
      end: `Kids from all over the town wear their jerseys to school
Their oldest rivalry has gone on so long nobody remembers how it started
Every season ends with a free game for the fans on the old outdoor court`},
    Baseball: {
      start: `{name} began as a team of farmhands playing on a field behind the grain store
{name} are a small-town club with a big, loud following
{name} were founded by a local brewer who wanted a team to cheer for`,
      core: `Their ballpark has a wooden grandstand and the best hot dogs in the league
They play long, lazy summer games that everyone in town comes to watch
Their fans keep score by hand, in pencil, in their own notebooks`,
      mark: `Their caps carry a {colour} {emblem}
Their mascot is a giant, slightly alarming version of their team animal
They have a night when fans can bring their dogs to the game`,
      trouble: "A home run once broke the window of the mayor's car, and the club is still paying for it",
      end: `Every game ends with fireworks, win or lose
The seventh-inning song has been the same for seventy years
Their oldest bat is kept in a glass case at the ticket office`},
    'Ice Hockey': {
      start: `{name} began on a frozen lake, with goals made of old crates
{name} were founded by a group of miners who played after their shifts
{name} are the pride of a town where winter lasts half the year`,
      core: `They play fast, hard-hitting hockey and never stop skating
Their rink is freezing, loud and always full
They are famous for a goaltender who seems to stop everything`,
      mark: `Their jerseys are {colour}, with a bold {emblem} on the chest
Their fans throw soft toys onto the ice for charity every winter
Their organist knows a tune for every moment of the game`,
      trouble: "The rink's old ice machine broke down in the middle of a playoff game",
      end: `Every home win ends with the players saluting the fans with their sticks
Their oldest rivalry is with the team from across the lake
Kids learn to skate on the pond behind the arena, dreaming of the big rink`},
    Rugby: {
      start: `{name} were founded by a group of teachers and farmers, who played every Saturday in all weathers
{name} began as an old school club and grew into the strongest team in the county
{name} have played on the same muddy field for more than a hundred years`,
      core: `They are known for a powerful scrum and a never-say-die spirit
Their clubhouse is famous for its warm fire and its terrible singing
They play hard on the field and are friends with everyone afterwards`,
      mark: `Their shirts are hooped in {colour}, as they have been since the first season
Their emblem is a {colour} {emblem}
Their supporters bring flasks of soup to every winter match`,
      trouble: 'They once played a whole match in fog so thick the crowd could not see the ball',
      end: `After every match, both teams share a meal in the clubhouse
The club's oldest member still helps paint the lines on the pitch
Their end-of-season dinner is the loudest night of the year`},
    'Ancient Religion': {
      start: `{name} was the faith of a people who built their temples where the sun first touched the hills
{name} is known only from temple walls, broken statues and a few lines of old poetry
{name} was once the greatest faith of the river kingdoms`,
      core: `Its priests watched the stars and kept the calendar for the whole kingdom
Its followers believed that {belief}
Its great festival lasted nine days and ended with fire on every hilltop`,
      mark: `Its sacred animal was the {emblem}, painted on every temple door
Its priests wore {colour} and shaved their heads at every new moon`,
      trouble: 'Its temples were closed when a new faith came, but people kept the old feast days anyway',
      end: `A few villages still leave offerings at its ruined shrines
Its last temple is now a museum, and some visitors still whisper prayers in it
Scholars still argue about what its greatest ritual was for`},
    Cult: {
      start: `{name} began when a charming stranger arrived in town with a book nobody else could read
{name} gather in an old house at the edge of the woods, and do not like visitors
{name} were founded by someone who claimed to have seen the end of the world in a dream`,
      core: `Members give up their old names and wear {colour} robes
They believe that {belief}, and that only they know it
Their meetings are held at midnight, and nobody talks about what happens`,
      mark: `Their sign is a {colour} {emblem}, chalked on doors where they are welcome
They greet each other with a phrase nobody outside understands`,
      trouble: 'Their leader has predicted the end of the world three times, and simply set a new date each time',
      end: `Every few years, someone leaves and writes a book about it
Locals say lights can be seen in their windows at strange hours
Nobody quite knows how many members they have`},
    Drink: {
      start: `{name} was first mixed by a bartender in {city}, on a night nobody there will forget
{name} is an old recipe, handed down from innkeeper to innkeeper
{name} was invented by accident, when two bottles were knocked over into the same glass`,
      core: `It tastes of {t.noun}, honey and something nobody can quite name
It is served in a heavy glass with a twist of peel
It is sweet at first, then very strong`,
      mark: `It glows faintly {colour} in candlelight
It is traditionally drunk on the longest night of the year
Every tavern claims to make it best, and every tavern makes it differently`,
      trouble: 'It was banned for a while, which only made it more popular',
      end: `Regulars say one is perfect and two is a mistake
It is said to cure a cold, a broken heart and nothing else
Order it in the right tavern and the whole room will cheer`},
    'Cyberpunk Drink': {
      start: `{name} was first mixed in a basement bar under the old data centre
{name} came out of a vending machine in {city}, and the bars copied it
{name} was invented by a bartender who used to be a chemist, and still is a bit`,
      core: `It is bright {colour} and fizzes for a full minute after it is poured
It tastes like {t.noun}, electricity and synthetic citrus
It comes in a glass that lights up when it is empty`,
      mark: `Half the city's night-shift workers start their day with one
Every bar in the lower city serves it, and every one says theirs is the original`,
      trouble: 'Its makers have been sued by three soda companies, and lost to none of them',
      end: `Regulars say it tastes better when it is raining
The first one is cheap; after that, the price goes up every round
Nobody has ever finished three and remembered the night`},
    Army: {
      start: `{lead} was raised {ago} to defend {city} from {foe}
{lead} began {ago} as a few hundred volunteers with borrowed spears
{lead} has marched under the same banner for {years} generations
{lead} was founded by {who}, a general who never lost a battle and never wanted to fight one`,
      core: `Its soldiers swear their oath on the banner, and keep it
Every recruit spends a winter in the mountains before they may carry the banner
It is famous for its discipline, and for its terrible marching songs
Its cavalry are the best in the land, and its cooks the worst`,
      mark: `Its banner is a {colour} {emblem} on a field of grey
Its battle cry is “{motto}”
Every soldier wears a {colour} sash, and would rather die than lose it`,
      trouble: `It has not been paid in a year, and the soldiers have noticed
Its last general vanished the night before a battle, and it won anyway
It lost the colours once, {ago}, and has spent every year since trying to win them back`,
      end: `It has never broken, not once, in {count} battles
Old soldiers from it still meet every year in a tavern in {city}
Children in {city} still play at being its soldiers
Its veterans say the hardest battle it ever fought was the peace afterwards`},
    Treaty: {
      // (Not "{ago}": it could say "signed before the war, after a war that nobody won".)
      start: `{lead} was signed {long ago|in the last days of the old kings|two hundred years ago|in a hard winter}, after a war that nobody won
{lead} was agreed in a tent by a river, by two rulers who refused to look at each other
{lead} ended {count} years of war in a single afternoon
{lead} was drawn up by {who}, who locked both sides in a room until they agreed`,
      core: `It set the border along the river, and both sides still argue about which bank
It promised peace for a hundred years, and so far it has kept its word
It was signed in ink mixed with {t.noun}, to make it binding
It returned every prisoner, and every stolen bell, to where it belonged`,
      mark: `The original is kept in a {colour} chest in {city}, and taken out once a year
Its last line reads “{motto}”
Its seal is a {colour} {emblem}, pressed into the wax by both rulers at once`,
      trouble: `One clause has never been translated the same way twice
There are whispers that a secret page was torn out before the signing
Neither side has ever quite forgiven the scribe who wrote it`,
      end: `Every year on the day it was signed, both sides share a meal at the border
It has been broken twice, and mended twice
Scholars still argue about what it actually means
It is the oldest peace in the land, and the most fragile`},
    'Post-Apocalyptic Nation': {
      start: `{lead} rose from the ruins of the old world, {ago}
{lead} began as a single walled camp around a working water pump
{lead} was founded by {who}, who walked out of the dust with a map and a plan
{lead} grew from a handful of survivors who refused to give up`,
      core: `Its people trade in clean water, salvage and stories
Everyone works the fields, the walls or the workshops, and everyone eats
Its laws are painted on the old dam for everyone to read
Its capital is built inside the shell of an old stadium`,
      mark: `Its flag is a {colour} {emblem} on salvaged canvas
Its motto, painted over every gate, is “{motto}”
Its scouts wear {colour} scarves, so they can be seen across the wastes`,
      trouble: `Raiders test its walls every summer
Its water is running low, and the council will not say how low
A rival settlement claims the same ruins, and both sides are getting ready`,
      end: `Its children have never seen the old world, and do not miss it
Every year, it sends a caravan out to find other survivors
It keeps a library of the old world's books, and guards it with its life
Some say it is the start of a new world, not the end of the old one`},
    Book: {
      start: `{lead} is a novel about {bookAbout}
{lead} was written by {who}, {ago}, and has never been out of print
{lead} began as a story told to a sick friend, and grew into a novel
{lead} is a quiet book about {bookAbout}`,
      core: `Readers say it is best read in one sitting, on a rainy day
Its last chapter has made more people cry than any other in the language
It was turned down by eleven publishers before the twelfth said yes
It is set in {city}, and the city has never quite got over it`,
      mark: `Its first line, “{motto}”, is printed on mugs and tote bags all over {city}
Its cover is a plain {colour}, with a small {emblem} in the corner
Its famous last line is “{motto}”`,
      trouble: `Nobody agrees what really happens in chapter nine
Its author refused every prize it was offered
A rival author claimed it was stolen, and lost in court`,
      end: `Book clubs still argue about the ending
It is the most borrowed book in the {city} library
Second-hand copies are full of other readers' notes in the margins
Most readers say it changed their lives a little, which is the right amount`},
    'Magic Book': {
      start: `{lead} is a spellbook written by {who}, {ago}
{lead} was copied out by hand, one page a year, over {years} lifetimes
{lead} is the textbook every apprentice dreads
{lead} was found in the ruins of a wizard's tower outside {city}`,
      core: `Its pages are made of {t.noun}, and they turn themselves
Its spells rearrange themselves for each new reader
Its index lists one more spell than the book contains
It can only be read by candlelight, and the candle must be lit by magic`,
      mark: `Its cover is {colour} leather, stamped with a silver {emblem}
Its first page reads “{motto}”
It is chained shut with a {colour} clasp that only opens for the worthy`,
      trouble: `One of its spells has never been cast successfully, and several people have tried
It has been stolen from the College of Magic three times
It sometimes adds spells of its own, and nobody knows where it learns them`,
      end: `It is kept in the library of {city}, under very close watch
Every great wizard of the age learned their first spell from it
It has never been copied, because the copies refuse to work
It is said that it {t.power}`},
    'Holy Book': {
      start: `{lead} is the sacred book of a faith that began {ago}
{lead} was written down by the followers of a prophet who {spark2}
{lead} is read aloud, a page a day, in every temple of the faith
{lead} was carried across the desert by pilgrims who memorised every word`,
      core: `It teaches that {belief}
It is made of three parts: songs, sayings and stories
Its oldest copy is kept in a temple in {city}, on a stand of {t.noun}
The faithful learn it by heart, and argue about it lovingly`,
      mark: `Its most famous line is “{motto}”
Its cover always bears a {colour} {emblem}
Its readers {rite} before they open it`,
      trouble: `Two branches of the faith have argued for a century over one word in it
A lost chapter is said to be hidden somewhere in {city}
Some of its prophecies have come true, which worries people`,
      end: `It has been translated into every language in the land
Pilgrims travel for months to see the oldest copy
Even those who do not believe it quote it
Its final page is left blank, for the faithful to fill`},
    'Cursed Book': {
      start: `{lead} is a book that nobody should read, written {ago} by {who}
{lead} turned up on a bookshelf in {city}, and nobody remembers buying it
{lead} was buried with its author, and dug up again by someone who should have known better
{lead} is a cursed book that changes hands every few years, always for free`,
      core: `Anyone who reads it to the end hears a knock at the door that night
Its pages are made of {t.noun}, and they are always cold
The words move when you are not looking at them
It always opens to the page you least want to read`,
      mark: `Its cover is a deep {colour}, with a {emblem} burned into it
Its first page reads only “{motto}”
It is bound with a {colour} cord that keeps coming untied`,
      trouble: `It has been burned three times, and come back three times
Its last owner left a note that simply said: do not finish it
A library in {city} refuses to keep it, and it keeps turning up in their returns box anyway`,
      end: `Nobody has ever read the last page and talked about it afterwards
It is said that it {t.power}, but only for a price
Collectors would pay a fortune for it, and every one of them regrets it
It is kept in a locked box, and the key is kept somewhere else, and that is wise`},
    Potion: {
      start: `{lead} is a potion first brewed by {who}, {ago}
{lead} is a famous brew from the alchemists of {city}
{lead} was invented by accident, by an apprentice who knocked over the wrong jar
{lead} is a potion so old that nobody remembers who first made it`,
      core: `It is brewed over {count} nights, with {ingredient} and a pinch of {t.noun}
It tastes of {potionTaste}, and its effects last until sunrise
It must be stirred clockwise, always, or it turns to soup
One sip and the drinker {t.power}`,
      mark: `It shimmers a soft {colour} in the bottle
Every bottle is sealed with a {colour} wax {emblem}
Alchemists write “{motto}” on every label`,
      trouble: `Too much of it, and the drinker hiccups bubbles for a week
Counterfeit bottles turn up in every market, and they taste of feet
The guild of alchemists has been trying to ban it for years`,
      end: `It costs a fortune, and it is worth it
Adventurers never leave town without a bottle
Its recipe is kept in a locked book in {city}
It is said that a single drop once saved a whole city`},
    Poison: {
      start: `{lead} is a poison first brewed by {who}, {ago}
{lead} is a deadly draught, whispered about in every royal court
{lead} comes from a rare plant that grows only near {city}
{lead} is a poison so subtle that nobody can taste it, they say`,
      core: `It is made from {ingredient}, and almost nothing else
It is colourless, and smells faintly of {potionTaste}
A single drop is enough, and two is showing off
It works slowly, which is exactly the point`,
      mark: `Poisoners mark their bottles with a tiny {colour} {emblem}
The old poisoners' guild called it by a single word: “{motto}”
It leaves a faint {colour} tint on silver, which is how the clever ones find it`,
      trouble: `Its cure is known to only one apothecary in {city}, who is very old
It brought down a dynasty, {ago}
Every royal food-taster in the land has learned to fear it`,
      end: `Its recipe has been lost and found more times than anyone can count
Healers keep a little of it locked away, because in tiny amounts it cures
Most stories about it are made up, and the true ones are worse
Nobody has ever proved it was used, which is how it is supposed to work`},
    'Alchemy Ingredient': {
      start: `{lead} is a rare ingredient prized by every alchemist
{lead} is gathered {gathered}, at great risk and expense
{lead} has been traded in the markets of {city} for {years} generations
{lead} is the one ingredient no great potion can do without`,
      core: `It glitters faintly in the dark
It must be gathered by hand, and never on a Tuesday
Ground to a powder, it {t.power}
It keeps for a hundred years in a sealed jar, and an hour in an open one`,
      mark: `It is a deep {colour}, and stains everything it touches
Alchemists measure it with a tiny {colour} spoon
Every jar of it is sealed with a {emblem}`,
      trouble: `It is worth more than gold, so there are a great many fakes
Gathering it has become very dangerous since the last war
The guild of alchemists controls every ounce of it, and the price`,
      end: `Every alchemist keeps a little in their pocket for luck
A single pinch can turn a failed potion into a masterpiece
Nobody has ever managed to grow it in a garden
Apprentices are not allowed to touch it until their third year`},
    Language: {
      start: `{lead} is a language spoken {spoken}
{lead} is an old tongue, first written down {ago}
{lead} is the language of {langPeople}
{lead} has been spoken for {years} generations, and hardly changed`,
      core: `It has eleven words for rain, and none for hurry
It is written in curling letters that read from right to left
Its grammar is famously hard, and its poetry famously beautiful
It has no word for goodbye, only one for until next time`,
      mark: `Its most famous proverb is “{motto}”
Its alphabet is said to have been taught by {t.noun}
Scholars in {city} have spent lifetimes trying to finish its dictionary`,
      trouble: `Fewer people speak it every year, and the old ones worry
Two scholars have been arguing about one of its verbs for forty years
Its oldest texts use a dozen letters nobody can read any more`,
      end: `Its songs are still sung, even by people who do not speak it
Children who learn it say it feels like singing
Every traveller learns three words of it: hello, thank you, and sorry
It is said that it {t.power} when spoken aloud`},
    Apocalypse: {
      start: `{name} began on an ordinary Tuesday, with a strange light low in the sky
{name} came slowly, then all at once
{name} began when the bells in every tower rang by themselves`,
      core: `The sky turned the colour of rust, and stayed that way
The seasons stopped turning, and winter simply stayed
The rivers ran backwards, and then they stopped running at all`,
      mark: `The survivors still tell of {t.noun}, and of the long nights that followed
Its only warning was a {colour} star that appeared one autumn and never set`,
      trouble: 'Some say it was foretold, and that the warnings were ignored',
      end: `The few who lived through it rebuilt, slowly, in the ruins of the old world
Nobody agrees on how it ended, only that one morning the sun came up as it should
Children are still told stories about it, so that the world remembers`}
  };
  const GROUP_WORDS = {
    // Real World names are fetched only for some sections' stories, so a founder can also be one of these.
    who: () => nameFrom('Real Names', ['American', 'Irish', 'Australian', 'Italy', 'Germany', 'France', 'Spain']) || pick(FORGE.lines(`Ada Marsh
Tobias Wren
Elena Castell
Marcus Hale
Ingrid Holm
Samuel Okafor
Clara Brandt
Rosa Delgado
Felix Moreau
Agnes Whitlock
Hugo Lindqvist
Nora Calloway
Matteo Rossi
Iris Fairweather
Oscar Penhallow
Leonie Graf`)),
    foe: `a tyrant king
the corporations
the old council
the iron governor
an empire from over the sea`,
    spark: `the grain riots
the closing of the mines
a single unjust verdict
the burning of the old library
the new tax on bread`,
    belief: `every soul returns as a star
the world is a dream of a sleeping god
kindness is the only true prayer
the sea remembers everything
every debt must be repaid, in this life or the next
the gods are listening, and they are mostly amused`,
    rite: `light a single candle
sing in a circle
walk in silence
wash each other's feet
ring a small bell three times
plant a seed`,
    spark2: `saw a vision in the desert
gave away everything they owned
heard the stars singing
was saved from drowning by a stranger who vanished`,
    mount: () => nameFrom('Town', 'Mountainous') || 'the high peak',
    shop: `forge\nmill\nworkshop\nfoundry\nkiln`,
    product: `iron, glass and steam engines
tools and machinery
steel for the railways
bicycles
bricks and tiles
clocks and pocket watches`,
    spark2b: `wanted to fix their grandmother's radio
were tired of slow computers
lost a bet about robots
needed a better way to find their keys`,
    product2: `the phone that never needs charging
its friendly home robots
software used on every continent
a pair of glasses that translates any language
a very clever kettle`,
    fans: `Starlings
Glitterati
Night Owls
Sparklers
Moonbeams`,
    emblem: `hammer
key
hand holding a flame
bee
wheel
owl
lantern
oak leaf
broken chain
star
fox
ship`,
    motto: `Nothing wasted, nothing rushed
By hand and by heart
We remember
Work well or not at all
Ever onward
Quietly, then all at once
Together, or not at all
The work speaks
No master but the truth
Slow is smooth, smooth is fast`,
    count2: `three\nfive\nseven\nnine\ntwelve`,
    ago: `a hundred years ago
in the days of the old kings
three generations ago
fifty years ago
before the war`,
    bookAbout: `two sisters who inherit a lighthouse
a village that loses its river
an old clockmaker and the apprentice who outgrows him
a summer that changed a family forever
a letter delivered fifty years late
friendship, grief and a very bad dog`,
    ingredient: `moonwort and river salt
a phoenix feather and three drops of dew
nightshade and powdered silver
mandrake root and something best not asked about
honey, ash and a single dragon scale`,
    potionTaste: `burnt sugar
lightning and peppermint
wet stone
violets
something nobody can quite name`,
    gathered: `on mountain tops at midnight
from the bottom of the sea
in the ruins of old battlefields
from creatures that do not like to share
at the very edge of the desert`,
    spoken: `in the mountain villages beyond {city}
by traders all along the great river
only in the old court, and only on feast days
by the sea folk of the western isles
by scholars, poets and almost nobody else`,
    langPeople: `the river traders
the mountain clans
an empire that fell long ago
the old priests, and nobody else
poets and smugglers`,
    relic: () => { const r = nameFrom('Artifact', 'Relic') || 'a holy relic'; return /^(the|a|an) /i.test(r) ? r.replace(/^The /, 'the ') : 'the ' + r; }
  };
  // Faiths named for their people ("Followers of the Seven Tide") speak of them as many.
  GROUPS.FaithMany = {...GROUPS.Faith, start: `{lead} believe {belief}
{lead} began with a single traveller who {spark2}
{lead} are a small faith, but a very stubborn one
{lead} first gathered in the deserts beyond {city}, {ago}`};
  FORGE.tales.group = (ctx, key) => {
    const many = key === 'Faith' && /^(The )?(Followers|Children|Disciples|Seekers|Keepers|Brothers|Sisters|Servants|Sons|Daughters|Friends|People|Pilgrims|Heirs|Wardens|Witnesses)\b/.test(ctx.name.replace(/^the /, 'The '));
    const g = (many ? GROUPS.FaithMany : GROUPS[key]) || GROUPS.Guild;
    const members = (ctx.name.replace(/^The /, '').split(' ').pop() || 'members').toLowerCase();
    Object.assign(ctx, GROUP_WORDS, {members});
    // A language from a world is spoken by that world's people, not by someone made up.
    if (key === 'Language' && typeof ctx.given.speakers === 'string' && ctx.given.speakers) Object.assign(ctx, {spoken: 'by ' + ctx.given.speakers, langPeople: ctx.given.speakers});
    return compose(ctx, [
      typeof g.start === 'function' ? g.start(ctx) : g.start,
      g.core,
      {p: .55, s: g.mark},
      {p: .4, s: g.trouble},
      g.end
    ], 2);
  };

  // ---- Plants ----
  const PLANTS = {
    Herb: {where: `on windswept hillsides
along riverbanks in the deep woods
in the ruins of old castles
on cliffs above the sea
in the cracks of old stone walls
only in graveyards
beside mountain springs
along the edges of salt marshes`,
      look: `It has small silver leaves and a smell like rain
Its tiny white flowers open only at dusk
Its leaves are soft and grey, like the ears of a mouse
It grows in low, sprawling mats of dark green`,
      use: `eases fever and aches
brings vivid dreams
sharpens the mind
is prized by healers and poisoners alike
calms a troubled stomach
helps a broken heart, a little`,
      frame: `Brewed as a tea, it {use}
Chewed fresh, it {use}
Rubbed on the skin, it {use}
A single leaf in the soup {uses|} {use}`.replace('{uses|} ', ''),
      lore: `Grandmothers hang it over the door to keep out bad luck
It is said to grow wherever someone has told the truth
Soldiers carried it into battle for courage
The old herbalists called it the beggar's cure, because it grows everywhere for free`,
      warn: `too much brings on visions
never pick it after dark
it is easily mistaken for something deadly
it spreads faster than you would think
it makes goats behave very strangely`},
    Flower: {where: `only on mountain meadows above the clouds
in the shade of old oaks
along the edges of forgotten roads
on a single island in the middle of a lake
in cottage gardens all over the country
only where the snow has just melted`,
      look: `Its petals are a deep {colour}, and open at sunrise
It has a single bloom, as big as a hand
Its flowers hang like tiny bells
Its petals shine like silk in the rain`,
      use: `make a sweet, golden honey
are pressed into love letters
are woven into crowns for the spring festival
make a dye that never fades
are scattered at weddings for luck`,
      frame: `Its petals {use}
In the spring, its flowers {use}`,
      lore: `In the old language of flowers, it means {meaning}
A bunch of them on the doorstep means {meaning}
It is given between friends to say {meaning}
Lovers give it to each other to mean {meaning}`,
      warn: `it wilts the moment it is picked
its scent can send a whole room to sleep
bees guard it fiercely
it only blooms once every seven years`},
    Tree: {where: `on high ridges where little else will grow
by rivers in the old forest
in the middle of village greens
on the edges of cliffs, leaning over the sea
in the oldest part of the wood`,
      look: `It can live for a thousand years
Its bark is silver and smooth, and peels in long curls
Its leaves turn a fierce {colour} in autumn
Its roots run so deep that no storm has ever toppled one`,
      use: `is so hard it blunts axes
was used to build the great ships of old
makes the finest bows in the land
burns slowly and smells of honey
is carved into toys for every newborn`,
      frame: `Its wood {use}`,
      lore: `Woodcutters leave an offering before they cut one
The oldest one is said to have been planted by a god
Couples carve their names in its bark for luck
It is said to whisper the names of those who sleep beneath it`,
      warn: `its fruit is beautiful and bitter
its sap stains for a month
it is protected by law, and by something older than law
sleeping under one brings very strange dreams`},
    Fungus: {where: `in the roots of dead trees
in damp caves
in fairy rings in the deep forest
on the walls of old cellars
in the dark under the floorboards
on battlefields, a year after the battle
in the shadow of standing stones
beneath beech trees in late autumn
on old, rotting ship timbers`,
      look: `Its caps glow a faint green at night
It grows in shelves like tiny staircases
Its cap is {colour}, spotted with white
It is pale, soft and cold to the touch`,
      use: `brings vivid dreams
heals wounds faster than any salve
makes a delicious stew, if you know what you are doing
is used to dye cloth a deep purple
keeps lanterns glowing without oil`,
      frame: `Dried and powdered, it {use}
Cooked slowly, it {use}
Crushed into a paste, it {use}`,
      lore: `Foragers say it grows wherever a fairy has danced
It is said to be the oldest living thing in the forest
One patch of it covers a whole valley underground
It only appears after a thunderstorm`,
      warn: `there is a poisonous twin that looks almost exactly the same
it spreads faster than you would think
never eat it raw
it makes everything taste of mushrooms for a week`},
    Vine: {where: `the walls of old castles
the ruins of a lost city
the trees of the deep jungle
the trellis of every cottage in the village
the bars of an old prison`,
      look: `Its leaves are heart-shaped and shine like wax
Its flowers smell sweetest after midnight
It grows a foot every night in summer
Its tendrils curl around anything that stands still`,
      use: `is used to make a strong, dark wine
heals burns and stings
makes rope that never rots
is brewed into a drink that keeps you awake all night`,
      frame: `Its sap {use}\nIts fruit {use}`,
      lore: `It is said to have grown over a sleeping princess for a hundred years
It grows fastest on the houses of happy families
A cutting from it is given to every newly married couple`,
      warn: `it will cover the house if you let it
its berries are not for eating
it is very hard to get rid of
it has been known to trip up burglars`}
  };
  FORGE.tales.plant = (ctx, key) => {
    const p = PLANTS[key] || PLANTS.Herb;
    const themed = ctx.t !== FORGE.THEMES.plain;
    Object.assign(ctx, p, {meaning: `a promise kept
farewell
secret love
hope after sorrow
I am sorry
welcome home`,
      plantKind: {Herb: 'herb\nwild herb\nlittle herb', Flower: 'flower\nwildflower', Fungus: 'mushroom\ntoadstool\nfungus', Vine: 'vine\ncreeper'}[key] || 'plant',
      plantAdj: `small
rare
common
hardy
strange
pale
little-known
much-loved`,
      holder: {Flower: 'whoever wears it', Tree: 'whoever sleeps beneath it', Vine: 'whoever tastes its fruit'}[key] || 'whoever eats it',
      lore: [...FORGE.lines(p.lore), ...(themed ? ['Old tales say it {t.power}', 'On certain nights, it is said to glow faintly with {t.noun}'] : [])]});
    const climbs = key === 'Vine';
    return compose(ctx, [
      climbs ? `{name} climbs {where}
{name} grows over {where}
{name} is a {plantAdj} {plantKind} that scrambles over {where}` : key === 'Tree' ? `{name} grows {where}
The {name} is found {where}
The {name} is a {plantAdj} tree that grows {where}
Look {where}, and you may find the {name}` : `{name} grows {where}
{name} is found {where}
{name} grows wild {where}
{name} is a {plantAdj} {plantKind} that grows {where}
Look {where}, and you may find {name}
{name} is a {plantAdj} {plantKind}, found {where}`,
      {p: .65, s: p.look},
      p.frame,
      {p: themed ? .7 : .55, s: ctx.lore},
      `{Herbalists|Foragers|Gardeners|Old wives} warn: {warn}
Be careful: {warn}
A word of warning: {warn}`
    ], 2);
  };
})();

// ---- Alien things: settlements, artifacts, creatures and plants of an alien world, told without humans in them ----
(() => {
  const {pick} = FORGE;
  const ALIEN = {
    City: [['{Name} grew from a single seed-tower, and has never stopped growing; its spires hum in a chord that changes with the seasons.', '{Name} is a city of a million minds that think as one, and of tunnels that go down further than its towers go up.', '{Name} floats on the warm shallows, anchored by roots as thick as ships, and drifts a little closer to the sea every cycle.'],
      ['Visitors are tasted, not greeted, at its gates.', 'Its streets are lit by glowing spores that follow whoever walks there.', 'Nothing in it is built; everything is grown, and some of it is still alive.', 'Its singers keep the city’s memory in one endless song.'],
      ['Nobody has counted its people, because they do not count themselves one at a time.', 'Once a cycle the whole city falls silent for a day, and nobody will say why.', 'Its oldest tower was there before the city, and nobody knows who grew it.']],
    Town: [['{Name} is a small settlement where the spore-fields meet the crystal flats.', '{Name} is an outpost of a few hundred shells, gathered round a warm vent.', '{Name} is a farming colony whose crops glow faintly at night.'],
      ['Everyone there shares a single garden, and a single opinion.', 'Its people still sing the old songs, the ones the cities have forgotten.', 'Its eggs are laid in the warm mud by the vent, and guarded by everyone.'],
      ['Travellers are welcome, if they bring news from the stars.', 'Nothing has changed there in a thousand cycles, and the settlers like it that way.']],
    Artifact: [['{Name} fell from the sky in a ball of fire, and has been humming ever since.', '{Name} was grown, not made, in the deepest garden of a people now gone.', '{Name} is older than the planet’s oldest hive, and nobody knows what it is for.'],
      ['It warms to the touch of some and burns the touch of others.', 'Those who hold it hear a voice counting, very slowly, down.', 'It shows the stars as they were a million cycles ago.', 'It can open any door, if it agrees with you.'],
      ['Three wars have been fought over it, and none of the winners kept it long.', 'It is kept in a vault that was grown around it, sealed with song.', 'Whoever last carried it walked into the sea, and it washed back up alone.']],
    Monster: [['{Name} hunts in the deep places, where the light of the moons never reaches.', '{Name} is a swarm that thinks as one creature, and is very hungry.', '{Name} drifts through the upper air like a jellyfish the size of a hill.'],
      ['It sings before it hunts, a low note felt in the bones.', 'Its shell is harder than crystal, and the hives use cast-off pieces for armour.', 'It can taste fear on the wind from a day away.'],
      ['The hives leave it offerings, and it mostly leaves the hives alone.', 'Nobody who has seen it up close has managed to describe it.']],
    Plant: [['{Name} grows in rings that glow when anything walks near.', '{Name} is a fungus whose spores carry dreams from one mind to another.', '{Name} is a tall, slow flower that turns to follow the moons, not the sun.'],
      ['Its fruit is sweet, and its roots are poisonous; the hives eat both.', 'Its spores sound like rain when they fall.', 'It flowers once every hundred cycles, and the whole planet comes to see.'],
      ['Healers grind it for fevers; warriors chew it before battle.', 'It is said to remember everyone who has ever touched it.']]
  };
  FORGE.tales.alien = (ctx, section) => {
    const set = ALIEN[section] || ALIEN.City, name = ctx.lead || ctx.mid;
    return set.map(list => pick(list)).join(' ').replace(/\{Name\}/g, name);
  };
})();
