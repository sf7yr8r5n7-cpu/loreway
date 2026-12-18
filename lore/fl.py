N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['bicy']={'story':"""In 1968, developers began building a giant jetport in the swamps west of Miami, meant to be the biggest airport in the world. Scientists warned it would choke off the fresh water flowing south into the Everglades. The fight that followed led Congress, in 1974, to create Big Cypress, one of the first two national preserves in the country.

Big Cypress covers more than 700,000 acres of cypress swamps, wet prairies and pinelands. Its slow-moving water feeds the Everglades and the coast. It's home to alligators, wading birds and the endangered Florida panther. Many of its cypress trees are dwarf cypress, stunted by poor soil but often a century old.

Unlike a national park, a preserve allows some traditional uses like hunting and off-road vehicles. The Miccosukee and Seminole peoples, whose ancestors took refuge in these swamps during the Seminole Wars and were never defeated, still live here and keep rights to the land.""",
'trivia':[T("What project led to Big Cypress's protection?",["A giant jetport","A dam","A highway only","An oil refinery"],0,"It threatened Everglades water."),
T("Which endangered cat lives here?",["Jaguar","Florida panther","Ocelot","Bobcat"],1,"Only a few hundred remain."),
T("Which peoples still live in Big Cypress?",["Miccosukee and Seminole","Cherokee","Calusa","Timucua"],0,"Their ancestors took refuge here.")],'refs':R('bicy')}
L['bisc']={'story':"""Biscayne National Park is about 95 percent water. Within sight of downtown Miami, it protects a shallow bay, a chain of small islands called the northern Florida Keys, and the start of the only living coral reef in the continental United States.

In the 1960s, developers planned to turn the islands into a resort city called Islandia, and an industrial seaport was proposed for the bay. Local people fought back, and in 1968 it became a national monument, then a national park in 1980.

Its waters hold history too. The Maritime Heritage Trail is an underwater trail of shipwrecks for divers and snorkelers. On Boca Chita Key, a decorative lighthouse built in the 1930s by a wealthy inventor never guided ships. And in the bay, a few wooden houses on stilts, called Stiltsville, still stand over the water.""",
'trivia':[T("About how much of the park is water?",["25 percent","50 percent","95 percent","10 percent"],2,"It's mostly bay and reef."),
T("What resort city was planned for the islands?",["Islandia","Coral City","Paradise Key","Bayside"],0,"Locals stopped it."),
T("What is Stiltsville?",["A coral reef","Houses on stilts in the bay","A shipwreck","A fishing pier"],1,"A few still stand over the water.")],'refs':R('bisc')}
L['cana']={'story':"""Canaveral National Seashore protects about 24 miles of undeveloped Atlantic beach, the longest stretch left on Florida's east coast. It was created in 1975 and sits right next to Kennedy Space Center, so you can sometimes watch rocket launches from the sand.

Long before rockets, the Timucua people lived around Mosquito Lagoon. They left Turtle Mound, a shell midden made mostly of oyster shells and more than 35 feet tall, which sailors used as a landmark. The village of Eldora grew along the lagoon in the late 1800s, and one house survives as a museum.

Each summer, thousands of sea turtles, loggerheads, greens and leatherbacks, crawl up these beaches at night to lay eggs. The seashore also holds lagoons full of manatees, dolphins and wading birds.""",
'trivia':[T("What is Turtle Mound made of?",["Sand","Mostly oyster shells","Coral","Rock"],1,"The Timucua built it."),
T("What's next door to the seashore?",["Kennedy Space Center","Disney World","Everglades","Miami Airport"],0,"Rocket launches are visible."),
T("What nests on the beach each summer?",["Pelicans","Sea turtles","Alligators","Flamingos"],1,"Loggerheads, greens and leatherbacks.")],'refs':R('cana')}
L['casa']={'story':"""St. Augustine, founded by Spain in 1565, is the oldest continuously occupied European-founded city in the continental United States. After English pirates burned the town in 1668, Spain built a stone fort to protect it. Castillo de San Marcos, completed in 1695, is the oldest masonry fort in the continental U.S.

It's built of coquina, a soft stone made of tiny seashells cemented together. When English cannons fired on it during sieges in 1702 and 1740, the stone absorbed the cannonballs instead of shattering, and the fort was never taken by force. It passed to Britain by treaty in 1763, back to Spain, and finally to the United States in 1821, which called it Fort Marion.

In the 1800s, the U.S. Army used it as a prison for Native Americans, including the Seminole leader Osceola in 1837 and later Plains Indian warriors, who made famous ledger drawings there.""",
'trivia':[T("What stone is the Castillo built of?",["Granite","Coquina","Marble","Brick"],1,"It's made of tiny shells."),
T("What happened when cannonballs hit the walls?",["The walls shattered","The stone absorbed them","They bounced back","They exploded"],1,"It was never taken by force."),
T("Which Seminole leader was imprisoned here in 1837?",["Osceola","Billy Bowlegs","Micanopy","Sitting Bull"],0,"The fort was then called Fort Marion.")],'refs':R('casa')}
L['deso']={'story':"""In May 1539, the Spanish conquistador Hernando de Soto landed somewhere around Tampa Bay with about 600 soldiers, plus horses, war dogs and pigs. He was searching for gold. For four years his army marched across what is now the southeastern United States, through Florida, Georgia, the Carolinas, Tennessee, Alabama, Mississippi and Arkansas.

The expedition was violent. De Soto's men took food, captured people as porters, and fought major battles with Native nations, including the Battle of Mabila in Alabama. They also spread European diseases that devastated Native communities. De Soto found no gold and died of fever on the Mississippi River in 1542. Fewer than half his men made it back to Mexico.

The memorial, at the mouth of the Manatee River near Bradenton, was created in 1948. In winter, rangers in costume at Camp Uzita show what life was like for the Spanish soldiers.""",
'trivia':[T("Where did de Soto land in 1539?",["Near Tampa Bay","St. Augustine","Pensacola","Miami"],0,"He came looking for gold."),
T("How long did de Soto's expedition march?",["4 months","4 years","14 years","4 weeks"],1,"Across much of the Southeast."),
T("Where did de Soto die?",["Florida","On the Mississippi River","Spain","Mexico City"],1,"He died of fever in 1542.")],'refs':R('deso')}
L['drto']={'story':"""Seventy miles west of Key West, in open water, lie the Dry Tortugas, a cluster of small islands. Ponce de León named them in 1513 for the many sea turtles (tortugas); "dry" was added later to warn sailors there was no fresh water.

On Garden Key stands Fort Jefferson, the largest all-masonry fort in the Americas, built with about 16 million bricks from 1846 to 1875. It was never finished, because new rifled cannons made brick forts obsolete. During and after the Civil War it was a military prison. Its most famous prisoner was Dr. Samuel Mudd, convicted for setting the broken leg of John Wilkes Booth. During a yellow fever outbreak in 1867, Mudd helped care for the sick, and he was pardoned in 1869.

Dry Tortugas became a national monument in 1935 and a national park in 1992. You reach it by ferry or seaplane to snorkel the coral reefs and watch thousands of seabirds nesting nearby.""",
'trivia':[T("Why are the islands called 'Dry'?",["No fresh water","No rain","Desert sand","No trees"],0,"It warned sailors."),
T("About how many bricks are in Fort Jefferson?",["16,000","1.6 million","16 million","160 million"],2,"It's the largest all-masonry fort in the Americas."),
T("Which famous prisoner was held at Fort Jefferson?",["Dr. Samuel Mudd","John Wilkes Booth","Al Capone","Jefferson Davis"],0,"He set Booth's broken leg.")],'refs':R('drto')}
L['ever']={'story':"""In 1947, writer Marjory Stoneman Douglas published The Everglades: River of Grass. She explained that the Everglades isn't a swamp but a wide, slow river, flowing south from Lake Okeechobee through sawgrass toward Florida Bay. That same year, on December 6, President Harry Truman dedicated Everglades National Park. It was the first national park created mainly to protect an ecosystem rather than scenery.

The park covers about 1.5 million acres, the largest subtropical wilderness in the United States. It's the only place in the world where alligators and crocodiles live side by side. Manatees, roseate spoonbills, and the endangered Florida panther live here too. Decades earlier, in 1905, game warden Guy Bradley was murdered here by plume hunters while protecting wading birds killed for hat feathers.

Canals and development have drained and diverted much of the water. A huge restoration effort is now trying to send more fresh water back into the river of grass.""",
'trivia':[T("Who wrote The Everglades: River of Grass?",["Rachel Carson","Marjory Stoneman Douglas","Ernest Hemingway","John Muir"],1,"It came out in 1947."),
T("Which two reptiles live side by side only here?",["Alligators and crocodiles","Iguanas and geckos","Snakes and turtles","Caimans and gharials"],0,"Both thrive in the park."),
T("Who was Guy Bradley?",["A park founder","A warden killed protecting birds","A Seminole leader","A senator"],1,"He was murdered by plume hunters in 1905.")],'refs':R('ever')}
L['foma']={'story':"""The word matanzas means "slaughters" in Spanish, and the name comes from a grim event. In 1565, after a hurricane wrecked a French fleet, Spanish commander Pedro Menéndez de Avilés captured French Protestant survivors near this inlet south of St. Augustine. He executed about 250 of them, including their leader, Jean Ribault, ending France's attempt to settle Florida.

The inlet was a back door to St. Augustine. In 1740 a British force from Georgia used it during a siege, so Spain built a small coquina watchtower here in 1740 to 1742. Fort Matanzas, with a handful of soldiers and cannons, could keep enemy ships out of the river.

The monument was created in 1924. A free ferry takes visitors across the river to the fort.""",
'trivia':[T("What does matanzas mean?",["Fortress","Slaughters","River","Watchtower"],1,"It recalls the 1565 executions."),
T("Whose survivors were killed in 1565?",["English sailors","French Protestants","Spanish rebels","Dutch traders"],1,"Their leader was Jean Ribault."),
T("How do visitors reach the fort?",["A free ferry","A bridge","A trail","A tram"],0,"It's across the river.")],'refs':R('foma')}
L['guis']={'story':"""Gulf Islands National Seashore stretches about 160 miles along the Gulf of Mexico in Florida and Mississippi, protecting barrier islands, sugar-white beaches, bayous and old forts. It was created in 1971.

Near Pensacola, Fort Pickens and Fort Barrancas were part of a system of coastal forts. Fort Pickens stayed in Union hands through the whole Civil War. In 1886, after his surrender, the Apache leader Geronimo was held at Fort Pickens, and curious tourists came by boat to see him. Off Mississippi, Ship Island has Fort Massachusetts, a brick fort begun just before the Civil War.

The islands are always changing. Hurricanes regularly reshape them, cutting new inlets and moving sand, and they protect the mainland coast from storms. Dolphins, sea turtles and shorebirds make their homes here.""",
'trivia':[T("Which Apache leader was held at Fort Pickens?",["Cochise","Geronimo","Victorio","Mangas Coloradas"],1,"Tourists came by boat to see him."),
T("Which two states have parts of the seashore?",["Florida and Mississippi","Texas and Louisiana","Alabama and Georgia","Florida and Georgia"],0,"It stretches about 160 miles."),
T("What constantly reshapes the islands?",["Earthquakes","Hurricanes","Volcanoes","Glaciers"],1,"Storms move sand and cut inlets.")],'refs':R('guis')}
L['timu']={'story':"""The Timucuan Ecological and Historic Preserve, created in 1988, protects 46,000 acres of salt marsh, coastal hammocks and waterways around Jacksonville, along with 6,000 years of human history. It's named for the Timucua people, who lived here when Europeans arrived.

In 1564, French Protestants built Fort Caroline on the St. Johns River, one of the first European colonies in what is now the United States. A year later Spanish forces from St. Augustine destroyed it.

The preserve also includes Kingsley Plantation on Fort George Island. Zephaniah Kingsley ran it with Anna Madgigine Jai Kingsley, a Senegal-born woman he purchased as a teenager, married and later freed. She managed the plantation and owned enslaved people herself. The ruins of more than 25 cabins built of tabby, a concrete made with oyster shells, show where enslaved people lived.""",
'trivia':[T("What French colony was built here in 1564?",["Fort Caroline","Fort Ross","New Orleans","Port Royal"],0,"Spanish forces destroyed it a year later."),
T("What is tabby?",["A cat","Concrete made with oyster shells","A type of boat","A fabric"],1,"The cabins at Kingsley were built of it."),
T("Where was Anna Kingsley born?",["Senegal","Florida","Cuba","France"],0,"She managed the plantation.")],'refs':R('timu')}
