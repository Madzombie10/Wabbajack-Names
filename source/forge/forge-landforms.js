// Fable Forge stories for Land names (loaded the first time a story is forged; see lazy.js).
(() => {
  // ---- Fable Forge: the story of a wild place ----
  const {pick, compose} = FORGE;
  const S = {
    Forest: {desc: `an ancient forest of oak and fern
a dark, tangled forest where the paths never stay put
a great green forest older than any kingdom
a quiet woodland of silver birches`, sight: `a ring of standing stones swallowed by roots
an oak so old its trunk is hollow enough to live in
a clearing where the moonlight falls like water
a woodcutter's cottage that nobody admits to living in`,
      life: `deer, boars and owls the size of cats
wolves that are rarely seen and often heard
foxes, badgers and a great many opinionated crows
charcoal-burners, hermits and the occasional outlaw`, legend: `the trees move when nobody is looking
a stag with silver antlers guides lost travellers home
an old king sleeps beneath the roots with his whole army
the forest remembers everyone who ever cut it`, warning: `never stray from the path after dark
do not answer if a voice calls your name
leave a little bread at the edge of the trees
never light a fire under the old oaks`},
    Mountain: {desc: `a jagged range of grey peaks
a lone mountain that can be seen from three kingdoms
a wall of snow-capped mountains at the edge of the world
a great mountain wrapped in cloud for most of the year`, sight: `a monastery clinging to the cliffs
the ruins of a dwarven gate
a frozen waterfall taller than a cathedral
a pass so narrow only one cart can cross at a time`,
      life: `mountain goats, eagles and snow leopards
goatherds, miners and stubborn monks
wild ponies and very loud marmots
trolls, if you believe the goatherds`, legend: `a dragon sleeps inside the mountain, and its breathing warms the springs
the peak has never been climbed, because it grows a little each night
the first dwarves were carved from its stone
the wind on the summit carries the voices of lost climbers`, warning: `start down before the afternoon storms
never shout on the snowfields
hire a guide, and pay them well
turn back if the ravens start following you`},
    Hills: {desc: `a stretch of soft green hills
rolling hills dotted with sheep and stone walls
low, windy hills covered in heather
a line of round hills like sleeping giants`, sight: `an old beacon tower on the highest hill
burial mounds older than anyone can say
a white horse cut into the chalk
a ring of hawthorn trees that nobody planted`,
      life: `sheep, hares and skylarks
shepherds, their dogs and their many opinions
wild ponies and a great many rabbits
fairies, according to every grandmother in the valley`, legend: `the hills open on midsummer night
a giant lies buried under the biggest hill
the beacon lights itself when an enemy is coming
anyone who sleeps on the barrow wakes up a poet, or mad`, warning: `close every gate behind you
never dig into the mounds
keep to the paths on misty days
do not eat the berries from the hawthorn ring`},
    Valley: {desc: `a hidden valley between steep green hills
a long, sunlit valley full of orchards
a misty glen where the river bends
a deep, quiet valley that the maps often forget`, sight: `an old stone bridge that has never been repaired, and never needs it
a watermill that turns even when the river is low
a waterfall that freezes into a ladder every winter
the ruins of a summer palace`,
      life: `farmers, beekeepers and orchard-keepers
herons, otters and trout
deer that come down to drink at dawn
an unusual number of retired adventurers`, legend: `the valley cannot be found by anyone who is looking for it
an old queen hid her crown somewhere in the orchards
the river once ran uphill to save the village
the mist is the breath of something sleeping`, warning: `the weather turns quickly
the locals are friendly, but do not trust their directions
do not pick the apples without asking
leave before the mist comes down`},
    Canyon: {desc: `a vast red canyon carved by an ancient river
a narrow gorge where the walls almost touch overhead
a great rift that splits the land in two
a painted canyon of red, gold and violet stone`, sight: `a rope bridge that sways in the wind
cliff-dwellings carved into the rock
an arch of stone big enough to fly a dragon through
the skeleton of something huge in the canyon wall`,
      life: `hawks, lizards and wild goats
hermits who live in the old cliff-houses
bighorn sheep and the occasional eagle
bats, by the million, at dusk`, legend: `a giant's axe made the canyon in a single blow
the echoes repeat things that were said a hundred years ago
a lost city waits at the bottom, where the sun never reaches
the river that made it still runs, deep underground`, warning: `never camp at the bottom when it rains
carry twice the water you think you need
do not shout, unless you want an answer
mind the edges, they crumble`},
    River: {desc: `a wide, slow river that winds through farmland
a swift, cold river that comes down from the mountains
a great river that every city in the land is built beside
a dark river that runs through the old forest`, sight: `a ferry run by the same family for nine generations
waterwheels and mills along every bend
an island in the middle with a single tree
a bridge of a hundred arches`,
      life: `otters, herons and kingfishers
bargemen, fishers and ferry folk
salmon that leap the falls every autumn
water-sprites, say the bargemen, and they should know`, legend: `the river has a spirit that must be paid at every crossing
an old king's crown lies somewhere in the mud
the river sang to the first settlers and told them where to build
anyone who drinks from its source will never be lost`, warning: `the currents are stronger than they look
always pay the ferryman, and tip well
do not swim near the mill
never whistle on the water`},
    Lake: {desc: `a still, deep lake in the hills
a lake so clear you can see the bottom, nearly
a dark lake surrounded by pines
a long mountain lake that changes colour with the weather`, sight: `a ruined tower on a tiny island
the church spire of a drowned village, poking out in dry summers
an old boathouse full of beautiful boats nobody uses
mist that rises from the water like smoke`,
      life: `trout, pike and very large eels
swans, grebes and loons
fishers who know every inch of it
something large, which nobody has ever managed to paint clearly`, legend: `a village lies at the bottom, and its bells ring on stormy nights
a lady of the lake keeps a sword for a worthy hand
something very big lives in the deepest part
the lake was once a giant's tear`, warning: `the water is colder than any lake has a right to be
never row out alone at dusk
do not drop anything in, it will not be given back
keep to the shallows`},
    Sea: {desc: `a wide, grey sea with long, rolling waves
a deep blue ocean between two continents
a stormy sea famous for its shipwrecks
a warm, glassy sea dotted with islands`, sight: `a lighthouse on a rock in the middle of nowhere
whirlpools that open and close with the tide
the masts of a sunken fleet in the shallows
whales passing by in their thousands every spring`,
      life: `whales, dolphins and great shoals of silver fish
sailors, pirates and pearl-divers
sea serpents, if the sailors are to be believed
seabirds that follow every ship`, legend: `a drowned kingdom lies on the seabed
sea serpents guard a treasure from an older age
the tide turns when the moon tells it a secret
the storms are an old sea god losing their temper`, warning: `never sail without paying respects to the sea
watch the sky in the evening
do not follow lights on the water at night
keep your bargains with sailors`},
    Coast: {desc: `a rugged coast of tall white cliffs
a long, golden shore of dunes and rock pools
a wild, windy coast of coves and caves
a black-sand coast below a sleeping volcano`, sight: `a lighthouse that has never once gone dark
sea caves full of smugglers' graffiti
the ribs of an old shipwreck on the sand
seals basking on the rocks below the cliffs`,
      life: `gulls, puffins and seals
fisherfolk, lifeboat crews and the odd smuggler
crabs, starfish and very small octopuses
wreckers, in the old days, and some say still`, legend: `smugglers hid a fortune in the caves, and never came back for it
lights are seen out at sea on nights when no ship sails
the cliffs were once a giant's wall
a mermaid once married a fisherman here`, warning: `the tide comes in faster than you can run
keep away from the cliff edges in the wind
never trust a light on the rocks
ask the locals before exploring the caves`},
    Island: {desc: `a small green island far out at sea
a rocky island crowned with ruins
a warm island of palm trees and white sand
a misty island that only appears on some maps`, sight: `a ruined lighthouse
a lagoon as clear as glass
the wreck of a pirate ship on the reef
a volcano that smokes but never erupts`,
      life: `seabirds by the thousand
turtles, crabs and colourful fish
a few hardy islanders and their goats
nobody, officially`, legend: `pirate treasure is buried somewhere under the sand
the island floats, and drifts a little every year
a castaway lived here for twenty years and left a book of maps
the island is the back of something enormous and asleep`, warning: `do not miss the last boat
watch for the reef at low tide
never take anything from the old shrine
keep a fire lit at night`},
    Swamp: {desc: `a wide, misty marsh of reeds and black water
a stinking swamp of drowned trees
a fen of shifting paths and hidden pools
a humid bayou thick with moss and fireflies`, sight: `a witch's hut on stilts
the stump of a giant tree, older than the kingdom
will-o'-the-wisps drifting over the water at night
the ruins of a sunken temple`,
      life: `frogs, herons and dragonflies
crocodiles, or something like them
eel-catchers, herb-gatherers and one very old witch
mosquitoes, in staggering numbers`, legend: `the lights over the water lead travellers to treasure, or to drowning
an old witch can grant one wish, for a price
a lost army still marches through the reeds
the swamp was once a great lake, until a curse drank it`, warning: `follow the stakes and never leave them
do not follow the lights
wear tall boots and keep your mouth shut
never take anything from the witch for free`},
    Desert: {desc: `an endless sea of red dunes
a cracked salt desert as flat as a table
a scorching desert of rocks and wind
a golden desert that sings when the wind blows`, sight: `an oasis of date palms and cool water
the half-buried ruins of a forgotten city
stone pillars carved with warnings nobody can read
a mirage of a palace that appears every evening`,
      life: `camels, scorpions and desert foxes
nomads, caravans and treasure hunters
vultures, always circling
lizards that seem to be listening`, legend: `a lost city of gold lies under the dunes
the sands sing the names of those they have taken
the sun kings sleep in tombs no one has found
a djinn grants wishes to whoever finds the last well`, warning: `travel at night and rest in the day
never follow a mirage
carry water, then carry more
hire a guide who has crossed it twice`},
    Plains: {desc: `a sea of golden grass that stretches to the horizon
wide, windswept plains under an enormous sky
rolling grasslands crossed by wild horses
a flat green plain of rivers and wildflowers`, sight: `a single ancient tree that every traveller stops beside
stone circles standing alone in the grass
herds of wild horses running together
the tracks of an old road nobody uses any more`,
      life: `wild horses, bison and hawks
herders, riders and travelling traders
larks, hares and the occasional wolf pack
farmers on the edges and nomads in the middle`, legend: `a great battle was fought here, and the grass still grows red in places
the wind carries messages from one side to the other
a herd of white horses appears before every storm
the plain was once the floor of an ancient sea`, warning: `there is nowhere to shelter from a storm
do not set fires in the dry season
keep the mountains in sight to find your way
never chase the white horses`},
    Glacier: {desc: `a vast river of blue ice moving slowly down the mountains
an endless white icefield under a pale sky
a frozen waste where the wind never stops
an ancient glacier, cracked and groaning`, sight: `caves of glowing blue ice
the mast of a lost expedition's ship, frozen in place
crevasses so deep they hum
the northern lights dancing above the ice`,
      life: `white foxes, snow hares and great white bears
hardy hunters and lost explorers
seals and seabirds where the ice meets the sea
nothing at all, for days at a time`, legend: `something enormous is frozen inside the ice
the glacier hums before a death in the family
the lost expedition is still walking, somewhere
the ice remembers the first winter of the world`, warning: `never cross without a rope and a partner
turn back if the ice starts to sing
keep moving in a blizzard
never sleep in the open`},
    Volcano: {desc: `a smoking volcano that towers over the land
a sleeping volcano with a lake in its crater
an angry volcano that rumbles every few years
a black mountain of ash and fire`, sight: `rivers of glowing lava, on a good night
hot springs where travellers bathe
a crater lake of the strangest green
temples built by people who worship the fire`,
      life: `fire-beetles, salamanders and hardy goats
priests of the mountain and very brave farmers
phoenixes, if the stories are true
nothing on the upper slopes, and everything on the rich soil below`, legend: `a fire god lives inside and must be kept happy
the mountain erupts whenever a liar climbs it
a dragon forged its scales in the crater
the lava hides the forge of the first smith`, warning: `leave at once if the birds go quiet
never climb to the rim without a guide
do not throw anything into the crater
keep away from the yellow smoke`},
    Cave: {desc: `a network of caves deep under the hills
a glittering cavern full of crystals
a vast cave system nobody has ever finished mapping
a sea cave that floods at high tide`, sight: `an underground lake as still as glass
walls painted by people who lived here long ago
glowworms that look like a sky full of stars
a cavern big enough to hold a cathedral`,
      life: `bats, blind fish and pale crickets
miners, mushroom-gatherers and a hermit or two
glowing fungi and things that eat them
something that nobody has seen, but everyone has heard`, legend: `a sleeping king waits in the deepest hall for the day he is needed
the crystals sing when the moon is full
the caves reach all the way to the other side of the world
a dragon's hoard lies in a chamber with no way in`, warning: `always carry three lights
mark your way out
do not go further than the painted walls
leave before the tide comes in`},
    Ocean: {desc: `a vast blue ocean between continents
a cold, grey ocean of endless swells
a warm ocean scattered with a thousand islands
a deep, dark ocean that no ship has ever crossed`, sight: `a ring of coral islands far from any shore
waves taller than a cathedral in the winter storms
the great whale road, where whales gather every spring
a trench so deep the sunlight never reaches the bottom`,
      life: `whales, sharks and great shoals of silver fish
fishing fleets, explorers and the odd pirate
sea serpents, if the sailors are to be believed
albatrosses that follow ships for weeks`, legend: `a lost continent lies somewhere beneath it
the first sailors to cross it were guided by singing whales
a ghost ship still sails it, looking for a harbour that sank long ago
its deepest trench is the doorway to another world`, warning: `never sail without fresh water and a spare sail
do not whistle on deck, or the wind will answer
trust the stars, not the compass, in the middle waters
turn back if the sea goes perfectly calm`},
    Ruin: {desc: `a crumbling castle that the world forgot
a broken-walled city nobody remembers
a roofless abbey, swallowed by ivy
a field of toppled columns, all that is left of an ancient temple
a ruined fortress on a lonely hill`, sight: `a staircase that climbs to nowhere
a great arch still standing, though everything around it has fallen
a mosaic floor, perfectly kept under the moss
a statue whose face has been carefully chiselled away
a well so deep that a dropped stone never seems to land`,
      life: `ravens, foxes and the odd hermit
treasure hunters, scholars and grave robbers
bats in the cellars, and something larger below them
wildflowers growing from every crack
shepherds who shelter there in storms, and never at night`, legend: `the last ruler sealed the gates from the inside and was never seen again
treasure lies under the throne room, guarded by its old soldiers
the ruins rebuild themselves on the longest night of the year
whoever sleeps within the walls dreams of the day it fell
it fell in a single night, and nobody knows why`, warning: `never go below the ground floor
do not take anything away, not even a stone
leave before the bells start ringing
the floors are weaker than they look
if someone inside calls your name, do not answer`},
    Beach: {desc: `a long white beach between two headlands
a pebble beach that rattles with every wave
a hidden cove of soft golden sand
a wide, windswept strand where the tide goes out for miles`, sight: `rock pools full of crabs and anemones
the ribs of an old shipwreck half buried in the sand
a row of brightly painted beach huts
a sea arch that sings when the wind blows through it`,
      life: `gulls, oystercatchers and sandpipers
beachcombers, surfers and dog-walkers
seals that haul out on the sandbars
turtles that come ashore to nest on summer nights`, legend: `a mermaid left a comb on the rocks, and it is still there at low tide
pirate gold is buried under the third dune
the sand is made of the bones of an ancient sea-dragon
whatever you lose here, the sea brings back within a year`, warning: `check the tide times before you walk round the point
never swim near the rocks when the flag is red
do not take the shells from the hermit's beach
watch for quicksand where the stream meets the sea`},
    Cliff: {desc: `a wall of white chalk cliffs above a grey sea
a sheer black cliff where the land simply stops
a line of red sandstone cliffs carved into stacks and arches
a towering headland that sailors can see for fifty miles`, sight: `a ruined chapel right on the edge
seabird colonies so loud you can hear them from the village
a stone stair cut into the cliff face
a single crooked tree that leans out over the drop`,
      life: `puffins, gannets and peregrine falcons
wild goats that walk where nobody else dares
climbers, egg-collectors and lighthouse keepers
ravens that have nested here for a thousand years`, legend: `a giant built the cliffs to keep the sea out
a lady in grey walks the edge before storms
smugglers' tunnels run right through the rock
the cliff speaks once a century, and everyone stops to listen`, warning: `stay well back from the edge in the wind
the paths crumble after rain
never climb down after dusk
if you hear singing from the rocks below, walk away`},
    Fjord: {desc: `a long, narrow arm of the sea between towering mountains
a deep green fjord walled by waterfalls
a winding fjord where the cliffs drop straight into dark water
a quiet fjord, still as glass, mirroring the peaks`, sight: `waterfalls that fall a thousand feet into the sea
a turf-roofed farm on a ledge that only a boat can reach
the old longship sheds at the head of the water
the northern lights reflected on the still water`,
      life: `seals, porpoises and white-tailed eagles
fisherfolk, ferry crews and stubborn farmers
salmon running upstream every summer
whales that come in to feed in winter`, legend: `a sea-serpent sleeps at the bottom, curled around the fjord's roots
the first longships were built here by giants
the waterfalls are seven sisters who refused to marry a troll
the fjord was cut by a god's sword in a single stroke`, warning: `the weather changes in minutes
the water is colder than it looks, and deeper
never row out when the mist sits on the water
respect the old farms; their families have long memories`},
    'Coral Reef': {desc: `a bright reef in warm, shallow water
a vast reef that stretches for hundreds of miles
a ring of coral around a turquoise lagoon
a deep reef where the colours fade into blue`, sight: `coral towers like an underwater city
a sunken ship wrapped in coral and sea fans
a cave full of glowing fish
a drop-off where the reef falls into the deep ocean`,
      life: `parrotfish, clownfish and turtles
reef sharks, rays and the occasional octopus
pearl divers and very patient scientists
more colours than any painter has ever managed`, legend: `the reef is the garden of a sea goddess
a mermaid city lies hidden on its far side
the coral grows in the shape of the stories sailors tell
the reef sings at the full moon, and the fish all listen`, warning: `never touch the coral
watch for the currents at the edge of the reef
leave the pearls where they lie
do not dive alone`},
    Wasteland: {desc: `a grey wasteland of ash and broken stone
a cracked, empty plain where nothing grows
badlands of twisted rock and dry riverbeds
a scorched waste that was once a great kingdom`, sight: `the shell of a city half buried in dust
a road that runs straight to the horizon and stops
the bones of something enormous
a single green tree, impossibly alive`,
      life: `vultures, scorpions and very tough lizards
scavengers, nomads and people who want to be left alone
wild dogs that hunt in silent packs
very little, most of the time`, legend: `it was green once, until a war burned it
the dust remembers the names of the dead
a hidden spring lies somewhere at its heart
the last king still rides out across it at night`, warning: `carry water for twice the journey
never travel in the dust storms
do not drink from the coloured pools
trust nobody who seems to be going nowhere`},
    Jungle: {desc: `a steaming jungle of vines and giant trees
a vast green rainforest that nobody has fully mapped
a tangled jungle where the canopy blots out the sun
a wet, roaring jungle full of rivers and waterfalls`, sight: `a stepped temple swallowed by roots
a waterfall that falls into a bottomless green pool
flowers as big as cartwheels
a rope bridge high in the canopy`,
      life: `jaguars, monkeys and parrots
frogs in every colour of the rainbow
hunters, healers and lost explorers
butterflies by the million`, legend: `a lost city of gold lies in its heart
the trees talk to each other at night
the first people were born from a giant flower
whoever drinks from the temple pool will live forever, or never leave`, warning: `never walk alone off the trails
shake out your boots every morning
do not eat anything bright
follow the river and you will find your way out`},
    Pond: {town: true, desc: `a small, quiet pond fringed with reeds
a lily pond in the middle of the village green
a deep, dark pool in the woods
a mossy old mill pond, full of frogs`, sight: `a little wooden jetty, perfect for sitting on
water lilies that open all at once at dawn
an island just big enough for one duck house
a stone in the middle that nobody remembers putting there`,
      life: `ducks, moorhens and very loud frogs
dragonflies, newts and water boatmen
children with fishing nets and grandparents with bread
an enormous old carp that everyone has named`, legend: `a coin thrown in grants a small wish, never a big one
a frog here was once a prince, and still sulks about it
the pond is much deeper than it looks, and nobody has found the bottom
a lady of the pond keeps a key that opens every door in the village`, warning: `do not feed the ducks bread, they have opinions
the ice is never as thick as it looks
keep away from the deep end after dark
leave the old carp alone`},
    Oasis: {desc: `a green oasis of palms in the middle of the desert
a spring-fed pool surrounded by date palms
a hidden oasis in a ring of red rock
a busy oasis where every caravan stops`, sight: `a pool of water so clear it looks like air
the tents of a hundred caravans
an ancient well with steps going down into the cool
gardens of figs and pomegranates`,
      life: `camels, gazelles and desert foxes
traders, travellers and the keepers of the well
birds that fly in from the whole desert
frogs that somehow sing every night`, legend: `the spring was a gift from a djinn who lost a bet
the oasis moves a little every year
a traveller who drinks first at dawn will never be lost
the palms were planted by a queen who crossed the desert alone`, warning: `never foul the water
the keepers of the well must be paid, and thanked
do not leave at noon
not every oasis on the horizon is real`},
    'Mountain Pass': {desc: `a narrow pass between two great peaks
a high, windswept saddle that is snowed in half the year
a winding pass of hairpin bends and sheer drops
the only road over the mountains for a hundred miles`, sight: `a fortress gate that still guards the road
a shrine where travellers leave a stone for luck
the wreck of a carriage that never made it over
a view across three kingdoms from the top`,
      life: `eagles, ibex and marmots
muleteers, monks and border guards
smugglers who know every hidden path
pilgrims, merchants and the occasional army`, legend: `a lost army is frozen under the snow at the top
the pass was opened by a giant who pushed the mountains apart
the monks' dogs can find anyone buried in the snow
the wind at the top carries messages from the other side`, warning: `cross before the first snows
never stop at the top for long
leave a stone at the shrine
listen to the monks when they say turn back`},
    Graveyard: {town: true, desc: `an old churchyard of leaning headstones
a vast cemetery of marble angels and iron gates
a quiet burial ground on a hill above the town
a crowded graveyard where the yews have grown into the walls`, sight: `a family tomb with a door that is always slightly open
an ancient yew older than the church
headstones so old the names have worn away
a stone angel whose face changes with the light`,
      life: `crows, robins and very tame foxes
gravediggers, mourners and the odd historian
owls in the bell tower
wildflowers on graves nobody visits`, legend: `the dead walk on one night a year, and are very polite about it
the angel weeps real tears before a death in the town
a highwayman is buried with his treasure under the yew
the church bell rings by itself for anyone it is fond of`, warning: `never step on a grave
leave before the gates are locked
do not take flowers from any grave
if you hear digging at night, go home`},
    Harbour: {town: true, desc: `a busy harbour full of masts and gulls
a snug little harbour tucked behind a stone breakwater
a great trading port where ships from every nation dock
a sleepy fishing harbour of brightly painted boats`, sight: `a lighthouse at the end of the long stone pier
the fish market at dawn, loud and glittering
warehouses full of spices and silk
the harbourmaster's tower, with its great brass bell`,
      life: `gulls, seals and harbour cats
sailors, dockers and fishwives
merchants from a dozen countries
pickpockets who prey on the careless`, legend: `a ghost ship drops anchor here every hundred years
the harbour wall was built in one night by sea-folk
the old bell rings by itself when a lost ship comes home
a sunken galleon lies right under the moorings`, warning: `pay your harbour fees on time
do not drink with sailors on payday
mind the ropes on the quay
never whistle on the pier`},
    Dock: {town: true, desc: `a long wooden dock stretching into the river
a grimy row of wharves and warehouses
a busy dockyard of cranes and shouting
an old stone quay where the barges tie up`, sight: `great cranes that swing cargo through the air
a dry dock with a half-built ship in it
stacks of crates from far-off lands
the old customs house with its clock that is always five minutes slow`,
      life: `dockers, sailors and shipwrights
gulls, rats and the cats who chase them
smugglers who work the night shift
merchants checking every crate twice`, legend: `a crate arrived once with nothing inside but a key, and nobody has ever claimed it
the dock was built over a sunken village
a drowned sailor still checks the ropes at night
every ship that leaves on a Friday comes back changed`, warning: `keep clear of the cranes
never ask what is in the crates
mind the gaps between the boards
do not linger after the lamps go out`},
    Dungeon: {desc: `a maze of cells and tunnels beneath an old castle
a damp, dark dungeon that goes down further than anyone has dared
a prison of iron doors and dripping stone
an underworld of halls, traps and forgotten vaults`, sight: `a door with seven locks and no keyhole
chains still hanging from the walls
a stair that seems to go down forever
scratches on a cell wall counting a very long time`,
      life: `rats, bats and pale crawling things
short-lived adventurers
a gaoler who has not seen daylight in decades
something that eats torches`, legend: `a mad king is still locked in the deepest cell
the dungeon rearranges itself every full moon
every prisoner who escaped left a map, and none of the maps agree
the treasure of the castle lies at the bottom, under guard`, warning: `bring rope, and more light than you think
never open the door with the seven locks
mark your way back
if the torches go out, stand still`},
    Castle: {town: true, desc: `a grey stone castle on a crag above the town
a fairytale castle of towers and pennants
a grim fortress that has never fallen to a siege
a half-ruined castle still lived in by a proud old family`, sight: `the great hall with its fireplace big enough to stand in
a tower that leans, but has never fallen
a moat full of very old, very large fish
battlements with a view across the whole county`,
      life: `knights, servants and a great many dogs
ravens in the towers and swallows under the eaves
bored guards and a very busy cook
ghosts that only the staff have seen`, legend: `a lady in white walks the battlements before every war
the castle has one more room than anyone can find
the first lord made a pact with the rock itself
there is a tunnel from the cellars to the sea`, warning: `do not wander the east wing at night
bow to the portraits in the long gallery
never ask the lord about the north tower
mind the stairs, they were built for fighting, not for climbing`},
    Bridge: {town: true, desc: `an old stone bridge of many arches
a swaying rope bridge across a deep gorge
a great iron bridge over a busy river
a narrow, humpbacked bridge in the middle of the countryside`, sight: `a toll-house with a very grumpy keeper
a shrine to the saint of travellers at its centre
locks left by lovers on every railing
the stone face carved under the middle arch`,
      life: `pigeons, anglers and street sellers
carts, travellers and the occasional troll
swallows that nest under the arches
buskers, beggars and painters`, legend: `the builder made a deal with the devil to finish it in a night
a troll lives underneath and only charges a riddle
anyone who crosses holding hands will marry within the year
the bridge has never been crossed by an enemy army`, warning: `always pay the toll
never stop in the middle on a windy day
do not look over the edge at the stone face
answer the troll's riddle honestly`},
    Farm: {town: true, desc: `a family farm of green fields and stone barns
a sprawling ranch under a huge sky
a little hill farm with more sheep than sense
an old farmstead of orchards and haystacks`, sight: `a red barn older than anyone in the family
an orchard heavy with apples in autumn
a duck pond with a very bossy goose
fields of sunflowers taller than a person`,
      life: `cows, sheep, hens and a very old dog
the farmer, the farmer's family and several cats
swallows in the barn and owls in the hayloft
seasonal pickers and a lot of very muddy boots`, legend: `the scarecrow in the top field walks on harvest night
the farm has been in the same family for twelve generations
the well never runs dry, not even in the great drought
the old ox could talk, once, and gave very good advice`, warning: `close every gate behind you
never stand behind the horses
the goose is in charge
help with the harvest if you want supper`},
    Camp: {town: true, desc: `a busy camp of tents and campfires by a lake
an army encampment of banners and wagons
a summer camp in the pine woods
a wanderers' camp that moves with the seasons`, sight: `the great campfire where everyone gathers at night
a flagpole flying a very faded flag
canoes pulled up on the shore
the commander's tent, bigger than a house`,
      life: `campers, counsellors and a cook with a whistle
soldiers, horses and camp followers
mosquitoes, owls and the odd curious bear
wanderers, storytellers and musicians`, legend: `a ghost story told at the fire one year came true
the camp has never once been rained out on its last night
someone buried a time capsule here, and nobody can remember where
the lake has a monster, and every camper has seen it`, warning: `never leave food in your tent
be back before the bugle
never go out on the lake alone
keep the fire small`},
    Blacksmith: {town: true, where: `on the busiest street of the market town
at the edge of the village, where the noise bothers nobody
by the crossroads, where every traveller passes
beneath the castle walls`, desc: `a smoky smithy with its doors always open
an old forge where the anvil rings from dawn to dusk
a sooty workshop full of half-finished horseshoes
a famous forge where knights wait weeks for a sword`, sight: `an anvil that has been in use for three hundred years
a wall of tools, each with a name
a sword in a glass case that is never for sale
the great bellows, worked by a very patient horse`,
      life: `the smith, the apprentices and a dog who loves the warmth
farmers waiting for ploughs and knights waiting for blades
crows that steal anything shiny
a cat who sleeps on the warm bricks`, legend: `the fire has never once gone out
the first smith here shod a dragon's horse
a sword made here once cut a curse in two
every blade made here knows its owner`, warning: `keep your fingers away from the anvil
pay before you leave, not after
never touch the sword in the case
ask before you warm your hands`},
    Bookstore: {town: true, where: `down a narrow lane in the old town
on a corner of the market square
at the end of a crooked street by the river
in a building that leans against its neighbours`, desc: `a cosy bookshop crammed from floor to ceiling
a crooked shop of second-hand books and armchairs
a quiet bookshop that smells of paper and tea
a rambling bookshop of tiny rooms and secret staircases`, sight: `a ladder on wheels that runs all the way round
a reading nook by a window full of plants
shelves so high they have their own weather
a locked cabinet of very rare books`,
      life: `readers, browsers and a very old shop cat
students who stay all day and buy one book
an owner who knows roughly where everything is
spiders that are allowed to stay`, legend: `the shop has a room that only appears to people who need it
books reshelve themselves overnight
the shop cat once chose the next mayor
somewhere on the shelves is a book about whoever is reading it`, warning: `never dog-ear the pages
do not wake the cat
if a book falls off the shelf at your feet, buy it
mind the third step, it creaks`},
    Laboratory: {town: true, where: `on the edge of the city behind a high fence
hidden under a hill outside town
at the top of a glass tower in the science district
in a converted warehouse by the river`, desc: `a gleaming research laboratory full of humming machines
a secret lab that does not appear on any map
a cluttered workshop of bubbling flasks and blinking lights
a high-security research facility with very polite guards`, sight: `a sealed door marked do not open
a machine that nobody is quite sure what it does
rows of tanks glowing a soft blue
a whiteboard covered in an equation nobody has finished`,
      life: `scientists, interns and a very tired caretaker
lab mice who are cleverer than they let on
security guards and their coffee machine
government visitors who never give their names`, legend: `an experiment escaped once and lives in the vents
the basement goes down further than the blueprints say
the founder's brain is kept in a jar in the vault
the clocks run a few seconds behind the rest of the world`, warning: `do not press the red button
wear your badge at all times
never eat anything in the fridge
do not feed the specimens`},
    Library: {town: true, where: `at the heart of the old university
on the great square, opposite the cathedral
high on the hill above the city
in the oldest building in town`, desc: `a grand library of marble halls and endless shelves
a quiet old library full of dust and sunlight
an ancient archive of scrolls and chained books
a library so large that nobody has ever read the whole catalogue`, sight: `a spiral staircase climbing through seven floors of books
a reading room under a great glass dome
books chained to the desks so they cannot escape
a map of the world painted across the ceiling`,
      life: `scholars, students and very strict librarians
readers who have been coming for fifty years
bookworms, the real kind, and the cats who keep them in check
ghosts of old librarians who still shush people`, legend: `there is a book here that contains every book
the librarians can find any book in the dark
a secret door behind the history section leads to a hidden library
the library has never lost a book, only misplaced a few for a century or two`, warning: `whisper
never take a book from the locked stacks
return everything on time, or else
do not read aloud from the black-bound books`},
    Lighthouse: {town: true, where: `on a rock beyond the harbour mouth
at the very end of the headland
on a lonely island far out at sea
at the tip of a long, crumbling pier`, desc: `a tall white lighthouse striped in red
an old stone lighthouse battered by the waves
a lonely light on a rock in the sea
a small lighthouse with a keeper's cottage tucked against it`, sight: `the great glass lens that turns all night
a spiral staircase of a hundred and twelve steps
the keeper's logbook going back two hundred years
the view of the whole coast from the gallery`,
      life: `the keeper, the keeper's cat and a great many gulls
seals that sun themselves on the rocks below
puffins in spring and storms in winter
visitors who come for the view and leave for the stairs`, legend: `the light has never once gone out, not even in the great storm
a drowned keeper still climbs the stairs every night
the lamp was lit from a star that fell into the sea
sailors who see a green flash from the light will have a safe voyage`, warning: `never climb the stairs during a storm
do not touch the lens
check the tide before you walk out
sign the keeper's book`},
    'Mage Tower': {town: true, where: `on a lonely hill above the town
at the edge of the old forest
on an island in the middle of a lake
right in the middle of the city, which annoys everyone`, desc: `a tall, crooked tower of dark stone
a slender white tower that seems to touch the clouds
an old wizard's tower with far too many windows
a tower that is much bigger on the inside`, sight: `an observatory at the very top, open to the stars
staircases that go in directions that should not be possible
a library of spellbooks that rustle by themselves
a garden of plants that glow at night`,
      life: `the mage, the apprentices and a very sarcastic familiar
owls, ravens and the occasional summoned thing
anxious visitors seeking advice
books that have been known to bite`, legend: `the tower grows a floor every time a new spell is invented
the first mage is still at the top, and very busy
the tower was built in a single night of thunder
anyone who reaches the top without help may ask one question`, warning: `knock three times and wait
never touch the books
do not count the stairs
if the door opens by itself, you are expected`},
    'Magic School': {town: true, where: `in a valley hidden from ordinary maps
on a cliff above a misty lake
behind the walls of an old castle
in the oldest quarter of the city`, desc: `a rambling school of towers, cloisters and courtyards
an ancient academy of magic with a great many rules
a college of spellcraft famous across the land
a school for grown witches and wizards, most of them sensible`, sight: `a great hall lit by floating candles
lecture rooms where the blackboards write by themselves
a library of books that must be asked politely
the practice yard, scorched in several places`,
      life: `students, professors and a very tired caretaker
familiars of every shape and temper
ghosts who still turn up for lectures
potted plants that should not be fed after dark`, legend: `the school chooses its own students
there is a classroom nobody has ever found
the founder hid a final lesson somewhere in the walls
the clock tower runs on the dreams of sleeping students`, warning: `never go into the forbidden wing
do not borrow a spell without asking
respect the caretaker, who knows everything
never summon anything you cannot send back`},
    'Magic Shop': {town: true, where: `down a lane that is only there some of the time
on the busy high street, between a baker and a tailor
in a crooked old building by the canal
behind a door painted with stars`, desc: `a crowded little shop of charms and curiosities
a dusty emporium of wands, potions and peculiar things
a narrow shop full of jars, candles and things that tick
a tiny shop that seems to have a different window every day`, sight: `shelves of potions that glow in the dark
a stuffed crocodile hanging from the ceiling
a crystal ball that shows the weather tomorrow
a bell that rings before customers arrive`,
      life: `a shopkeeper who is older than they look
witches, wizards and very curious tourists
a raven who gives change
things in jars that are still awake`, legend: `the shop sells exactly what you need, whether you want it or not
the shopkeeper once sold a cursed mirror and spent ten years buying it back
there is a back room that leads to another city
nothing stolen from the shop stays stolen`, warning: `do not touch the jars on the top shelf
read the label, then read it again
all sales are final
never haggle with the raven`},
    School: {town: true, where: `at the top of the hill above the town
on the edge of the village, by the playing fields
in a red-brick building on a busy street
in a grand old house with a long drive`, desc: `a busy college of brick corridors and green playing fields
a small village school with a bell in the roof
an old school with ivy on the walls
a big modern campus full of glass and noise`, sight: `a bell tower that has rung every morning for a century
the great hall with the names of famous old students on the walls
playing fields that turn to mud every winter
a clock in the hall that is always three minutes fast`,
      life: `students, teachers and a very patient caretaker
the much-loved school dog
dinner ladies, cleaners and the head's terrifying secretary
sparrows that eat every dropped crisp`, legend: `a former headmaster still walks the corridors
the school was a palace once, and the king's treasure is under the hall
the old oak in the field grants a wish to anyone who sits under it on the last day of term
the bell rang by itself the night the school burned down, and saved everyone`, warning: `no running in the corridors
never go into the old wing
do not be late for assembly
be kind to the caretaker, who has keys to everything`},
  };
  const lines = s => s.split('\n').map(x => x.trim()).filter(Boolean);
  FORGE.tales.landform = (ctx, key) => {
    const d = S[key] || S.Forest;
    Object.assign(ctx, {desc: lines(d.desc), sight: lines(d.sight), life: lines(d.life), legend: lines(d.legend), warning: lines(d.warning),
      where: d.where ? lines(d.where) : lines(`far to the north\non the edge of the old kingdom\nbeyond the last village\nbetween two rival realms\nat the end of the long road\nnot far from ${FORGE.nameFrom('City', ['Inland', 'Coastal']) || 'the capital'}`)});
    // Shops, schools and towers (town: true) stand somewhere in a town rather than lying far from anywhere.
    return compose(ctx, [
      d.town ? `{lead} is {desc}, {where}
{lead}, {desc}, stands {where}
You will find {name} {where}; it is {desc}` : `{lead} is {desc}, {where}
{lead}, {desc}, lies {where}
Far from anywhere, {name} is {desc}`,
      {p: .7, s: `Its best-known sight is {sight}
Travellers come a long way to see {sight}
Deep inside, you will find {sight}`},
      `It is home to {life}
{life} all make their home there
These days it is home to {life}`,
      `Locals say {legend}
The old stories say {legend}
Ask anyone nearby, and they will tell you {legend}`,
      {p: .7, s: `Travellers are warned: {warning}
If you go, remember: {warning}
The one rule everyone knows: {warning}`}
    ], 2);
  };
})();
