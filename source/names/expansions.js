// Add complete names to the base pools. Marked joins also extend the category's
// fragment vocabulary when a character profile uses hand-picked syllables.
function expandCharacter(group, style, male, female, surnames) {
  const data = catalog[group][style];
  const profile = blendProfiles.get(data);
  for (const [gender, seeds] of Object.entries({male, female})) {
    const marked = seeds.split(' ');
    data[gender] = [...new Set([...data[gender], ...marked.map(s => s.replace('/', ''))])];
    if (profile) profile[gender] += ' ' + marked.filter(s => s.includes('/')).join(' ');
  }
  data.last = [...new Set([...data.last, ...surnames.split(' ')])];
}
expandCharacter('Fantasy','Dwarven Names','Skal/drin Dun/rek Vol/gar Kaz/dun Ir/mek Thol/var','Hul/dis Gar/na Vel/dri Mor/kat Bryn/da Sol/vi','Kilnkeeper Basaltgate Bellringer Shaleward Tinmantle Orewarden Deepwell Redgranite');
expandCharacter('Fantasy','High Elf','Thal/ien Iri/dan Aer/eth Lor/aen Sil/ion Ver/eth','Ari/elle Cele/rin Mir/aeth Iri/wen Olo/riel Vae/neth','Ivyglass Daylark Auroraveil Reedharp Glassriver Saffronfall');
expandCharacter('Fantasy','Witch','Ober/on Ced/ric Em/rys Tob/in Wal/den Os/mund','Mar/is Helo/ise Vev/ina Ag/atha El/vera Lau/rel','Tallowmere Dovelatch Hushwell Woolwick Butterfern Applethorn');
expandCharacter('Fantasy','Orc','Zhor/mak Draz/ok Khor/vun Grum/ash Nar/gul Rok/thar Ghor/mek Bel/gruk','Kaz/ra Vor/sha Mek/ri Dar/zha Uth/ka Gol/vra Zen/ga Bar/shak','Ramthroat Cragwalker Tallowtusk Hailmaw Bronzeback Rivertooth Oathkeeper');
expandCharacter('Fantasy','Lizardmen','Chak/tal Xol/ren Kes/har Ith/sek Zek/tor Ssar/eth','Chis/ka Yez/ara Ith/sai Kor/issa Zhil/ri Suth/ra','Mirewatcher Ochrecrest Hollowreed Speckleback Sandrunner Rainfrill');
expandCharacter('Fantasy','Werewolf','Ald/ric Wul/fric Fen/lan Hal/vor Rus/kin Or/ven','Ash/lyn Kel/sin Fen/ra Ly/ska Hal/dis Mire/lle','Brackenridge Woldwalker Hollowpine Birchscar Ridgerunner Whitewillow');
expandCharacter('Fantasy','Vampire','Laz/are Isk/ander Niko/dim Teo/dor Otho/mar Cal/ix','Isa/vra Dom/inique Ves/na Ana/stasia Ele/onora Cal/ista','Vellmont Mourvane Duskchapel Greymarble Veyrac Orsini');
expandCharacter('Fantasy','Dhampir','Ras/mir El/ric Na/vin Tim/on Sil/vio Kos/tan','Dan/ica Lu/cera Nes/rin Sol/ene Jan/ira Ka/tia','Ashton Virelli Delmar Skelton Asterfell Coldwater');
expandCharacter('Fantasy','Goblin','Kib/bit Glim/zo Scram/ek Fuz/zik Bris/ko Nub/ren','Tiz/zle Pik/sha Fim/ra Krek/ki Glim/ri Bez/ka','Bottlecap Thimbletoe Waxwhisker Snailcart Spindlehook Porridgepot');
expandCharacter('Sci Fi','Cyberpunk','Ka/ito Ne/ven Ro/mek Vi/tor Da/zen Kes/ho','Mi/zue Na/oko Vi/rin I/ska Xe/nna Tsu/ki','Blindspot Codec Glassjack Lowlight Chroma Sideband');
expandCharacter('Sci Fi','Android','Om/ik Cyl/ix Vex/ar Tr/ion Ar/vox Ce/rix','Ne/xa Li/rix Cy/ana Si/nel Au/ra Vi/oxa','Filament Torsion Pulse Diode Membrane Sinter');
expandCharacter('Sci Fi','Spacefarer','Cas/pian Ar/vik Ze/vin Te/man Yi/lan So/mar','Elo/wen Ka/ori Na/ima Zi/rah Ve/lina O/sha','Equinox Azimuth Peregrine Zenith Deepwell Isobar');
expandCharacter('Mythology','Greek-Inspired','Acastus Melanthos Proteus Timon Eryx Glaucus','Alcyone Eudora Galatea Kallisto Phaenna Theano','Dolphinward Beecharp Saltvoice Cedarstaff Ramshorn Laurelhand');
expandCharacter('Mythology','Norse-Inspired','Gisli Bjarni Torsten Hakon Stein Hallvard','Ragnfrid Svanhild Herdis Ingeborg Ragnveig Thyri','Oathstone Foambreaker Ringgiver Redmane Whalevoice Skydancer');
expandCharacter('Mythology','Arthurian Legend','Palamedes Balin Balan Dagonet Lucan Driant','Soredamors Clarissant Angharad Blancheflor Alys Melisande','Fordwarden Greenmantle Lionsgate Ashswan Kingswell Greyfriar');

