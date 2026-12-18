N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['npsa']={'story':"""The National Park of American Samoa is the only U.S. national park south of the equator. It spreads across three volcanic islands, Tutuila, Ofu and Ta'u, with rainforest-covered mountains dropping straight to coral reefs and white beaches.

It's also unusual in a deeper way: the park doesn't own its land. In Samoan tradition, land belongs to families and villages, so the Park Service leases it from the villages. The park protects not just nature but fa'asamoa, the Samoan way of life, built around family, village chiefs, and caring for land and sea.

Polynesian voyagers settled these islands about 3,000 years ago. Today you can see flying foxes, large fruit bats, gliding over the forest in daylight, snorkel among hundreds of kinds of coral and fish off Ofu, and arrange homestays with Samoan families.""",
'trivia':[T("What makes this park unique among U.S. national parks?",["It's underwater","It's south of the equator","It has no animals","It's in Antarctica"],1,"It's the only one south of the equator."),
T("How does the park use village land?",["It bought it","It leases it from villages","It was seized","It's federal military land"],1,"Land is held by families and villages."),
T("What are the large bats seen flying by day called?",["Vampire bats","Flying foxes","Ghost bats","Sugar gliders"],1,"These fruit bats help spread forest seeds.")],'refs':R('npsa')}
L['cach']={'story':"""Canyon de Chelly is unlike most national parks: it sits entirely on Navajo Nation land, and Navajo families still live, farm and herd sheep on the canyon floor. The park is run in partnership with the Navajo Nation, and most trips into the canyon go with a Navajo guide.

People have lived here for nearly 5,000 years. Ancestral Puebloans built villages like White House Ruin into the cliff alcoves. Hopi people farmed here later, and the Diné, or Navajo, have called it home for centuries. Spider Rock, a sandstone spire rising about 750 feet from the canyon floor, is the home of Spider Woman in Navajo tradition, who taught the Diné to weave.

The canyon also holds painful history. In 1805 a Spanish expedition killed dozens of Navajo people in what's now called Massacre Cave. In 1864, U.S. troops under Kit Carson destroyed crops and orchards here, forcing Navajo people onto the Long Walk to imprisonment at Bosque Redondo in New Mexico. The Navajo returned in 1868, and the canyon remains home.""",
'trivia':[T("Whose land is Canyon de Chelly on?",["U.S. Forest Service","Navajo Nation","State of Arizona","Hopi Tribe only"],1,"Navajo families still live in the canyon."),
T("In Navajo tradition, who lives atop Spider Rock?",["Coyote","Spider Woman","Changing Woman","Thunderbird"],1,"She taught the Diné to weave."),
T("What 1864 forced march followed Kit Carson's campaign?",["Trail of Tears","Long Walk","Bataan March","Mormon Trail"],1,"Navajo people were marched to Bosque Redondo.")],'refs':R('cach')}
L['cagr']={'story':"""Around 1350, the Hohokam people raised the Great House: a four-story building of caliche, a hard desert soil, without metal tools or wooden forms. Nobody knows exactly why. Openings in its walls line up with the sun and moon at key times, suggesting it may have served as a calendar.

The Hohokam were master farmers who dug hundreds of miles of canals from the Gila and Salt Rivers, some of the most advanced irrigation in prehistoric North America. Their villages thrived for centuries before being mostly abandoned by the 1400s.

The Jesuit missionary Eusebio Kino saw the ruin in 1694 and called it Casa Grande, "big house." Travelers carved names and chipped souvenirs, so in 1892 the government made it the country's first prehistoric and cultural reserve. Since 1932 a large steel roof has sheltered the Great House from the rain.""",
'trivia':[T("Which people built the Great House?",["Hohokam","Aztec","Navajo","Apache"],0,"They were expert canal farmers."),
T("What material is the Great House built from?",["Brick","Caliche","Marble","Logs"],1,"Caliche is a hard, natural desert concrete."),
T("What covers the Great House today?",["A glass dome","A steel shelter roof","Nothing","A tent"],1,"The shelter has protected it since 1932.")],'refs':R('cagr')}
L['chir']={'story':"""About 27 million years ago, the Turkey Creek volcano exploded with enormous force, burying this part of southeast Arizona in hot ash that welded into rock. Over time, water and ice cracked and carved it into a forest of stone columns and balanced rocks the Chiricahua Apache called the land of standing-up rocks. Today it's known as the Wonderland of Rocks.

These mountains were the homeland of the Chiricahua Apache, the people of Cochise and Geronimo, who fought to keep it until the 1880s. Later, Swedish immigrants Neil and Emma Erickson homesteaded here; their daughter Lillian and her husband turned Faraway Ranch into a guest ranch and pushed to protect the rocks. The area was set aside in 1924.

The Chiricahuas are a sky island, a mountain range rising out of the desert, so plants and animals from Mexico's Sierra Madre and the Rocky Mountains meet here. Look for coatimundis, and in summer, hummingbirds by the dozens.""",
'trivia':[T("What formed the rock columns?",["Sand dunes","A volcanic eruption","A meteor","Coral reefs"],1,"Ash from the Turkey Creek eruption welded into rock."),
T("Whose homeland were these mountains?",["Chiricahua Apache","Hopi","Comanche","Ute"],0,"Cochise and Geronimo were Chiricahua leaders."),
T("What's a 'sky island'?",["A floating island","A mountain range surrounded by desert","A cloud forest","An island in a lake"],1,"Its slopes hold species from very different regions.")],'refs':R('chir')}
L['coro']={'story':"""In 1540, Francisco Vázquez de Coronado led an expedition of hundreds of Spanish soldiers, more than a thousand Native allies from Mexico, and herds of livestock north in search of the Seven Cities of Cíbola, rumored to be rich with gold. They passed through the San Pedro River valley, which you can see from this memorial on the U.S.–Mexico border.

There were no cities of gold. Coronado found the Zuni pueblos of New Mexico, and his scouts became the first Europeans to see the Grand Canyon. The expedition traveled as far as Kansas before returning, empty-handed, in 1542.

The memorial, established in 1952, sits in the Huachuca Mountains. From Montezuma Pass you can look south into Mexico, and a short, steep trail leads to Coronado Cave.""",
'trivia':[T("What was Coronado searching for?",["The Fountain of Youth","The Seven Cities of Cíbola","The Northwest Passage","El Dorado in Peru"],1,"The cities were rumored to be full of gold."),
T("What did Coronado's scouts become first Europeans to see?",["Yellowstone","The Grand Canyon","Pikes Peak","The Pacific"],1,"García López de Cárdenas reached the rim."),
T("Which border does the memorial sit on?",["U.S.–Canada","U.S.–Mexico","Arizona–Utah","Texas–Mexico"],1,"Montezuma Pass looks into Mexico.")],'refs':R('coro')}
L['fobo']={'story':"""Apache Pass had the most reliable water for miles, at Apache Spring, which is why everyone wanted it. In 1858 the Butterfield Overland Mail built a stage station here on its route from St. Louis to San Francisco. Relations with Cochise and the Chiricahua Apache were peaceful at first.

That ended in 1861, when Lieutenant George Bascom wrongly accused Cochise of kidnapping a boy and tried to hold him captive. Cochise cut his way out of a tent and escaped; hostages on both sides were killed, and years of war followed. In July 1862, Apache warriors attacked a Union column at the pass. The army built Fort Bowie to guard the spring and the road.

The fort became the base for campaigns against the Chiricahua Apache. After Geronimo's surrender in 1886, he and his followers were brought to Fort Bowie and sent by train to imprisonment in Florida. The fort closed in 1894. Today a 1.5-mile trail leads past the stage station ruins and cemetery to the fort's adobe walls.""",
'trivia':[T("Why was Apache Pass so important?",["Gold","Its reliable spring","A railroad tunnel","A river crossing"],1,"Apache Spring was precious water."),
T("Who escaped from Lt. Bascom by cutting through a tent?",["Geronimo","Cochise","Mangas Coloradas","Victorio"],1,"The Bascom Affair started years of war."),
T("Where were Geronimo and his followers sent after 1886?",["California","Florida","Canada","Mexico City"],1,"They were shipped east as prisoners.")],'refs':R('fobo')}
L['glca']={'story':"""When John Wesley Powell's expedition floated through in 1869, he named Glen Canyon for its ferns, alcoves and side canyons. Most of what he saw is now underwater. Glen Canyon Dam, finished in the 1960s, backed up the Colorado River into Lake Powell, which took until 1980 to fill and stretches about 186 miles.

The flooding of Glen Canyon became a rallying cry for environmentalists. Today the recreation area covers more than a million acres of red-rock country in Arizona and Utah, popular for houseboats, kayaks and hiking. Long before the dam, Ancestral Puebloan, Paiute and Navajo people lived and traveled here.

History shows up in surprising places. In 1879–80, Latter-day Saint pioneers lowered wagons down a crack in the cliffs at Hole-in-the-Rock to cross the river. And by boat you can reach Rainbow Bridge, one of the world's largest natural bridges and a sacred place to neighboring tribes.""",
'trivia':[T("Who named Glen Canyon?",["John Wesley Powell","Kit Carson","Brigham Young","Coronado"],0,"He named it in 1869."),
T("What lake did Glen Canyon Dam create?",["Lake Mead","Lake Powell","Lake Havasu","Flaming Gorge"],1,"It took until 1980 to fill."),
T("What is Hole-in-the-Rock?",["A cave","A cliff crack pioneers took wagons through","A natural bridge","A mine"],1,"Mormon pioneers used it in 1879–80.")],'refs':R('glca')}
L['grca']={'story':"""The Colorado River has carved the Grand Canyon for about 5 to 6 million years, exposing rocks nearly 2 billion years old. The canyon runs 277 river miles, up to 18 miles wide and about a mile deep. Eleven tribes have traditional ties to it. The Havasupai still live at the bottom, in the village of Supai, where mail arrives by mule.

In 1869, John Wesley Powell, a one-armed Civil War veteran, led the first known expedition down the river through the canyon. Tourists followed the railroad, arriving in 1901. Theodore Roosevelt visited in 1903 and urged, "Leave it as it is." He protected it as a national monument in 1908, and it became a national park in 1919.

Architect Mary Colter designed several of the canyon's famous buildings, including the Desert View Watchtower and Hopi House, blending them with the landscape and Native design. Today about 4 to 6 million people visit each year.""",
'trivia':[T("Who led the first known river expedition through the canyon in 1869?",["John Wesley Powell","Lewis and Clark","Kit Carson","John Muir"],0,"He'd lost an arm in the Civil War."),
T("How do the Havasupai at Supai receive mail?",["By drone","By mule","By helicopter only","By boat"],1,"It's the last mule mail route in the U.S."),
T("Who designed the Desert View Watchtower?",["Frank Lloyd Wright","Mary Colter","Julia Morgan","Gilbert Stanley Underwood"],1,"Colter blended buildings with the land.")],'refs':R('grca')}
L['para']={'story':"""Grand Canyon–Parashant is one of the most remote places in the lower 48 states. It covers more than a million acres of the Arizona Strip, north of the Grand Canyon, with no paved roads, no services and no cell signal. It was created in 2000 and is managed together by the Bureau of Land Management and the National Park Service.

The land climbs from Mojave Desert to forests of ponderosa pine on Mount Trumbull. Southern Paiute people and their ancestors lived and traveled here for thousands of years, leaving rock art and village sites. In the 1800s, Latter-day Saint settlers ran cattle and logged timber here; trees from Mount Trumbull were hauled some 80 miles to build the St. George Temple in Utah.

Because it's so dark and empty, Parashant is an International Dark Sky Park, one of the best places in the country to see the Milky Way.""",
'trivia':[T("How many paved roads does Parashant have?",["None","One","Five","Dozens"],0,"Visitors need high-clearance vehicles and spare tires."),
T("Which two agencies manage it?",["NPS and BLM","NPS and Forest Service","BLM and Army","State and NPS"],0,"It's jointly managed."),
T("Timber from Mount Trumbull built which building?",["Hoover Dam","St. George Temple","Grand Canyon Lodge","Arizona Capitol"],1,"Logs were hauled about 80 miles to Utah.")],'refs':R('para')}
L['hutr']={'story':"""In 1878, John Lorenzo Hubbell bought a trading post at Ganado, on the Navajo Nation. It's been trading ever since, making it the oldest continuously operating trading post on the Navajo Nation. Navajo families traded wool, rugs and jewelry for flour, coffee, tools and cloth.

Hubbell did more than trade. He encouraged weavers to use certain colors and patterns that would sell back East, helping shape the style now known as Ganado Red. He spoke Navajo and Spanish, helped neighbors during smallpox outbreaks, and became one of the most influential traders in the Southwest.

The Hubbell family sold the post to the National Park Service in 1967. It still operates today, run by a nonprofit partner, and you can buy rugs, baskets and jewelry from local artists in the same creaky-floored store.""",
'trivia':[T("Who bought the trading post in 1878?",["Kit Carson","John Lorenzo Hubbell","Fred Harvey","Charles Lummis"],1,"His family ran it for decades."),
T("What famous rug style is linked to Ganado?",["Two Grey Hills","Ganado Red","Chimayó","Yei"],1,"It features deep red backgrounds."),
T("Is the trading post still open for business?",["Yes","No, it's a ruin","Only online","Only on holidays"],0,"It still buys and sells local art.")],'refs':R('hutr')}
L['juba']={'story':"""In October 1775, Juan Bautista de Anza, a Spanish officer born in Sonora, led about 240 colonists north from Tubac in what's now Arizona. They were mostly families, many with children, driving around 1,000 head of livestock. Their goal was to settle the San Francisco Bay for Spain.

They crossed desert and mountains, with help from Native people like the O'odham and Quechan. One woman died in childbirth on the first night, but three more babies were born on the trail, and more people arrived than had set out. In 1776 Anza chose the sites for the Presidio and Mission of San Francisco.

The national historic trail, created in 1990, follows their route for about 1,200 miles from Arizona to San Francisco. You can drive it today along marked highways, and descendants of the colonists still live in California.""",
'trivia':[T("Where did the Anza expedition end?",["Los Angeles","San Diego","San Francisco Bay","Monterey only"],2,"Anza chose sites for the Presidio and Mission."),
T("About how many colonists set out?",["About 24","About 240","About 2,400","About 24,000"],1,"Most were families with children."),
T("How long is the trail?",["About 120 miles","About 1,200 miles","About 3,000 miles","About 12,000 miles"],1,"It runs from Arizona to San Francisco.")],'refs':R('juba')}
L['lake']={'story':"""Hoover Dam, built from 1931 to 1936 in Black Canyon on the Colorado River, was one of the great engineering feats of its time. Thousands of workers poured enough concrete to pave a highway coast to coast. Behind it rose Lake Mead, by capacity the largest reservoir in the United States.

In 1964, the lake and surrounding desert became Lake Mead National Recreation Area, the first national recreation area in the country. It covers 1.5 million acres of Mojave Desert canyons, mountains and two big lakes, Mead and Mohave, popular for boating, fishing and hiking.

The lake also tells a story about water. Years of drought have dropped its level dramatically, leaving a white bathtub ring on the canyon walls and uncovering things long hidden, like the old Mormon town of St. Thomas, flooded in 1938.""",
'trivia':[T("What dam created Lake Mead?",["Glen Canyon Dam","Hoover Dam","Parker Dam","Davis Dam"],1,"Built 1931–36 on the Colorado River."),
T("What 'first' does Lake Mead hold?",["First national park","First national recreation area","First dam","First desert park"],1,"It became the first national recreation area in 1964."),
T("Which old town reappeared as the lake dropped?",["St. Thomas","Bodie","Rhyolite","Calico"],0,"It had been flooded in 1938.")],'refs':R('lake')}
L['moca']={'story':"""Tucked into a limestone cliff about 90 feet above Beaver Creek is a five-story, roughly 20-room dwelling built by the Sinagua people around 1100 to 1300. Early American settlers assumed it was built by the Aztecs and named it for the Aztec emperor Montezuma. He had nothing to do with it; he lived centuries later and far away.

The Sinagua farmed the creek bottoms, traded widely, and climbed to their homes on ladders. The cliff kept them cool in summer and warm in winter. By the early 1400s they had moved on, and their descendants are thought to include the Hopi and Yavapai.

On December 8, 1906, President Theodore Roosevelt made Montezuma Castle one of the first four national monuments under the new Antiquities Act. Nearby Montezuma Well, a limestone sinkhole fed by springs, is part of the monument too.""",
'trivia':[T("Did the Aztecs build Montezuma Castle?",["Yes","No, the Sinagua did","Spanish soldiers did","Settlers did"],1,"The name was a settlers' mistake."),
T("About how many stories tall is it?",["Two","Five","Ten","Twenty"],1,"It has about 20 rooms on five levels."),
T("Under which law was it protected in 1906?",["Antiquities Act","Homestead Act","Organic Act","Wilderness Act"],0,"It was one of the first national monuments.")],'refs':R('moca')}
L['nava']={'story':"""In deep sandstone canyons on the Navajo Nation lie three of the best-preserved cliff villages in the Southwest: Betatakin, Keet Seel and Inscription House. Ancestral Puebloan families built them in the 1200s, and within a couple of generations they had left.

Betatakin, tucked into a huge alcove, can be seen from an overlook trail and visited on ranger-led hikes. Keet Seel, with about 150 rooms, is reached by a long hike or horseback trip and is one of the largest and most intact cliff dwellings anywhere. Hopi clans trace their ancestry to these villages, and the Navajo, Zuni and San Juan Southern Paiute also have ties here.

The monument was created in 1909. The canyons are part of the Navajo Nation, and Navajo rangers often lead the tours.""",
'trivia':[T("When were the villages built?",["The 1200s","The 1600s","The 1800s","About 500 BCE"],0,"They were left within a couple of generations."),
T("Which village has about 150 rooms?",["Betatakin","Keet Seel","Inscription House","Wupatki"],1,"It's one of the most intact cliff dwellings."),
T("Which tribe's land surrounds the monument?",["Navajo Nation","Ute","Apache","Paiute only"],0,"Navajo rangers often lead tours.")],'refs':R('nava')}
L['olsp']={'story':"""From 1829 to 1848, mule trains traveled a 1,200-mile route between Santa Fe, New Mexico, and Los Angeles, California. Traders carried wool blankets and other woolen goods west and drove horses and mules back east. It became one of the most difficult trade routes in the country, crossing deserts, canyons and mountains.

In 1829, merchant Antonio Armijo led the first successful commercial caravan along the route, piecing it together from older Native and Spanish trails. Over the years, traders, trappers, slave raiders and emigrants used several variations. Native people, especially the Ute and Paiute, knew the routes and watering places long before.

The trail, designated in 2002, links about 2,700 miles of routes across six states. Despite the name, it was mostly a Mexican-era route, used before California and New Mexico became part of the United States.""",
'trivia':[T("What two cities did the trail connect?",["Santa Fe and Los Angeles","Denver and San Diego","Tucson and San Francisco","El Paso and Sacramento"],0,"Pack trains crossed about 1,200 miles."),
T("What did traders mostly carry west?",["Gold","Woolen goods","Silk","Guns"],1,"They brought horses and mules back east."),
T("Who led the first commercial caravan in 1829?",["Antonio Armijo","Kit Carson","Jedediah Smith","John Frémont"],0,"He pieced the route together from older trails.")],'refs':R('olsp')}
L['orpi']={'story':"""Organ pipe cactus grows in clusters of tall arms rising from the ground, like the pipes of a church organ. Its range barely reaches into the United States, and this corner of southern Arizona is the best place in the country to see it. The monument, created in 1937, protects a large piece of the Sonoran Desert along the Mexican border.

The Tohono O'odham and their ancestors have lived in this desert for thousands of years, harvesting cactus fruit and traveling to the Gulf of California for salt. Quitobaquito Springs, a rare desert oasis, supported people for millennia and is home to a tiny fish, the Quitobaquito pupfish, found nowhere else.

In 1976 the United Nations named Organ Pipe an International Biosphere Reserve. Its scenic drives and trails show off saguaro, cholla, and wildflowers after winter rains.""",
'trivia':[T("Why is the cactus called organ pipe?",["It makes music","Its arms look like organ pipes","It's used in churches","It's hollow"],1,"Its tall arms grow from one base."),
T("Which people have lived in this desert for thousands of years?",["Tohono O'odham","Lakota","Iroquois","Inuit"],0,"They harvested fruit and gathered salt."),
T("Which tiny fish lives only at Quitobaquito Springs?",["Desert trout","Quitobaquito pupfish","Gila minnow","Salt shiner"],1,"It's found nowhere else on Earth.")],'refs':R('orpi')}
L['pefo']={'story':"""More than 200 million years ago, in the Late Triassic, this part of Arizona was a tropical land of rivers and towering conifer trees. Floods buried fallen logs in mud and volcanic ash, and over time silica soaked into the wood and turned it to stone, colored in reds, yellows and purples by iron and other minerals.

The petrified logs drew so many souvenir hunters that the area was protected as a national monument in 1906 and became a national park in 1962. People still sometimes take pieces, and some later mail them back with apology notes, which the park calls conscience letters, saying the wood brought them bad luck.

The park also holds the colorful badlands of the Painted Desert, petroglyphs at Newspaper Rock, early dinosaur-era fossils, and the only stretch of historic Route 66 preserved inside a national park.""",
'trivia':[T("What turned the wood to stone?",["Lava","Silica soaking into it","Ice","Lightning"],1,"Minerals replaced the wood over time."),
T("What are 'conscience letters'?",["Thank-you notes","Notes returning stolen petrified wood","Ranger reports","Postcards"],1,"Some visitors mail wood back with apologies."),
T("Which famous highway crosses the park?",["Route 66","Lincoln Highway","Pacific Coast Highway","Route 1"],0,"It's the only national park with a Route 66 segment.")],'refs':R('pefo')}
L['pisp']={'story':"""In the dry country north of the Grand Canyon, a spring is life. For centuries, the Kaibab Paiute and their ancestors farmed and gathered around this one. In the 1860s and 70s, Latter-day Saint ranchers moved in and took control of the water.

Between 1870 and 1872, Mormon builders constructed a stone fort over the spring, called Winsor Castle, to protect a large cattle ranch that raised animals for the church's tithing herd. In 1871 it housed the first telegraph station in Arizona Territory. The ranch made cheese and butter for workers building the St. George Temple in Utah.

Pipe Spring became a national monument in 1923. Today the Kaibab Paiute Reservation surrounds it, and the museum tells both stories, of the pioneers and of the Paiute people who lost access to their water.""",
'trivia':[T("What was the stone fort called?",["Winsor Castle","Fort Kaibab","Spring Fort","Castle Rock"],0,"It was built over the spring in 1870–72."),
T("What 'first' did Winsor Castle have in Arizona Territory?",["First school","First telegraph station","First post office","First bank"],1,"The telegraph came in 1871."),
T("Which tribe's reservation surrounds Pipe Spring?",["Kaibab Paiute","Hopi","Havasupai","Hualapai"],0,"The spring was part of their homeland.")],'refs':R('pisp')}
L['sagu']={'story':"""The saguaro is the giant of the Sonoran Desert. It grows slowly, maybe an inch or two a year at first, and may not grow its first arm until it's 50 to 70 years old. Big ones reach over 40 feet and live 150 years or more. Saguaro National Park protects forests of them in two districts on either side of Tucson.

For the Tohono O'odham, the saguaro is family. Each June they harvest its red fruit with long poles made from saguaro ribs, cook it into syrup, and mark the start of their new year with the rainy-season ceremony. The Hohokam who lived here earlier left petroglyphs at Signal Hill.

The area was protected as a national monument in 1933 and became a national park in 1994. At night, bats and moths pollinate the white saguaro blossoms, Arizona's state flower.""",
'trivia':[T("When might a saguaro grow its first arm?",["After 1 year","After 10 years","After 50–70 years","Never"],2,"They grow very slowly."),
T("What do the Tohono O'odham harvest each June?",["Saguaro fruit","Pine nuts","Corn","Acorns"],0,"The harvest marks their new year."),
T("When did Saguaro become a national park?",["1916","1933","1994","2010"],2,"It was a monument from 1933.")],'refs':R('sagu')}
L['sucr']={'story':"""Around 1085, the ground near present-day Flagstaff split open. Lava fountains built a cinder cone about 1,000 feet tall, and ash spread across hundreds of square miles. The Sinagua farmers living nearby had to leave, though some later returned and found the ash made good mulch for crops. Sunset Crater is the youngest volcano in the San Francisco volcanic field.

John Wesley Powell named it in 1892 for the reddish-yellow colors on its rim, which look like the glow of sunset. In 1928 a film company planned to blow up part of the cone with explosives to film a landslide. Public outrage helped get it protected as a national monument in 1930.

Hikers can no longer climb the cone because footsteps damaged it, but the Lava Flow Trail crosses rough black lava and cinders. Nearby cinder fields were even used to train Apollo astronauts for the Moon.""",
'trivia':[T("About when did Sunset Crater erupt?",["About 1085 CE","About 10,000 BCE","1776","1912"],0,"It's the area's youngest volcano."),
T("What did a film company want to do in 1928?",["Paint it","Blow it up for a scene","Build a hotel","Climb it"],1,"The outcry led to protection."),
T("Who used nearby cinder fields for training?",["Navy SEALs","Apollo astronauts","Olympic runners","Fire crews"],1,"They practiced for the Moon.")],'refs':R('sucr')}
L['tont']={'story':"""In the 1300s, people of the Salado culture built cliff dwellings into caves above the Salt River valley in central Arizona. The Lower Cliff Dwelling had about 20 rooms, and the Upper Cliff Dwelling about 40. Below, they farmed the river bottom with irrigation canals.

The Salado are known for their beautiful red, black and white polychrome pottery and for finely woven cotton cloth. Many of their textiles and tools survived in the dry caves. By around 1450 the villages were empty.

Tonto National Monument was created in 1907. A paved trail climbs to the Lower Cliff Dwelling, and rangers lead tours to the Upper. From the trail you look down on Roosevelt Lake, a reservoir that now covers much of the valley the Salado farmed.""",
'trivia':[T("Which culture built Tonto's cliff dwellings?",["Salado","Sinagua","Hohokam","Mogollon"],0,"They lived here in the 1300s."),
T("What are the Salado known for?",["Gold work","Polychrome pottery","Stone towers","Totem poles"],1,"Red, black and white pottery."),
T("What lake covers much of their farmland today?",["Lake Mead","Roosevelt Lake","Lake Powell","Saguaro Lake"],1,"It's a reservoir on the Salt River.")],'refs':R('tont')}
L['tuma']={'story':"""In 1691, the Jesuit missionary Eusebio Kino arrived at an O'odham village called Tumacácori on the Santa Cruz River. He started a mission, one of the earliest in what is now Arizona. The O'odham, and later Apache and Yaqui people, lived, farmed and worshipped here alongside Spanish priests and soldiers.

After the Jesuits were expelled in 1767, Franciscans took over. Around 1800 they began a large adobe church, San José de Tumacácori, but money ran short and its bell tower was never finished. Apache raids, Mexican independence and hard winters wore the community down, and by 1848 the last residents left.

Tumacácori became a national monument in 1908. Today you can walk through the roofless church, the cemetery, and the mission's orchard, where heritage fruit trees are grown from varieties Spanish missions once planted.""",
'trivia':[T("Who founded the mission in 1691?",["Junípero Serra","Eusebio Kino","Juan de Oñate","Francisco Garcés"],1,"Kino founded many missions in the region."),
T("What part of the church was never finished?",["The roof","The bell tower","The doors","The altar"],1,"Money ran out."),
T("Which river does Tumacácori sit beside?",["Gila","Santa Cruz","Salt","Colorado"],1,"The O'odham farmed its banks.")],'refs':R('tuma')}
L['tuzi']={'story':"""On a hilltop above the Verde River, the Sinagua built a pueblo of about 110 rooms between roughly 1000 and 1400. It grew room by room over centuries, with a few rooms reaching two stories, and gave its people a view of the valley farmland below.

The name Tuzigoot comes from an Apache word often translated as "crooked water," after a nearby bend in the river. Hopi and Yavapai people consider the Sinagua among their ancestors. By the early 1400s the pueblo was empty.

During the Great Depression in 1933–34, local workers paid by a federal relief program excavated and stabilized the ruins. Tuzigoot became a national monument in 1939, and its museum displays pottery, jewelry and tools found here.""",
'trivia':[T("About how many rooms did Tuzigoot have?",["10","110","1,100","11,000"],1,"It grew over centuries."),
T("What does 'Tuzigoot' roughly mean?",["Red rock","Crooked water","High house","Eagle's nest"],1,"It refers to a bend in the river."),
T("Who excavated it in 1933–34?",["Spanish priests","Depression-era relief workers","Army engineers","Tourists"],1,"A federal relief program paid local workers.")],'refs':R('tuzi')}
L['waca']={'story':"""Walnut Canyon is a narrow limestone gorge near Flagstaff. Around 1100 to 1250, Sinagua families built dozens of small homes into the natural ledges of its cliffs, sealing the alcoves with stone and mud walls. They farmed the canyon rim and gathered wild plants, walnuts included, below.

By the 1880s, the railroad brought visitors who dug through the ruins for pottery and relics, sometimes with dynamite. Alarmed locals pushed for protection, and Walnut Canyon became a national monument in 1915.

The Island Trail loops around a limestone peninsula past about 25 cliff dwelling rooms you can step into. It's a steep walk: you descend about 185 feet on more than 200 stairs.""",
'trivia':[T("Who built the cliff homes in Walnut Canyon?",["Sinagua","Aztec","Navajo","Spanish"],0,"They lived here around 1100–1250."),
T("What harmed the ruins in the late 1800s?",["Floods","Relic hunters","Earthquakes","Wildfire"],1,"Some even used dynamite."),
T("What trail passes the cliff dwellings?",["Island Trail","Rim Trail","Bright Angel","Canyon Loop"],0,"It descends about 185 feet.")],'refs':R('waca')}
L['wupa']={'story':"""After Sunset Crater erupted in the late 1000s, people moved into the area to the north, where the ash helped hold moisture for crops. By the 1100s, Wupatki Pueblo had about 100 rooms and was one of the largest buildings in the region, home to perhaps 85 to 100 people, with hundreds more living nearby.

Wupatki was a crossroads. People there traded for macaw feathers from Mexico, shells from the Pacific, and turquoise, and it had a ball court like those built by the Hohokam to the south. Next to the pueblo, a blowhole in the earth breathes air in and out as the weather changes.

Hopi people consider Wupatki an ancestral home. The monument was created in 1924, and you can walk among five major pueblos in its red-rock grasslands.""",
'trivia':[T("About how many rooms did Wupatki Pueblo have?",["About 10","About 100","About 1,000","About 10,000"],1,"It was among the region's largest buildings."),
T("What natural feature 'breathes' next to the pueblo?",["A geyser","A blowhole","A volcano","A spring"],1,"Air moves in and out with the weather."),
T("Which present-day tribe considers Wupatki ancestral?",["Hopi","Seminole","Sioux","Cherokee"],0,"Wupatki is part of Hopi history.")],'refs':R('wupa')}
