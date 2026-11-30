// A shared note describes a tradition that crosses modern borders. (The Real World notes are kept with each country's
// names in the public names repository; the notes below are for invented and fictional categories.)
function origin(collection, keys, note) {
  for (const key of keys.split('|')) collection[key].note = note.replaceAll('{place}', key);
}

const fictionalOrigins = {
  Fantasy: {
    'Dwarven Names': 'Dwarfs appear as skilled smiths in medieval Norse stories. These fictional families carry that craft into surnames such as Slatehand, joining a material to the hand that works it.',
    'High Elf': 'High elves in modern fantasy often belong to ancient courts. Long vowels in Aelion and luminous surnames such as Auroraveil give these invented names a ceremonial sound.',
    Elf: 'Elves have roots in Germanic folklore. This woodland interpretation favours short given names and bynames drawn from everyday forest life, such as Fenna Hazelstep.',
    Dragon: 'European dragon tales often identify a beast by a striking feature or deed. Here an invented name such as Vyrak pairs with Cinderwing, a byname another creature might give it after seeing it fly.',
    Orc: 'Modern fantasy developed orcs into peoples with languages of their own. Here clipped syllables form given names such as Brakka, while Emberjaw reads like a byname earned in a fight.',
    Wizard: 'Wizards of legend, from Merlin to the court astrologers of Renaissance Europe, were scholars as much as spellcasters. Learned given names pair with surnames such as Starweaver, drawn from the sky, the study and the staff.',
    Witch: 'European folk tales often place witches close to village life. Familiar given names pair with surnames such as Mothwell, drawn from the gardens, wells and night creatures around a cottage.',
    Ent: 'The word ent comes from Old English, where it meant a giant. These tree guardians carry the idea of a long life into names such as Alderwake, Keeper of Ferns.',
    Lizardmen: 'Reptilian peoples became familiar through pulp adventure and fantasy games. These invented names use hissing sounds and bynames such as Reedscale to describe both habitat and appearance.',
    Werewolf: 'European werewolf tales follow people who take wolf form. A human given name and a surname such as Winterwood let the creature’s other life linger in the name.',
    Vampire: 'Gothic fiction gave the vampire an enduring aristocratic image. Formal given names and estate-like surnames such as Blackcourt echo that literary tradition.',
    Dhampir: 'In Balkan folklore, a dhampir could be the child of a vampire and a human. Everyday given names paired with shadowed bynames such as Duskvale suggest that divided inheritance.',
    Goblin: 'Goblins in European folk tales are often small household pests or tricksters. Short names such as Nib and scavenged-object surnames such as Brasscap suit that mischievous role.',
    Angel: 'In Jewish and Christian traditions, angel names such as Gabriel contain the Hebrew element El, meaning God. These fictional messengers borrow that sound and add titles describing their duties.',
    Demon: 'Grimoires often catalogued spirits by name, rank and office. Invented titles such as the Cinder Judge borrow that idea of a supernatural court with jobs to fill.'
  },
  'Sci Fi': {
    Cyberpunk: 'Cyberpunk fiction of the 1980s brought hacker handles and street aliases into futuristic cities. Short names such as Axel pair with technical words such as Relay.',
    Spacefarer: 'Space adventure fiction adapted the crews and voyages of maritime stories to travel between planets. Meridian echoes the navigation vocabulary that travelled with them.',
    Android: 'Science fiction has given artificial people both human names and machine designations. Aven Vector pairs a pronounceable given name with a term from mathematics.'
  },
  Mythology: {
    'Greek-Inspired': 'Ancient Greek poetry often identified heroes by a recurring epithet. These fictional bynames follow that habit, using imagery such as an olive crown to make a character memorable.',
    'Norse-Inspired': 'Norse saga characters often carry bynames recalling appearance, kin or deeds. These names pair Scandinavian given names with invented compounds such as Ravenward.',
    'Arthurian Legend': 'Medieval Welsh, French and English storytellers passed Arthur’s knights between languages. Names such as Gareth come from that literary tradition, while Lakeward echoes the legends’ enchanted waters.',
    God: 'Ancient worshippers often addressed a deity by an epithet for a power, place or role. These invented divine names follow that pattern with titles such as Keeper of Embers.'
  },
  Place: {
    Continent: 'Mapmakers have long adapted older regional and peoples’ names for larger landmasses. These imaginary continents use broad regional endings such as the -ia in Aravia.',
    Country: 'Country names can grow from a people, a ruler or a borderland. Aldermark borrows mark, an old word for a frontier territory, to suggest a country that began on a border.',
    World: 'Astronomers drew on classical mythology to name planets, and science fiction extended the practice to imaginary worlds. Names such as Aethara are coined to stand alone on a star chart.'
  },
  City: {
    Coastal: 'Harbours and sheltered anchorages often gave coastal settlements their names. Amberhaven follows that pattern by naming the refuge that might first have drawn sailors ashore.',
    Inland: 'Inland towns often grew around a river crossing or market. Alderbridge imagines a landmark that travellers could name before there was a town around it.',
    Futuristic: 'Science fiction borrowed terms from urban planning to imagine whole cities inside vast structures. Arcology combines architecture and ecology and serves here as a city-name element.'
  },
  Faction: {
    Guild: 'Medieval craft guilds often took their identity from the work their members shared. The Amber Artificers follow that pattern, with a material and a trade in one name.',
    Rebel: 'Revolutionary movements have rallied around political assemblies, colours and shared emblems. Crimson Assembly draws on that practice to suggest a group that chose its own banner.',
    Order: 'Medieval knightly orders often took names from a patron or emblem. Argent Blades borrows the heraldic word for silver to give an invented order a visible badge.'
  },
  Religion: {
    Faith: 'Religious traditions have used images of paths and journeys to describe a way of life. Way of the Returning Tide imagines a faith whose followers see an example in the sea.',
    Religion: 'Real religions are often named for a founder, a teaching or a sacred place, then given a word such as creed, church or way. These invented names follow that pattern, as in Aurelism or the Thessaric Church.',
    Monastic: 'Monastic communities often took names from a founder, home or devotion. Order of the Open Book imagines a community named for an object central to its daily practice.'
  },
  Company: {
    Industrial: 'Industrial firms often put a founder’s name or home town beside the trade they practised. Alder Engineering follows the naming pattern once painted on factory gates.',
    Technology: 'Early computing businesses often spelled out their speciality in the company name. Amber Computing pairs that older descriptive form with a short, memorable brand word.'
  },
  Bank: {
    Commercial: 'Banks have long traded under the names of founders, towns and regions to signal a familiar institution. Alder Bank borrows that compact naming style.',
    Cooperative: 'Cooperative banking grew from members pooling savings and credit. Place-based names such as Cedar Valley Community Bank suggest the neighbours an institution was formed to serve.'
  },
  Artifact: {
    Relic: 'Relics have often been identified by their connection to a person, place or event. Bell of Ashes follows that pattern, leaving a trace of an imagined history in the object’s name.',
    Enchanted: 'Fairy tales often turn an everyday possession into a magical object with one unusual property. Amber Compass starts with an ordinary tool and singles it out by its material.'
  },
  Pet: {
    Dog: 'People have named dogs after colours, traits and people for centuries. Arlo continues the custom of bringing a human given name into the household as a dog’s call name.',
    Cat: 'Domestic cats have long received human nicknames as well as names for markings and habits. Basil fits both the personal-name tradition and the custom of borrowing from the kitchen garden.',
    Companion: 'Household pets have often been named for small, familiar things. Acorn draws on that affectionate custom and can suit a companion of almost any species.'
  }
};
for (const [section, entries] of Object.entries(fictionalOrigins)) {
  for (const [name, note] of Object.entries(entries)) catalog[section][name].note = note;
}
