const real = catalog['Real Names'];
real.American.aliases = 'United States of America USA US';
real.Irish.aliases = 'Ireland Éire IE IRL';
real.Australian.aliases = 'Australia AU AUS';
// The full country lists are merged at build time (tools/build-lazy.js); the app fetches them as real-names.js when needed.
if (typeof countries !== 'undefined') Object.assign(real, countries);

function rename(collection, oldKey, newKey) {
  collection[newKey] = collection[oldKey];
  delete collection[oldKey];
}
rename(catalog.Fantasy, 'High Elves', 'High Elf');
rename(catalog.Fantasy, 'Witch Covens', 'Witch');
const words = text => text.split('|');
// Two halves that repeat each other make no name: "The Hollow" + "Hollow", "Berg" + "berg", "Sky Lens" + "of the Sky People".
const STOP_WORDS = new Set(['the', 'and', 'of', 'a', 'an']);
function repeats(a, b) {
  const wa = (a.toLowerCase().match(/\p{L}{3,}/gu) || []).filter(w => !STOP_WORDS.has(w)), wb = b.toLowerCase().match(/\p{L}{3,}/gu) || [];
  const al = a.toLowerCase(), bl = b.toLowerCase().trim();
  return wa.some(w => wb.includes(w)) || (al.length >= 3 && bl.length >= 3 && (bl.startsWith(al) || al.endsWith(bl)));
}
function combine(left, right, joiner) {
  return [...new Set(words(left).flatMap(a => words(right).filter(b => !repeats(a, b)).map(b => a + joiner + b)))];
}
function character(male, female, roots, endings, note) {
  return {male:words(male), female:words(female), last:combine(roots,endings,''), lastParts:{left:words(roots), right:words(endings), joiner:''}, note};
}
function titles(left, right, joiner, note) {
  return {titles:combine(left,right,joiner), parts:{left:words(left), right:words(right), joiner}, note};
}
function epithets(given, descriptors, note) {
  return titles(given,descriptors,', ',note);
}
const fantasy = catalog.Fantasy;
fantasy.Orc = character('Goruk|Braknar|Urzog|Kargan|Throk|Durgash|Mogran|Varkul|Ghazak|Urgath|Borgul|Ruzak','Urgra|Korga|Mazha|Gharra|Thurga|Zagra|Rukha|Vorga|Drezha|Shagra|Brakka|Oshka','Iron|Flint|Ash|Boar|Storm|Red|Ember|Stone|Bone|Wolf','tusk|hand|jaw|fist|hide|scar|stride|heart','Given names pair with bynames drawn from animals, materials and memorable deeds.');
fantasy.Ent = epithets('Alderwake|Burrbark|Mossroot|Elderbend|Hollowbough|Hazelbranch|Oakmurmur|Birchstep|Willowsong|Ashward|Thistledown|Rowanreach','Keeper of Ferns|the Rain Listener|of the Old Grove|the Slow Walker|Friend of Finches|the Hollow Singer|of Seven Springs|Shelter of Owls','Tree names and patient, place-bound epithets suit a forest guardian.');
fantasy.Lizardmen = character('Sszar|Kethik|Azhek|Sarekh|Xilak|Zassik|Teshin|Veshk|Issar|Sorek','Sazha|Xirri|Zeska|Ishara|Vessith|Kethra|Tisza|Azri|Shetzi|Kassia','Reed|Amber|Silt|Black|Jade|Marsh|Copper|Sun','scale|crest|talon|frill|coil|claw|back','Hissing given names pair with markings and features of a wetland home.');
fantasy.Werewolf = character('Toren|Emil|Garran|Viktor|Reeve|Marek|Calder|Ivar|Ronan|Silas|Fenn|Jory','Runa|Maera|Greta|Vera|Hesta|Nessa|Tova|Ilse|Freya|Maren|Brenna|Willa','Winter|Moor|Raven|Pine|Ash|Thorn|Frost|Lone','wood|ridge|howl|trail|fell|brook|claw|vale','Woodland surnames can pass as family names while hinting at a pack’s territory.');
fantasy.Vampire = character('Cassian|Severin|Vasile|Lucien|Dorian|Aurel|Bastien|Valerian|Emeric|Corvin','Lenore|Marcella|Vespera|Odette|Serafina|Carmine|Isolde|Lavinia|Mirela|Sabine','Black|Raven|Rose|Night|Ash|Thorn|Mist|Winter','court|mere|wick|croft|bourne|vale|hall|grave','Old estate names give these vampires a family history.');
fantasy.Dhampir = character('Adrien|Milan|Stefan|Nico|Kieran|Lucan|Elias|Dain|Rafe|Tavian','Mira|Anya|Elena|Tessa|Nadia|Irena|Liora|Vera|Alina|Sera','Dusk|Dawn|Silver|Ash|Ember|Sable|Grey|Rose','vale|bridge|ward|brook|cross|field|well|ford','Names for characters of human and vampire ancestry blend familiar first names with surnames that evoke dusk and dawn.');
fantasy.Goblin = character('Nib|Skrit|Gribbo|Tink|Vek|Rikkit|Zob|Krag|Puck|Dreg','Vikka|Rizzi|Ketta|Zikri|Nettle|Bixi|Tinka|Nim|Grissa|Skit','Brass|Button|Cinder|Copper|Kettle|Moss|Rust|Tin','cap|foot|hook|nose|pocket|pot|snout|tooth','Small finds, workshop scraps and nicknames inspire these goblin surnames.');
fantasy.Angel = epithets('Auriel|Neriel|Elaris|Seravel|Ithiel|Oravel|Lumael|Caelith|Avariel|Tiravel','Keeper of Dawn|the Quiet Witness|Herald of Mercy|the Last Lantern|Singer of Tides|the Gatewarden|Bearer of Rain|Warden of Stars','Invented celestial names pair with an office, a promise or a sign in the sky.');
fantasy.Demon = epithets('Vorzath|Azhrek|Thamur|Nerezha|Ulvek|Malzora|Khalreth|Ivrath|Drazhul|Ossara','the Cinder Judge|of the Ninth Bell|Keeper of Debts|the Hollow Guest|the Velvet Thorn|Speaker in Ash|the Candle Eater|of the Empty Throne','Each invented infernal name carries an epithet suggesting a bargain, appetite or domain.');
catalog.Mythology.God = epithets('Othara|Vaelos|Merith|Solen|Iovar|Avelis|Thyraen|Koreth|Maelia|Oruun|Seresh|Ilyon','Keeper of Embers|Weaver of Seasons|the Copper Moon|of the First Harvest|Shepherd of Storms|of the Quiet Sea|Guardian of Doorways|the Returning Star','Original deity names suggest a domain for an invented pantheon.');
catalog.Place = {
  Continent:titles('Arav|Belor|Cael|Eldor|Istr|Kelar|Lorav|Merid|Narav|Orith|Solan|Tavar','ia|ara|ea|ora|eth|on|une|is','','Invented continental names use broad vowels and endings suited to a world map.'),
  Country:titles('Alder|Bren|Cair|Dorn|Elvar|Falken|Glen|Haven|Iver|Keld|Rosen|Val','mark|land|mere|heim|vale|gard|holm|wick','','Fictional country names combine a regional stem with a territorial ending.'),
  World:titles('Aeth|Bel|Caer|Ely|Ith|Kael|Lum|Mer|Ner|Or|Syl|Vel','ara|ion|essa|ovar|una|aris|oria|eth','','Coined names for planets, imagined worlds and distant realms.')
};
catalog.City = {
  Coastal:titles('Amber|Anchor|Brine|Coral|Drift|Gull|Pearl|Reed|Salt|Silver','haven|mouth|port|quay|reach|strand|water|wick','','Harbours, estuaries and the things traded there inspire these coastal cities.'),
  Inland:titles('Alder|Ash|Barrow|Bell|Briar|Copper|Elm|Fox|Oak|Stone','bridge|bury|cross|field|ford|gate|market|well','','These fictional settlements take their names from landmarks and meeting places.'),
  Futuristic:titles('Arc|Astra|Cobalt|Delta|Halo|Ion|Lumen|Nova|Prism|Zenith','Arcology|Basin|Central|City|District|Heights|Nexus|Spire',' ','Names for settlements on a future Earth or a distant colony.')
};
catalog.Faction = {
  Guild:titles('Amber|Ashen|Brass|Copper|Emerald|Golden|Iron|Ivory|Sable|Silver','Artificers|Cartographers|Chandlers|Couriers|Glassworkers|Navigators|Scribes|Weavers',' ','Trade and craft guilds named for their colours, materials and members.'),
  Rebel:titles('Crimson|Dawn|Ember|Free|Frontier|Iron|Lantern|Hearth|River|Thorn','Assembly|Brigade|Coalition|Compact|Front|League|Movement|Union',' ','Fictional movements named for a shared symbol and how their members organise.'),
  Order:titles('Argent|Ashen|Bronze|Cinder|Emerald|Ivory|Midnight|Sable|Scarlet|Violet','Blades|Circle|Conclave|Covenant|Guard|Knights|Sentinels|Wardens',' ','Orders and alliances that might bear a shared banner.')
};
catalog.Religion = {
  Religion:titles('Aurel|Vaelor|Solen|Thessar|Orun|Ithr|Kalar|Merov|Nym|Seren|Astar|Lumen','ism|ian Creed|ic Church|ite Rite|ian Covenant|ic Doctrine|ite Way|ian Faith','','Names for whole invented religions, from a founder or sacred place plus a word for the faith.'),
  Faith:titles('Way of the|Path of the|Faith of the|Tradition of the|Vigil of the|Church of the','Returning Tide|Open Hand|First Flame|Silver Orchard|Quiet Star|Seven Wells|Morning Bell|Unbroken Thread',' ','Invented faiths take their names from a central image or observance.'),
  Monastic:titles('Order of the|Sisters of the|Brothers of the|Fellowship of the|Keepers of the|Community of the','Open Book|Silent Gate|Copper Lantern|Winter Garden|Distant Shore|Little Bell|Last Orchard|Living Spring',' ','Names for fictional religious communities built around a common practice.')
};
catalog.Faction.Rebel.displayName = 'Rebel Movement';
catalog.Company = {
  Industrial:titles('Alder|Atlas|Beacon|Bridgewell|Copperleaf|Falcon|Harbour|Meridian|Northline|Westmere','Engineering|Fabrication|Foundry|Industries|Manufacturing|Materials|Supply|Works',' ','Invented trade names for manufacturers and engineering firms.'),
  Technology:titles('Amber|Arcfield|Brightwell|Cobalt|Helio|Ionwell|Lattice|Northstar|Orion|Signal','Computing|Devices|Dynamics|Labs|Networks|Robotics|Systems|Technologies',' ','Invented brands for software, electronics and robotics companies.')
};
catalog.Bank = {
  Commercial:titles('Alder|Bridgewater|Coppergate|Fairhaven|Keystone|Meridian|Oakline|Riverbend|Stonebridge|Westhaven','Bank|Banking Group|Capital Bank|Commercial Bank|Financial Group|National Bank|Savings Bank|Trust Bank',' ','Fictional bank names use place names and institutional terms.'),
  Cooperative:titles('Cedar Valley|East Harbour|Foundry Hill|Greenfield|Lake District|Northgate|Orchard Hill|Riverside|South Point|West Vale','Community Bank|Cooperative Bank|Credit Union|Mutual Bank|Savings Cooperative|Savings Society',' ','Community-oriented financial institutions named for a place and ownership model.')
};
catalog.Artifact = {
  Relic:titles('Bell|Chalice|Crown|Key|Lantern|Mask|Mirror|Ring|Seal|Tablet','of Ashes|of First Light|of Hidden Doors|of Hollow Stars|of Last Winter|of Seven Rivers|of Silent Kings|of the Turning Tide',' ','A tangible relic paired with a title that hints at its history.'),
  Enchanted:titles('Amber|Ashen|Crystal|Dusk|Ember|Frost|Ivory|Moon|Sable|Star','Compass|Diadem|Hourglass|Lens|Locket|Prism|Spindle|Wand',' ','Materials and celestial motifs give magical objects a distinctive identity.')
};
catalog.Pet = {};
for (const [kind, choices] of Object.entries({
  Dog:'Arlo|Bandit|Bear|Biscuit|Bonnie|Bramble|Buddy|Clover|Copper|Daisy|Dusty|Finn|Frankie|Hazel|Jasper|Maple|Milo|Mochi|Olive|Pepper|Pip|Poppy|Romy|Scout|Teddy|Wally',
  Cat:'Basil|Bean|Button|Cleo|Cosmo|Cricket|Fig|Ginger|Juniper|Luna|Mabel|Miso|Mittens|Moth|Nori|Nyx|Olive|Peaches|Pepper|Pickle|Plum|Saffron|Salem|Smudge|Tansy|Toast',
  Companion:'Acorn|Boba|Bramble|Buttons|Chai|Clover|Cricket|Echo|Fern|Fizz|Gizmo|Ivy|Kiwi|Mango|Mochi|Nimbus|Noodle|Pebble|Pip|Pixel|Puck|Sage|Sunny|Tango|Waffles|Willow'
})) catalog.Pet[kind] = {titles:words(choices),note:'Short, distinctive call names for a companion animal.'};
rename(catalog['Sci Fi'], 'Spacefarers', 'Spacefarer');
rename(catalog['Sci Fi'], 'Androids', 'Android');
