// Fable Forge, part 6: taverns, spells and monsters. Each also gives short lists under headings, like pathogens do.
(() => {
  const {pick, chance, nameFrom, compose, lines, shuffle, THEMES} = FORGE;
  const some = (list, n, used) => shuffle(lines(list).filter(x => !used.has(x))).slice(0, n).map(x => (used.add(x), x));

  // ---- Taverns and inns ----
  const TAVERNS = {
    'Fantasy Inn': {
      known: `its roaring fire
its honey cakes
the brawls on market day
its soft beds and thin walls`,
      desc: `a crooked inn at the crossroads
a smoky tavern beneath the castle walls
a three-storey inn that leans a little further every year
a cosy roadside inn with a sign that creaks in the wind
an old coaching inn on the pilgrim road`,
      keeper: () => nameFrom('Real Names', ['United Kingdom', 'Irish']) || nameFrom('Fantasy', 'Dwarven Names'),
      keeperIs: `a retired adventurer with one good eye
a half-giant who never raises their voice, and never needs to
a former court wizard who is not allowed to talk about it
a widow who knows every rumour in the county
a cheerful halfling-sized cook with an enormous ladle`,
      drink: `Dragon’s Breath Ale
Old Grumbling Stout
Honeyed Mead
Wizard’s Folly, which glows faintly
Goblin Cider, best not asked about`,
      food: `mutton stew with dumplings
a whole roast chicken, if you get there early
black bread and blue cheese
pies of uncertain filling
apple cake with clotted cream`,
      regular: `an old knight who tells the same story every night
a hooded stranger who pays in foreign coins
a bard who knows nine songs and plays them all badly
a pair of dwarves arguing about a map
a talking crow that drinks from the slops bucket`,
      rule: `No spells after midnight
Swords stay at the door
No dragons, however polite
Pay before you sing
Whoever starts the fight pays for the window`,
      legend: `the night a dragon stopped in for a drink and paid in gold
the cellar door that opens onto somewhere else on full-moon nights
the ghost who still waits for a table by the fire
the wager that won the inn from its first owner`},
    Cafe: {
      known: `its cinnamon buns
its mismatched armchairs
its enormous teapots
its window seat in the rain`,
      desc: `a cosy corner cafe with steamy windows
a tiny cafe with three tables and a very big coffee machine
a sunny cafe full of plants and second-hand books
a little cafe by the canal where the regulars have their own mugs
an old-fashioned tea room with lace curtains and very strong opinions about scones`,
      keeper: () => nameFrom('Real Names', ['Italy', 'France', 'United Kingdom', 'Irish']),
      keeperIs: `a former opera singer who still hums while frothing the milk
a retired sea captain who bakes the best scones in town
a quiet young barista who remembers everyone's order
a cheerful woman who has not had a day off in twenty years
an ex-detective who notices far too much`,
      drink: `the house blend, black as midnight
a hot chocolate with a mountain of cream
a pot of smoky breakfast tea
an iced coffee with honey
a chai that is mostly cinnamon`,
      food: `cinnamon buns, warm from the oven
cheese scones with salted butter
a slice of lemon cake the size of a brick
cheese on toast, done properly
a bowl of soup that changes every day`,
      regular: `a novelist who has been writing the same book for nine years
two old friends who play chess every morning
a student asleep on a pile of textbooks
a dog who comes in alone and is given a biscuit`,
      rule: `One cake per customer, unless you ask nicely
No laptops on Saturdays
Be kind to the barista
Return your mug to the counter
The window seat is first come, first served`,
      legend: `the morning a famous poet wrote their best poem on a napkin here
the cake that won the county fair three years running
the proposal that happened over the last cinnamon bun
the cat who turned up one winter and now runs the place`},
    Brewery: {
      known: `its dark stout
its tasting room
its barrel-aged ales
its beer festival every autumn`,
      desc: `a family brewery in an old red-brick mill
a busy craft brewery with a long tasting bar
an old monastery brewery where monks still brew by hand
a small brewery in a converted barn, smelling of hops and malt
a riverside brewery whose copper vats you can see from the street`,
      keeper: () => nameFrom('Real Names', ['Germany', 'Belgium', 'Czechia', 'Irish', 'United Kingdom']) || nameFrom('Real Names', ['Irish', 'American']),
      keeperIs: `a fourth-generation brewer with a beard full of hops
a former chemist who brews with terrifying precision
a retired monk who never quite left the brewery
a cheerful giant of a man who tests every batch personally
a woman who won the national brewing cup twice and lost it once on purpose`,
      drink: `the house stout, black and smooth
a crisp golden lager
a cloudy wheat beer with a slice of orange
a barrel-aged ale strong enough to make you sing
a seasonal cider pressed from the orchard next door`,
      food: `soft pretzels with mustard
a ploughman's lunch with a very big pickle
sausages cooked in the house ale
a bowl of salted nuts, refilled forever`,
      regular: `a retired brewer who disapproves of everything, cheerfully
a local band that plays every Friday
a pair of farmers who supply the barley and expect free pints
a beer critic who pretends not to be one`,
      rule: `Tours at noon, tastings after
Never touch the vats
Every new brew is named by the staff, so please stop suggesting names
Designated drivers drink free lemonade
The last barrel of the year is shared, not sold`,
      legend: `the year the river flooded and the whole town was saved by floating on empty barrels
the brew that was so good it was mentioned in a king's will
the lost recipe found inside an old copper vat
the brewery cat who has tasted every batch for fifteen years`},
    Casino: {
      known: `its golden roulette wheel
its glittering chandeliers
its midnight card games
its famous lucky table`,
      desc: `a glittering casino of marble, mirrors and chandeliers
a riverboat casino with a paddle wheel and a brass band
a smoky little gambling den behind a perfectly respectable door
a grand casino on the seafront, all gold and velvet
a neon-lit casino that never closes and never seems to have clocks`,
      keeper: () => nameFrom('Real Names', ['France', 'Italy', 'American', 'Spain']),
      keeperIs: `a silver-haired owner who never plays and never loses
a former card sharp who knows every trick in the book
a charming host with a very good memory for debts
a retired magician who still does tricks with the chips
a quiet woman who owns the building and half the street`,
      drink: `a champagne cocktail with a gold leaf on top
the Lucky Seven, which is mostly gin
a very old brandy, served in a very big glass
the house martini, shaken by a man in white gloves`,
      food: `tiny sandwiches with the crusts cut off
oysters on ice
a midnight steak for the big winners
chocolates wrapped in gold foil, like coins`,
      regular: `an old countess who has played the same number for forty years
a quiet man in a grey suit who always wins, but never much
a nervous student trying a system that cannot fail
a famous actor who pretends not to be famous`,
      rule: `Smart dress only
No phones at the tables
The house always wins, eventually
Cash your chips before sunrise
No counting cards, and they will know`,
      legend: `the night someone broke the bank and walked out with a bag of gold
the lucky table that has paid out more than any other in the world
the chandelier that fell on the night a duke lost his estate
the dealer who never once dealt the same hand twice`},
    'Village Pub': {
      known: `its Sunday roast
its fiercely fought quiz night
its beer garden by the river
its famously grumpy cat`,
      desc: `a thatched village pub on the green
a low-beamed pub by the river bridge
a whitewashed pub with roses round the door
the oldest pub in the county, or so the sign claims
a cheerful pub opposite the church`,
      keeper: () => nameFrom('Real Names', ['United Kingdom', 'Irish', 'Australian']),
      keeperIs: `who has pulled pints here for forty years
who took over from their grandmother
a former footballer who never stops talking about one goal
who bakes the best pies in three villages
who runs the pub quiz with an iron fist`,
      drink: `the local bitter
cloudy farmhouse cider
a dark porter brewed down the lane
elderflower cordial for the walkers
a very strong winter ale`,
      food: `Sunday roast with all the trimmings
fish and chips on Fridays
a ploughman's lunch with pickled onions
steak and ale pie
sticky toffee pudding`,
      regular: `a retired vicar who does the crossword in pen
three farmers who have sat on the same stools since 1989
a dog that is technically nobody's
a darts team that has never won anything
a walker who came in out of the rain ten years ago and stayed`,
      rule: `Muddy boots off at the door
Dogs welcome, people tolerated
Last orders means last orders
No phones at the quiz
Mind the low beam`,
      legend: `the night the whole village was snowed in and the pub ran out of everything but crisps
the highwayman who is said to have hidden in the chimney
the ghost of a former landlord who still calls last orders
the year the pub won the village show by accident`},
    'Pirate Tavern': {
      known: `its rum
its card games, which nobody wins twice
its secret trapdoor
its parrot, which swears in four languages`,
      desc: `a ramshackle tavern on stilts above the harbour
a smugglers' den behind a fish market
a crooked tavern built from the timbers of a wrecked ship
a rowdy dockside tavern lit by whale-oil lamps
a hidden tavern in a sea cave, reached only at low tide`,
      keeper: () => nameFrom('Real Names', ['United Kingdom', 'Irish', 'Portugal', 'Spain']),
      keeperIs: `a retired pirate captain with a hook and a soft heart
who lost a leg to a shark and won the tavern in the same week
who keeps a loaded pistol under the bar, and a parrot on it
a former navy cook who switched sides
who swears the tavern is cursed, and charges extra for it`,
      drink: `black rum by the bucket
grog, mostly water, partly rum, slightly gunpowder
Kraken’s Ink, a very dark spiced rum
coconut wine from somewhere nobody names
seawater ale, which is exactly as bad as it sounds`,
      food: `salt pork and ship's biscuit
crab stew
fried fish of every kind
limes, for the scurvy
whatever came in on the last ship`,
      regular: `a one-eyed navigator who sells maps that might be real
a monkey that steals rings
an old sailor who swears he has seen a sea serpent
a pair of rival captains who only drink at opposite ends of the bar
a quiet woman who is definitely a spy`,
      rule: `No cheating at cards, unless you are better at it than the dealer
Parrots must be kept on a lead
No fighting on the balcony, it is held up with rope
All treasure maps sold here are final
Leave your cutlass at the bar, or at least keep it sheathed`,
      legend: `the treasure chest buried under the floorboards that nobody has found
the night the navy raided and found only a cat playing the fiddle
the captain who drank the cellar dry and sailed off with the landlord
the ghost ship that is said to dock at the tavern every seven years`},
    'Dwarven Alehouse': {
      known: `its stout
its drinking songs, which last for hours
its stone tankards, too heavy for most people to lift
its roaring forge-fire`,
      desc: `a dwarven alehouse carved into the rock beneath the mountain
a vast mead hall with tables hewn from single stones
a deep taproom lit by forge-light and lanterns
a dwarven alehouse at the bottom of a mine shaft
a brewhall where the kegs are bigger than the customers`,
      keeper: () => nameFrom('Fantasy', 'Dwarven Names'),
      keeperIs: `a brewmaster whose recipe is older than the hold
a retired miner with a beard that touches the floor
who settles every argument with an arm-wrestle
who has never once let a keg run dry
a former king's guard who still stands to attention at closing time`,
      drink: `Deep Seam Stout, thick enough to stand a spoon in
Anvil Ale, brewed on the same anvil for three hundred years
mushroom mead
Granite Porter
a pale ale for visiting elves, served with obvious pity`,
      food: `roast cave boar
mushroom pie the size of a cartwheel
stone-baked bread
salted cave fish
a cheese so strong it is kept in a locked box`,
      regular: `a row of miners still covered in dust
an old runesmith who carves a mark on the table every night
two dwarves who have been arguing about the same tunnel for sixty years
a lost-looking elf who wandered in and was too polite to leave
a goblin who sweeps the floor in exchange for scraps`,
      rule: `Beards out of the beer
No digging in the cellar
Mugs are not weapons, however tempting
Every guest must try the stout once
Songs must be sung in full, every verse`,
      legend: `the keg that has never been emptied in five hundred years
the night the mountain shook and nobody spilled a drop
the drinking contest between a dwarf and a dragon, which ended in a draw
the secret tunnel behind the biggest barrel`},
    'Western Saloon': {
      known: `its poker table
its out-of-tune piano
its Saturday dances
its whiskey, which is strong enough to clean a gun`,
      desc: `a dusty frontier saloon with swinging doors
a two-storey saloon with a piano that only knows three tunes
a saloon at the end of the railroad line
a rough saloon in a gold-rush town
the only saloon for a hundred miles`,
      keeper: () => nameFrom('Real Names', 'American'),
      keeperIs: `a former sheriff who keeps the badge in a drawer
who came west with nothing and struck it lucky at cards
who runs the poker table and never seems to lose
a widow who keeps a shotgun behind the bar and order in the room
who has patched the bullet holes in the bar so often it is mostly patches`,
      drink: `rotgut whiskey
sarsaparilla for the sheriff
cold beer, when the ice wagon comes
cactus tequila
coffee strong enough to wake a horse`,
      food: `beans and cornbread
steak and eggs
chilli that could strip paint
peach cobbler
hard-boiled eggs from the jar`,
      regular: `a piano player who has not stopped since 1871
a gambler in a silk waistcoat
a cowhand asleep in the corner
an old prospector who swears he knows where the gold is
a stranger in black who never takes off his hat`,
      rule: `Guns at the bar
No fighting on the piano
Credit for nobody
Wipe your boots, and your opinions
Whoever breaks the mirror buys the next one`,
      legend: `the shoot-out that left a bullet in the ceiling nobody will take out
the night the whole town bet on a horse race and won
the outlaw who hid in the piano
the gold nugget nailed above the bar`},
    'Spaceport Bar': {
      known: `its view of the docking bays
its jukebox, which plays music from forty worlds
its cocktails, some of which are alive
its zero-gravity dance floor`,
      desc: `a neon-lit bar on the edge of a spaceport
a bar in a converted cargo container on the outer ring
a smoky lounge where every species drinks something different
a bar with a view of the docking bays and ships coming in
a dive bar at the bottom of an orbital station`,
      keeper: () => nameFrom('Sci Fi', ['Spacefarer', 'Alien']),
      keeperIs: `a four-armed bartender who can pour four drinks at once
a retired pilot with a robot arm
an android who remembers every order ever placed
who runs a little smuggling on the side
who used to fly for the navy and will not say why they stopped`,
      drink: `Nebula Fizz, which changes colour as you drink it
recycled-water whiskey
a blue drink nobody can name
Zero-G Gin, served in a sealed bulb
synthetic coffee, strong and slightly metallic`,
      food: `protein noodles
fried algae
a real burger, at a terrible price
mystery dumplings from the vending wall
moon-grown apples`,
      regular: `a smuggler who is always about to leave the system
a pair of aliens playing a game nobody understands
a ship's engineer who fixes the jukebox in exchange for drinks
a bounty hunter who never sits with their back to the door
a robot that comes in every night and orders nothing`,
      rule: `No blasters at the bar
No acid-blooded customers on the soft seats
Pay before you leave the atmosphere
Translators on at all times
Fights are taken outside, and outside is space`,
      legend: `the night a famous captain lost their ship in a card game here
the bar stool nobody will sit on
the alien who has been asleep in the corner booth for three years
the drink so strong it has been banned on six planets`},
    Bar: {
      known: `its cocktails
its jazz nights
its huge collection of old whiskies
its hidden door behind a bookcase`,
      desc: `a dimly lit cocktail bar behind an unmarked door
a cosy bar of dark wood and brass
a lively bar with music every night
a rooftop bar with a view over the whole city
a tiny bar with only eight seats`,
      keeper: () => nameFrom('Real Names', ['American', 'Irish', 'Australian']),
      keeperIs: `a bartender who remembers every regular's order
who used to play in a band and still plays on quiet nights
a former chemist who treats every cocktail like an experiment
who can tell your mood from the way you walk in`,
      drink: `an old fashioned, stirred slowly
the house gin and tonic, with rosemary
a smoked cocktail served under a glass dome
a local beer nobody else stocks`,
      food: `salted almonds
a cheese board
tiny, perfect toasted sandwiches
olives from a jar older than the bar`,
      regular: `a writer who has been finishing the same novel for ten years
a couple who met here and come back every anniversary
a jazz pianist who plays for free drinks
a retired detective who knows everyone's secrets`,
      rule: `No phones at the bar
Ask the bartender for something new, and trust them
Keep the noise down after midnight
The corner booth is reserved for regulars`,
      legend: `the night a famous singer turned up and played until dawn
the hidden room behind the bookcase
the bottle on the top shelf nobody is allowed to open
the cocktail invented here that is now served all over the world`},
    'Cyberpunk Bar': {
      known: `its neon sign, which has been flickering for twenty years
its drinks that change colour
its private booths with signal jammers
its rain-streaked windows over the street market`,
      desc: `a neon-lit dive bar under the elevated train
a bar in a shipping container wedged between two towers
a smoky lounge where everyone has at least one implant
a basement bar with a hacker's den in the back room
a rooftop bar above the rain and the traffic`,
      keeper: () => nameFrom('Sci Fi', ['Cyberpunk']),
      keeperIs: `a bartender with a chrome arm and a long memory
who fixes cybernetics on the side
an ex-corporate security guard who saw too much
who knows which fixer to call for any job`,
      drink: `a synth whisky that tastes almost like the real thing
a neon cocktail that fizzes in the dark
cheap beer in a can with a broken label
a drink called the Kernel Panic, not for beginners`,
      food: `noodles from the stall next door
synthetic dumplings
spiced fries in a paper cone
something fried, and best not asked about`,
      regular: `a fixer who always has a job going
a netrunner who sits in the corner with their eyes closed
a street doctor with a bag full of spare parts
a corporate executive pretending to be ordinary`,
      rule: `No corporate badges on show
Weapons stay at the door
No hacking the jukebox
Pay up front, in cash`,
      legend: `the night the whole district's power went out and the bar kept going on a generator
the booth where a famous heist was planned
the bartender's arm, which is said to have belonged to someone else
the regular who vanished mid-drink and left the glass still fizzing`},
    Restaurant: {
      known: `its fresh pasta
its candlelit tables
its wood-fired oven
its long lunches that turn into dinner`,
      desc: `a family restaurant on a cobbled side street
a bright little bistro with tables spilling onto the pavement
a restaurant in an old mill by the river
a candlelit dining room above a bakery
a busy kitchen where you can watch the cooks at work`,
      keeper: () => nameFrom('Real Names', ['Italy', 'France', 'Spain']),
      keeperIs: `a chef who has cooked the same famous dish every night for thirty years
who grows half the vegetables in the garden out back
who learned to cook from their grandmother and never changed a recipe
who comes out of the kitchen to ask how everything was`,
      drink: `the house red, in a carafe
fresh lemonade
a dessert wine from a tiny vineyard
strong coffee, served with a biscuit`,
      food: `slow-cooked stew with fresh bread
handmade pasta with butter and sage
a cake that sells out by nine
the dish of the day, written on a chalkboard`,
      regular: `a family who have had Sunday lunch here for three generations
a food critic who pretends not to be one
an old couple who always order the same thing
the chef from the expensive place across the street, on their night off`,
      rule: `Booking recommended on weekends
Children welcome, dogs on the terrace only
Nobody leaves hungry
The chef does not change the recipe, so please do not ask`,
      legend: `the night a famous guest arrived without a booking and waited an hour like everyone else
the recipe that has never been written down
the old oven, which is older than the building
the dessert that once won a prize nobody remembers entering`},
    'Cyberpunk Restaurant': {
      known: `its noodles, served in under ninety seconds
its steaming windows
its robot waiters
its never closing, not even once`,
      desc: `a noodle bar squeezed under a flyover
an all-night diner lit by flickering holograms
a rooftop food stall above the rain
a vending-wall restaurant where the chef is a machine
a tiny ramen counter with six stools and a long queue`,
      keeper: () => nameFrom('Sci Fi', ['Cyberpunk']),
      keeperIs: `a cook with four mechanical arms and very fast hands
who used to cook for a corporation and quit to cook for real people
who knows every regular's order and every regular's secrets
who never closes, and nobody has ever seen sleep`,
      drink: `synthetic green tea
a neon soda that glows in the dark
real coffee, at an unreal price
a protein shake flavoured like strawberries, apparently`,
      food: `lab-grown noodles in spicy broth
dumplings with a mystery filling
a soy burger dripping with sauce
fried rice made by a robot that never gets it wrong`,
      regular: `a courier who eats standing up between deliveries
a netrunner who never takes off their visor
a night-shift nurse who always gets the last bowl
a street artist who pays in drawings on the walls`,
      rule: `Pay at the counter or the door stays locked
No weapons at the counter
Ten minutes per stool when there is a queue
Do not ask what is in the dumplings`,
      legend: `the night the noodles were free because the payment system crashed
the secret menu, which changes every week
the robot waiter who once refused to serve a corporate CEO
the bowl of noodles so spicy it set off the smoke alarms`}
  };
  FORGE.tales.tavern = (ctx, key) => {
    const T = TAVERNS[key] || TAVERNS['Fantasy Inn'];
    // A sheet that already names the landlord (its Landlord row) passes that name as given.keeper, so the story agrees.
    const keeper = ctx.given?.keeper || T.keeper() || 'a very old innkeeper';
    // A bar is a bar, a saloon a saloon: only the old kinds are taverns. Spaceport and cyberpunk places sit in sci-fi towns.
    const venue = /Restaurant/.test(key) ? 'restaurant' : /Bar$/.test(key) ? 'bar' : key === 'Western Saloon' ? 'saloon' : key === 'Village Pub' ? 'pub' : key === 'Dwarven Alehouse' ? 'alehouse' : 'tavern';
    const sci = /Spaceport|Cyberpunk/.test(key);
    Object.assign(ctx, T, {keeper, venue, keeperFirst: FORGE.firstName(keeper), place: nameFrom('Town', sci ? ['Sci Fi'] : ['Medieval', 'Rural', 'Coastal']) || (sci ? 'the station' : 'the old town')});
    ctx.notes = [
      {title: 'On tap', items: some(T.drink, 2, ctx.used).map(text => ({tag: 'Drink', text})).concat(some(T.food, 2, ctx.used).map(text => ({tag: 'Food', text})))},
      {title: 'House rules', items: some(T.rule, 2, ctx.used).map(text => ({text}))}
    ];
    return compose(ctx, [
      `{lead} is {desc}
{lead} is {desc}, known for {known}
Ask anyone the way to {mid}, and they will tell you it is {desc}`,
      `It is run by {keeper}, {keeperIs}
The landlord is {keeper}, {keeperIs}
Behind the bar you will find {keeper}, {keeperIs}`,
      {p: .7, s: `Every night, you will find {regular} by the fire
On any given night, you will find {regular} in the corner
The best seat in the house is always taken by {regular}`},
      {p: .6, s: `Locals still talk about {legend}
Ask about {legend}, and {keeperFirst} will tell you the whole story
The {venue} is famous for {legend}`}
    ], 2);
  };

  // ---- Spells ----
  const SPELLS = {
    Blessing: {school: 'holy magic', effect: `a warm golden light that settles over a house and keeps it safe for a year
fair winds and a calm sea for a single voyage
a full harvest, even in a dry summer
a quiet night's sleep with no bad dreams
good luck on a long road, as long as the traveller is kind`},
    Enchantment: {school: 'enchantment', effect: `a lasting charm laid on a blade, so that it never dulls
a glow sewn into a cloak, so the wearer is never cold
a rune carved on a door that only opens for friends
a lamp that never goes out, however hard the wind blows
a pair of boots that always find the way home`},
    Fire: {school: 'fire magic', effect: `a lance of white-hot flame that leaps from the caster's palm
a ring of fire that spreads from the caster's feet
a single spark that becomes a roaring blaze
a wave of heat that melts iron and dries rivers`},
    Frost: {school: 'frost magic', effect: `a spear of ice that freezes whatever it touches
a breath of winter that frosts a whole room in an instant
a sheet of ice across water, strong enough to walk on
a cold so deep that time itself seems to slow`},
    Storm: {school: 'storm magic', effect: `a bolt of lightning called down from a clear sky
a gust of wind strong enough to knock down a door
a thunderclap that deafens everyone but the caster
a storm cloud that follows the caster's enemy for a day`},
    Healing: {school: 'healing magic', effect: `a warm light that closes wounds and mends bones
a gentle touch that draws out poison and fever
a song that eases pain for everyone who hears it
a rain that brings dying plants back to life`},
    Shadow: {school: 'shadow magic', effect: `a step through one shadow and out of another
a cloak of darkness that hides the caster completely
chains of shadow that hold a target still
a darkness that swallows every light in a room`},
    Illusion: {school: 'illusion', effect: `a perfect double of the caster that moves on its own
a false door painted on a solid wall, convincing enough to fool a king
a feast that looks and smells delicious, and is made of nothing
a mask that gives the caster someone else's face for an hour`},
    Divination: {school: 'divination', effect: `a glimpse of the next minute, or the next year
a vision of a faraway place, seen as if through a window
the true answer to one question, and only one
a thread of light that leads to whatever was lost`},
    Warding: {school: 'warding', effect: `a circle that nothing evil can cross
a shield of light that turns aside arrows and spells
a seal that keeps a door shut for a hundred years
a wall of runes that glows when danger comes near`},
    Necromancy: {school: 'necromancy', effect: `the dead rising to obey the caster for a single night
a whisper from a ghost, answering one question
a chill that drains the strength from the living
a corpse that walks and talks, but remembers nothing`},
    Nature: {school: 'nature magic', effect: `roots bursting from the ground to bind the caster's enemies
a wall of thorns that grows in seconds
bark that covers the caster's skin like armour
seeds that sprout, flower and fruit in a single minute`}
  };
  const SPELL_WORDS = {
    found: `in a spellbook found in a drowned library
scratched on the wall of a prison cell
in the margins of a cookbook, of all places
in the diary of a wizard who vanished
carved into the bones of an old dragon
in a dream that three different wizards had on the same night`,
    words: `“Ignis, ignis, veritas”
“By the old roots, rise”
a single word that cannot be written down
the first line of a forgotten lullaby
the caster's own true name, whispered backwards
a word in a dead tongue meaning “enough”`,
    gesture: `a snap of the fingers
both palms pressed together, then thrown apart
a circle traced in the air with one finger
a fist pressed to the heart
a slow bow towards the target
a flick of the wrist, like scattering seed`,
    component: `a pinch of salt
a feather from a living bird
a drop of the caster's blood
a silver coin, which is used up
a candle stub
a lock of hair
a handful of grave dirt
a pressed flower`,
    cost: `A headache that lasts until sunset
One grey hair for every casting
The caster forgets a small happy memory
Exhaustion: one long sleep afterwards
A nosebleed if cast twice in one day
Nothing at all, which worries scholars more than anything`,
    rumour: `Some say it was the first spell ever written
It was banned by the College of Magic for a hundred years, then quietly allowed again
Apprentices are not supposed to learn it, and all of them do
A famous duel was won with it, and the loser has never forgiven anyone
It works best on rainy days, for reasons nobody understands`
  };
  const CASTER_FOR = {Fire: 'Pyromancer', Frost: 'Cryomancer', Storm: 'Stormcaller', Healing: 'Healer', Shadow: 'Shadowmancer', Illusion: 'Illusionist', Divination: 'Seer', Warding: 'Warden', Necromancy: 'Necromancer', Nature: 'Druid'};
  // Spells that are not a school of their own, with the caster who works them (kept apart, so SCHOOL_OF stays one school per caster).
  const ALSO_CAST_BY = {Blessing: 'Healer', Enchantment: 'Warden'};
  const SCHOOL_OF = Object.fromEntries(Object.entries(CASTER_FOR).map(([school, caster]) => [caster, school]));
  FORGE.tales.spell = (ctx, key) => {
    const S = SPELLS[key] || SPELLS.Fire;
    // Spells are credited to a caster of their own school, from the Spell Casters category: necromancy to a necromancer.
    const casterKey = CASTER_FOR[key] || ALSO_CAST_BY[key], caster = nameFrom('Caster', casterKey) || nameFrom('Fantasy', 'Wizard') || 'a forgotten archmage';
    const inventor = casterKey && chance(.5) ? `the ${casterKey.toLowerCase()} ${caster}` : caster;
    Object.assign(ctx, SPELL_WORDS, S, {inventor, holder: 'the caster', power: [...lines(S.effect), ...ctx.t.power.map(p => 'magic that ' + p)]});
    ctx.notes = [
      {title: 'Casting', items: [{tag: 'Words', text: pick(lines(SPELL_WORDS.words))}, {tag: 'Gesture', text: pick(lines(SPELL_WORDS.gesture))}, {tag: 'Component', text: pick(lines(SPELL_WORDS.component))}]},
      {title: 'Cost', items: [{text: pick(lines(SPELL_WORDS.cost))}]}
    ];
    return compose(ctx, [
      `{lead} is a spell of {school}, first written down by {inventor}
{lead} was invented by {inventor}, {t.when}
{lead} is an old spell of {school}, found {found}
{inventor} created {mid}, {t.when}, and taught it to no one`,
      `When cast, it calls up {effect}
It calls up {effect}
In skilled hands, it calls up {power}`,
      {p: .5, s: `Its first caster said that it {t.power}
Those who master it say it also {t.power}`},
      {p: .65, s: SPELL_WORDS.rumour}
    ], 2);
  };


  // ---- Spell casters ----
  const CASTERS = {
    Pyromancer: {role: `a pyromancer
a fire-mage of the old school
a battle pyromancer
a pyromancer who mostly lights festival bonfires`, home: `who lives in a tower with scorched windows
from the volcanic isles
who keeps a forge-shop in {city}
who was thrown out of three academies for setting them alight`,
      familiar: `a salamander that sleeps in the hearth
a phoenix chick, still small and grumpy
a cat with singed whiskers
a tiny fire sprite in a lantern`},
    Cryomancer: {role: `a cryomancer
an ice-mage of the north
a frost witch
a cryomancer who runs an ice-cream stall in summer`, home: `who lives in a palace of ice above the fjords
from the far north
who keeps a cold cellar beneath {city}
who has not felt warm in forty years`,
      familiar: `a snow fox
a white owl
a tiny ice drake
a penguin, which nobody can explain`},
    Stormcaller: {role: `a stormcaller
a weather-mage
a sea witch who sells winds to sailors
a stormcaller of the cliff towers`, home: `who lives in a lighthouse struck by lightning a hundred times
from the windswept islands
who keeps a weather-tower above {city}
who follows the storms from coast to coast`,
      familiar: `a storm petrel
a hawk that rides the gales
a crackling spark that never goes out
a goat that is never, ever blown over`},
    Healer: {role: `a healer
a temple healer
a hedge-healer
a battlefield medic with a gift for magic`, home: `who runs a house of healing in {city}
from a mountain monastery
who walks from village to village
who never turns anyone away`,
      familiar: `a white dove
a very patient old dog
a hare that sits with the dying
a bee that finds every herb`},
    Shadowmancer: {role: `a shadowmancer
a spy who works in shadow magic
a night-mage
a shadowmancer who swears they are one of the good ones`, home: `who lives in the shadows of {city}
from the city of endless night
who has no fixed address, which is rather the point
who is never quite where you expect`,
      familiar: `a raven
a black cat with no reflection
a shadow that is not their own
a moth the size of a hand`},
    Illusionist: {role: `an illusionist
a stage magician with real magic
a court trickster
an illusionist who paints doors on walls for fun`, home: `who performs at the theatre in {city}
from a travelling circus
who lives in a house that is much bigger than it looks
who has three addresses, two of them imaginary`,
      familiar: `a magpie
a fox who may or may not be real
a rabbit that keeps escaping the hat
a pair of identical cats`},
    Seer: {role: `a seer
an oracle
a fortune-teller with a real gift
an astrologer to the royal court`, home: `who lives at the top of the observatory in {city}
from a cave behind a waterfall
who reads fortunes at the crossroads
who always knows you are coming`,
      familiar: `an owl
a white raven
a blind cat that sees everything
a goldfish that swims in patterns`},
    Warden: {role: `a warden
a ward-mage of the city walls
a keeper of the old seals
a warden who guards a door nobody else remembers`, home: `who guards the gates of {city}
from the fortress-monastery on the pass
who walks the bounds of the old forest
who has not left their post in twenty years`,
      familiar: `a loyal hound
a stone gargoyle that comes alive at night
a tortoise older than the walls
a sparrow that sings when danger comes`},
    Necromancer: {role: `a necromancer
a grave-singer of the old school
a reluctant necromancer
a necromancer who only raises the dead to ask them questions`, home: `who lives in the old crypt beneath {city}
from the barrow moors
who keeps a very quiet house by the graveyard
who is never seen in daylight`,
      familiar: `a skeletal cat
a raven with a missing eye
a ghost who refuses to leave
a very polite skull that gives advice`},
    Druid: {role: `a druid
a keeper of the sacred grove
a hedge-druid
a druid who talks to trees, and listens`, home: `who lives in the heart of the old forest
from the standing stones on the moor
who tends the gardens outside {city}
who has slept under the same oak for a century`,
      familiar: `a badger
a stag with moss on its antlers
a hedgehog
a crow who brings them gossip`}
  };
  const CASTER_LIFE = {
    deed: `once won a duel against three rival mages at once
once ended a drought with a single spell
was once banished from the College of Magic, then begged to come back
once saved a whole city and never told anyone
once lost a bet with a demon and is still paying it off
once wrote a spellbook that is now banned in four kingdoms`,
    quirk: `cannot cast a single spell without humming
keeps every letter they have ever received
is terrified of moths
has never once used a door when a window would do
talks to their staff as if it can hear, and it might
always arrives exactly when they mean to`,
    want: `master a spell no one has cast in a thousand years
find an apprentice worth teaching
undo one terrible mistake
retire somewhere quiet, with a garden
finally beat their rival
learn what is behind the last locked door of the old library`
  };
  FORGE.tales.caster = (ctx, key) => {
    const C = CASTERS[key] || CASTERS.Necromancer, school = SCHOOL_OF[key] || 'Necromancy';
    const spells = catalog.Spell?.[school]?.titles || [], S = SPELLS[school] || SPELLS.Fire;
    const pickSpells = FORGE.shuffle(spells).slice(0, 2);
    // (A sheet retelling a caster's story keeps their calling: given.role.)
    const role = ctx.given?.role || FORGE.fill(pick(lines(C.role)), ctx), home = FORGE.fill(pick(lines(C.home)), ctx);
    ctx.calling = role;
    const clause = /^who /.test(home), joiner = / who /.test(role) ? (clause ? ', and ' : ', ') : role.split(' ').length > 3 ? ', ' : ' ';
    Object.assign(ctx, CASTER_LIFE, {roleHome: role + joiner + home, school: school.toLowerCase(), effect: S.effect,
      spell: pickSpells[0] ? 'the ' + pickSpells[0] : 'a spell of their own making', rival: () => nameFrom('Caster', key) || 'an old rival'});
    ctx.notes = [
      {title: 'Signature spells', items: pickSpells.map(text => ({text}))},
      {title: 'Familiar', items: [{text: pick(lines(C.familiar))}]}
    ].filter(n => n.items.length);
    return compose(ctx, [
      `{name} is {roleHome}
{name}, {roleHome}, is known in every school of magic
Every apprentice has heard of {name}, {roleHome}`,
      `Their signature spell is {spell}, which calls up {effect}
{first} is best known for {spell}, which calls up {effect}
Nobody casts {spell} quite like {first}`,
      {p: .6, s: `{first} {deed}
The story everyone tells is how {first} {deed}`},
      {p: .5, s: `{first} {quirk}
Few know that {first} {quirk}`},
      `More than anything, {first} wants to {want}
{first} has a bitter rival in {rival}
{first} is still trying to {want}`
    ], 2);
  };

  // ---- Monsters ----
  const MONSTERS = {
    Swamp: {lives: 'that lurks in the deep marsh|that waits beneath the black water|that hunts along the reed beds', kind: 'a hulking swamp creature|a long, flat thing with too many teeth|a hag of the deep marsh|a giant toad with a taste for travellers',
      habitat: `deep, still pools in the marsh
reed beds where the mist never lifts
the sunken ruins of an old village
the roots of drowned trees`,
      sign: `bubbles rising where there is no fish
frogs falling silent all at once
the smell of rot on a dry day
reeds bent in a path no animal made`,
      weak: `fire, which it fears more than anything
salt thrown in its eyes
sunlight on dry ground
the sound of church bells`,
      look: 'It is the colour of mud and moves like it, too|Its eyes sit just above the water, like two pale lanterns|It is covered in weed and old bones'},
    Cave: {lives: 'that hunts the deep tunnels|that lives where no light has ever reached|that nests in the abandoned mines', kind: 'a blind, pale hunter of the deep tunnels|a giant spider the size of a cart|a slow, patient troll that hates daylight|a worm as wide as a mine shaft',
      habitat: `the deepest tunnels of abandoned mines
caves where no light has ever reached
underground rivers
the ruins of a fallen dwarf hold`,
      sign: `lanterns that gutter for no reason
the click of claws on stone
webs thick enough to walk on
bones gnawed clean and stacked`,
      weak: `bright light, which blinds it
loud noise, which confuses it
running water, which it will not cross
the smell of burning sage`,
      look: 'It has no eyes, only a wide, wet mouth|Its skin is white and almost see-through|It glows faintly in the dark'},
    Forest: {lives: 'that haunts the oldest part of the wood|that hunts between the trees without a sound|that lives in the heart of the forest', kind: 'a stalker that moves between the trees without a sound|a wolf the size of a horse|a hag who lives in a hollow oak|a walking tangle of thorn and bone',
      habitat: `the oldest, darkest part of the forest
clearings where no birds sing
the roots of a giant hollow tree
paths that are not on any map`,
      sign: `bark scratched in long lines at head height
birdsong stopping all at once
mushrooms growing in a perfect circle
the sound of your own footsteps echoed behind you`,
      weak: `cold iron
an axe blessed by a woodcutter's priest
fire, though it spreads fast
being called by its true name`,
      look: 'Moss and lichen grow along its back|It stands perfectly still, and is very easy to mistake for a tree|Its eyes glow green between the leaves'},
    Sea: {lives: 'that rises from the deep|that hunts the shipping lanes|that sleeps beneath the reef', kind: 'a serpent long enough to circle a ship|a crab as big as a fishing boat|a thing that sings sailors over the side|an eel with a mouth like a cave',
      habitat: `the deep trenches beyond the reef
shipwrecks at the bottom of the bay
the cold currents of the northern sea
sea caves that flood at high tide`,
      sign: `fish leaping out of the water all at once
the sea going suddenly glassy and still
scratches on the hull below the waterline
singing, far off, on a calm night`,
      weak: `harpoons tipped with silver
the light of a lighthouse
shallow water, where it cannot turn
a whistle that only it can hear`,
      look: 'Its scales shine like wet tar|Barnacles cover its back like armour|Its eyes are the size of shields'},
    Mountain: {lives: 'that rules the high peaks|that nests above the snow line|that guards the mountain pass', kind: 'a wyvern that nests on the highest crag|a troll that sleeps as stone by day|a great white ape of the snowfields|a roc big enough to carry off a cow',
      habitat: `the highest peaks above the snow line
ice caves under the glacier
narrow passes where avalanches fall
the ruins of an old watchtower`,
      sign: `rocks falling with no wind
huge footprints in fresh snow
goats fleeing down the mountain
a shadow passing over the sun`,
      weak: `sunlight, which turns it to stone
fire, which it fears
loud horns, which bring down snow on it
its own reflection, which drives it mad`,
      look: 'Its hide is as grey as granite|Frost clings to it like a second skin|It is far bigger than anything has a right to be up here'},
    Undead: {lives: 'that rose from an old grave|that walks the barrow moors|that will not stay buried', kind: 'a knight who died in battle and refused to stay dead|a hound that guards a grave|a pale walker of the barrow moors|a ghoul that haunts the old plague pits',
      habitat: `barrows and burial mounds
old battlefields
the crypts beneath ruined abbeys
graveyards where no one has been buried in a hundred years`,
      sign: `cold spots in a warm room
candles burning blue
the smell of fresh earth
dogs howling at an empty road`,
      weak: `silver
holy water
daylight
returning what was stolen from its grave`,
      look: 'Its armour is rusted through, and something dark moves inside it|Its eyes are two cold points of light|It moves in jerks, like a puppet on strings'},
    Eldritch: {lives: 'from beyond the edge of the world|that crawled out of a nightmare|that should not exist', kind: 'a thing from beyond the edge of the world|a shape that is hard to look at directly|a hunger that has learned to walk|a watcher with far too many eyes',
      habitat: `the spaces between the stars
the bottom of very deep wells
old libraries, in the books nobody reads
dreams, mostly`,
      sign: `clocks running backwards
whispering in a language you almost understand
shadows pointing the wrong way
nobody being able to remember what day it is`,
      weak: `being ignored completely
laughter, which it does not understand
forgetting its name
sunrise on the first day of spring`,
      look: 'It has a different number of eyes each time you count|Its outline flickers, like a candle flame|It is mostly mouth, and the mouth is mostly smiling'},
    Desert: {lives: 'that hunts the deep dunes|that waits beneath the sand|that preys on lost caravans', kind: 'a scorpion as big as a camel|a serpent that swims through sand like water|a ghoul that hunts lost caravans|a sphinx that eats anyone who answers wrong',
      habitat: `the deep dunes of the empty quarter
ruined desert temples
salt flats where nothing grows
the edges of a mirage`,
      sign: `sand moving against the wind
vultures circling something you cannot see
an oasis that was not there yesterday
the hiss of sand pouring into a hole`,
      weak: `cold, which slows it down
water thrown on it
mirrors, which reflect its gaze back
a riddle it cannot answer`,
      look: 'Its shell is the colour of the dunes|Heat shimmers off its back|Its eyes are like polished glass'},
    Sky: {lives: 'that rides the storm winds|that nests in the thunderclouds|that hunts from high above the clouds', kind: 'a roc that blots out the sun|a serpent that swims through the clouds|a harpy of the storm winds|a vast, gentle sky whale',
      habitat: `the tops of thunderclouds
the highest mountain peaks
floating islands
the winds above the open sea`,
      sign: `a sudden cold wind from nowhere
feathers as long as a man falling from a clear sky
lightning with no storm
birds flying in panicked flocks`,
      weak: `being grounded, where it is slow and clumsy
nets
the calm before a storm, when it must rest
shining mirrors, which dazzle it`,
      look: "Its wings stretch wider than a ship's sails|Its feathers crackle with static|It is so high up that it looks small, until it dives"}
  };
  FORGE.tales.monster = (ctx, key) => {
    const M = MONSTERS[key] || MONSTERS.Forest;
    // The creature is the last word of the name: a Cave Eel is an eel, a Mourning Bride is a bride.
    // A one-word name (Mirefang) is the creature's own name, not what it is, so it is simply a beast.
    const words = ctx.name.replace(/^the /i, '').split(' ').filter(Boolean);
    const noun = words.length > 1 ? words.pop().toLowerCase() : 'beast';
    const shapeless = /^(horror|thing|one|hunger|shape|choir|spawn|maw|mouth|ooze|guest|dreamer|watcher)$/.test(noun);
    const person = /^(hag|witch|troll|ogre|knight|bride|piper|walker|wight|ghoul|revenant|lich|siren|harpy|golem|giant|yeti)$/.test(noun);
    const size = shapeless ? 'nameless|shapeless|vast|silent' : person ? 'towering|gaunt|ancient|hulking' : 'giant|monstrous|huge|ancient';
    const kinds = M.lives.split('|').map(where => `a {${size}} ${noun} ${where}`);
    Object.assign(ctx, {kind: kinds, look: M.look.split('|'), place: nameFrom('Town', ['Rural', 'Medieval', 'Mountainous', 'Coastal']) || 'the old village',
      hunter: () => nameFrom('Real Names', ['United Kingdom', 'Irish', 'Germany']) || nameFrom('Fantasy', 'Dhampir'),
      deed: (key === 'Sea' ? 'dragged a whole fishing boat under\n' : key === 'Sky' ? `snatched the weathervane off the church spire
` : '') + `carried off a prize bull from the summer fair
chased a troop of knights all the way back to the castle
let a lost child sleep beside it and led them home in the morning
ate the mayor's carriage, horses and all`,
      ends: `Nobody has ever seen one up close and lived to describe it properly
A bounty for it has stood for {years} years, and nobody has claimed it
Most people think it is a story, which is exactly what it wants
The only known drawing of it was made by a child, and it is terrifying
It has not been seen in years, and that is not a comfort`});
    ctx.notes = [
      {title: 'Habitat', items: some(M.habitat, 2, ctx.used).map(text => ({text}))},
      {title: 'Signs it is near', items: some(M.sign, 2, ctx.used).map(text => ({text}))},
      {title: 'Weaknesses', items: some(M.weak, 2, ctx.used).map(text => ({text}))}
    ];
    return compose(ctx, [
      `{lead} is {kind}
{lead} is {kind}, feared by everyone in {place}
Ask anyone in {place} about {mid}, and they will tell you it is {kind}`,
      {p: .8, s: `{look}`},
      {p: .6, s: `It is said to have {deed}
The last time it was seen, it {deed}
The story everyone in {place} tells is how it {deed}`},
      {p: .4, s: `The monster hunter {hunter} has been tracking it for {years} years
{hunter} claims to have wounded it once, and has the scar to prove it`},
      `{ends}`
    ], 2);
  };
})();
