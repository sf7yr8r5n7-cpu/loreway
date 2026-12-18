N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['azru']={'story':"""Aztec Ruins has nothing to do with the Aztecs. American settlers in the 1800s assumed the great stone buildings along the Animas River in northwest New Mexico must have been built by the Aztecs of Mexico, and the name stuck. They were actually built by Ancestral Puebloan people between about 1100 and 1275.

The largest, the West Ruin, had about 400 rooms, some three stories tall, and many of its original wooden roof beams survive. It had close ties to Chaco Canyon, about 55 miles south. In the 1930s, archaeologist Earl Morris rebuilt the Great Kiva, a round ceremonial room over 40 feet across, so visitors can step inside one.

Aztec Ruins became a national monument in 1923 and is part of the Chaco Culture World Heritage Site. Pueblo people today consider it an ancestral home.""",
'trivia':[T("Who built Aztec Ruins?",["The Aztecs","Ancestral Puebloans","Spanish missionaries","Navajo"],1,"Settlers misnamed it."),
T("What did Earl Morris rebuild in the 1930s?",["A tower","The Great Kiva","A church","A dam"],1,"Visitors can step inside."),
T("Which famous site was Aztec closely tied to?",["Mesa Verde","Chaco Canyon","Bandelier","Taos"],1,"About 55 miles south.")],'refs':R('azru')}
L['band']={'story':"""In Frijoles Canyon, west of Santa Fe, the cliffs are made of soft volcanic tuff from huge eruptions more than a million years ago. Between about 1150 and 1550, Ancestral Pueblo people carved rooms, called cavates, into the cliffs and built houses against them. On the canyon floor, the round village of Tyuonyi had about 400 rooms.

Visitors can climb ladders into some cavates. A series of ladders climbs about 140 feet up the cliff to Alcove House, a ceremonial site. The people later moved to the Rio Grande, and their descendants live at Cochiti, San Ildefonso and other pueblos today.

In 1880, the Swiss-American scholar Adolph Bandelier was guided to the canyon by José Montoya of Cochiti Pueblo, and he became fascinated with it. The monument, created in 1916, is named after him. Its visitor buildings were built by the Civilian Conservation Corps in the 1930s.""",
'trivia':[T("What are cavates?",["Rooms carved into soft cliffs","Pottery","Ladders","Canoes"],0,"The cliffs are volcanic tuff."),
T("Who guided Adolph Bandelier to the canyon?",["José Montoya of Cochiti","Kit Carson","Coronado","A ranger"],0,"In 1880."),
T("What is Alcove House?",["A hotel","A ceremonial site high on the cliff","A visitor center","A cave lake"],1,"Reached by ladders about 140 feet up.")],'refs':R('band')}
L['cavo']={'story':"""Capulin Volcano, in northeast New Mexico, is a nearly perfect cinder cone that rises about 1,300 feet above the surrounding plains. It erupted roughly 60,000 years ago, throwing out cinders that piled into a symmetrical cone, and lava that spread for miles. It's been quiet ever since.

A road spirals up the outside of the cone to a parking area at the rim, where a trail circles the crater, and a path leads down to the vent. On clear days you can see four states.

Nearby is the Folsom site, where in 1908 a Black cowboy named George McJunkin noticed large bones in an arroyo. Scientists later found stone spear points among the bones of extinct bison, proving people were in North America more than 10,000 years ago. Capulin became a national monument in 1916.""",
'trivia':[T("What kind of volcano is Capulin?",["Shield volcano","Cinder cone","Stratovolcano","Supervolcano"],1,"It's nearly perfectly symmetrical."),
T("About when did Capulin erupt?",["60 years ago","6,000 years ago","60,000 years ago","60 million years ago"],2,"It's been quiet since."),
T("Who found the bones at the nearby Folsom site?",["George McJunkin","Kit Carson","Earl Morris","Jim White"],0,"His find proved early people lived here.")],'refs':R('cavo')}
L['cave']={'story':"""Under the Guadalupe Mountains lies an ancient reef that formed in a shallow sea about 265 million years ago. Much later, sulfuric acid rising from oil deposits below dissolved the limestone, carving more than 119 caves. Carlsbad Cavern's Big Room is about 8 acres, one of the largest cave chambers in North America, decorated with stalactites, stalagmites and columns.

Native peoples knew the cave entrance for thousands of years. Around 1898, a teenage cowboy named Jim White explored deep inside with a homemade wire ladder and a kerosene lantern, and he spent years showing it to others. It became a national monument in 1923 and a national park in 1930.

On summer evenings, hundreds of thousands of Brazilian free-tailed bats spiral out of the cave entrance to hunt insects, while visitors watch from an amphitheater.""",
'trivia':[T("What formed Carlsbad's caves?",["Lava","Sulfuric acid dissolving limestone","Glaciers","Earthquakes"],1,"It rose from oil deposits."),
T("Who explored the cave around 1898?",["Jim White","Kit Carson","John Muir","Stephen Bishop"],0,"He used a homemade wire ladder."),
T("What flies out of the cave on summer evenings?",["Swallows","Bats","Moths only","Owls"],1,"Brazilian free-tailed bats.")],'refs':R('cave')}
L['chcu']={'story':"""Between about 850 and 1150, Chaco Canyon in northwest New Mexico was the center of the Ancestral Puebloan world. People built huge multistory stone great houses here. Pueblo Bonito, the largest, had around 600 rooms and rose four or five stories.

Chaco was linked to dozens of outlying communities by wide, remarkably straight roads running across the desert, some for many miles. Its buildings and markings show careful attention to the sun and moon; some walls line up with the solstices and the moon's long cycles. Traders brought turquoise, shells, copper bells and scarlet macaws from as far as Mexico.

Chaco was named a World Heritage Site in 1987, and it's an International Dark Sky Park. Pueblo peoples and the Navajo consider it a sacred place.""",
'trivia':[T("What is Pueblo Bonito?",["A river","The largest great house at Chaco","A modern town","A mountain"],1,"It had around 600 rooms."),
T("What's unusual about Chaco's roads?",["They're paved","They run remarkably straight across the desert","They're underground","They're made of wood"],1,"Some run for many miles."),
T("Which colorful birds were traded to Chaco?",["Parrots from Africa","Scarlet macaws from Mexico","Flamingos","Peacocks"],1,"Along with turquoise and shells.")],'refs':R('chcu')}
L['elca']={'story':"""El Camino Real de Tierra Adentro, the Royal Road of the Interior Land, was a 1,600-mile route from Mexico City north to the Spanish colony of New Mexico. In 1598 Juan de Oñate led hundreds of colonists, soldiers and livestock up it to found a colony along the Rio Grande. It was used for nearly three centuries, until the railroad came in the 1880s, making it one of the oldest European trade routes in what's now the United States.

Caravans of ox carts and mule trains carried tools, cloth, books and religious goods north, and wool, hides and piñon nuts south. They followed trails long used by Native peoples. One stretch, the Jornada del Muerto, the journey of the dead man, ran about 90 miles with no reliable water.

The U.S. portion became a national historic trail in 2000, following the route through Texas and New Mexico to Santa Fe and Ohkay Owingeh Pueblo.""",
'trivia':[T("What does El Camino Real de Tierra Adentro mean?",["The Royal Road of the Interior Land","The King's Highway to the Sea","The Silver Road","The Mission Trail"],0,"It ran 1,600 miles from Mexico City."),
T("Who led colonists north in 1598?",["Coronado","Juan de Oñate","De Soto","Anza"],1,"They settled along the Rio Grande."),
T("What was the Jornada del Muerto?",["A 90-mile stretch with no reliable water","A battle","A church","A festival"],0,"Its name means 'journey of the dead man.'")],'refs':R('elca')}
L['elma']={'story':"""El Malpais means "the badlands" in Spanish, and Spanish colonists gave the name to the rough black lava flows in western New Mexico. The youngest flow, from the McCartys crater, is about 3,900 years old. Stories among the neighboring Acoma people describe rivers of fire.

The lava hides a world underneath: lava tubes, some miles long, and ice caves where ice stays frozen all summer. Sandstone bluffs line the edge of the lava, and La Ventana is one of the largest natural arches in New Mexico.

Acoma, Zuni, Laguna and Ramah Navajo people have used this land for centuries, crossing the lava on routes like the Zuni-Acoma Trail. El Malpais became a national monument in 1987.""",
'trivia':[T("What does El Malpais mean?",["The badlands","The black land","The fire mountain","The ice cave"],0,"Spanish colonists named it."),
T("What stays frozen all summer under the lava?",["Rivers","Ice in caves","Lakes","Snowfields"],1,"Lava tubes trap cold air."),
T("What is La Ventana?",["A church","A natural arch","A cave","A town"],1,"One of New Mexico's largest arches.")],'refs':R('elma')}
L['elmo']={'story':"""El Morro is a tall sandstone bluff in western New Mexico with a rare pool of water at its base, filled by rain and snowmelt. For centuries, travelers stopped here to drink, and many carved their names in the rock, which is why it's also called Inscription Rock.

The oldest marks are petroglyphs left by Ancestral Puebloans, who built a village called Atsinna on top of the bluff around 1275. In 1605, Spanish governor Juan de Oñate carved "Paso por aquí," passed by here, and the date. Spanish soldiers and priests, then American soldiers, surveyors and emigrants, added more than 2,000 inscriptions.

El Morro became one of the first national monuments in December 1906. Carving new names has been forbidden since then.""",
'trivia':[T("Why did travelers stop at El Morro?",["Gold","A pool of water","A fort","A trading post"],1,"Water was rare in the desert."),
T("What does 'Paso por aquí' mean?",["Passed by here","Stay away","God bless","Water here"],0,"Oñate carved it in 1605."),
T("About how many inscriptions are on the rock?",["20","200","More than 2,000","20,000"],2,"Carving is now forbidden.")],'refs':R('elmo')}
L['foun']={'story':"""From 1851 to 1891, Fort Union, in northeast New Mexico, was the largest U.S. military post on the southwestern frontier. It guarded the Santa Fe Trail and served as the main supply depot for forts across the region, sending out wagons loaded with food, ammunition and equipment.

The fort was rebuilt several times. During the Civil War, a star-shaped earthwork fort was built to defend against a Confederate invasion from Texas. In March 1862, troops from here helped defeat the Confederates at the Battle of Glorieta Pass, ending their campaign to take the West.

When the railroad replaced the Santa Fe Trail, the fort was abandoned in 1891. Its adobe walls have been melting back into the plains ever since, but many still stand, along with deep wagon ruts from the trail.""",
'trivia':[T("Which trail did Fort Union guard?",["Oregon Trail","Santa Fe Trail","Chisholm Trail","Old Spanish Trail"],1,"It was also a supply depot."),
T("Which Civil War battle did troops from here help win?",["Glorieta Pass","Gettysburg","Shiloh","Valverde"],0,"In March 1862."),
T("What are the fort's buildings made of?",["Stone","Adobe","Logs","Brick only"],1,"The walls are slowly melting away.")],'refs':R('foun')}
L['gicl']={'story':"""In the 1270s, people of the Mogollon culture built about 40 rooms inside five natural caves high in a canyon wall in southwestern New Mexico. Tree-ring dates from the wooden beams show the construction happened within a few years. They farmed the canyon below, but within a generation or so they had left.

The cliff dwellings lie at the edge of the Gila Wilderness. In 1924, thanks to forester Aldo Leopold, it became the world's first designated wilderness area. The Chiricahua Apache leader Geronimo was born near the headwaters of the Gila River.

Gila Cliff Dwellings became a national monument in 1907. A one-mile trail climbs to the caves, where visitors can step into some rooms.""",
'trivia':[T("Which culture built the Gila Cliff Dwellings?",["Mogollon","Hohokam","Aztec","Sinagua"],0,"In the 1270s."),
T("What 'first' is the Gila Wilderness?",["First designated wilderness area","First national park","First forest","First state park"],0,"Thanks to Aldo Leopold in 1924."),
T("Which leader was born near the Gila headwaters?",["Cochise","Geronimo","Sitting Bull","Pope"],1,"He was Chiricahua Apache.")],'refs':R('gicl')}
L['mapr']={'story':"""During World War II, the United States launched a top-secret effort to build an atomic bomb before Nazi Germany could. It was called the Manhattan Project. Three secret cities were built almost overnight: Los Alamos, New Mexico, where scientists led by J. Robert Oppenheimer designed the bombs; Oak Ridge, Tennessee, which enriched uranium; and Hanford, Washington, which made plutonium in the B Reactor, the world's first full-scale nuclear reactor.

On July 16, 1945, the first atomic bomb was tested in the New Mexico desert at the Trinity site. In August, atomic bombs destroyed the Japanese cities of Hiroshima and Nagasaki, killing more than 100,000 people, and Japan surrendered days later. The bomb ended the war and began the nuclear age and the Cold War.

Manhattan Project National Historical Park, created in 2015, includes all three sites. It also tells the stories of people displaced to build them, including Native communities at Hanford, and the scientists' own doubts about what they'd made.""",
'trivia':[T("Who led the scientists at Los Alamos?",["Albert Einstein","J. Robert Oppenheimer","Enrico Fermi","Edward Teller"],1,"They designed the bombs."),
T("Where was the first atomic bomb tested?",["Nevada","The Trinity site in New Mexico","Hanford","Bikini Atoll"],1,"On July 16, 1945."),
T("What was the B Reactor?",["The first full-scale nuclear reactor","A bomb","A bunker","A lab building"],0,"It was at Hanford, Washington.")],'refs':R('mapr')}
L['peco']={'story':"""By the 1400s, Pecos Pueblo, in a valley east of Santa Fe, was a powerful town of about 2,000 people, with multistory buildings. It stood at the gateway between the Pueblo world of the Rio Grande and the Great Plains, and Plains peoples came to trade bison hides and meat for corn, pottery and cloth.

Coronado's expedition visited in 1541. In the 1620s, Franciscan priests had the people build a huge adobe mission church. During the Pueblo Revolt of 1680, the people of Pecos joined other Pueblos in driving out the Spanish and tore the church down. A smaller church was built later, and its ruins still stand. Disease and raids shrank the pueblo, and in 1838 the last residents moved to Jemez Pueblo, where their descendants live today.

The park also includes the Glorieta Pass battlefield, where Union troops defeated a Confederate invasion in 1862, and the Forked Lightning Ranch, once owned by actress Greer Garson.""",
'trivia':[T("What made Pecos important?",["Gold mines","It was a gateway for trade between Pueblos and Plains peoples","A river port","A fort"],1,"Plains peoples traded there."),
T("What happened in 1680?",["The Pueblo Revolt","A flood","Coronado arrived","The railroad came"],0,"The people drove out the Spanish."),
T("Where did the last Pecos residents move in 1838?",["Taos","Jemez Pueblo","Santa Fe","Acoma"],1,"Their descendants live there.")],'refs':R('peco')}
L['petr']={'story':"""On the western edge of Albuquerque, a 17-mile volcanic escarpment of dark basalt holds more than 24,000 images carved into the rock. Most were made by Ancestral Pueblo people between about 400 and 700 years ago, by chipping through the dark surface to the lighter stone beneath. Some were carved by Spanish settlers in the 1700s.

The petroglyphs show people, animals, birds, spirals, stars and masks. Many have deep spiritual meaning for Pueblo people today, who consider the area sacred.

Petroglyph National Monument was created in 1990 and is managed with the city of Albuquerque. Trails in Boca Negra, Rinconada and Piedras Marcadas canyons let you see the carvings, and above the escarpment are five extinct volcanic cones.""",
'trivia':[T("About how many images are carved here?",["2,400","More than 24,000","240","240,000"],1,"Along a 17-mile escarpment."),
T("Which city borders the monument?",["Santa Fe","Albuquerque","Las Cruces","Taos"],1,"It's on the western edge."),
T("How were the petroglyphs made?",["Painted","Chipped through dark rock to lighter stone","Burned","Carved in wood"],1,"Most are 400 to 700 years old.")],'refs':R('petr')}
L['sapu']={'story':"""East of the Manzano Mountains in central New Mexico, salt lakes provided a valuable trade good, and the Tiwa and Tompiro peoples who lived there built large pueblos and traded salt across the region.

In the 1620s, Spanish Franciscans arrived and directed the building of large stone mission churches at three pueblos: Abó, Quarai and Gran Quivira. Their red sandstone and gray limestone walls still stand. The missions brought heavy demands for labor and goods. In the 1660s and 70s, drought, famine, disease and Apache raids struck, and by about 1678 all three pueblos were empty. Survivors moved to other pueblos along the Rio Grande.

Salinas Pueblo Missions National Monument, created in 1980, includes all three sites.""",
'trivia':[T("What valuable good came from the area's lakes?",["Gold","Salt","Turquoise","Copper"],1,"It was traded widely."),
T("How many mission pueblos are in the monument?",["One","Three","Seven","Ten"],1,"Abó, Quarai and Gran Quivira."),
T("When were the pueblos abandoned?",["About 1678","1847","1910","1350"],0,"After drought, famine and raids.")],'refs':R('sapu')}
L['vall']={'story':"""About 1.25 million years ago, a huge eruption in the Jemez Mountains of northern New Mexico emptied a magma chamber, and the ground collapsed, leaving a round caldera about 13 miles across. Today it's filled with grassy valleys, called valles, and forested domes, where herds of elk graze.

For thousands of years, people came here to hunt and to gather obsidian, volcanic glass that makes razor-sharp tools, from Cerro Toledo and other sites, and traded it widely. Jemez and other Pueblo peoples consider the caldera sacred. Later it became a huge cattle and sheep ranch, the Baca Ranch.

The federal government bought the land in 2000, and it became Valles Caldera National Preserve under the Park Service in 2015. It's appeared in many movies and TV shows, and visitors can hike, fish and watch elk.""",
'trivia':[T("How wide is the Valles Caldera?",["About 1 mile","About 13 miles","About 130 miles","About 3 miles"],1,"It formed 1.25 million years ago."),
T("What valuable stone did people gather here?",["Obsidian","Jade","Diamond","Marble"],0,"It makes razor-sharp tools."),
T("Which large animals graze in the valles?",["Bison","Elk","Moose","Caribou"],1,"Big herds live there.")],'refs':R('vall')}
L['whsa']={'story':"""White Sands National Park protects the largest gypsum dune field in the world, about 275 square miles of glistening white sand in southern New Mexico. Gypsum dissolves easily in water, so dunes like these are rare. Here, it washed down from the mountains into a basin with no outlet, crystallized, and was ground into sand by wind.

In 2021, scientists announced that human footprints found here, preserved in ancient lake-shore mud, are about 21,000 to 23,000 years old, some of the oldest evidence of people in the Americas. Mammoth and giant sloth tracks are here too.

White Sands became a national monument in 1933 and a national park in 2019. It's surrounded by the White Sands Missile Range, so roads occasionally close for missile tests. The first atomic bomb was tested not far away in 1945. Visitors love to sled down the dunes.""",
'trivia':[T("What are the dunes made of?",["Quartz sand","Gypsum","Salt","Snow"],1,"It's the world's largest gypsum dune field."),
T("How old are the human footprints found here?",["About 2,000 years","About 21,000–23,000 years","About 200 years","About 200,000 years"],1,"Among the oldest evidence in the Americas."),
T("What surrounds the park?",["A city","A missile range","An ocean","A forest"],1,"Roads sometimes close for tests.")],'refs':R('whsa')}
L['grba']={'story':"""Great Basin National Park, in eastern Nevada, was created in 1986 to protect a slice of the Great Basin, a vast region where rivers never reach the sea. It rises from sagebrush desert to Wheeler Peak, at 13,063 feet, which holds a small glacier.

High on the mountain grow Great Basin bristlecone pines, some of the oldest living things on Earth, twisted trees thousands of years old. In 1964, a graduate student studying them got permission to cut down a tree; counting its rings showed it was about 4,900 years old, among the oldest ever known. The outcry helped push for the park.

Below ground are the Lehman Caves, which rancher Absalom Lehman began showing to visitors in the 1880s. They're filled with rare cave formations called shields. The park's dark skies are among the best in the country.""",
'trivia':[T("What ancient trees grow in Great Basin?",["Giant sequoias","Bristlecone pines","Redwoods","Oaks"],1,"Some are thousands of years old."),
T("Who began showing the caves in the 1880s?",["Absalom Lehman","Jim White","John Muir","Stephen Bishop"],0,"They're named for him."),
T("What's special about Great Basin rivers?",["They flow to the Pacific","They never reach the sea","They're underground","They're salty"],1,"The basin has no outlet.")],'refs':R('grba')}
L['tusk']={'story':"""On the northern edge of Las Vegas lies a stretch of desert that holds a record of the Ice Age. Between about 100,000 and 12,500 years ago, springs and wetlands here attracted Columbian mammoths, camels, horses, dire wolves, American lions and giant ground sloths. Their bones were buried in the spring deposits.

In 1962 and 63, scientists dug huge trenches here with bulldozers in what became known as the Big Dig, looking for evidence of early humans. They found countless fossils instead. As Las Vegas grew, local citizens, calling themselves the Protectors of Tule Springs, campaigned to save the fossil beds from development.

Tule Springs Fossil Beds National Monument was created in 2014. It's still being developed for visitors, with trails and fossil sites to explore.""",
'trivia':[T("Which city borders Tule Springs?",["Reno","Las Vegas","Phoenix","Salt Lake City"],1,"It's on the northern edge."),
T("Which Ice Age animals lived here?",["Dinosaurs","Mammoths, camels and dire wolves","Woolly rhinos only","Penguins"],1,"Springs attracted them."),
T("What was the 1962–63 excavation called?",["The Big Dig","Operation Mammoth","Fossil Rush","The Long Dig"],0,"Scientists used bulldozers.")],'refs':R('tusk')}