function expandTitles(group, style, left, right) {
  const data = catalog[group][style];
  data.parts.left.push(...words(left));
  data.parts.right.push(...words(right));
  data.titles = [...new Set(data.parts.left.flatMap(a => data.parts.right.filter(b => !repeats(a, b)).map(b => a + data.parts.joiner + b)))];
}
expandTitles('Fantasy','Ent','Hollyknoll|Beechstride|Sprucewhisper|Chestnutshade|Aspenveil|Yewhollow','of the Fallen Bridge|who Counts the Winters|the Sparrow Host|of the Deer Path|Keeper of Acorns|the Last Sapling');
expandTitles('Fantasy','Angel','Teloria|Imravel|Anithea|Solemir|Lethriel|Cavarim','of the Seventh Chime|Watcher of Crossroads|the Unseen Guest|Singer at Daybreak|of the White River|Keeper of Lost Letters');
expandTitles('Fantasy','Demon','Bazhul|Kharossa|Vaumak|Izzera|Dremul|Thessora','the Pearl Collector|of the Iron Orchard|the Uninvited Prince|Keeper of False Keys|the Last Creditor|of the Furnace Door');
expandTitles('Mythology','God','Yemora|Taruun|Iphera|Suveth|Nimara|Ombrel','of the Summer Flood|the Honey Gatherer|Keeper of Bridges|of the Second Sunrise|the Weaver of Sleep|Voice of the Mountain');
expandTitles('Place','World','Ulmar|Thess|Iolan|Prav|Quen|Zerath|Hesp|Kyr','avia|uria|ella|yth|eus|alon');
expandTitles('Place','Continent','Ular|Omen|Dres|Rhyv|Quor|Ydel|Vask|Pent','ovia|andra|essa|onia|aris|anor');
expandTitles('Place','Country','Wester|Velden|Marsh|Vinter|Arken|Eisen|Sunder|Thorn','reich|haven|stead|fell|strand|ford');
expandTitles('City','Coastal','Heron|Shale|Seal|Beacon|Mackerel|Tide|Marlin|Pilgrim','pool|bay|haven|landing|sound|point');
expandTitles('City','Inland','Wheat|Stag|Cairn|Flax|Crow|Willow|Linden|Hart','mill|stead|hill|wick|combe|hurst');
expandTitles('City','Futuristic','Parallax|Axiom|Vesper|Aphelion|Quartz|Radiant|Vector|Torus','Reach|Station|Hub|Terrace|Ring|Enclave');
expandTitles('Faction','Guild','Saffron|Tallow|Lacquer|Velvet|Pewter|Jasper|Gilded|Woollen','Bellfounders|Shipwrights|Lamplighters|Potters|Bookbinders|Luthiers');
expandTitles('Faction','Order','Jade|Opal|Hollow|Verdant|Garnet|Obsidian|Umber|Waning','Lancers|Companions|Riders|Custodians|Heralds|Pilgrims');
expandTitles('Faction','Rebel','Mountain|Exile|Dockside|Juniper|Quartermoon|Sparrow|Lowland|Torch','Council|Congress|Company|Federation|Partisans|Watch');
expandTitles('Religion','Faith','Children of the|Witnesses of the|Temple of the|Pilgrimage of the|Canticle of the','Hollow Mountain|Amber Seed|Hearth Flame|Tidal Moon|First Sparrow|Mirror Lake|Hidden Door|Violet Sky');
expandTitles('Religion','Monastic','Servants of the|Stewards of the|Priory of the|Daughters of the|Abbey of the','Bronze Key|Still Water|Walled Orchard|Quiet Hearth|White Crane|Cedar Bowl|Dawn Chorus|Ashen Tree');
expandTitles('Company','Industrial','Kestrel|Yarrow|Ninefold|Redbank|Cairnwell|Foreland|Tern|Halberd','Shipyards|Machine Works|Freight|Castings|Toolworks|Metals');
expandTitles('Company','Technology','Tangent|Relay|Fathom|Solstice|Trellis|Lucent|Cambium|Spectral','Photonics|Instruments|Semiconductors|Optics|Analytics|Circuits');
expandTitles('Bank','Commercial','Cairnbridge|Briarwood|Fairwater|Crownwell|Eastmere|Highgate|Redcliff|Seabrook','Merchant Bank|Private Bank|Exchange Bank|Investment Bank|Bank of Commerce');
expandTitles('Bank','Cooperative','Mill Creek|Copper Hills|Birch Landing|Farmers Crossing|Willow Plains|South Harbour','Community Credit Union|Mutual Society|Members Bank|Village Bank|Building Society');
expandTitles('Artifact','Relic','Brooch|Codex|Horn|Mantle|Coin|Needle|Wheel|Urn','of the Ninth Hour|of Forgotten Roads|of the Sleeping Queen|of Blue Fire|of the Tidekeeper|of Departed Voices');
expandTitles('Artifact','Enchanted','Opal|Garnet|Obsidian|Honey|Jasper|Verdant|Pearl|Velvet','Signet|Flute|Casket|Goblet|Astrolabe|Lantern');
for (const [kind, names] of Object.entries({
  Dog:' Banjo Buckley Chutney Dot Ember Fable Goose Hopper Jinx Kirby Ludo Marley Nutmeg Odie Patch Rocket Socks Truffle Umi Zorro',
  Cat:' Alba Bunting Cardamom Doodle Espresso Freckle Ginkgo Hobnob Ink Jellybean Kip Lychee Marmalade Orbit Pesto Quince Soot Tofu Vixen Yuzu',
  Companion:' Almond Berry Clove Dumpling Elmo Fidget Guava Huckleberry Indigo Jingle Lemon Marzipan Nectar Opie Pippin Quokka Sprout Twix Velvet Zuzu'
})) catalog.Pet[kind].titles.push(...names.trim().split(' '));

