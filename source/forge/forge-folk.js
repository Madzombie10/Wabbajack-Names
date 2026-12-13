// Fable Forge, part 3: people and creatures of fantasy and myth.
(() => {
  const {pick, nameFrom, compose, lines} = FORGE;
  const city = (...keys) => () => nameFrom('City', keys.length ? keys : ['Coastal', 'Inland', 'Elven', 'Dwarven']);
  // role: who they are. home: where from ("of ...", "from ...", or a place, which becomes "who lives ...").
  // look: how they appear, after "{first} is". creature: a beast or spirit rather than a person.
  const FOLK = {
    'Dwarven Names': {role: `a runesmith
a tunnel-warden
a brewer of famous ale
a gem-cutter
a stonemason of the old school
a mining engineer with a short temper`, home: () => pick(['of ', 'from ']) + nameFrom('City', 'Dwarven'),
      look: `broad as a door, with a beard braided in nine places
short, solid and covered in old soot
grey-bearded and sharp-eyed, with hands like shovels`},
    'High Elf': {role: `a loremaster
a court poet
a spellblade of the old guard
a keeper of the starlit library
an ambassador to the human kingdoms
a healer of the high house`, home: () => 'of ' + nameFrom('City', 'Elven'),
      look: `tall and silver-haired, with eyes like winter starlight
graceful and still, as if listening to music no one else can hear
ageless and pale, with an air of great patience`},
    Witch: {role: `a hedge witch
a brewer of love charms
a reader of tea leaves
a keeper of forbidden recipes
a village wise-woman
a weather-witch who sells fair winds to sailors`, home: `in a crooked cottage at the edge of the marsh
above the village apothecary
deep in the bramble woods
in a house with chicken feet, or so the children say`,
      look: `sharp-nosed and quick-eyed, with herbs drying in their hair
young-looking, but with very old eyes
small and round, with pockets full of seeds and bones`},
    Orc: {role: `a war-chanter
a pit fighter
a beast-tamer
a shaman of the old blood
a clan smith
a scout who has never been caught`, home: () => 'of ' + nameFrom('City', 'Orcish'),
      look: `huge and scarred, with tusks capped in iron
lean and green-grey, with a warrior's braids
broad-shouldered and gap-toothed, with a surprisingly gentle voice`},
    Ent: {creature: true, role: `an ancient tree-shepherd
a keeper of the old grove
the oldest walking tree in the forest
a slow, wise guardian of the deep wood`, home: `in the oldest part of the forest
beside the forest's heart-spring
among the giant oaks at the edge of the world`,
      look: `tall as a tower, with bark like old armour
mossy and grey, with eyes like knots of amber
gnarled and slow, with birds nesting in its branches`},
    Lizardmen: {role: `a swamp hunter
a temple-keeper
a reed-boat trader
a scaled warrior of the old empire
a poison-brewer`, home: `of the drowned temples
from the steaming mangroves
in a stilt village above the swamp`,
      look: `green-scaled and golden-eyed, with a crest that flushes red in anger
long and lean, with scales the colour of wet stone
heavy-tailed and patient, like a crocodile on a riverbank`},
    Werewolf: {role: `a woodcutter with a secret
a village blacksmith
a wandering hunter
a schoolteacher who never works on full-moon nights
a shepherd with a remarkably safe flock`, home: `in a cabin deep in the pines
at the edge of a moorland village
in a farmhouse with very strong doors`,
      look: `rangy and restless, with eyes that catch the light
broad, shaggy-haired and always hungry
quiet and watchful, with a scar shaped like a bite`},
    Vampire: {role: `an ancient noble
a reclusive count
a patron of the opera
a collector of rare wines
a night-shift doctor at the city hospital
a dealer in antiques who remembers when they were new`, home: `in a crumbling castle above the pass
in a townhouse whose shutters never open
beneath the old cathedral
in the oldest street of {city}`,
      look: `pale and elegant, with eyes the colour of old wine
beautiful in a cold, unsettling way
dressed in the fashions of three centuries ago`},
    Dhampir: {role: `a vampire hunter
a wanderer between two worlds
a bounty hunter who only works at night
a scholar of the undead`, home: `who never stays long in one town
raised in a mountain monastery
from a village that still will not speak of them`,
      look: `pale, with one grey eye and one red
lean and tired, with a crossbow always within reach
striking and solemn, with a scar across the throat`},
    Goblin: {role: `a tinkerer
a scrap-merchant
a trap-maker
a fireworks enthusiast
a fixer of things that should not be fixed`, home: `in the warrens under the old mine
in a junkyard at the edge of town
under the bridge, where the rent is cheap`,
      look: `small, green and grinning, with ears like sails
knobbly and quick, with goggles pushed up on the forehead
tiny, sharp-toothed and covered in soot`},
    Angel: {role: `a guardian angel
a herald of the high choir
a fallen watcher
a messenger who is always slightly late
a keeper of the gates of morning`, home: `of the Silver Heaven
of the seventh sphere
who walks among mortals in disguise`,
      look: `tall and golden, with wings like folded sunlight
plain-looking, until the light catches them just right
serene and terrible, with eyes like stars`},
    Demon: {role: `a lesser fiend
a duke of the burning pit
a whisperer of bargains
a demon of small, petty grudges
a fiend who has grown rather fond of mortals`, home: `of the Ninth Pit
from the Sulphur Depths
bound to an old cellar in {city}`,
      look: `horned and smoking, with a grin full of needles
charming and well-dressed, with a faint smell of sulphur
huge and red, with eyes like coals`},
    Elf: {role: `a woodland scout
a healer of beasts
a bowyer
a wandering minstrel
a ranger of the border woods
a beekeeper with strong opinions about honey`, home: () => 'from the woods around ' + nameFrom('City', 'Elven'),
      look: `slim and quick, with hair the colour of autumn leaves
sun-browned and freckled, always half-smiling
light-footed and green-eyed, with a bow across the back`},
    Dragon: {creature: true, role: `an ancient wyrm
a young drake
a hoard-keeper
a dragon who collects books instead of gold
a retired terror of the northern skies`, home: `in a cavern beneath a smoking mountain
on an island no ship dares approach
in the ruins of a fallen city
above the clouds, on a peak no one has climbed`,
      look: `vast and copper-scaled, with eyes like molten gold
long and black, with smoke curling from every scale
sleek and silver-blue, and much larger than it first appears`},
    Wizard: {role: `an archmage
a hedge wizard
a scholar of forgotten spells
an astrologer
a wizard who mostly does weddings
a retired battle-mage`, home: `in a crooked tower on the moor
in rooms above the old library
at the edge of the known world
in a cottage full of cats and smoke`,
      look: `long-bearded and absent-minded, with a hat full of pockets
sharp-eyed and ink-stained, in robes covered in burn marks
young, impatient and much cleverer than they let on`},
    Fishfolk: {role: `a pearl-diver
a reef-shaman
a tide-singer
a trader of sea-glass and stories
a keeper of the deep lighthouse`, home: `of the coral villages
from the sunken shallows
in a kelp forest off the northern coast`,
      look: `blue-green and shimmering, with fins along the arms
round-eyed and gill-necked, always slightly damp
silvery and graceful, with webbed hands and a wide smile`},
    Gnoll: {role: `a pack hunter
a bone-shaman
a scavenger-king
a tracker who can follow anything`, home: `of the dry savanna
from the bone-strewn hills
in a camp of hide tents by the dry river`,
      look: `tall, spotted and laughing
lean and hunched, with a mane of bristling fur
huge-jawed and sharp-eared, always sniffing the air`},
    Amazonian: {role: `a warrior of the Amazon queens
a horse-archer who has never missed at a gallop
a captain of the queen's guard
a hunter who tracks lions for sport
a scout who rides the far borders alone`, home: `from the banks of the Thermodon
from the island of the warrior queens
on the wide grass plains by the Black Sea
of the queen's own city`,
      look: `tall and sun-browned, with a bow across her back
broad-shouldered and scarred, with a crescent shield
quick and watchful, with her hair bound in a warrior's braid`},
    Barbarian: {role: `a barbarian chieftain
a berserker who fights without armour
a wandering sellsword from the frozen north
a raider turned reluctant hero
a champion of the clan who has never lost a wrestling match`, home: `from the frozen wastes beyond the mountains
of the Wolf clan
in a longhall at the edge of the world
from the tribes of the high steppe`,
      look: `huge and fur-clad, with an axe bigger than most people
scarred, tattooed and grinning
wild-haired and broad as a door, with a laugh like a rockslide`},
    'Dark Elf': {role: `a spy of the underground courts
a shadow-mage of a noble house
an exile who came up to the surface and stayed
a blade-dancer of the deep cities
a mushroom-farmer, which surprises everyone`, home: `from the glittering caverns beneath the mountains
of a noble house in the deep city
in a city lit by glowing fungi
from the lightless roads far below`,
      look: `slender and dark-skinned, with silver-white hair
tall and pale-eyed, squinting at the sun
graceful and still, with a smile that never reaches the eyes`},
    Ghoul: {creature: true, role: `a ghoul
a graveyard ghoul who keeps very odd hours
a ghoul who haunts the crossroads
an old ghoul who is mostly interested in conversation`, home: `in the old crypts beneath the churchyard
among the tombs on the hill
at the edge of the desert, by the ruined caravanserai`,
      look: `grey and gaunt, with long fingers and very good night vision
hunched and grinning, smelling faintly of earth
pale as candle wax, with eyes that shine in the dark`},
    Gorgon: {creature: true, role: `a gorgon
a gorgon who guards a forgotten temple
a gorgon who collects statues, so to speak
a lonely gorgon who only wants a quiet life`, home: `on a rocky island at the edge of the world
in a temple garden full of very lifelike statues
in a cave by the sea where no ship stops twice`,
      look: `crowned with hissing serpents, with a gaze best not met
bronze-scaled and golden-winged, their snakes always restless
beautiful and terrible, wearing a veil for everyone's sake`},
    Lamia: {creature: true, role: `a lamia
a serpent-queen of the desert ruins
a lamia who sings travellers off the road
a lamia who runs a very exclusive oasis`, home: `in the ruins of an old desert city
among the reeds of a hidden oasis
in a palace of sand and silk`,
      look: `human above and a great golden serpent below
coiled and jewelled, with eyes like a cat's
graceful and dangerous, scales shimmering green and gold`},
    Nephilim: {role: `a giant descended from the Watchers
a gentle giant who builds walls for the villages
a fallen angel's child who is trying to be good
a warrior taller than any door
a scholar of the old heavenly script`, home: `from the high mountains where the Watchers came down
of the old giant-kin
in a stone hall built for someone twice the size of anyone else
from the cedar forests of the east`,
      look: `enormous and gentle, with a faint light in their eyes
towering and golden-skinned, with the ghost of wings on their shoulders
tall as two people, with a voice like distant thunder`},
    Unicorn: {creature: true, role: `a unicorn
the last white unicorn of the north
a unicorn with a famously bad temper
a guardian of the enchanted spring`, home: `of the enchanted glade
who is seen only at dawn
in a valley where no one grows old`,
      look: `white as fresh snow, with a horn like spun pearl
silver-grey and shy, with a horn of twisted gold
proud and wild-eyed, with a mane like moonlight`},
    Devil: {role: `a dealmaker of the infernal courts
a collector of souls
an advocate of the pit
a devil who keeps very neat accounts
a smooth-talking salesman of the inferno`, home: `who keeps an office at every crossroads
of the Brass Gallows
who visits {city} on the first night of every month`,
      look: `impeccably dressed, with a smile that never reaches the eyes
red-skinned and horned, with a gold pen behind one ear
ordinary-looking, apart from the shadow, which has horns`},
    Fae: {role: `a courtier of the twilight court
a mischief-maker
a keeper of a fairy ring
a changeling who never quite fitted in
a bargainer of the hollow hills`, home: `in the hedges between worlds
beneath a hollow hill
in a mushroom ring at the bottom of the garden`,
      look: `small and bright-winged, with eyes like dewdrops
tall, beautiful and slightly wrong, like a dream remembered
quick and laughing, with flowers growing in their hair`},
    Wraith: {role: `a restless spirit
a hollow king of old
a grey wanderer of the barrows
a ghost who has forgotten why it stays`, home: `on the barrow moors
in the ruins of its old castle
in the fog over the marshes`,
      look: `grey and half-seen, like smoke in the shape of a person
tall and crowned, with nothing beneath the crown
cold and pale, its edges blurring in the moonlight`},
    'Incubus and Succubus': {role: `a dream-walker
a charming stranger
a whisperer of desires
a creature of velvet and smoke
a guest who always stays one night too long`, home: `who visits in dreams
of the velvet court
in a house in {city} where the lamps are always low`,
      look: `impossibly beautiful, in a way no one can quite describe
dark-eyed and soft-voiced, with a scent of roses
different to everyone who sees them`},
    // ("a living spirit of the forge": the old "a spirit of living {t.noun}" read "a spirit of living the forge".)
    Elemental: {creature: true, role: `a living spirit of {t.noun}
an elemental
a guardian spirit born in {t.origin}
a wild and ancient force`, home: `bound to the place where it was born
summoned long ago and never sent home
deep in the earth where the old forces sleep`,
      look: `a shifting shape of {t.noun}, roughly the size of a horse
tall and flickering, made of nothing but {t.noun}
small and bright, like a living lantern`},
    Gargoyle: {creature: true, role: `a cathedral guardian
a watcher of rooftops
a stone sentinel who wakes at dusk
a gargoyle with a weakness for pigeons`, home: `on the highest spire of the old cathedral
on the roof of the town hall in {city}
above the gates of {city}`,
      look: `grey and winged, with a face only a mother could love
squat and grinning, with lichen in its ears
huge-winged and stony, always on the lookout`},
    Giant: {role: `a mountain giant
a shepherd of storm clouds
a builder of ancient walls
a gentle giant who keeps a vegetable garden
a hill giant with a fondness for riddles`, home: `in the high passes
beyond the northern peaks
in a castle in the clouds`,
      look: `tall as a pine, with a beard full of birds' nests
craggy-faced and slow-speaking, with hands like boulders
enormous and friendly, with a laugh like a landslide`},
    Wyvern: {creature: true, role: `a wild wyvern of the high cliffs
a wyvern that raids the shepherds' flocks
a wyvern tamed, more or less, by a mountain clan
the matriarch of a wyvern roost
a lone wyvern that follows the storms`, home: `on a sea cliff white with old bones
in a crag above the mountain pass
among the ruins of a fallen watchtower
on a spire of rock above the clouds`,
      look: `lean and grey, with a barbed tail that drips venom
leathery-winged and bronze-green, with eyes like a hawk's
smaller than a dragon and twice as bad-tempered
scarred and storm-dark, with a crest of ragged spines`},
    Harpy: {role: `a storm-harpy
a harpy who carries messages for the gods
a cliff-harpy who steals shiny things
a harpy who sings the storms in`, home: `on a crag above the storm-sea
in an eyrie of driftwood and bones
where the sea-cliffs meet the clouds`,
      look: `sharp-taloned and storm-grey, with wings like a squall
wild-haired and bright-eyed, with feathers of rust and gold
lean and fierce, with a scream that carries for miles`},
    Wolfkin: {role: `a pack scout
a wolfkin ranger of the borderlands
a wolfkin smith
a tracker who never loses a trail
a wolfkin who left the pack`, home: `from a forest village where the pack hunts together
of the high northern woods
from a mountain clan that howls at every full moon`,
      look: `grey-eared and amber-eyed, with a bushy tail that gives away every mood
lean and watchful, with silver in their fur
broad-shouldered and shaggy, with a wolf's grin`},
    Catkin: {role: `a catkin thief with a heart of gold
a catkin dancer
a catkin scholar who naps in the library
a shopkeeper who knows every rumour
a catkin sailor who hates getting wet`, home: `from a hill town of crooked rooftops
of the warm southern ports
from a temple where cats have always been sacred`,
      look: `sleek and quick, with ears that swivel at every sound
soft-furred and green-eyed, with a tail that curls when pleased
small and graceful, always landing on their feet`},
    Bunnykin: {role: `a bunnykin gardener
a warren scout
a bunnykin baker
a courier who is never late
a bunnykin who dreams of the city`, home: `from a warren under the clover meadows
of the rolling hill country
from a village of round doors and carrot fields`,
      look: `long-eared and twitchy-nosed, always alert
soft and quick, with a white tuft of a tail
small and bright-eyed, ready to run`},
    Merfolk: {role: `a merfolk pearl-diver
a singer of the coral court
a guard of the sunken gate
a merfolk healer who knows every sea-herb
a merfolk scholar of the drowned libraries`, home: `from a coral city beneath the waves
of the kelp forests off the western coast
from a sunken palace lit by glowing fish`,
      look: `silver-tailed and sea-eyed, with hair full of shells
scaled in deep blue and green, with fins like silk
graceful in the water and awkward on land, with a voice like the tide`},
    Ogre: {role: `an ogre cook
a bridge-keeper ogre
an ogre who keeps sheep
a village ogre who is better than his reputation
an ogre champion of the fighting pits`, home: `from a cave full of bones and cooking pots
in a hut at the edge of the swamp
of the hills where the villagers lock their doors`,
      look: `huge and warty, with a belly like a barrel
lumbering and grinning, with tusks and a soft voice
green-grey and enormous, carrying a club made of a whole tree`},
    Troll: {role: `a bridge troll
a cave troll
a troll who collects riddles
a mountain troll who guards the pass
a troll who is trying to be good`, home: `under the old stone bridge
in a mountain hall where the sun never reaches
from the mossy hills of the north`,
      look: `mossy and craggy, like a boulder that stood up
long-nosed and lumpy, with lichen in its beard
great and grey, stiff and slow until night falls`},
    Griffin: {creature: true, role: `a griffin
a royal griffin of the king's eyrie
a griffin who guards a treasury
a wild griffin of the mountain winds`, home: `on a peak above the clouds
in a nest lined with stolen gold
above the gates of the old capital`,
      look: `golden-feathered in front and tawny-furred behind, with an eagle's glare
huge and proud, with wings like sails
scarred from a hundred fights, and very good at holding a grudge`},
    Chimera: {creature: true, role: `a chimera
a three-headed horror of the burning hills
a chimera made by a mad wizard
a chimera that guards a volcano`, home: `in a smoking cave in the red hills
among the ruins of a sorcerer's tower
near a crater that still breathes fire`,
      look: `a lion with a goat's head on its back and a serpent for a tail
three heads, three tempers and one very short fuse
scorched and smoking, with three voices that never agree`},
    Hydra: {creature: true, role: `a hydra
a many-headed marsh serpent
the hydra of the poisoned fen
a hydra that has never lost a head for long`, home: `in a swamp where nothing else will live
in a flooded ruin full of bones
beneath the black water of the marsh`,
      look: `nine heads on long swaying necks, each one hungry
scaled in moss-green, with breath like a rotten pond
vast and coiling, growing two heads for every one lost`},
    Basilisk: {creature: true, role: `a basilisk
the king of serpents
a basilisk sleeping beneath the city
a crowned serpent that guards a forbidden library`, home: `in a dry well under the old palace
in a sealed vault that nobody remembers sealing
in the desert where nothing grows`,
      look: `small and crowned, with eyes that turn living things to stone
long and pale, with a crest like a king's crown
slithering and silent, leaving withered grass behind it`},
    'Hell Hound': {creature: true, role: `a hell hound
the guardian of the gates of the dead
a black dog of the crossroads
a hound that hunts lost souls`, home: `at the gate of the underworld
at a crossroads where nobody should walk at night
on the moor above the old churchyard`,
      look: `black as soot, with eyes like burning coals
huge and smoking, with three heads that never sleep at once
lean and silent, its paw prints scorched into the ground`},
    Manticore: {creature: true, role: `a manticore
the terror of the caravans
a manticore that speaks in riddles
a desert manticore with a taste for travellers`, home: `in the red desert beyond the last well
in a cave of bones above the trade road
among the ruins of a sand-buried city`,
      look: `a red lion with a human face and three rows of teeth
lion-bodied and bat-winged, with a tail of poisoned spines
golden and smiling, which is the most frightening part`},
    Pegasus: {creature: true, role: `a pegasus
a winged steed of the heroes
a pegasus who carries the thunder
a wild pegasus of the cloud plains`, home: `on a mountain where the Muses' spring flows
above the clouds, where only birds can follow
in a hidden meadow on the highest peak`,
      look: `white and shining, with wings like a swan's
dapple-grey and swift, with a mane like a storm cloud
proud and gentle, letting only the worthy ride`},
  };
  const MYTH = {
    'Sea Serpent': {creature: true, role: `a sea serpent
the world-serpent of the north
a sea serpent who follows the fishing boats
the serpent of the deep strait`, home: `beneath the grey northern waters
in a sea cave beneath the cliffs
where the ocean is deepest and coldest`,
      look: `endless and coiling, its back like a line of islands
silver-scaled and long as a fleet
green and barnacled, with eyes that glow beneath the waves`},
    Leviathan: {creature: true, role: `a leviathan
the oldest thing in the ocean
a leviathan that sleeps beneath a continent
the great beast of the deep`, home: `in the abyss where no light reaches
beneath the edge of the world
in the sea before the sea began`,
      look: `larger than any island, its scales like shields
vast and slow, its breath a whirlpool
ancient and dark, its back mistaken for land by sailors`},
    'Giant Squid': {creature: true, role: `a giant squid
a hunter of the midnight sea
a giant squid that wrestles whales
a squid sailors swear is a kraken`, home: `in the dark water a mile below the waves
in a trench full of whale bones
where the ocean turns black and cold`,
      look: `ten-armed and lantern-eyed, longer than a ship
red and white, flickering colours as it hunts
ghostly pale, with eyes the size of dinner plates`},
    Wendigo: {creature: true, role: `a wendigo
a spirit of starving winter
a wendigo that walks the frozen lakes
a hunger that was once a person`, home: `in the deep winter woods
on the frozen shore where the wind never stops
far beyond the last trapper's cabin`,
      look: `gaunt and frost-white, impossibly tall
hollow-eyed and antlered, its ribs showing through grey skin
a shape in the snow that is always just behind you`},
    Yokai: {creature: true, role: `a yokai of the old tales
a mischievous spirit
a spirit who keeps old grudges
a shape-changer
a spirit who is kinder than its stories`, home: `in a mountain shrine where the cedars grow tall
in an abandoned house at the edge of the town
beneath the old stone bridge outside the castle town`,
      look: `small and strange, with a face that changes in lantern-light
half-seen at the edge of a lantern's glow
exactly as the old scrolls paint it, and somehow worse`},
    'Chinese Creature': {creature: true, role: `a spirit beast from the old classics
a guardian of the emperor's palace
a creature of good omen
a wild spirit of the mountains`, home: `on the slopes of the holy mountain
in the gardens of the jade palace
beside a river that flows from the stars`,
      look: `shining and many-coloured, exactly as the old paintings show
fierce and proud, with eyes like polished jade
strange beyond describing, which is why the scrolls disagree`},
    'Folklore Creature': {creature: true, role: `a creature of old folk tales
a water-horse
a forest spirit
a guardian of the crossroads
a trickster from a grandmother's stories`, home: `at the edge of the village
in the river under the old bridge
deep in the forest where the paths change`,
      look: `strange and half-seen, different in every story
like a person until you look at its feet
wet-maned and wild-eyed, dripping with river weed`},
    God: {role: `a god of the harvest
a god of storms and oaths
a goddess of the hearth
a god of forgotten roads
a god of small luck and lost keys
a goddess of the turning seasons`, home: `who dwells above the clouds
whose temples line the old coast road
who walks the earth in disguise each spring`,
      look: `tall and shining, with a voice like distant bells
different in every temple, and in every one of them kind
crowned with {t.noun}, and terrible when angry`},
    Demigod: {role: `a demigod hero
a half-divine wanderer
the child of a god and a fisherman
a hero who would rather be a farmer`, home: `raised by mortals on a quiet island
who never quite belonged to either world
from a village that still does not know what they are`,
      look: `strong and golden-skinned, with a godlike glow they cannot switch off
ordinary-looking, except for eyes that shine in the dark
tall and restless, with a family resemblance to the statues in the temple`},
    Siren: {role: `a siren
a sea-singer
a singer of the rocks
a siren who has given up on sailors`, home: `on a black rock in the strait
in the mists beyond the harbour
in a sea cave full of drowned treasure`,
      look: `beautiful and sea-eyed, with hair full of shells
half-hidden in sea mist, with a voice that seems to come from everywhere
pale and wild, wrapped in kelp and pearls`},
    Kitsune: {creature: true, role: `a nine-tailed fox spirit
a trickster fox
a fox spirit who keeps a tea house
a guardian fox of the rice fields`, home: `who guards a mountain shrine
who lives as a human in the city
in a bamboo forest where the paths keep moving`,
      look: `a red fox with {tailCount} tails, and very knowing eyes
human-looking, apart from the tails that show in their shadow
small and white, with a single tail tipped in gold`},
    Djinn: {role: `a djinn
a spirit of smokeless fire
a djinn who grants wishes very literally
a djinn who would like a holiday`, home: `bound to a brass lamp
of the deep desert
in a palace of smoke beyond the dunes`,
      look: `tall and blue, wreathed in smoke and gold
a swirl of flame in the shape of a person
handsome and laughing, with eyes like hot embers`},
    Phoenix: {creature: true, role: `a phoenix
a firebird
a phoenix on its ninth life
the guardian bird of a desert temple`, home: `who nests at the top of the world
in a cedar tree in the heart of the desert
who is reborn every five hundred years`,
      look: `blazing red and gold, with a tail like a comet
small and grey, between fires, waiting
huge and shining, too bright to look at for long`},
    Kraken: {creature: true, role: `a kraken
a terror of the deep
the oldest creature in the sea
a kraken who mostly wants to be left alone`, home: `who sleeps beneath the shipping lanes
in the deepest trench of the ocean
beneath an island that is not an island`,
      look: `vast and many-armed, with eyes like lighthouses
dark red and enormous, with suckers the size of shields
so large that sailors have mistaken it for land`},
    Banshee: {role: `a banshee
a keening spirit
a grey lady of the old family
a banshee with a soft spot for the youngest child`, home: `bound to an old family
on the hill above the churchyard
in the ruins of the family's first house`,
      look: `grey-cloaked and long-haired, with eyes red from weeping
pale and silver-voiced, barely there in daylight
a small, sad figure combing her hair by the river`},
    Dryad: {role: `a dryad
an oak-spirit
a guardian of the sacred grove
a willow-spirit who loves gossip`, home: `bound to the great oak in the clearing
of the singing birch wood
in the last wild orchard in the valley`,
      look: `green-skinned and leafy-haired, with bark-brown eyes
slender and swaying, like a young tree in the wind
crowned with blossom in spring and bare twigs in winter`},
    'Greek-Inspired': {role: `a hero of the old wars
a priestess of the oracle
a sculptor
a sailor home from far seas
a wrestler of great fame
a philosopher who argues with everyone`, home: `of the island city
from the foothills of the holy mountain
from a fishing village by the wine-dark sea`,
      look: `sun-browned and curly-haired, in a sea-faded tunic
tall and broad-shouldered, with an olive crown
lean and sharp-eyed, always carrying a scroll`},
    'Norse-Inspired': {role: `a skald
a shipwright
a raider turned farmer
a shieldbearer
a rune-reader
a sailor who has seen the edge of the world`, home: `of the northern fjords
from a longhouse by the frozen sea
from an island where the winters never end`,
      look: `tall and fair-bearded, with arms covered in rune tattoos
weather-beaten and broad, with braids full of silver rings
red-haired and loud, with a laugh that shakes the rafters`},
    'Arthurian Legend': {role: `a knight of the round table
a squire with great ambitions
a court enchanter
a lady of the lake
a hermit who knows the way to the grail
a knight errant in rusty armour`, home: `of the high court
from the misty isle across the lake
from a castle no map shows`,
      look: `tall and noble, in armour polished like a mirror
young and eager, in a cloak too big for them
grey-haired and gentle, with a sword that has seen too much`},
    Centaur: {role: `a centaur archer
a star-reader of the herd
a healer of the forest tribes
a centaur scholar`, home: `of the wide plains
from the forest edge
of a herd that runs with the wind`,
      look: `chestnut-coated and broad-chested, with a great bow on the back
dappled grey and grave, with braided hair and beard
swift and wild-maned, with hooves that never stumble`},
    Minotaur: {role: `a minotaur
a keeper of the labyrinth
a minotaur who has never once been lost
a gentle minotaur gardener`, home: `who prowls the endless halls beneath the palace
in a stone maze on the island
in a farmhouse at the centre of a hedge maze`,
      look: `huge and bull-headed, with horns capped in bronze
dark and shaggy, with gentle, tired eyes
tall as a doorway and twice as wide`},
    Cyclops: {role: `a cyclops smith
a one-eyed shepherd
a cyclops who builds walls for the gods
a cyclops potter`, home: `of the volcanic isles
in a cave above the sea
at the great forge beneath the mountain`,
      look: `enormous and one-eyed, with a smith's leather apron
broad and woolly-bearded, with a single great grey eye
huge and careful, with a single eye that misses nothing`},
    Naga: {role: `a naga guardian
a serpent sage
a naga queen
a keeper of sacred pools`, home: `of the sunken temple
beneath the lotus lake
in the jungle ruins by the river`,
      look: `half-serpent and gold-scaled, with a jewelled hood
graceful and coiling, with eyes like emeralds
long and slow, with a voice like water over stones`},
    'Eastern Dragon': {creature: true, role: `a celestial dragon
a river dragon
a pearl-keeper of the clouds
a dragon of the summer rains`, home: `who brings the rain to the eastern valleys
who sleeps beneath the jade mountain
in a palace at the bottom of the river`,
      look: `long and serpentine, with scales like jade and a beard of silver
cloud-white and whiskered, with a pearl held in one claw
deep blue and wingless, flowing through the sky like water`},
    Viking: {role: `a sea-raider turned trader
a shipwright who builds the fastest longships in the north
a farmer who goes raiding every summer
a skald who sings of other people's battles
a jarl's steersman
a trader who has sailed as far as the silver markets of the east
a blacksmith famous for pattern-welded swords
a lawspeaker who knows every law by heart`, home: `from a longhouse at the head of a fjord
of a farmstead where the mountains meet the sea
from an island of fishermen and storms
from the market town by the river mouth`,
      look: `broad and weathered, with a braided beard and silver arm-rings
tall and lean, in a cloak pinned with a bronze brooch
red-cheeked and loud, with salt in their hair
grey-eyed and quiet, with a tattooed forearm and a sea-chest full of stories`},
    Shieldmaiden: {role: `a shieldmaiden who has stood in a dozen shield walls
a shieldmaiden turned jarl's champion
a shieldmaiden who leads her own crew
a shieldmaiden sworn to guard the king's hall
a shieldmaiden famous for her spear
a shieldmaiden who sailed west and came back with a ship of her own`, home: `from a farmstead high above the fjord
of a hall where the women train with the men
from a coastal village that has never been raided twice
from the snowy uplands, where even the children can sail`,
      look: `tall and fierce, with braided hair and a painted linden shield
broad-shouldered and scarred, with a grin that makes raiders think twice
calm and sharp-eyed, with a spear that never leaves her side
weather-worn, with silver rings braided into her hair`},
    Superhero: {role: `a hero who patrols the city rooftops every night
a hero who can fly faster than sound
a former firefighter who can no longer be burned
a scientist who gained the power to bend light
a hero who can talk to machines
a hero who can stop time for three seconds
a retired hero called back for one last job
a hero who works a day job at the library`, home: `from the harbour district
of the old city
from a quiet suburb nobody would suspect
who lives in a lighthouse turned secret base`,
      look: `tall and caped, in midnight blue with a silver emblem
masked and quick, in a suit that shifts colour as they move
broad-shouldered and smiling, with a glowing emblem on the chest
small and unassuming, until the goggles go on`},
    Villain: {role: `a mastermind who wants to buy the moon
a villain who controls the weather and hates picnics
a disgraced scientist with a grudge against the city
a thief who steals only famous clocks
a villain who can turn shadows solid
a former hero who switched sides
a crime boss with a fondness for opera
a schemer whose plans always need just one more piece`, home: `from a fortress beneath the harbour
of a skyscraper with no windows
who lives in an abandoned observatory
from an island that is not on any map`,
      look: `tall and elegant, in a long coat and a porcelain mask
gaunt and grinning, with static crackling at their fingertips
immaculately dressed, with one mechanical eye
cloaked in grey smoke that never quite clears`},
    Valkyrie: {role: `a valkyrie who chooses the slain
a shield-maiden of Odin's hall
a valkyrie who rides the storm clouds
a valkyrie who has stopped choosing, and started questioning`, home: `from Valhalla
of the halls of Asgard
in a mountain hall ringed with fire`,
      look: `armoured in grey mail, with a spear that glitters like ice
tall and pale, riding a winged horse
helmeted and calm, with eyes that measure everyone's courage`},
    'Loch Monster': {creature: true, role: `a loch monster
a shy water-beast that the locals are oddly fond of
a kelpie, a water-horse of the Highlands
an enormous creature that surfaces once a decade`, home: `in the peat-dark water of a Highland loch
beneath the ruined castle on the shore
in the deepest part of the loch, where the cold never lifts`,
      look: `long-necked and humped, the colour of wet slate
like a great black horse with weed in its mane
mostly unseen, apart from a ripple and a very large shadow`},
    Wuxia: {role: `a wandering swordsman of the rivers and lakes
a martial artist famed for the Iron Palm
a righter of wrongs who never stays in one town long
the head of a famous martial arts school
a retired hero running a teahouse, mostly`, home: `from the mountain schools of the south
of the river and lake world
in a teahouse by the crossroads
from a monastery high in the mist`,
      look: `lean and quiet, with a sword wrapped in plain cloth
dressed in travel-worn robes, light on their feet
calm and unhurried, with the stillness of a master`},
    Xianxia: {role: `a cultivator seeking immortality
an elder of a mountain sect
a sword-immortal who rides a flying blade
a young genius of the outer sect
an alchemist who refines pills of immortality`, home: `from a sect above the clouds
of the Azure Cloud Peak
in a cave-dwelling high on a sacred mountain
from a hidden valley where the qi runs thick`,
      look: `serene and ageless, in robes the colour of mist
graceful and cold, with qi shimmering around them
quiet and bright-eyed, with a jade pendant at the waist`},
    'Medieval Knight': {role: `a knight sworn to the king
a knight errant who wanders from tourney to tourney
a knight who guards the mountain pass
a knight of the queen's household
a knight famous for never losing a joust
a knight who gave up their lands to guard a hospital for pilgrims
a landless knight in search of a lord to serve`, home: `from a small castle above the river
of an old family with more honour than money
from the border marches
from a manor famous for its apple orchards`,
      look: `tall and grave, in battered mail and a faded surcoat
broad and cheerful, with a lance-scarred shield
lean and watchful, with a sword older than they are
silver-haired and straight-backed, still the first into the lists`},
    'Eldritch Being': {creature: true, role: `a thing that dreams beneath the sea
an elder being from beyond the stars
a god that was old when the stars were young
a hunger that wears a borrowed shape
a presence that lives between the seconds
a sleeper whose dreams leak into the waking world`, home: `beneath a drowned city
beyond the last star
in the spaces between dreams
at the bottom of a well that has no bottom`,
      look: `vast and shifting, with too many eyes and too few shadows
a shape that is hard to look at directly
like a cathedral made of tentacles and starlight
coiled, patient and impossibly old`}
  };

  const P = {
    deed: `outwitted a dragon in a riddle contest
walked from one end of the land to the other without saying a word
saved a village from a terrible {flood|fire|winter|sickness|beast}
won a fortune at cards and lost it the same night
talked an angry mob into going home
carried a wounded stranger for three days through the snow
broke into the treasury of {city}, only to leave a thank-you note
beat the champion of {city} in a contest no one else would enter
stopped a war with a single well-timed joke
found the lost heir of {city}, and then lost them again
spent a year as the guest of a giant
sailed off the edge of the map and came back with a strange tan
got themselves banished from {city} for reasons nobody will explain
rescued a cat from a burning tower, and the cat turned out to be a prince
taught a troll to read
outran a pack of wolves on the winter road
won a duel without drawing a blade
built a bridge across the river in a single night
broke a curse entirely by accident
held a castle gate alone until help arrived`,
    beastDeed: `sank a fleet that came looking for it
guarded the same mountain pass for a thousand years
fooled an entire army into thinking it was a hill
saved a drowning child, and has never explained why
let a lost traveller sleep beside it through a whole winter
fought another of its kind for three days and three nights
outlived every other of its kind in the south
taught the first people how to {make fire|find water|read the stars}
slept through an entire war
granted a single wish to a shepherd boy
broke out of a king's castle, which is now a ruin
turned up at a royal wedding, uninvited, and left a gift`,
    want: `find the one who wronged them
see the sea just once
be left alone, at last
make amends for an old mistake
find a home worth staying in
learn the true names of the stars
win back a lost family heirloom
outlive an old rival, purely out of spite
open a little shop and never have an adventure again
be remembered in a song
find out what lies beyond the edge of the map
earn the forgiveness of an old friend
pay off a very old debt
break the curse on their family
bring an old enemy to justice`,
    secret: `keeps a letter they have never dared to open
is afraid of the dark
cannot swim a stroke
once worked for the other side
writes terrible poetry by candlelight
has a twin no one has ever met
still keeps the first coin they ever earned
is far older than they look
sends money every month to a family in {city}
has never once lost at cards, and cheats anyway
talks to the moon on lonely nights
is the rightful heir to a throne they do not want`,
    habit: `never sits with their back to a door
hums an old lullaby when nervous
collects buttons from everyone they meet
always pays for the next round
keeps a diary in a code only they can read
sleeps with a knife under the pillow
feeds every stray animal they meet
cannot pass a bookshop without going in
greets every sunrise, wherever they are
keeps a lucky pebble in their left boot`,
    companion: `a one-eyed raven that steals shiny things
a loyal old hound
a talking cat with a low opinion of everyone
a much younger apprentice who asks too many questions
an old friend who owes them their life
a mule called Turnip
a sword that occasionally offers advice
a ghost who refuses to move on`,
    rumour: `is older than the city walls
cannot be killed by any blade
once loved a queen
is not entirely what they seem
has been seen in two places at once
knows where the old treasure lies
will return when the land needs them most
made a deal at a crossroads, and is still paying for it`,
    beastRumour: `is the last of its kind
understands every word spoken near it
is only sleeping, and will wake when it is needed
was once a person
has a hoard no one has ever found
can be called by anyone who knows the right song
remembers the world before people
is older than the mountains`,
    taboo: `mention the dragon
ask about the scar
insult their mother
sing off key
mention the year of the flood
whistle indoors
ask where they were last winter
call them by their old name`,
    quest: `a door that is never in the same place twice
the one who got away
a decent cup of tea
a fight worth having
a way home
a book that was never finished
the answer to a riddle asked a hundred years ago
someone worth trusting`
  };

  const homeFor = bank => () => {
    const h = typeof bank.home === 'function' ? bank.home() : pick(lines(bank.home));
    return /^(in|on|at|beneath|above|deep|beyond|under|among|beside)\b/.test(h) ? 'who lives ' + h : h;
  };
  FORGE.tales.person = (ctx, section, key) => {
    const bank = (section === 'Fantasy' ? FOLK[key] : MYTH[key]) || {role: / folk$/i.test(key) ? `one of the ${key.toLowerCase()}\na wanderer of the ${key.toLowerCase()}` : `a ${key.toLowerCase()}\na wanderer of the ${key.toLowerCase()} folk`, home: `from a far country
from the old lands`, look: 'hard to describe, and harder to forget'};
    const beast = !!bank.creature;
    // A kitsune's story agrees with the tails on its age line (ctx.tails, counted in forge-core): only a nine-tailed one
    // is called that, a one-tailed fox is the small white one, and the red fox has exactly as many tails as it says.
    let roles = lines(bank.role), looks = bank.look;
    if (ctx.tails) {
      roles = roles.filter(r => ctx.tails === 9 || !/nine-tailed/.test(r));
      looks = lines(bank.look).filter(l => ctx.tails === 1 ? !/\{tailCount\}/.test(l) : !/single tail/.test(l));
      ctx.tailCount = ['one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][ctx.tails - 1];
    }
    // "a wandering hunter who lives in a cabin", but "a changeling who never quite fitted in, and who lives beneath a hollow hill".
    // (A sheet retelling a person's story keeps their calling: given.role.)
    const role = ctx.given?.role || FORGE.fill(pick(roles), ctx), home = homeFor(bank)(), clause = /^who /.test(home);
    const long = role.split(' ').length > 3;
    const roleHome = role + (/ who /.test(role) ? (clause ? ', and ' : ', ') : long && (clause || /^(of|from) /.test(home)) ? ', ' : ' ') + home;
    Object.assign(ctx, P, {role, home, roleHome, look: looks, deed: beast ? P.beastDeed : P.deed, rumour: beast ? P.beastRumour : P.rumour});
    ctx.calling = role;
    return compose(ctx, [
      `{name} is {roleHome}
{name}, {roleHome}, is {known far and wide|better known than they would like|a name whispered in taverns}
Born {t.when}, {name} is now {roleHome}
Ask anyone {in the taverns|on the road|in the market}, and they will tell you {name} is {roleHome}
Everyone has heard of {name}, {roleHome}`,
      {p: .55, s: `{first} is {look}
To look at, {first} is {look}
Those who have met {first} describe them as {look}`},
      `Known for {t.trait}, {first} once {deed}
{first} has {t.trait}, and can {t.gift}
{first} can {t.gift}, which comes in handy more often than you would think
People remember {first} for {t.trait}
{first} is famous for {t.trait}, and for the time they {deed}`,
      {p: .55, s: beast ? `Long ago, {first} {deed}
The story everyone tells is how {first} {deed}
Once, they say, {first} {deed}` : `Long ago, {first} {deed}
The story everyone tells is how {first} {deed}
Few know that {first} {secret}
More than anything, {first} wants to {want}
{first} wants nothing more than to {want}`},
      {p: beast ? .25 : .45, s: `{first} travels with {companion}
{first} {habit}
These days, {first} travels with {companion}, and {habit}`},
      `Strange things happen, they say, whenever {first} is near
{first} is most often {seen|found} {t.haunt}
If you need {first}, look {t.haunt}
Some say {first} {rumour}
Whatever you do, never {taboo} in front of {first}
{first} is still {looking for|searching for} {quest}`
    ], 2);
  };
})();
