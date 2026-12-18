N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['alfl']={'story':"""In the Texas Panhandle, above the Canadian River, lies a layer of brightly colored flint in reds, purples, blues and whites. For about 13,000 years, people dug it out of hundreds of small quarry pits to make spear points, knives and scrapers. Ice Age hunters of the Clovis and Folsom cultures used it to hunt mammoths and giant bison.

Alibates flint was so prized that it was traded across the Great Plains and beyond, turning up hundreds of miles away. Around 1150 to 1450, people of the Antelope Creek culture built stone-walled villages nearby and controlled the quarries.

Alibates Flint Quarries became a national monument in 1965, the only one in Texas. To protect the quarries, visitors see them on ranger-guided walks.""",
'trivia':[T("For about how long has Alibates flint been quarried?",["130 years","1,300 years","13,000 years","130,000 years"],2,"Since Ice Age times."),
T("What did people make from the flint?",["Pottery","Spear points and tools","Jewelry only","Houses"],1,"It was prized across the Plains."),
T("How do visitors see the quarries?",["On their own","On ranger-guided walks","By helicopter","They can't"],1,"To protect them.")],'refs':R('alfl')}
L['amis']={'story':"""Amistad National Recreation Area surrounds Amistad Reservoir, formed in 1969 by a dam built jointly by the United States and Mexico on the Rio Grande. Amistad means friendship in Spanish, and the dam's center line marks the border.

The canyons of the Lower Pecos region around the lake hold some of the most remarkable rock art in North America. Hunter-gatherers painted huge, colorful murals of human-like figures, animals and symbols on rock shelter walls, some about 4,000 years old. Panther Cave, reachable by boat, is one of the best-known sites.

Today visitors boat, fish and swim in the clear blue lake, surrounded by desert.""",
'trivia':[T("What does 'amistad' mean?",["River","Friendship","Border","Water"],1,"The dam was built by two countries."),
T("Which two countries built Amistad Dam?",["U.S. and Canada","U.S. and Mexico","Mexico and Guatemala","Texas and Mexico"],1,"On the Rio Grande."),
T("What is the region famous for?",["Gold","Ancient rock art murals","Glaciers","Volcanoes"],1,"Some are about 4,000 years old.")],'refs':R('amis')}
L['bibe']={'story':"""Where the Rio Grande makes a huge U-turn along the Mexican border, Big Bend National Park protects more than 800,000 acres of Chihuahuan Desert, river canyons and the Chisos Mountains, the only mountain range in the U.S. entirely inside a national park. At Santa Elena Canyon, cliffs rise about 1,500 feet above the river.

The rocks hold dinosaur fossils and the bones of Quetzalcoatlus, one of the largest flying animals ever, with a wingspan around 35 feet, first discovered here in 1971. Big Bend is a birding hot spot, with more bird species recorded than any other national park.

Native peoples, Spanish explorers, Mexican ranchers and American miners all lived here. The park was established in 1944. At Boquillas, visitors can cross the river by rowboat into a small Mexican village.""",
'trivia':[T("Which mountain range is entirely inside Big Bend?",["Chisos Mountains","Guadalupe Mountains","Davis Mountains","Rockies"],0,"The only one in the U.S."),
T("What giant flying reptile was found here?",["Pteranodon","Quetzalcoatlus","Archaeopteryx","Dimorphodon"],1,"Its wingspan was about 35 feet."),
T("How can visitors reach Boquillas, Mexico?",["By rowboat across the river","By bridge","By train","By plane"],0,"It's a small village.")],'refs':R('bibe')}
L['bith']={'story':"""In southeast Texas, the Big Thicket is a crossroads of nature: southeastern swamps, Appalachian-style hardwood forests, Great Plains prairies and even sandy, desert-like areas all meet within a few miles. In 1974 it became one of the first two national preserves in the country.

It's home to four of the five types of carnivorous plants found in North America, including pitcher plants and sundews, which trap insects. Its thick forests were famously hard to cross. During the Civil War, men avoiding Confederate service, called Jayhawkers, hid here.

The Alabama-Coushatta Tribe, whose reservation is nearby, has lived in the area since the 1700s. Today the preserve is popular for paddling, hiking and birding.""",
'trivia':[T("What makes the Big Thicket special?",["Many ecosystems meet there","It's a desert","It's on a mountain","It's an island"],0,"It's a biological crossroads."),
T("How many of North America's five carnivorous plant types grow here?",["One","Two","Four","Five"],2,"Including pitcher plants."),
T("Who hid in the Thicket during the Civil War?",["Pirates","Men avoiding Confederate service","Spies","Gold miners"],1,"They were called Jayhawkers.")],'refs':R('bith')}
L['blsc']={'story':"""For about 76 years, from 1889 to 1965, Mexican American children in Marfa, Texas, attended the Blackwell School, separated from white children by the custom of the time. Teachers punished students for speaking Spanish, sometimes with what was called Spanish detention.

In 1954, students held a mock funeral, writing "Spanish" on slips of paper and burying them in a box, a symbol of the pressure to give up their language. Many former students later described both the pain of segregation and the strong community the school created.

When Marfa's schools were integrated in 1965, Blackwell closed. Former students and their families worked to save the old adobe schoolhouse as a museum. It became a national historic site in 2022.""",
'trivia':[T("Which students attended the Blackwell School?",["White children","Mexican American children","Only boys","Soldiers"],1,"It was a segregated school."),
T("What did students 'bury' in 1954?",["A time capsule","The Spanish language, in a mock funeral","A pet","Books"],1,"A symbol of pressure to give up Spanish."),
T("When did the school close?",["1925","1954","1965","2000"],2,"When Marfa's schools integrated.")],'refs':R('blsc')}
L['cham']={'story':"""The Rio Grande forms part of the border between the United States and Mexico, but rivers move. In the 1860s, floods shifted the river south at El Paso, leaving about 600 acres, called El Chamizal, on the U.S. side. Mexico said the land was still Mexican. The dispute dragged on for about a century.

In 1963, Presidents John F. Kennedy and Adolfo López Mateos agreed to settle it. Most of the land was returned to Mexico, and the river was moved into a new concrete channel so it couldn't wander again. In 1967, Presidents Lyndon Johnson and Gustavo Díaz Ordaz met to celebrate the agreement.

Chamizal National Memorial in El Paso celebrates the peaceful solution and the shared culture of the border region, with concerts, festivals and art.""",
'trivia':[T("What caused the Chamizal dispute?",["A war","The Rio Grande shifted course","A treaty mistake","Gold"],1,"In the 1860s."),
T("Which presidents agreed to settle it in 1963?",["Kennedy and López Mateos","Lincoln and Juárez","Reagan and de la Madrid","Eisenhower and Ruiz"],0,"Most land went to Mexico."),
T("What does the memorial celebrate?",["A battle","A peaceful border solution","A gold rush","A flood"],1,"And shared border culture.")],'refs':R('cham')}
L['elte']={'story':"""El Camino Real de los Tejas, the Royal Road to the Tejas, was a network of trails running about 2,500 miles from Mexico across Texas to Los Adaes, in what's now Louisiana, the capital of Spanish Texas from 1729 to 1770. The name Texas comes from tejas, a Caddo word for friends or allies.

Beginning in the 1690s, Spanish missionaries, soldiers and settlers traveled these routes to build missions and presidios, partly to keep the French out of Texas. They followed paths long used by Native peoples and bison. Later, Mexican and American settlers, traders and armies used them, including during the Texas Revolution.

The national historic trail was created in 2004. Missions in San Antonio and old towns like Nacogdoches stand along its routes.""",
'trivia':[T("Where does the name Texas come from?",["A Spanish king","A Caddo word for friends","A river","A French explorer"],1,"Tejas meant friends or allies."),
T("What was Los Adaes?",["The capital of Spanish Texas","A mission in Mexico","A fort in Florida","A river"],0,"From 1729 to 1770."),
T("Why did Spain build missions along the road?",["To find gold","Partly to keep the French out","For tourism","To mine silver"],1,"Starting in the 1690s.")],'refs':R('elte')}
L['foda']={'story':"""Fort Davis, in the mountains of West Texas, was built in 1854 to protect travelers on the road from San Antonio to El Paso, used by emigrants, mail coaches and freight wagons heading to California. It sat in lands where Apache and Comanche peoples lived and raided.

After the Civil War, much of the garrison was made up of Buffalo Soldiers, Black troops of the 9th and 10th Cavalry and the 24th and 25th Infantry. Lieutenant Henry O. Flipper, the first African American to graduate from West Point, served here. In 1881 he was court-martialed and dismissed on charges widely seen as unjust; he was pardoned by President Clinton in 1999.

The fort closed in 1891. It's now one of the best-preserved frontier forts in the Southwest, with many restored buildings along its parade ground.""",
'trivia':[T("What road did Fort Davis protect?",["San Antonio–El Paso Road","Santa Fe Trail","Oregon Trail","Route 66"],0,"Travelers headed to California."),
T("Who was Henry O. Flipper?",["First Black West Point graduate","A Comanche chief","A general","A stagecoach driver"],0,"He served at Fort Davis."),
T("When was Flipper pardoned?",["1881","1950","1999","2020"],2,"By President Clinton.")],'refs':R('foda')}
L['gumo']={'story':"""About 265 million years ago, during the Permian period, a huge reef grew along the edge of an inland sea in what's now West Texas and New Mexico. Today that fossil reef, the Capitan Reef, forms the Guadalupe Mountains, the same reef that holds Carlsbad Caverns. Guadalupe Peak, at 8,751 feet, is the highest point in Texas, and the sheer cliff of El Capitan rises nearby.

The Mescalero Apache lived and gathered food in these mountains. In 1858 the Butterfield Overland Mail built Pinery Station here. In McKittrick Canyon, maples and oaks turn bright red and gold each fall. Petroleum geologist Wallace Pratt fell in love with the canyon and donated his land toward a park.

Guadalupe Mountains National Park was established in 1972. Hikers climb to the top of Texas on the Guadalupe Peak Trail.""",
'trivia':[T("What are the Guadalupe Mountains made of?",["A fossil reef","Volcanic rock","Granite","Sand dunes"],0,"The Capitan Reef."),
T("What is the highest point in Texas?",["El Capitan","Guadalupe Peak","Mount Livermore","Emory Peak"],1,"At 8,751 feet."),
T("Which canyon is famous for fall colors?",["McKittrick Canyon","Santa Elena","Palo Duro","Boquillas"],0,"Maples turn red and gold.")],'refs':R('gumo')}
L['lamr']={'story':"""Lake Meredith formed after Sanford Dam was built on the Canadian River in the Texas Panhandle in the 1960s, to supply water to cities like Amarillo and Lubbock. Lake Meredith National Recreation Area protects the lake and the colorful canyons and bluffs around it.

People have hunted and camped along the Canadian River for thousands of years. The river was traveled by Coronado's expedition in 1541 and by Comanche and Kiowa peoples, and nearby Alibates Flint Quarries show how long people have used this land.

Droughts have dramatically lowered the lake at times, a reminder of how precious water is on the High Plains. Visitors boat, fish, hike and ride off-road vehicles in its canyons.""",
'trivia':[T("Which river was dammed to form Lake Meredith?",["Red River","Canadian River","Rio Grande","Brazos"],1,"In the 1960s."),
T("Which city does the lake help supply with water?",["Houston","Amarillo","Dallas","El Paso"],1,"And others on the High Plains."),
T("Which nearby monument holds ancient flint quarries?",["Alibates Flint Quarries","Palo Duro","Waco Mammoth","Big Bend"],0,"It's next to the lake.")],'refs':R('lamr')}
L['lyjo']={'story':"""Lyndon Baines Johnson was born in 1908 in the Texas Hill Country, near the Pedernales River, and grew up in nearby Johnson City in a family that struggled. He taught poor Mexican American children in a small Texas town before going into politics, and he never forgot them.

As the 36th president, after John F. Kennedy's assassination in 1963, Johnson pushed through the Civil Rights Act of 1964, the Voting Rights Act of 1965, Medicare and other Great Society programs. He spent a lot of his presidency at his ranch along the Pedernales, called the Texas White House, where he hosted world leaders and drove guests around in his cars.

Johnson died in 1973 and is buried in the family cemetery at the ranch, near his wife, Lady Bird. The park includes his boyhood home, the ranch house and a small jet he used, nicknamed Air Force One-Half.""",
'trivia':[T("What was the LBJ Ranch called during his presidency?",["Texas White House","Hill Country Lodge","Western White House","Pedernales Palace"],0,"He hosted world leaders there."),
T("Which law did LBJ sign in 1965?",["Voting Rights Act","Homestead Act","Social Security Act","Clean Air Act"],0,"Plus the Civil Rights Act in 1964."),
T("What was LBJ's small jet nicknamed?",["Air Force One-Half","Little Bird","Texas Flyer","Lady Bird"],0,"It's displayed at the ranch.")],'refs':R('lyjo')}
L['pais']={'story':"""Padre Island, along the Texas Gulf Coast, is the longest undeveloped barrier island in the world. Padre Island National Seashore, created in 1962, protects about 70 miles of its beaches, dunes, grasslands and the Laguna Madre, one of the few hypersaline lagoons in the world, saltier than the ocean.

The seashore is the most important nesting beach in the U.S. for the Kemp's ridley sea turtle, the world's most endangered sea turtle. The park runs a recovery program, and in summer the public can watch hatchlings released into the Gulf.

In 1554, three Spanish ships from a treasure fleet wrecked off the island in a storm, and many survivors died trying to walk to Mexico. The island is named for Padre José Nicolás Ballí, a priest who ran a ranch here in the early 1800s.""",
'trivia':[T("What makes Padre Island special?",["Longest undeveloped barrier island in the world","Tallest dunes","Coldest beach","Oldest lighthouse"],0,"About 70 miles are protected."),
T("Which endangered turtle nests here?",["Kemp's ridley","Leatherback only","Box turtle","Snapping turtle"],0,"The world's most endangered sea turtle."),
T("What happened off the island in 1554?",["A hurricane destroyed a city","Spanish treasure ships wrecked","Pirates landed","A battle"],1,"Survivors tried to walk to Mexico.")],'refs':R('pais')}
L['paal']={'story':"""On May 8, 1846, on a coastal prairie north of the Rio Grande, U.S. troops under General Zachary Taylor fought a Mexican army under General Mariano Arista. It was the first major battle of the U.S.–Mexican War, fought over Texas's border and America's push west.

The U.S. "flying artillery," light cannons moved quickly around the field, cut down the Mexican lines. The next day, the armies fought again at Resaca de la Palma, and Mexican forces withdrew across the river. A young lieutenant named Ulysses S. Grant fought at Palo Alto.

The war ended in 1848, and Mexico lost about half its territory, including California and much of the Southwest. Palo Alto Battlefield National Historical Park tells the story from both American and Mexican perspectives.""",
'trivia':[T("Which war began with Palo Alto?",["Texas Revolution","U.S.–Mexican War","Civil War","Spanish-American War"],1,"On May 8, 1846."),
T("What weapon gave the U.S. an edge?",["Flying artillery","Machine guns","Tanks","Rifles only"],0,"Cannons moved quickly."),
T("How much territory did Mexico lose in the war?",["About half","A tenth","None","All of it"],0,"Including California.")],'refs':R('paal')}
L['rigr']={'story':"""The Rio Grande Wild and Scenic River protects 196 miles of the Rio Grande along the U.S.–Mexico border, downstream from Big Bend National Park, protected in 1978. Much of it runs through the remote Lower Canyons, with limestone cliffs rising more than 1,000 feet.

Only a few people a year make the multi-day float through the Lower Canyons, past hot springs, side canyons and old wax camps, where workers boiled the candelilla plant to make wax.

The river is the border, so one bank is Texas and the other is Mexico. It's managed by Big Bend National Park.""",
'trivia':[T("How many miles of river are protected?",["19","196","1,960","96"],1,"Downstream from Big Bend."),
T("What did workers make at wax camps?",["Candles from bees","Wax from the candelilla plant","Crayons","Surfboard wax"],1,"They boiled the plant."),
T("What's on the far bank of the river?",["Mexico","New Mexico","Oklahoma","Louisiana"],0,"The river is the border.")],'refs':R('rigr')}
L['saan']={'story':"""In the 1700s, Spanish Franciscans built a chain of missions along the San Antonio River. Coahuiltecan and other Native peoples, facing disease and raids by Apache and Comanche, joined the missions, where they learned farming, ranching and crafts, and converted to Catholicism while keeping parts of their own culture. The most famous mission, the Alamo, is run by the state of Texas.

San Antonio Missions National Historical Park protects four other missions: Concepción, San José, San Juan and Espada. Mission San José, called the Queen of the Missions, has a beautifully carved stone window. The missions' acequias, irrigation ditches, still carry water, and the Espada Aqueduct, built in the 1730s, is one of the oldest Spanish aqueducts in the U.S.

The four missions are still active Catholic parishes. Together with the Alamo, they became a UNESCO World Heritage Site in 2015, the first in Texas.""",
'trivia':[T("Which mission is called the Queen of the Missions?",["Concepción","San José","Espada","The Alamo"],1,"It has a famous carved window."),
T("What are acequias?",["Bells","Irrigation ditches","Churches","Soldiers"],1,"Some still carry water."),
T("What did the missions become in 2015?",["A UNESCO World Heritage Site","A national park","A state park","Museums only"],0,"The first in Texas.")],'refs':R('saan')}
L['waco']={'story':"""In 1978, two young men, Paul Barron and Eddie Bufkin, were looking for arrowheads along the Bosque River near Waco, Texas, when they found a large bone. It belonged to a Columbian mammoth. Scientists from Baylor University dug carefully for decades and found the remains of more than 20 mammoths.

Many of them were part of a nursery herd of females and young that seem to have died together, maybe trapped by a flash flood, about 65,000 years ago. The site also held a camel and a saber-toothed cat tooth.

Waco Mammoth National Monument was created in 2015. A climate-controlled building lets visitors see the mammoth bones right where they were found.""",
'trivia':[T("Who first found the mammoth bones in 1978?",["Paleontologists","Two young men looking for arrowheads","A rancher","A ranger"],1,"Along the Bosque River."),
T("What kind of herd died here?",["A herd of males","A nursery herd of females and young","A single mammoth","Bison"],1,"About 65,000 years ago."),
T("What might have killed them?",["A volcano","A flash flood","Hunters","A meteor"],1,"They seem to have died together.")],'refs':R('waco')}
L['arch']={'story':"""Arches National Park, in eastern Utah, has more than 2,000 natural stone arches, the greatest concentration in the world. They formed in red Entrada sandstone that sits on top of an ancient salt bed. As the salt shifted, the rock cracked into fins, and water, ice and wind wore holes through them.

Delicate Arch, standing alone on the edge of a slickrock bowl, is so famous it appears on Utah's license plates. Landscape Arch spans about 306 feet, one of the longest arches in the world, and very thin; big slabs fell from it in 1991. In 1898, Civil War veteran John Wesley Wolfe homesteaded near Delicate Arch, and his cabin still stands. Ute petroglyphs are carved nearby.

Writer Edward Abbey worked here as a ranger in the 1950s and wrote Desert Solitaire about it. Arches became a national monument in 1929 and a national park in 1971.""",
'trivia':[T("About how many natural arches are in the park?",["20","200","More than 2,000","20,000"],2,"The most anywhere."),
T("Which arch is on Utah's license plates?",["Landscape Arch","Delicate Arch","Double Arch","Rainbow Bridge"],1,"It stands alone on a slickrock bowl."),
T("Which writer worked here as a ranger?",["Edward Abbey","John Muir","Wallace Stegner","Mark Twain"],0,"He wrote Desert Solitaire.")],'refs':R('arch')}
L['brca']={'story':"""Bryce Canyon isn't really a canyon. It's a series of huge amphitheaters on the edge of the Paunsaugunt Plateau in southern Utah, filled with thousands of orange, pink and white rock spires called hoodoos. They form because water freezes and thaws in the rock's cracks on more than 200 nights a year, prying it apart.

The Paiute tell that the hoodoos are the Legend People, who were turned to stone by Coyote for misbehaving. In 1875, a Mormon settler named Ebenezer Bryce built a road and grazed cattle nearby, and the place took his name. He's said to have called it a hell of a place to lose a cow.

Bryce Canyon became a national park in 1928. Its high elevation and clean air make its night skies some of the darkest in the country.""",
'trivia':[T("What are hoodoos?",["Ghosts","Tall rock spires","Caves","Trees"],1,"Bryce has thousands."),
T("What forms the hoodoos?",["Wind only","Freeze-thaw cycles","Volcanoes","Rivers"],1,"On more than 200 nights a year."),
T("Who is Bryce Canyon named for?",["Ebenezer Bryce, a settler","A Paiute chief","A ranger","An explorer"],0,"He grazed cattle nearby.")],'refs':R('brca')}
L['cany']={'story':"""Canyonlands National Park, in southeastern Utah, is a wilderness of canyons, mesas and buttes carved by the Colorado and Green rivers, which meet in the middle of the park. The rivers divide it into districts: the Island in the Sky, a high mesa with huge views; the Needles, with colorful rock spires; and the Maze, one of the most remote places in the lower 48.

People have lived here for at least 10,000 years. In Horseshoe Canyon, the Great Gallery holds life-size, ghostly painted figures in the Barrier Canyon style, made thousands of years ago. The outlaw Butch Cassidy's gang hid out near the Maze.

During the uranium boom of the 1950s, prospectors built rough roads like the White Rim Road, now a famous four-wheel-drive and biking route. Canyonlands became a national park in 1964.""",
'trivia':[T("Which two rivers meet in Canyonlands?",["Colorado and Green","Snake and Columbia","Rio Grande and Pecos","Missouri and Platte"],0,"In the middle of the park."),
T("What is the Great Gallery?",["A museum","Ancient life-size painted figures","A rock arch","A canyon"],1,"In Horseshoe Canyon."),
T("What did 1950s prospectors search for?",["Gold","Uranium","Oil","Silver"],1,"They built the White Rim Road.")],'refs':R('cany')}
L['care']={'story':"""Capitol Reef National Park, in south-central Utah, protects the Waterpocket Fold, a nearly 100-mile wrinkle in the Earth's crust where rock layers were bent upward about 50 to 70 million years ago. Early travelers called the cliffs a reef because they blocked travel like a reef at sea, and white sandstone domes reminded them of the U.S. Capitol.

The Fremont people lived here about 1,000 years ago and carved petroglyphs of figures and bighorn sheep on the canyon walls. In the 1880s, Mormon pioneers settled along the Fremont River and named their village Fruita, planting orchards of apples, cherries, peaches and pears.

The park still cares for about 2,000 of the orchard trees, and visitors can pick fruit in season. At the Gifford Homestead, the old farmhouse sells pies. Capitol Reef became a national park in 1971.""",
'trivia':[T("What is the Waterpocket Fold?",["A river","A nearly 100-mile wrinkle in the Earth's crust","A cave","A lake"],1,"Rock layers bent upward."),
T("What can visitors pick in Fruita's orchards?",["Fruit","Flowers","Cotton","Corn"],0,"Apples, cherries, peaches and more."),
T("Why is it called a reef?",["It was underwater","The cliffs blocked travel like a reef","Coral fossils","A sailor named it"],1,"White domes looked like the Capitol.")],'refs':R('care')}
L['cebr']={'story':"""Cedar Breaks National Monument sits more than 10,000 feet high in southern Utah, at the rim of a huge natural amphitheater about 3 miles across and some 2,000 feet deep. Its eroded cliffs glow in reds, oranges and purples. The Paiute called it the circle of painted cliffs.

Settlers mistook the juniper trees growing here for cedars and called the badlands breaks, giving it its name. Ancient bristlecone pines, some more than 1,600 years old, cling to the rim.

In summer, the meadows explode with wildflowers. Because of its high elevation, snow closes the road much of the year. Cedar Breaks became a national monument in 1933, and its dark skies are great for stargazing.""",
'trivia':[T("About how high is the rim of Cedar Breaks?",["1,000 feet","Over 10,000 feet","20,000 feet","500 feet"],1,"It's very high."),
T("What trees did settlers mistake for cedars?",["Junipers","Pines","Oaks","Aspens"],0,"That's how it got its name."),
T("What ancient trees grow on the rim?",["Redwoods","Bristlecone pines","Sequoias","Palms"],1,"Some are over 1,600 years old.")],'refs':R('cebr')}
L['gosp']={'story':"""On May 10, 1869, at Promontory Summit in Utah, the Central Pacific Railroad, building east from California, and the Union Pacific, building west from Nebraska, met. Leland Stanford, head of the Central Pacific, tapped in a ceremonial golden spike, and the telegraph flashed one word across the country: DONE. The first transcontinental railroad cut travel from coast to coast from months to about a week.

The Central Pacific was built largely by thousands of Chinese immigrant workers, who blasted tunnels through the Sierra Nevada in brutal conditions. The Union Pacific relied heavily on Irish immigrants and Civil War veterans. The railroad also sped the destruction of the bison and the loss of Native lands.

Golden Spike National Historical Park displays working replicas of the two locomotives that met that day, the Jupiter and No. 119.""",
'trivia':[T("When did the two railroads meet?",["May 10, 1869","July 4, 1876","1861","1900"],0,"At Promontory Summit."),
T("What one-word telegraph message announced it?",["DONE","FINISHED","HURRAH","GOLD"],0,"It flashed across the country."),
T("Who largely built the Central Pacific?",["Chinese immigrant workers","Soldiers","Robots","Convicts"],0,"They blasted tunnels through the Sierra.")],'refs':R('gosp')}
L['nabr']={'story':"""Natural Bridges National Monument, in southeastern Utah, protects three large natural bridges, carved by streams cutting through the walls of winding canyons. They're named with Hopi words: Sipapu, Kachina and Owachomo. Sipapu is among the largest natural bridges in the world.

Ancestral Puebloan people lived in these canyons, leaving cliff dwellings like Horse Collar Ruin and rock art. Natural Bridges became Utah's first national monument in 1908.

Because it's so remote, it has some of the darkest skies anywhere. In 2007 it became the world's first International Dark Sky Park.""",
'trivia':[T("What carved the natural bridges?",["Wind","Streams","Glaciers","Volcanoes"],1,"Cutting through canyon walls."),
T("What 'first' did Natural Bridges earn in 2007?",["First International Dark Sky Park","First national park","First bridge","First Hopi site"],0,"Its skies are very dark."),
T("What language are the bridges' names from?",["Navajo","Hopi","Spanish","Ute"],1,"Sipapu, Kachina and Owachomo.")],'refs':R('nabr')}
L['rabr']={'story':"""Rainbow Bridge, near Lake Powell in southern Utah, is one of the largest natural bridges in the world, rising about 290 feet with a span of about 275 feet. It was carved by a stream wearing through a sandstone fin.

For the Navajo, Hopi, Paiute and other nearby peoples, it is sacred; in Navajo tradition, it is a rainbow turned to stone. In 1909, the first non-Native expedition reached it, guided by Paiute and Navajo men Nasja Begay and Jim Mike. It became a national monument in 1910.

Most people reach it today by boat across Lake Powell. Out of respect for its sacred meaning, the park asks visitors not to walk under or climb on the bridge.""",
'trivia':[T("About how tall is Rainbow Bridge?",["29 feet","About 290 feet","2,900 feet","90 feet"],1,"One of the world's largest natural bridges."),
T("In Navajo tradition, what is the bridge?",["A rainbow turned to stone","A giant's footprint","A sky bridge for eagles","A doorway"],0,"It's sacred."),
T("How do most people reach it today?",["By car","By boat across Lake Powell","By train","By plane"],1,"Visitors are asked not to walk under it.")],'refs':R('rabr')}
L['tica']={'story':"""High on the side of Mount Timpanogos in Utah's Wasatch Range are three small caves joined by man-made tunnels. Martin Hansen found the first one in 1887 while tracking a cougar. The others were found in the 1910s and 1920s.

The caves are famous for colorful helictites, delicate formations that twist in all directions as if defying gravity, and for the Great Heart of Timpanogos, a large heart-shaped formation. Timpanogos Cave became a national monument in 1922.

Getting there is a workout: a paved trail climbs about 1,100 feet in 1.5 miles up the canyon wall to the cave entrance, with views of American Fork Canyon.""",
'trivia':[T("How was the first cave found?",["By miners","Martin Hansen tracking a cougar","By a ranger","By kids"],1,"In 1887."),
T("What are helictites?",["Bats","Twisting cave formations","Crystals of ice","Fossils"],1,"They seem to defy gravity."),
T("How many caves are connected?",["One","Three","Ten","Fifty"],1,"By man-made tunnels.")],'refs':R('tica')}
L['zion']={'story':"""Zion National Park, in southwestern Utah, centers on a deep canyon carved by the Virgin River through towering cliffs of red and white Navajo sandstone. The Southern Paiute have lived in this region for centuries. In the 1860s, Mormon pioneers settled in the canyon, and one of them, Isaac Behunin, is said to have named it Zion, a place of peace and refuge.

President Taft protected it in 1909 as Mukuntuweap National Monument, and it became Zion National Park in 1919. The Zion–Mount Carmel Tunnel, finished in 1930, runs more than a mile through solid rock, with windows cut into the cliff.

Hikers wade up the river through the Narrows, where canyon walls rise a thousand feet and close in to just 20 to 30 feet apart, or climb to Angels Landing holding chains bolted to the rock. California condors soar overhead.""",
'trivia':[T("Which river carved Zion Canyon?",["Colorado","Virgin","Green","Snake"],1,"Through Navajo sandstone."),
T("What was Zion's first name as a monument?",["Mukuntuweap","Kolob","Paiute","Utah Canyon"],0,"Protected in 1909."),
T("What is the Narrows?",["A road","A hike up the river through a slot canyon","A bridge","A tunnel"],1,"Walls close in to 20–30 feet.")],'refs':R('zion')}