// Each tradition supplies its own vocabulary for original character names.
function addTradition(group, style, starts, maleEndings, femaleEndings, houses, houseEndings) {
  const entry = catalog[group][style];
  for (const [field, roots, endings] of [
    ['male', starts, maleEndings], ['female', starts, femaleEndings], ['last', houses, houseEndings]
  ]) {
    const additions = roots.split(' ').flatMap(root => endings.split(' ').map(end => root + end));
    entry[field] = [...new Set([...entry[field], ...additions])];
  }
}
addTradition('Fantasy','Dwarven Names','Baldr Brekk Daldr Eir Frund Guld Harr Jarn Keld Marn Neld Ordr Skarn Thrund Valdr Yng',
  'in ar ek ir un','a is ild una eva','Coal Pewter Garnet Oath Soot Lead Marble Geode Bell Hearth Grit Forge',
  'binder striker keeper delver warden carver caster smith');
addTradition('Fantasy','High Elf','Aerith Belar Calev Daeris Elun Faerith Galir Iluv Lethar Mirav Nelis Orith Selar Thael Velis Yll',
  'ion eth ian or an','iel ia elle ien isra','Lily Laurel Lumen Petal Seabird Dew Rose Violet Wisteria Cedar Ivory Laurel',
  'light river whisper drift veil wind branch bloom');
