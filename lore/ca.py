N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['alca']={'story':"""Alcatraz has been many things. In 1854 it got the first lighthouse on the U.S. West Coast. Then the Army fortified it, and later used it as a military prison. From 1934 to 1963 it was a federal penitentiary, built for prisoners other prisons couldn't handle. Al Capone did time here, and so did Robert Stroud, the "Birdman of Alcatraz," though his famous birds were at another prison.

Officially, nobody escaped. In June 1962, Frank Morris and brothers John and Clarence Anglin slipped out through holes dug with sharpened spoons, leaving papier-mâché heads in their beds, and paddled into the bay on a raft made of raincoats. They were never found. The prison closed the next year because it was too costly to run.

In November 1969, a group calling itself Indians of All Tribes occupied the island and stayed 19 months, demanding recognition of Native rights. The occupation helped change federal policy toward tribes, and its graffiti is still preserved. Alcatraz joined Golden Gate National Recreation Area in 1972.""",
'trivia':[T("When was Alcatraz a federal penitentiary?",["1854–1900","1934–1963","1969–1971","1906–1934"],1,"It closed because it was too costly."),
T("What did the 1962 escapees leave in their beds?",["Notes","Fake papier-mâché heads","Spoons","Rafts"],1,"Morris and the Anglins were never found."),
T("Who occupied Alcatraz from 1969 to 1971?",["Indians of All Tribes","The Army","Hollywood","Students"],0,"They stayed 19 months.")],'refs':R('alca')}
L['cabr']={'story':"""On September 28, 1542, Juan Rodríguez Cabrillo sailed into San Diego Bay, the first European expedition to reach what is now the West Coast of the United States. The Kumeyaay people had lived around the bay for thousands of years. Cabrillo sailed on north, but died during the voyage after an injury, probably on one of the Channel Islands.

The monument, on the tip of Point Loma, was created in 1913. The Old Point Loma Lighthouse, lit in 1855, turned out to be too high: fog and low clouds often hid its light, so in 1891 a new lighthouse was built down at the water's edge.

Today the point is a great place to watch Pacific gray whales migrating each winter, and at low tide the tidepools on the west side are full of anemones, sea stars and crabs.""",
'trivia':[T("Where did Cabrillo arrive in 1542?",["San Francisco Bay","San Diego Bay","Monterey Bay","Puget Sound"],1,"He was the first European on this coast."),
T("Why was the Old Point Loma Lighthouse replaced?",["It burned","It was too high and hidden by fog","An earthquake","It was too small"],1,"A new one was built lower in 1891."),
T("Which whales pass by each winter?",["Blue whales","Gray whales","Belugas","Orcas only"],1,"Gray whales migrate along the coast.")],'refs':R('cabr')}
L['cali']={'story':"""Between the 1840s and the 1860s, more than 250,000 people traveled overland to California, the largest mass migration in American history up to then. Most started in Missouri or Iowa, followed the Oregon Trail across the plains, then split off in Idaho or Wyoming and followed the Humboldt River across Nevada.

The last big obstacle was the Sierra Nevada. In the winter of 1846–47, the Donner Party was trapped by snow below the pass that now bears its name, and nearly half died. After gold was found in 1848, the trickle became a flood. In 1849 and 1850 alone, tens of thousands crossed.

The national historic trail, designated in 1992, includes about 5,000 miles of routes across ten states. In places you can still see wagon ruts, emigrants' names carved in rock, and graves beside the trail.""",
'trivia':[T("About how many people traveled the California Trail?",["25,000","More than 250,000","2.5 million","25 million"],1,"It was the largest mass migration of its time."),
T("Which river did emigrants follow across Nevada?",["Humboldt","Colorado","Snake","Truckee only"],0,"The Humboldt crossed the Great Basin."),
T("Which group was trapped by snow in 1846–47?",["Donner Party","Mormon Battalion","Bidwell Party","Forty-Niners"],0,"Nearly half the group died.")],'refs':R('cali')}
L['camo']={'story':"""Castle Mountains National Monument, created in 2016, protects a corner of the Mojave Desert along the California–Nevada line, tucked between Mojave National Preserve and the state border. It holds Joshua tree woodlands, desert grasslands, and the craggy Castle Peaks.

Gold brought people here in the early 1900s. The town of Hart sprang up around 1907, with hotels, stores and saloons, then faded within a few years. Mining came back in the 1990s, and part of the old mine is still outside the monument. For centuries before that, Chemehuevi and other Native people traveled through these mountains.

There are no paved roads, visitor center or campgrounds, just open desert. It's a quiet place to see golden eagles, bighorn sheep, and one of the best Joshua tree stands in the region.""",
'trivia':[T("When was Castle Mountains made a monument?",["1906","1950","2016","2024"],2,"It's one of the newest desert monuments."),
T("What mining town grew here around 1907?",["Hart","Bodie","Calico","Rhyolite"],0,"It faded within a few years."),
T("Which two states' border is it near?",["California and Nevada","California and Arizona","Nevada and Utah","California and Oregon"],0,"It's next to Mojave National Preserve.")],'refs':R('camo')}
L['chis']={'story':"""The Channel Islands National Park protects five islands off Southern California: Anacapa, Santa Cruz, Santa Rosa, San Miguel and Santa Barbara, along with the ocean around them. Isolated for ages, they hold plants and animals found nowhere else, like the island fox, about the size of a house cat, which is why they're sometimes called the Galápagos of North America.

People have been here a very long time. On Santa Rosa Island, scientists found the bones of Arlington Springs Man, about 13,000 years old, among the oldest human remains in North America. The Chumash lived on the islands for thousands of years and paddled between them and the mainland in tomols, plank canoes sealed with tar. Chumash paddlers still make the crossing today.

Later came Spanish explorers, sheep and cattle ranchers, and the military. The islands became a national park in 1980. Loreway's California tour has several chapters out here, one for each island.""",
'trivia':[T("Which small animal lives only on the Channel Islands?",["Island fox","Sea otter","Pygmy deer","Kit fox"],0,"It's about the size of a house cat."),
T("What is a tomol?",["A Chumash plank canoe","A fishing net","A house","A shell bead"],0,"Chumash paddlers still cross in tomols."),
T("About how old are the Arlington Springs Man remains?",["1,300 years","13,000 years","130,000 years","300 years"],1,"They're among the oldest in North America.")],'refs':R('chis')}
L['cech']={'story':"""In 1971, the United Farm Workers moved its headquarters to a former tuberculosis sanatorium in the Tehachapi Mountains near Keene, California. César Chávez named it Nuestra Señora Reina de la Paz, Our Lady Queen of Peace, and lived and worked here for the rest of his life.

Chávez had grown up as a migrant farm worker. With Dolores Huerta and others he built a union for some of the poorest workers in the country, using nonviolent tactics: strikes, marches, fasts, and a nationwide boycott of table grapes that won the first union contracts for farm workers in 1970.

Chávez died in 1993 and is buried in the garden here. President Obama established the national monument in 2012. Visitors can see his office and library, preserved as he left them, and the memorial garden.""",
'trivia':[T("Which union did Chávez lead?",["Teamsters","United Farm Workers","AFL-CIO","Longshoremen"],1,"He co-founded it with Dolores Huerta."),
T("What boycott won the first farm-worker contracts?",["Lettuce","Grapes","Strawberries","Oranges"],1,"The grape boycott ended in 1970 contracts."),
T("What does 'La Paz' mean?",["The Farm","Peace","The Road","Home"],1,"The full name is Our Lady Queen of Peace.")],'refs':R('cech')}
L['deva']={'story':"""Death Valley holds records. Badwater Basin, 282 feet below sea level, is the lowest point in North America. And on July 10, 1913, Furnace Creek hit 134°F, the hottest air temperature ever recorded on Earth. It's also the largest national park in the lower 48.

The Timbisha Shoshone have lived here for over a thousand years, moving with the seasons, and still have a village at Furnace Creek. In the winter of 1849, a group of gold-rush emigrants took a shortcut that trapped them in the valley. When they finally climbed out, one reportedly looked back and said, "Goodbye, Death Valley." The name stuck.

In the 1880s, borax was hauled out of the valley in huge wagons pulled by 20-mule teams, which became a famous brand name. Death Valley became a national monument in 1933 and a national park in 1994. Loreway's California tour has a chapter here too.""",
'trivia':[T("What is Badwater Basin's claim to fame?",["Highest peak","Lowest point in North America","Largest lake","Oldest tree"],1,"It's 282 feet below sea level."),
T("What record temperature was set at Furnace Creek in 1913?",["104°F","120°F","134°F","150°F"],2,"It's the hottest air temperature ever recorded."),
T("What did 20-mule teams haul out of the valley?",["Gold","Borax","Silver","Salt"],1,"The 20-mule teams became a famous brand.")],'refs':R('deva')}
L['depo']={'story':"""Less than 100,000 years ago, lava filled a valley near the Middle Fork of the San Joaquin River and cooled slowly. As it cooled it cracked into tall columns, many with six sides, some about 60 feet high. Later a glacier ground over the top and polished them flat, so on top they look like a tiled floor.

In the early 1900s, a mining company proposed blasting the Postpile into the river to build a dam. Conservationists, John Muir among them, objected, and in 1911 President Taft made it a national monument.

A short walk leads to the base of the columns and up to the polished top. Farther down the trail, Rainbow Falls drops about 101 feet, and on sunny afternoons rainbows glow in its mist.""",
'trivia':[T("What formed the columns?",["Wind erosion","Slowly cooling lava","Coral","Ancient builders"],1,"The lava cracked into columns as it cooled."),
T("What polished the top of the columns?",["Sandstorms","A glacier","The river","Visitors"],1,"The top looks like tile."),
T("What waterfall is near the Postpile?",["Yosemite Falls","Rainbow Falls","Bridalveil Fall","Vernal Fall"],1,"It's about 101 feet tall.")],'refs':R('depo')}
L['euon']={'story':"""In 1936 Eugene O'Neill became the only American playwright ever awarded the Nobel Prize in Literature. With the prize money, he and his wife Carlotta built Tao House in the hills above Danville, California, a quiet home in Spanish Colonial style with a Chinese-inspired interior.

Here, from 1937 to 1944, O'Neill wrote his greatest late plays, including The Iceman Cometh and Long Day's Journey into Night, a painful portrait of his own family that he asked not to be published until after his death. It went on to win a Pulitzer Prize.

Illness eventually forced O'Neill to stop writing and sell the house. Tao House became a national historic site in 1976. Visitors arrive by park shuttle, and plays are still performed in the old barn.""",
'trivia':[T("What prize did O'Neill win in 1936?",["Pulitzer","Nobel Prize in Literature","Oscar","Tony"],1,"He's the only American playwright to win it."),
T("What is O'Neill's California home called?",["Tao House","Hearst Castle","Wolf House","Casa Grande"],0,"He built it with Nobel prize money."),
T("Which play did he write here about his own family?",["Our Town","Long Day's Journey into Night","Death of a Salesman","A Streetcar Named Desire"],1,"It was published after his death.")],'refs':R('euon')}
L['fopo']={'story':"""Fort Point was built between 1853 and 1861 to guard the Golden Gate, the narrow entrance to San Francisco Bay, during the Gold Rush boom. Its brick walls held more than 100 cannons. It was a classic Third System fort, the only one of its kind on the West Coast, and it never fired a shot in battle.

When the Golden Gate Bridge was planned in the 1930s, the fort was nearly torn down. Chief engineer Joseph Strauss admired it and redesigned the bridge's south end with a steel arch so the fort could stay. It still sits right under the bridge.

Fort Point became a national historic site in 1970. Climb to the top for a dizzying look up at the bridge, and watch surfers ride the waves at its base. Alfred Hitchcock filmed a famous scene from Vertigo here.""",
'trivia':[T("What does Fort Point sit under?",["Bay Bridge","Golden Gate Bridge","Coit Tower","Alcatraz"],1,"The bridge was redesigned to save it."),
T("How many battles did Fort Point fight?",["None","One","Five","Dozens"],0,"It never fired a shot in battle."),
T("Which Hitchcock film has a scene at Fort Point?",["Psycho","Vertigo","The Birds","Rear Window"],1,"It was filmed at the base of the fort.")],'refs':R('fopo')}
L['goga']={'story':"""Golden Gate National Recreation Area was created in 1972 as part of a push to bring national parks closer to cities. It's one of the largest urban parks in the world, about 80,000 acres stretching along the coast north and south of the Golden Gate, from Tomales Bay to San Mateo County.

It's a patchwork of places with very different histories: Alcatraz, Muir Woods, the Marin Headlands, Fort Point, Ocean Beach, and parts of the Presidio. The headlands are full of old military batteries and bunkers, from Civil War forts to a Cold War Nike missile site, SF-88, which you can still tour.

The Ohlone and Coast Miwok lived here for thousands of years. Today millions of people a year come to hike, bike, watch birds of prey migrating over Hawk Hill, and look at the bridge from every angle.""",
'trivia':[T("When was Golden Gate NRA created?",["1872","1936","1972","2002"],2,"It brought parks closer to cities."),
T("What is SF-88?",["A ferry","A Cold War Nike missile site","A lighthouse","A ship"],1,"Visitors can still tour it."),
T("Which famous prison island is part of it?",["Angel Island","Alcatraz","Rikers","Treasure Island"],1,"Alcatraz joined in 1972.")],'refs':R('goga')}
L['jomu']={'story':"""John Muir walked to the Sierra Nevada, wrote about it, and helped convince the country to protect it. From 1890 until his death in 1914 he lived in this big Italianate house in Martinez, east of San Francisco, where he ran a successful fruit ranch with his wife, Louie Strentzel Muir.

In an upstairs room he called his "scribble den," Muir wrote many of his books and articles. He co-founded the Sierra Club in 1892, campaigned for Yosemite National Park, and in 1903 camped with President Theodore Roosevelt in Yosemite. Late in life he fought hard, and lost, against damming Hetch Hetchy Valley.

The house became a national historic site in 1964. Visitors can see his desk, walk through the orchards, and visit the nearby Martinez Adobe, built in 1849.""",
'trivia':[T("What did Muir call his writing room?",["The study","His scribble den","The library","The loft"],1,"He wrote many books there."),
T("Which club did Muir co-found in 1892?",["Audubon Society","Sierra Club","Boone and Crockett Club","Wilderness Society"],1,"It's still a major conservation group."),
T("What did Muir run at his Martinez home?",["A sawmill","A fruit ranch","A school","A newspaper"],1,"He and his wife ran a successful orchard.")],'refs':R('jomu')}
L['jotr']={'story':"""Joshua Tree National Park is where two deserts meet: the higher, cooler Mojave and the lower, hotter Colorado, part of the Sonoran. The Joshua tree, actually a kind of yucca, grows only in the Mojave. A popular story says Mormon pioneers named it because its raised branches reminded them of Joshua lifting his arms in prayer.

The Serrano, Cahuilla and Chemehuevi lived and traveled here, and the Pinto culture left traces thousands of years earlier. In the 1920s and 30s, people were digging up the plants for gardens in Los Angeles. Minerva Hoyt, a Pasadena gardener, campaigned to protect them, and in 1936 it became a national monument. It became a national park in 1994.

Homesteader Bill Keys and his family built a ranch here, and their Desert Queen Ranch still stands. Today the park's granite boulders draw rock climbers from around the world. Loreway's California tour has a chapter here, too.""",
'trivia':[T("What kind of plant is a Joshua tree?",["A cactus","A yucca","A palm","A pine"],1,"It's a tree-sized yucca."),
T("Who campaigned to protect Joshua Tree in the 1930s?",["Minerva Hoyt","John Muir","Ansel Adams","Bill Keys"],0,"She was a Pasadena gardener."),
T("Which two deserts meet in the park?",["Sahara and Gobi","Mojave and Colorado","Great Basin and Chihuahuan","Atacama and Mojave"],1,"The Colorado is part of the Sonoran.")],'refs':R('jotr')}
L['lavo']={'story':"""In May 1914, Lassen Peak in Northern California began to steam and erupt. Small blasts went on for a year. Then, on May 22, 1915, it exploded, sending a column of ash miles into the sky and a mudflow and blast down its northeast side that devastated the land. Ash fell as far as Nevada. The eruptions continued off and on until 1917.

The eruption made national news, and in 1916 Congress created Lassen Volcanic National Park. It's one of the few places on Earth with all four main types of volcano: shield, composite, cinder cone and plug dome. Lassen Peak itself is one of the largest plug dome volcanoes in the world.

The land is still hot. At Bumpass Hell, boiling springs and mud pots bubble along a boardwalk. It's named after Kendall Bumpass, a cowboy who broke through the crust in the 1860s and badly burned his leg. The Atsugewi, Yana, Yahi and Maidu peoples have long ties to these mountains. Loreway's California tour has a chapter here.""",
'trivia':[T("When was Lassen's biggest eruption?",["May 22, 1915","1883","1980","1846"],0,"It devastated the northeast side."),
T("How many main volcano types are in the park?",["One","Two","All four","Six"],2,"Shield, composite, cinder cone and plug dome."),
T("What is Bumpass Hell?",["A cave","A hydrothermal area","A lava tube","A canyon"],1,"Named for a man who burned his leg there.")],'refs':R('lavo')}
L['labe']={'story':"""Lava Beds is a landscape of lava flows, cinder cones, and more than 700 caves, many of them lava tubes left when the outside of a flow cooled and the hot lava inside drained away. You can explore over two dozen of them with a flashlight and a helmet.

It's also the site of the Modoc War of 1872–73. When the U.S. Army tried to force the Modoc people back onto a reservation they shared with their rivals, the Klamath, a band led by Kintpuash, known as Captain Jack, retreated into the lava. In a natural fortress of trenches and rock walls now called Captain Jack's Stronghold, a few dozen Modoc fighters held off hundreds of soldiers for months.

During peace talks in April 1873, Captain Jack and others killed General Edward Canby, the only U.S. general killed during the Indian Wars. The army eventually captured the Modoc; Kintpuash and three others were hanged and the rest exiled to Indian Territory. The monument was created in 1925. Loreway's California tour has a chapter here.""",
'trivia':[T("About how many caves are in Lava Beds?",["7","70","More than 700","7,000"],2,"Many are lava tubes."),
T("Who was Kintpuash?",["A general","Captain Jack, a Modoc leader","A prospector","A ranger"],1,"He led Modoc fighters in the lava."),
T("Which general was killed during peace talks in 1873?",["Custer","Canby","Crook","Sherman"],1,"He was the only U.S. general killed in the Indian Wars.")],'refs':R('labe')}
L['manz']={'story':"""After Japan's attack on Pearl Harbor, President Franklin Roosevelt signed Executive Order 9066 in February 1942. Within months, about 120,000 people of Japanese ancestry on the West Coast, most of them American citizens, were forced from their homes. Manzanar, in the Owens Valley below the Sierra Nevada, was one of ten camps where they were held.

At its peak about 10,000 people lived in Manzanar's barracks, surrounded by barbed wire and guard towers. They made the most of it: they built gardens and ponds, ran schools, newspapers and baseball leagues, and farmed the desert. In 1943 they built a white obelisk in the cemetery, inscribed in Japanese with the words "soul consoling tower." Photographer Ansel Adams documented camp life in 1943.

The camp closed in 1945. Manzanar became a national historic site in 1992, and in 1988 the U.S. government formally apologized and paid reparations to survivors. Loreway's Highway 395 tour has two chapters here.""",
'trivia':[T("Which executive order led to the camps?",["EO 9066","EO 8802","EO 9981","EO 10730"],0,"Roosevelt signed it in February 1942."),
T("What's written on the cemetery monument?",["Never again","Soul consoling tower","Remember Pearl Harbor","Peace"],1,"It's inscribed in Japanese."),
T("Which photographer documented Manzanar in 1943?",["Dorothea Lange only","Ansel Adams","Walker Evans","Gordon Parks"],1,"Adams photographed daily life there.")],'refs':R('manz')}
L['moja']={'story':"""Mojave National Preserve, created by the California Desert Protection Act in 1994, protects about 1.6 million acres of desert between Los Angeles and Las Vegas. It holds a bit of everything: sand dunes, volcanic cinder cones, Joshua tree forests, and the old railroad town of Kelso.

The Kelso Dunes rise about 650 feet and sometimes make a low booming or singing sound when sand slides down their slopes. Kelso Depot, built by the Union Pacific in 1924, fed and sheltered railroad crews; it's now the visitor center. On Cima Dome grows one of the densest Joshua tree forests in the world, though a 2020 fire burned much of it.

The old Mojave Road, a Native trade route later used by soldiers and wagon freighters, crosses the preserve. Mojave and Chemehuevi people have lived in and traveled this desert for centuries. Loreway's California tour has a chapter here.""",
'trivia':[T("What sound can the Kelso Dunes make?",["Whistling","Booming or singing","Clicking","None"],1,"Sliding sand can boom."),
T("What is the Kelso Depot today?",["A hotel","The visitor center","A train museum in Las Vegas","A ruin"],1,"It was built by the Union Pacific in 1924."),
T("Which law created the preserve in 1994?",["Antiquities Act","California Desert Protection Act","Wilderness Act","Organic Act"],1,"It also made Death Valley and Joshua Tree national parks.")],'refs':R('moja')}
L['muwo']={'story':"""In 1905, William Kent and his wife, Elizabeth Thacher Kent, bought a valley of old-growth coast redwoods north of San Francisco to save it from logging and a planned reservoir. They donated it to the federal government, and in January 1908 President Theodore Roosevelt made it a national monument. Kent asked that it be named for the conservationist John Muir, who called it the best tree-lovers' monument that could possibly be found in all the forests of the world.

Coast redwoods are the tallest trees on Earth, and some here are more than 250 feet tall and many centuries old. Redwood Creek runs through the grove, and in winter coho salmon and steelhead swim up it to spawn.

In May 1945, delegates who had gathered in San Francisco to write the United Nations Charter held a memorial for President Franklin Roosevelt in the grove's Cathedral Grove. A plaque marks the spot.""",
'trivia':[T("Who bought and donated the land for Muir Woods?",["John Muir","William and Elizabeth Kent","Theodore Roosevelt","The Sierra Club"],1,"They asked it be named for Muir."),
T("What kind of trees grow in Muir Woods?",["Giant sequoias","Coast redwoods","Douglas firs only","Bristlecone pines"],1,"Coast redwoods are the world's tallest trees."),
T("Whose memorial was held there in 1945?",["Lincoln's","Franklin Roosevelt's","Muir's","Kent's"],1,"United Nations delegates held it.")],'refs':R('muwo')}
L['pinn']={'story':"""Pinnacles National Park is the remains of a volcano that erupted about 23 million years ago, roughly 195 miles to the south near present-day Lancaster. The San Andreas Fault split it, and the piece now called Pinnacles has been carried north ever since on the Pacific Plate, a few centimeters a year.

Erosion carved the volcanic rock into spires, cliffs and talus caves, where huge boulders fell into narrow canyons and wedged overhead. Bats live in the caves, which close at times to protect them. Pinnacles was made a national monument in 1908 and became a national park in 2013.

It's also one of the places California condors fly free again. Down to just 22 birds in the 1980s, they've been released here since 2003, and with luck you can see their nine-foot wingspans soaring over the High Peaks. Loreway's California tour has a chapter here.""",
'trivia':[T("How did Pinnacles end up where it is?",["Carried north by the San Andreas Fault","Built by a glacier","Rose from the sea","Moved by people"],0,"It moved about 195 miles."),
T("Which giant bird soars over Pinnacles?",["Bald eagle","California condor","Golden eagle","Albatross"],1,"Condors have been released here since 2003."),
T("What are talus caves?",["Lava tubes","Canyons roofed by fallen boulders","Mines","Sea caves"],1,"Huge boulders wedged overhead.")],'refs':R('pinn')}
L['pore']={'story':"""Point Reyes is on the move. The peninsula sits on the Pacific Plate, just west of the San Andreas Fault, sliding northwest a couple of inches a year. In the 1906 earthquake it lurched about 20 feet in seconds; on the Earthquake Trail a fence still shows the offset.

The Coast Miwok lived here for thousands of years, and the park has a reconstructed Miwok village, Kule Loklo. In 1579, English captain Francis Drake landed somewhere on this coast to repair his ship, and many historians think it was Drakes Bay. The Point Reyes Lighthouse, lit in 1870, guards one of the windiest and foggiest headlands on the Pacific coast.

Point Reyes became a national seashore in 1962. Tule elk, once nearly extinct, were brought back in 1978, and in winter you can see elephant seals on the beaches and gray whales offshore.""",
'trivia':[T("How far did Point Reyes jump in the 1906 earthquake?",["About 2 inches","About 20 feet","About 200 feet","It didn't move"],1,"A fence on the Earthquake Trail shows it."),
T("Which English captain probably landed here in 1579?",["Captain Cook","Francis Drake","George Vancouver","Walter Raleigh"],1,"He stopped to repair his ship."),
T("Which elk were brought back to Point Reyes?",["Roosevelt elk","Tule elk","Rocky Mountain elk","Moose"],1,"They returned in 1978.")],'refs':R('pore')}
L['poex']={'story':"""In April 1860, the first Pony Express riders galloped out of St. Joseph, Missouri, and Sacramento, California. Mail that took weeks by stagecoach now crossed about 1,900 miles in about 10 days. Young riders changed horses at stations every 10 to 15 miles and handed off the mail pouch, called a mochila, to a fresh rider every 75 to 100 miles.

Riders raced across plains, deserts and mountains in all weather, often alone. The service carried news of Abraham Lincoln's election west in record time. But it was expensive, and its owners, Russell, Majors and Waddell, lost money.

On October 24, 1861, the transcontinental telegraph was completed, and messages could cross the country in minutes. The Pony Express shut down two days later, after just 18 months. The national historic trail, designated in 1992, crosses eight states, and some original station buildings still stand.""",
'trivia':[T("About how long did mail take to cross by Pony Express?",["About 10 days","About 2 months","About 1 day","About 6 months"],0,"It covered about 1,900 miles."),
T("What was a mochila?",["A horse","A mail pouch","A rider's hat","A station"],1,"It slipped over the saddle for quick handoffs."),
T("What put the Pony Express out of business?",["The railroad","The telegraph","Bandits","War"],1,"The telegraph was finished in October 1861.")],'refs':R('poex')}
L['poch']={'story':"""On the night of July 17, 1944, two ships being loaded with ammunition at Port Chicago Naval Magazine, on Suisun Bay, exploded. The blast killed 320 people and was felt miles away. Most of the dead were African American sailors, who under the Navy's segregated system were assigned the dangerous loading work with little training.

Weeks later, survivors were ordered to start loading again. Many refused, afraid it would happen again. Fifty men were charged with mutiny, convicted, and sentenced to prison. A young NAACP lawyer, Thurgood Marshall, helped appeal their case, and the uproar pushed the Navy toward desegregating in 1946.

The national memorial was dedicated in 1994. In 2024, the Navy exonerated the Port Chicago 50, eighty years after their convictions. Loreway's California tour has a chapter here.""",
'trivia':[T("How many people died in the 1944 explosion?",["32","320","3,200","3"],1,"Most were African American sailors."),
T("What were the 'Port Chicago 50' convicted of?",["Desertion","Mutiny","Sabotage","Theft"],1,"They refused to return to unsafe work."),
T("When were the Port Chicago 50 exonerated?",["1946","1994","2024","They weren't"],2,"The Navy cleared them 80 years later.")],'refs':R('poch')}
L['prsf']={'story':"""For 218 years, the Presidio was a military post. Spain founded it in 1776, the same year as American independence, at a site chosen by Juan Bautista de Anza to guard the Golden Gate. It passed to Mexico, and in 1846 to the United States, whose Army stayed until 1994, making it one of the longest-serving military posts in the country.

Over those years the Presidio housed soldiers for wars from the Civil War to the Cold War. Buffalo Soldiers, Black cavalrymen, were stationed here and helped patrol Yosemite and Sequoia. After the 1906 earthquake, the Army sheltered thousands of homeless San Franciscans on its grounds. Soldiers also planted forests of pine, cypress and eucalyptus on the windy hills.

In 1994 the Presidio became part of a national park. It's now home to trails, beaches, museums, restaurants, and the Presidio Tunnel Tops park, built over a highway tunnel, which opened in 2022.""",
'trivia':[T("Who founded the Presidio in 1776?",["Spain","England","Mexico","Russia"],0,"Anza chose the site."),
T("What happened at the Presidio after the 1906 earthquake?",["It burned","It sheltered thousands of homeless people","It closed","It was sold"],1,"The Army set up refugee camps."),
T("When did the Army leave the Presidio?",["1906","1946","1994","2022"],2,"It became a park that year.")],'refs':R('prsf')}
L['redw']={'story':"""Coast redwoods are the tallest trees on Earth. The tallest known, named Hyperion, is about 380 feet. Its location is kept secret to protect it. Redwood National and State Parks protect a big share of the old-growth redwood forest left in the world; logging cut more than 90 percent of the original forest.

The Yurok, Tolowa and other peoples have lived among the redwoods for thousands of years, using fallen trees for plank houses and canoes. The Save the Redwoods League, founded in 1918, bought groves that became California state parks. Redwood National Park was created in 1968, and since 1994 the National Park Service and California State Parks have managed the area together.

Besides giant trees, the parks hold Fern Canyon, with walls covered in ferns; Roosevelt elk grazing in meadows; and wild beaches. Loreway's California tour has a chapter here.""",
'trivia':[T("About how tall is Hyperion?",["About 180 feet","About 380 feet","About 580 feet","About 1,000 feet"],1,"It's the tallest known living tree."),
T("Which group, founded in 1918, bought redwood groves?",["Sierra Club","Save the Redwoods League","Audubon Society","Nature Conservancy"],1,"Its groves became state parks."),
T("Who manages the area together with the NPS?",["U.S. Forest Service","California State Parks","The Army","A logging company"],1,"They've partnered since 1994.")],'refs':R('redw')}
L['rori']={'story':"""During World War II, the small city of Richmond, California, became a giant shipyard. Henry J. Kaiser's four Richmond yards built 747 ships, more than any other shipyard complex in the country. In November 1942, workers put together the Liberty ship SS Robert E. Peary in just four days and 15 hours as a publicity stunt.

Most of those workers had never built anything like it. With the men away at war, women took jobs as welders, electricians and riveters. Black workers and families moved from the South, and Richmond's population roughly quadrupled. The image of Rosie the Riveter stood for all of them. Kaiser set up child care centers so mothers could work, and a health plan for workers that grew into Kaiser Permanente.

The park, created in 2000, tells these stories of the home front. You can visit the Rosie the Riveter Memorial, tour the restored Victory ship SS Red Oak Victory, and see the old Ford Assembly Building. Loreway's California tour has a chapter here.""",
'trivia':[T("How many ships did Richmond's Kaiser yards build?",["74","747","7,470","47"],1,"More than any other shipyard complex in the country."),
T("How fast was the SS Robert E. Peary built?",["4 days 15 hours","4 weeks","4 months","1 year"],0,"It was a 1942 publicity stunt."),
T("Which health system grew out of Kaiser's worker plan?",["Blue Cross","Kaiser Permanente","Medicare","Sutter Health"],1,"It began as a plan for shipyard workers.")],'refs':R('rori')}
L['safr']={'story':"""San Francisco grew up around its waterfront, and this park keeps that history afloat. At the Hyde Street Pier, a fleet of historic ships is docked where visitors can climb aboard. The star is the Balclutha, a steel square-rigged sailing ship launched in Scotland in 1886, which rounded Cape Horn many times carrying grain, coal and wine. Nearby is the Eureka, an 1890 paddlewheel ferry that once carried passengers and cars across the bay.

The park's Maritime Museum is in the Aquatic Park Bathhouse, a streamlined building shaped like an ocean liner, built in the 1930s by the Works Progress Administration with colorful underwater murals inside.

The park was established in 1988. Its library holds a huge collection of ship plans, logbooks, photos and oral histories about life and work on the Pacific coast.""",
'trivia':[T("What kind of ship is the Balclutha?",["Steamship","Square-rigged sailing ship","Submarine","Ferry"],1,"It was launched in Scotland in 1886."),
T("What was the Eureka?",["A paddlewheel ferry","A warship","A fishing boat","A tugboat"],0,"It carried passengers and cars across the bay."),
T("What is the Maritime Museum's building shaped like?",["A whale","An ocean liner","A lighthouse","A wave"],1,"It's a 1930s WPA building.")],'refs':R('safr')}
L['samo']={'story':"""The Santa Monica Mountains run right through Los Angeles, from Hollywood to Point Mugu, and Santa Monica Mountains National Recreation Area, created in 1978, protects a big piece of them. It's a patchwork of federal, state and local parkland, one of the largest urban national parks in the country.

The Chumash and Tongva lived here for thousands of years, and the Chumash village of Humaliwo stood at what's now Malibu. Hollywood came later: at Paramount Ranch, a western town set was used in movies and TV shows for decades. Much of it burned in the 2018 Woolsey Fire and has been partly rebuilt.

The mountains are also home to mountain lions, hemmed in by freeways. The most famous, P-22, crossed two freeways to live in Griffith Park and became a celebrity. His story helped build the Wallis Annenberg Wildlife Crossing over the 101 Freeway, one of the largest wildlife bridges in the world.""",
'trivia':[T("Which famous mountain lion lived in Griffith Park?",["P-22","Leo","Cougar 1","Simba"],0,"He crossed two freeways to get there."),
T("What was filmed at Paramount Ranch?",["Space movies","Westerns","Cartoons","News"],1,"Its western town set was used for decades."),
T("Which Chumash village stood at Malibu?",["Humaliwo","Syuxtun","Muwu","Kashtiq"],0,"Malibu's name comes from Humaliwo.")],'refs':R('samo')}
L['seki']={'story':"""Sequoia National Park, created in September 1890, was the second national park in the United States. Next door, Kings Canyon National Park was created in 1940, and the two are managed together. They protect the giant sequoias, the largest trees on Earth by volume. The General Sherman Tree is the biggest single living tree known.

In 1903, Captain Charles Young, the first Black superintendent of a national park, led Buffalo Soldiers who built the first road into Giant Forest. Earlier, a group of idealists called the Kaweah Colony had tried to build a cooperative community and log the forest; the park's creation ended their dream. Mount Whitney, the highest point in the lower 48 states at 14,505 feet, stands on Sequoia's eastern edge.

The big trees survived thousands of years of fire, but the hotter, more severe fires of 2020 and 2021 killed thousands of large sequoias. The parks now work hard to protect the groves. Loreway's California tour has a chapter here.""",
'trivia':[T("Which is the largest living tree by volume?",["General Grant","General Sherman","Hyperion","Methuselah"],1,"It's in Sequoia's Giant Forest."),
T("Who led Buffalo Soldiers to build the first road into Giant Forest?",["Charles Young","John Muir","Galen Clark","Stephen Mather"],0,"He was the first Black superintendent of a national park."),
T("What is the highest point in the lower 48?",["Mount Rainier","Mount Whitney","Pikes Peak","Mount Shasta"],1,"It's 14,505 feet.")],'refs':R('seki')}
L['tule']={'story':"""Tule Lake was one of the ten camps where Japanese Americans were held during World War II, and it became the largest and most controversial. In 1943, the government gave adults a loyalty questionnaire. People who refused to answer yes to two confusing questions, or who protested their treatment, were labeled disloyal and sent to Tule Lake, which became a segregation center.

At its peak, more than 18,000 people were held here, behind fences and guard towers, with tanks patrolling. A stockade and jail held people considered troublemakers. Many people gave up their U.S. citizenship under pressure, and some were sent to Japan after the war. Tule Lake was the last camp to close, in March 1946.

The monument was established in 2008 and became its own national monument in 2019. Survivors and descendants make pilgrimages here to remember. Loreway's California tour has a chapter here.""",
'trivia':[T("What did Tule Lake become in 1943?",["A hospital","A segregation center","A military base","A park"],1,"People labeled disloyal were sent there."),
T("About how many people were held at its peak?",["About 1,800","More than 18,000","About 180,000","About 180"],1,"It was the largest camp."),
T("When did Tule Lake close?",["1943","1945","March 1946","1952"],2,"It was the last camp to close.")],'refs':R('tule')}
L['whis']={'story':"""Whiskeytown started as a gold rush mining camp in 1849. Legend says it got its name when a barrel of whiskey fell off a mule and broke open in a creek. The old town is now underwater: Whiskeytown Dam, finished in 1963 as part of the huge Central Valley Project, created a clear mountain lake.

President John F. Kennedy dedicated the dam on September 28, 1963, less than two months before he was killed. The national recreation area around the lake was established in 1965.

In 2018, the Carr Fire burned about 97 percent of the park. The forest is recovering, and the park's waterfalls, including Whiskeytown Falls, which was rediscovered by park staff in 2004, are flowing again. Loreway's California tour has a chapter here.""",
'trivia':[T("How did Whiskeytown get its name, by legend?",["A saloon","A barrel of whiskey fell in a creek","A miner's nickname","A Native word"],1,"The barrel broke in the creek."),
T("Which president dedicated Whiskeytown Dam?",["Eisenhower","Kennedy","Johnson","Nixon"],1,"He dedicated it in September 1963."),
T("Which waterfall was rediscovered in 2004?",["Yosemite Falls","Whiskeytown Falls","Burney Falls","McArthur Falls"],1,"Park staff found it.")],'refs':R('whis')}
L['yose']={'story':"""The Ahwahneechee people lived in Yosemite Valley, which they called Ahwahnee, for thousands of years. In 1851 the Mariposa Battalion, a state militia, rode into the valley to force them out, and became the first non-Native people to see it in detail.

On June 30, 1864, in the middle of the Civil War, President Abraham Lincoln signed the Yosemite Grant, giving the valley and the Mariposa Grove of giant sequoias to California to protect, the first time the U.S. government set land aside for public enjoyment. John Muir lobbied for more, and in 1890 the surrounding high country became Yosemite National Park. Muir camped here with Theodore Roosevelt in 1903.

Before the Park Service existed, Buffalo Soldiers patrolled Yosemite in 1899 and 1903. Today the park draws about four million people a year to see El Capitan, Half Dome, and Yosemite Falls, which drops about 2,425 feet. Loreway's California and High Sierra tours have chapters here.""",
'trivia':[T("Who signed the Yosemite Grant in 1864?",["Abraham Lincoln","Theodore Roosevelt","Ulysses Grant","Andrew Johnson"],0,"It was the first federal land set aside for public use."),
T("What did the Ahwahneechee call Yosemite Valley?",["Ahwahnee","Tuolumne","Hetch Hetchy","Wawona"],0,"They lived there for thousands of years."),
T("About how far does Yosemite Falls drop?",["245 feet","2,425 feet","24,250 feet","425 feet"],1,"It's among the tallest in North America.")],'refs':R('yose')}
