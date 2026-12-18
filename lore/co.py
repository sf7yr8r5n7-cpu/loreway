N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['amch']={'story':"""Amache, officially the Granada Relocation Center, was the smallest of the ten camps where Japanese Americans were held during World War II. From 1942 to 1945, about 10,000 people passed through it on the dry plains of southeast Colorado, with up to about 7,600 there at once. Most came from California.

People made a community behind the barbed wire: they ran schools, a newspaper, a farm and a cooperative store, and planted gardens in the sandy soil. Hundreds of men from Amache served in the U.S. Army, many in the famous 442nd Regimental Combat Team, while their families stayed behind the fence. Some never came home.

After the war the barracks were sold and moved away. For decades, survivors, the town of Granada and its high school students cared for the site. Congress made Amache a national historic site in 2022, and it joined the park system in 2024. You can walk the old roads, see the cemetery and the reconstructed guard tower and barrack.""",
'trivia':[T("Which state is Amache in?",["California","Colorado","Wyoming","Arizona"],1,"It's on the plains of southeast Colorado."),
T("What was Amache's official name?",["Granada Relocation Center","Heart Mountain","Camp Colorado","Fort Lyon"],0,"It was the smallest of ten camps."),
T("Which famous Army unit did many Amache men join?",["101st Airborne","442nd Regimental Combat Team","Rough Riders","Buffalo Soldiers"],1,"Their families remained behind the fence.")],'refs':R('amch')}
L['beol']={'story':"""In 1833, brothers William and Charles Bent and their partner Ceran St. Vrain built a massive adobe trading post on the Arkansas River, which was then the border between the United States and Mexico. Bent's Fort became the main stop on the Mountain Route of the Santa Fe Trail and the center of a trade empire.

Cheyenne and Arapaho people brought bison robes to trade for goods from the East. William Bent married Owl Woman, the daughter of a Cheyenne holy man, which strengthened ties with the Cheyenne. Mountain men, Mexican traders, soldiers and travelers all passed through. In 1846 the U.S. Army of the West gathered here before invading New Mexico during the Mexican-American War.

War, disease and changing trade ended the fort's heyday, and William Bent abandoned it in 1849. The Park Service rebuilt it in 1976, based on old drawings and archaeology, so you can walk the same rooms, blacksmith shop and rooftop where trade once boomed.""",
'trivia':[T("Which river was the U.S.–Mexico border at Bent's Fort?",["Rio Grande","Arkansas River","Platte River","Colorado River"],1,"The fort stood on its north bank."),
T("Who did William Bent marry?",["Owl Woman","Sacagawea","Pocahontas","Morning Star"],0,"She was the daughter of a Cheyenne holy man."),
T("What was Bent's Fort built from?",["Logs","Stone","Adobe","Brick"],2,"The reconstructed fort is adobe too.")],'refs':R('beol')}
L['blca']={'story':"""The Gunnison River has spent about two million years cutting the Black Canyon into some of the oldest, hardest rock in North America. The result is a canyon so deep and narrow that parts of it get only about 33 minutes of sunlight a day, which keeps the walls in shadow and gives the canyon its name. At its narrowest the river gap is about 40 feet wide.

The Painted Wall, streaked with pink pegmatite, rises about 2,250 feet, the tallest cliff in Colorado. Ute people knew the canyon but rarely entered it. In 1901, two men floated part of it on a rubber mattress to survey it for a tunnel. The Gunnison Tunnel, finished in 1909, carries river water nearly six miles through the mountain to farms in the Uncompahgre Valley.

Black Canyon was made a national monument in 1933 and a national park in 1999. Rim drives offer dizzying overlooks, and only experienced hikers try the steep, unmarked routes to the river.""",
'trivia':[T("How much sun do parts of the canyon get each day?",["About 33 minutes","About 3 hours","All day","None"],0,"The walls stay in shadow."),
T("What is the Painted Wall?",["A mural","Colorado's tallest cliff","A dam","A trail"],1,"It's about 2,250 feet tall."),
T("What does the Gunnison Tunnel carry?",["Trains","Water for farms","Cars","Electricity"],1,"It runs nearly six miles through the mountain.")],'refs':R('blca')}
L['colm']={'story':"""John Otto arrived near Grand Junction in 1906 and fell in love with the red-rock canyons west of town. People called him eccentric. He lived alone in a tent, built trails with hand tools, and wrote letters to anyone who would listen about turning the canyons into a national park.

It worked. In 1911 President Taft created Colorado National Monument, and Otto became its first caretaker, for a dollar a month. He married that year at the base of the towering Independence Monument, though the marriage didn't last. On the Fourth of July, he climbed Independence Monument and planted an American flag on top, a tradition climbers keep alive.

In the 1930s, workers with the Civilian Conservation Corps and other New Deal programs built Rim Rock Drive, a 23-mile road along the canyon edges, through tunnels and along cliffs. Desert bighorn sheep and golden eagles live among the canyons today.""",
'trivia':[T("Who campaigned to protect the canyons?",["John Otto","John Muir","Enos Mills","Bob Marshall"],0,"He built trails with hand tools."),
T("How much was Otto paid as caretaker?",["$1 a month","$100 a month","Nothing","$1 a day"],0,"He did it for love of the place."),
T("What road was built in the 1930s?",["Trail Ridge Road","Rim Rock Drive","Going-to-the-Sun Road","Million Dollar Highway"],1,"It's about 23 miles along the canyon edges.")],'refs':R('colm')}
L['cure']={'story':"""Curecanti National Recreation Area centers on three reservoirs on the Gunnison River: Blue Mesa, Morrow Point and Crystal. Built in the 1960s and 70s for water storage and power, Blue Mesa is the largest body of water entirely in Colorado. The area takes its name from Curicata, a Ute leader.

Before the dams, the Denver & Rio Grande Railroad ran narrow-gauge trains through the Black Canyon here in the 1880s, through some of the most rugged terrain any railroad tackled. At Cimarron, the steam locomotive Engine 278 and cars still sit on a historic trestle as an outdoor exhibit.

Today people come for fishing, boating and camping. Boat tours on Morrow Point Reservoir travel deep into the upper Black Canyon, and the Ute Indian Museum in Montrose tells the story of the people who lived here first.""",
'trivia':[T("Which is the largest body of water entirely in Colorado?",["Grand Lake","Blue Mesa Reservoir","Lake Dillon","Crystal Reservoir"],1,"It's the biggest of Curecanti's three reservoirs."),
T("Who is Curecanti named after?",["A Spanish priest","Curicata, a Ute leader","A railroad owner","A mountain"],1,"The name honors him."),
T("What sits on the trestle at Cimarron?",["A covered wagon","Steam Engine 278","A boat","A stagecoach"],1,"It's from the narrow-gauge railroad.")],'refs':R('cure')}
L['dino']={'story':"""In 1909, Earl Douglass, a paleontologist from the Carnegie Museum in Pittsburgh, spotted a row of dinosaur tail bones sticking out of a sandstone ridge near Jensen, Utah. It turned out to be one of the richest dinosaur beds ever found, about 150 million years old. Over the next 15 years, crews hauled out tons of bones, including Apatosaurus, Stegosaurus and Allosaurus, for museums across the country.

Dinosaur National Monument was created in 1915. Inside the Quarry Exhibit Hall, a wall of rock holds about 1,500 bones still in place, which you can touch. Fremont people left rock art in the canyons long after the dinosaurs, around a thousand years ago.

In the 1950s the monument was at the center of a national fight over a proposed dam at Echo Park, which would have flooded the Green and Yampa River canyons. Conservationists won, and the victory helped lead to the Wilderness Act of 1964.""",
'trivia':[T("Who discovered the dinosaur quarry in 1909?",["Earl Douglass","O.C. Marsh","Roy Chapman Andrews","Barnum Brown"],0,"He worked for the Carnegie Museum."),
T("About how many bones are on the Quarry wall?",["15","150","About 1,500","15,000"],2,"You can touch some of them."),
T("Which proposed dam did conservationists stop in the 1950s?",["Hoover","Echo Park","Glen Canyon","Hetch Hetchy"],1,"It would have flooded the canyons.")],'refs':R('dino')}
L['flfo']={'story':"""About 34 million years ago, a valley in central Colorado held a lake surrounded by a forest of giant redwood trees. Then mudflows from a nearby volcano buried the forest floor and fine ash settled into the lake, preserving leaves, insects, fish and even spiders in remarkable detail.

The redwood stumps, some as wide as 14 feet, turned to stone. In the lake beds, scientists have described more than 1,700 species, including butterflies with visible wing patterns and the tsetse fly, which no longer lives in the Americas.

In the 1960s, developers planned to build houses on the fossil beds. A group of local women famously vowed to lie down in front of the bulldozers, and with scientists they won protection when Congress created the monument in 1969.""",
'trivia':[T("What kind of trees left giant stumps at Florissant?",["Oaks","Redwoods","Palms","Pines"],1,"Some stumps are 14 feet wide."),
T("How old are the fossils?",["About 34 million years","About 34,000 years","About 340 million years","About 3,400 years"],0,"They date to the Eocene."),
T("Which insect found here no longer lives in the Americas?",["Monarch butterfly","Tsetse fly","Honeybee","Firefly"],1,"It's now found in Africa.")],'refs':R('flfo')}
L['grsa']={'story':"""Rising against the Sangre de Cristo Mountains are the tallest sand dunes in North America. Star Dune reaches about 750 feet. The sand came from ancient lakes and rivers in the San Luis Valley; for thousands of years winds have blown it east until the mountains trapped it.

In late spring, snowmelt sends Medano Creek flowing along the base of the dunes in pulses, creating waves called surge flow. Kids and adults splash in it like a beach in the mountains. People have lived around the dunes for about 11,000 years, including Ute and Jicarilla Apache people. The explorer Zebulon Pike crossed here in 1807.

Great Sand Dunes was made a national monument in 1932 and a national park and preserve in 2004. The park stretches from desert grassland to alpine tundra, and you can sled or sandboard down the dunes.""",
'trivia':[T("About how tall is Star Dune?",["75 feet","750 feet","7,500 feet","250 feet"],1,"It's the tallest dune in North America."),
T("What is 'surge flow'?",["Wind gusts","Waves in Medano Creek","Avalanches","Sand slides"],1,"Snowmelt pulses create waves."),
T("Which explorer crossed the dunes in 1807?",["Lewis","Zebulon Pike","Kit Carson","John Frémont"],1,"He saw them from the mountains.")],'refs':R('grsa')}
L['hove']={'story':"""On the mesas along the Colorado–Utah border stand six groups of stone towers built by Ancestral Puebloan people between about 1200 and 1300. Some are square, some round, some D-shaped, perched on canyon rims and boulders, and many were built around springs at the head of canyons.

Nobody knows exactly what the towers were for. They may have been homes, storage, defense or lookouts. Some have small openings aligned with the sunrise on the solstices and equinoxes, suggesting the builders tracked the seasons to time their planting.

The photographer William Henry Jackson saw the ruins in 1874 and used the Ute word Hovenweep, meaning "deserted valley." It became a national monument in 1923. The best-known group, Square Tower, can be seen on an easy loop trail.""",
'trivia':[T("What does Hovenweep mean?",["Tall tower","Deserted valley","Red rock","Water place"],1,"It's a Ute word."),
T("Who built the towers?",["Ancestral Puebloans","Spanish soldiers","Navajo","Mormon settlers"],0,"They date to about 1200–1300."),
T("What might some tower openings track?",["The stars","The sun's yearly cycle","The moon only","Animal herds"],1,"Some line up with solstice sunrises.")],'refs':R('hove')}
L['meve']={'story':"""For about 700 years, from roughly 550 to 1300, Ancestral Puebloan people lived on and around Mesa Verde, the "green table" in southwest Colorado. At first they farmed the mesa top. In the late 1100s and 1200s they built about 600 cliff dwellings tucked into alcoves. Cliff Palace, the largest, has about 150 rooms. Around 1300 they moved south, and their descendants include today's Pueblo and Hopi peoples.

On a snowy day in December 1888, two cowboys, Richard Wetherill and Charlie Mason, looking for stray cattle, saw Cliff Palace across the canyon. Collectors soon removed artifacts; a Swedish researcher shipped a large collection to Europe. Women like Virginia McClurg and Lucy Peabody campaigned to protect the sites.

In 1906, Mesa Verde became the first national park created to protect the works of people rather than nature. It was named one of the first World Heritage Sites in 1978. Ranger-led tours take you down ladders into the dwellings.""",
'trivia':[T("What does 'Mesa Verde' mean?",["Green table","Red rock","High house","Cliff city"],0,"It's Spanish."),
T("About how many rooms are in Cliff Palace?",["15","150","1,500","50"],1,"It's the largest cliff dwelling here."),
T("What was special about Mesa Verde's 1906 protection?",["First park for people's works","First park east of the Mississippi","First park with a road","First state park"],0,"It protects cultural sites.")],'refs':R('meve')}
L['romo']={'story':"""Rocky Mountain National Park was created in 1915, after years of campaigning by naturalist Enos Mills, who wrote and spoke about the mountains around his Estes Park home. The Continental Divide runs through the park, and its peaks include Longs Peak, at 14,259 feet.

Long before, Ute and Arapaho people hunted, traveled and camped here. The Arapaho named many of the peaks, and their old routes over the divide are still followed by hikers. Today the park's elk herd, which had been hunted out and was brought back from Yellowstone in 1913, is one of its big attractions, especially during the fall rut when bulls bugle.

Trail Ridge Road, finished in 1932, crosses the park and climbs to about 12,183 feet, the highest continuous paved road in the United States. About a third of the park is above tree line, on alpine tundra.""",
'trivia':[T("Who campaigned to create Rocky Mountain National Park?",["Enos Mills","John Otto","Zebulon Pike","Teddy Roosevelt"],0,"He's called the father of the park."),
T("How high does Trail Ridge Road go?",["About 8,000 feet","About 12,183 feet","About 14,259 feet","About 20,000 feet"],1,"It's the highest continuous paved road in the U.S."),
T("Where did the park's elk come from in 1913?",["Canada","Yellowstone","Alaska","Wyoming ranches"],1,"Elk had been hunted out.")],'refs':R('romo')}
L['sand']={'story':"""At dawn on November 29, 1864, about 700 Colorado volunteer soldiers commanded by Colonel John Chivington attacked a camp of Cheyenne and Arapaho people along Big Sandy Creek in southeastern Colorado. The people believed they were under the Army's protection, and their leader Black Kettle raised an American flag and a white flag over his lodge.

The soldiers killed about 230 people, most of them women, children and elders, and mutilated many of the bodies. Two officers, Captain Silas Soule and Lieutenant Joseph Cramer, refused to let their men fire. Soule later testified against Chivington and was murdered in Denver in 1865.

Congressional and Army investigations condemned the attack, and it fueled years of war on the plains. The site was established in 2007. The Cheyenne and Arapaho tribes help manage it, and every year descendants hold a healing run from the site to Denver.""",
'trivia':[T("Who commanded the attack?",["Kit Carson","John Chivington","George Custer","Silas Soule"],1,"He led Colorado volunteer troops."),
T("What did Black Kettle raise over his lodge?",["A red flag","An American flag and a white flag","Nothing","A Cheyenne banner"],1,"He believed his people were protected."),
T("Which officer refused to fire and later testified?",["Silas Soule","John Chivington","William Bent","Black Kettle"],0,"He was murdered in 1865.")],'refs':R('sand')}
L['safe']={'story':"""When Mexico won its independence from Spain in 1821, it opened its borders to trade. That fall, Missouri trader William Becknell loaded a pack train with goods and headed for Santa Fe. He sold everything at a big profit, and the Santa Fe Trail was born.

For the next 59 years, wagon caravans carried cloth, tools and manufactured goods about 900 miles from Missouri to Santa Fe, and brought back silver, furs and mules. Travelers chose between the shorter but drier Cimarron Route and the longer Mountain Route past Bent's Fort and over Raton Pass. The trail crossed the homelands of the Kiowa, Comanche, Osage and other nations, and it carried the U.S. Army into New Mexico during the Mexican-American War of 1846.

When the railroad reached Santa Fe in 1880, the trail faded. It became a national historic trail in 1987. Wagon ruts are still visible in places across five states.""",
'trivia':[T("Who opened the Santa Fe Trail in 1821?",["William Becknell","Kit Carson","Zebulon Pike","William Bent"],0,"He sold his goods at a big profit."),
T("Which two routes could traders choose?",["Cimarron and Mountain","Oregon and California","Southern and Northern","River and Desert"],0,"The Mountain Route passed Bent's Fort."),
T("What ended the trail in 1880?",["A war","The railroad reaching Santa Fe","A drought","A treaty"],1,"Trains replaced the wagon caravans.")],'refs':R('safe')}
L['yuho']={'story':"""Yucca House is a large Ancestral Puebloan village near the base of Sleeping Ute Mountain in southwest Colorado. Unlike nearby Mesa Verde, it has never been excavated. What you see are low mounds of rubble covered with grass and sagebrush, with the outlines of rooms, plazas and kivas hidden underneath.

People lived here from about 1150 to 1300, around the same time as the cliff dwellings at Mesa Verde. The main pueblo may have had hundreds of rooms, and it was built around a spring. Like Mesa Verde, it was left around 1300.

The site was donated to the federal government by Henry Van Kleeck and became a national monument in 1919. There are no facilities, and it's one of the least-visited places in the park system, a chance to see a big ancient village just as time left it.""",
'trivia':[T("Has Yucca House been excavated?",["Yes, fully","No","Partly rebuilt","It's a replica"],1,"It's preserved under mounds."),
T("Which mountain rises near Yucca House?",["Pikes Peak","Sleeping Ute Mountain","Mount Elbert","Longs Peak"],1,"It's in southwest Colorado."),
T("When did Yucca House become a monument?",["1906","1919","1969","2006"],1,"Henry Van Kleeck donated the land.")],'refs':R('yuho')}