addTradition('Fantasy','Orc','Azh Brud Droz Ghor Hurg Ish Krag Lug Mord Narg Ozh Ruz Shag Thur Uld Zhur',
  'ak og un ash ek','ra a sha ri una','Brimstone Mammoth Bear Crag Furnace Gore Hail Ram Ravine Scorch Tar Thunder',
  'breaker biter runner keeper hide brow horn tread');
addTradition('Fantasy','Lizardmen','Ashk Chiss Dresh Ess Ghiss Ith Kess Liss Mesh Nesh Orsh Quiss Suth Thiss Vesh Xesh',
  'ak ek ith er osh','ara issa ari ia eri','Lotus Delta Heron Mire Lagoon Clay Cypress Mangrove Mud Rush Caiman Sand',
  'stalker glider crest frill swimmer stalk stripe tongue');
addTradition('Fantasy','Goblin','Bab Blip Chik Dibb Fizz Grib Jib Kett Krik Muzz Nib Pok Skiv Tibb Wib Zigg',
  'o it ik un et','a i ila ette ena','Bobbin Pickle Needle Candle Bucket Tinker Puddle Spoon Pebble Biscuit Snail Turnip',
  'nose boot stitch pocket tooth buckle heel wick');
addTradition('Fantasy','Vampire','Aver Belis Corv Damar Emer Flor Gavrel Ilar Jovar Laz Merov Nicor Ostel Ravel Sevran Valer',
  'ian us io en is','ina ella ia ette ona','Cypress Hallow Mourn Velvet Chalice Briar Nightingale Wraith Dusk Violet Crow Sable',
  'court chapel house vale manor hall bourne crest');
addTradition('Fantasy','Dhampir','Alv Bast Cor Dan Elv Flor Gav Hal Isav Jor Lir Mir Ner Orl Sor Ter',
  'an ian en is io','ena ia ine ella isa','Glass Mist Ember Briar Candle Twilight Copper Mistle Ash Rowan Dawn Fog',
  'crest hill walk gate grove well lane watch');
addTradition('Fantasy','Werewolf','Alv Bren Dag Eld Falk Grev Halv Ing Jor Kel Lor Nor Ragn Sil Tor Varn',
  'en ar ik an or','a evi ina is una','Thicket Fir Rime Heather Hound Briar Wold Stag Gorse Larch Hollow Hawthorn',
  'track ridge field fell hollow reach wood howl');
addTradition('Sci Fi','Android','Axi Brin Cal Delt Ex Flux Gyr Hel Irix Jax Kel Lum Nix Orb Syn Vex',
  'on os ex al en','a ia ela ina yne','Boron Photon Xenon Argon Iridium Helium Cobalt Radon Lithium Silicon Quartz Ferrite',
  'link core drive matrix grid loop strand pulse');
addTradition('Sci Fi','Spacefarer','Al Bren Cer Dav Esh Fen Gal Hel Iv Jes Ker Len Mir Nav Sol Ven',
  'on an ik en ios','ia ena ira yna is','Helio Astro Tidal Deep Keel Orbital Halo Zenith Drift Void Solar Stellar',
  'wake trail shore sail watch beacon reach mark');
addTradition('Sci Fi','Cyberpunk','Ar Bit Cay Dex En Flux Hex Iso Jax Kiv Lyn Mox Nok Pax Riz Syn',
  'o en ix ar on','a ia ena ira i','Chrome Ghost Null Shift Bit Glass Hush Byte Neon Pixel Trace Wire',
  'runner jack link line lock shift wave cast');
expandCharacter('Mythology','Greek-Inspired','Alkaios Alkinoos Ariston Bias Damas Euenos Hektor Idomeneus Kleon Lykos Myron Nikandros Orestes Pausanias Pindaros Telamon Xenon Zethos','Alkmene Ariste Berenike Charikleia Chrysothemis Deianeira Erato Euterpe Galene Hekabe Ilione Korinna Leto Myrine Nausicaa Polyxena Semele Xanthippe','Thornlyre Bullkeeper Beesinger Stoneoar Cedarwreath Palmshield Olivepress Saffronvoice Wavewalker Honeyveil Pomegranatebough Claymask');
expandCharacter('Mythology','Norse-Inspired','Arnvid Brandr Bersi Dagfinn Eysteinn Frosti Geirmund Hallstein Ingolf Jostein Kjartan Orvar Ragnvald Skuli Toralf Ulv Viljar Yngvar','Arnbjorg Bergljot Dagfrid Eydis Freydis Geirlaug Hjordis Jofrid Katla Oddny Ragnveig Sigrun Steinunn Thordis Unnr Valgerd Yngvild','Cloudspear Icewarden Bearchild Windrower Yewshield Sealsong Duskhelm Longkeel Fernmark Wavebraid Crowrunner Driftwood');
expandCharacter('Mythology','Arthurian Legend','Accolon Agravaine Angusel Baudwin Cador Calogrenant Carados Colgrevance Dinadan Dodinel Erec Feirefiz Galeschin Leodegrance Lucanor Mador Meliodas Segwarides','Arianwen Belisent Brisen Caelia Dindraine Elyzabel Fenice Floree Gloriant Laudomia Lore Lynette Morfydd Olwen Orgeluse Soredamor Tryamour Ysolt','Falconbridge Eglantine Snowmantle Whitechapel Lilymere Swanfield Hartshorn Applewatch Kingsmill Hazeldell Cloverburn Goldspur');

function addFantasyCharacter(style, male, female, roots, endings) {
  const unmark = seeds => seeds.replaceAll('/', '').replaceAll(' ', '|');
  fantasy[style] = character(unmark(male), unmark(female), roots, endings, '');
  blendCharacter(fantasy[style], male, female);
}
addFantasyCharacter('Elf',
  'Fen/ric Tam/lin Lin/del Ros/kin Bir/ren Tal/vin El/wick Cor/rel Ren/lan Gil/wyn Wes/pen Mer/rit',
  'Pip/ra Fen/na Nim/bel Bryn/nis Lis/ka Tes/lin Kel/si Ros/wit Hed/da Min/net Bel/rin Wen/na',
  'Hazel|Alder|Birch|Fern|Briar|Reed|Moss|Wren|Hare|Brook|Beech|Clover',
  'step|weaver|brook|whistle|runner|watch|bough|leaf');
addFantasyCharacter('Dragon',
  'Vyr/ak Kor/zath Rhaz/uun Pyr/anth Zor/agos Drav/osk Ith/rak Ul/varn Thar/ax Oth/ryx Grax/or Mal/kar',
  'Az/rith Syr/asha Ves/rya Khaz/ira Oth/ara Rhyz/eth Pyr/essa Zhur/avi Thes/ura Ul/sera Ix/ara Vor/iska',
  'Cinder|Obsidian|Thunder|Basalt|Ember|Glacier|Copper|Flint|Tempest|Frost|Ash|Crag',
  'wing|scale|fang|claw|crest|horn|maw|spine');


// Witches are women here. Their men's names, and the engine syllables that go with them, start the Wizard category.
{
  const witch = fantasy.Witch, witchProfile = blendProfiles.get(witch);
  fantasy.Wizard = {
    male: [...new Set([...witch.male, ...words('Alaric|Archibald|Aurelius|Balthazar|Caspian|Cornelius|Edwin|Erasmus|Evander|Hieronymus|Isidore|Leopold|Magnus|Malachai|Melchior|Mordecai|Octavius|Prospero|Ptolemy|Rasmus|Septimus|Silvanus|Solomon|Theodric|Tobias|Ulric|Valerius|Xavier|Zacharias|Zoltan')])],
    last: [...combine('Star|Rune|Moon|Ember|Storm|Frost|Sage|Ash|Silver|Shadow|Crystal|Thorn', 'weaver|caster|ward|scribe|mantle|staff|lore|binder|gazer|whisper', ''),
      ...words('Greycloak|Quillfeather|Inkwell|Spellwright|Tomekeeper|Hollowstaff|Candlewick|Owlbeard')],
    genders: ['male']
  };
  blendProfiles.set(fantasy.Wizard, {male: witchProfile.male});
  delete witch.male;
  delete witchProfile.male;
  witch.genders = ['female'];
}
