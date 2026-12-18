N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['buis']={'story':"""Buck Island, about 1.5 miles off the north coast of St. Croix in the U.S. Virgin Islands, is surrounded by a barrier reef full of elkhorn coral. President John F. Kennedy protected it as a national monument in 1961, and it was greatly expanded in 2001.

The reef's underwater snorkel trail, marked with signs on the sea floor, leads swimmers past coral, parrotfish, angelfish and sea turtles. Hawksbill, green and leatherback sea turtles nest on the island's beaches.

On land, a trail climbs through dry tropical forest to an overlook. Rats and goats once damaged the island's plants and wildlife; after they were removed, native species recovered.""",
'trivia':[T("Who protected Buck Island in 1961?",["Eisenhower","Kennedy","Nixon","Truman"],1,"It was expanded in 2001."),
T("What's special underwater at Buck Island?",["A shipwreck city","A marked snorkel trail","A volcano","A cave"],1,"Signs lie on the sea floor."),
T("What kind of coral forms its barrier reef?",["Brain coral only","Elkhorn coral","Black coral","Fire coral only"],1,"It surrounds the island.")],'refs':R('buis')}
L['chri']={'story':"""In 1733, Denmark bought the island of St. Croix from France, and Christiansted became the capital of the Danish West Indies. Sugar plantations spread across the island, worked by tens of thousands of enslaved Africans. Danish merchants grew rich, and the town's yellow fort, Fort Christiansvaern, finished in 1749, guarded the harbor.

As a teenager in the 1770s, Alexander Hamilton worked as a clerk for a trading company here before sailing to America. In July 1848, thousands of enslaved people, led by a man remembered as General Buddhoe, marched on Frederiksted demanding freedom. Governor Peter von Scholten declared emancipation the same day.

The United States bought the Danish West Indies in 1917 for $25 million. Christiansted National Historic Site preserves the fort, the customs house, the scale house where goods were weighed, and other Danish colonial buildings.""",
'trivia':[T("Which country ruled St. Croix from 1733?",["Spain","Denmark","Netherlands","England"],1,"Christiansted was its capital."),
T("Which future American leader worked here as a teen?",["Alexander Hamilton","Ben Franklin","John Adams","Thomas Paine"],0,"As a clerk in the 1770s."),
T("How much did the U.S. pay for the islands in 1917?",["$25 million","$7 million","$2.5 billion","$250,000"],0,"They became the U.S. Virgin Islands.")],'refs':R('chri')}
L['sari']={'story':"""On November 14, 1493, during his second voyage, Christopher Columbus's fleet anchored at Salt River Bay on St. Croix. A landing party clashed with Native islanders, likely Kalinago (Carib) people, in a canoe. It's the first documented conflict between Europeans and Native people on land that is now part of the United States.

Long before, Taíno and earlier peoples lived here, and archaeologists found a ceremonial ball court at the site. Later, the bay saw Spanish, Dutch, English, French and Danish colonists, and plantations worked by enslaved Africans.

Salt River Bay National Historical Park and Ecological Preserve, created in 1992, also protects mangrove forests, a submarine canyon, and a bioluminescent bay, where tiny organisms make the water glow when it moves at night.""",
'trivia':[T("Who anchored at Salt River Bay in 1493?",["Ponce de León","Christopher Columbus","Magellan","Cortés"],1,"On his second voyage."),
T("What makes the bay glow at night?",["Lights","Tiny bioluminescent organisms","Fireflies","Moonlight only"],1,"When the water moves."),
T("What did archaeologists find here?",["A gold mine","A Taíno ceremonial ball court","A Spanish fort","A pyramid"],1,"From people living there long before.")],'refs':R('sari')}
L['vicr']={'story':"""Virgin Islands Coral Reef National Monument, created in 2001, protects about 12,700 acres of submerged lands around St. John in the U.S. Virgin Islands. It includes coral reefs, seagrass beds and mangrove shorelines, the nurseries of the Caribbean.

At Hurricane Hole, an unusual habitat where corals grow on the roots of mangrove trees, sailors have long sheltered their boats from storms. Sea turtles, rays, reef fish and lobsters live in the protected waters.

Coral reefs face threats from warming water, disease and storms, and scientists closely monitor the reefs here to learn how to protect them.""",
'trivia':[T("Which island does the monument surround?",["St. Croix","St. John","Puerto Rico","Cuba"],1,"It protects submerged lands."),
T("What's unusual at Hurricane Hole?",["Corals growing on mangrove roots","Hot springs","A volcano","Ice"],0,"Sailors shelter boats there."),
T("When was the monument created?",["1961","2001","1917","2021"],1,"It covers about 12,700 acres.")],'refs':R('vicr')}
L['viis']={'story':"""Virgin Islands National Park covers more than half of St. John, plus surrounding waters. In 1956, Laurance Rockefeller bought much of the island and donated it to create the park, protecting white-sand beaches, coral reefs and green hills.

The island's history is more troubled than its beaches. Under Danish rule, it was covered with sugar plantations worked by enslaved Africans. In November 1733, enslaved people, many of them Akwamu from West Africa, rose up and held much of the island for about six months, one of the earliest major slave rebellions in the Americas. The ruins of the Annaberg sugar plantation, with its windmill, still stand.

Along the Reef Bay Trail, petroglyphs carved by Taíno people centuries ago surround a freshwater pool. At Trunk Bay, an underwater snorkel trail shows off the coral reef.""",
'trivia':[T("Who donated land for the park in 1956?",["Laurance Rockefeller","Andrew Carnegie","Henry Ford","John Muir"],0,"More than half of St. John."),
T("What happened on St. John in 1733?",["A major slave rebellion","An earthquake","A gold rush","A hurricane only"],0,"It lasted about six months."),
T("What can you see on the Reef Bay Trail?",["Taíno petroglyphs","A volcano","A fort","A shipwreck"],0,"Around a freshwater pool.")],'refs':R('viis')}
L['mabi']={'story':"""Marsh-Billings-Rockefeller National Historical Park, in Woodstock, Vermont, is the only national park focused on conservation history and land stewardship. It's named for three generations who lived on the same land.

George Perkins Marsh grew up here in the early 1800s and watched Vermont's forests being cut down and its hillsides eroding. In 1864 he wrote Man and Nature, one of the first books to argue that humans were damaging the environment. Railroad businessman Frederick Billings, inspired by Marsh, bought the property in 1869, replanted forests and built a model dairy farm. His granddaughter, Mary French Rockefeller, and her husband, Laurance Rockefeller, continued the work and gave it to the nation; it opened in 1998.

Its forests are some of the oldest professionally managed woodlands in the country. Next door, the Billings Farm still raises Jersey cows.""",
'trivia':[T("Which book did George Perkins Marsh write?",["Walden","Man and Nature","Silent Spring","A Sand County Almanac"],1,"In 1864."),
T("What did Frederick Billings do with the land?",["Mined it","Replanted forests and built a model farm","Sold it","Built a city"],1,"Inspired by Marsh."),
T("What is special about this park?",["Only national park focused on conservation history","Tallest trees","Oldest farm","Largest park"],0,"In Woodstock, Vermont.")],'refs':R('mabi')}
L['ebla']={'story':"""Ebey's Landing, on Whidbey Island in Puget Sound, became the first national historical reserve in 1978. It protects a working rural landscape, with farms, prairies, beaches and the historic town of Coupeville, mostly still privately owned and lived on.

Native peoples, including the Lower Skagit, lived on Whidbey for thousands of years. In 1850, Isaac Ebey became one of the first American settlers here, claiming land on the prairie. In 1857, he was killed by raiders from the north, likely in revenge for the deaths of their own people in a clash with a U.S. Navy ship.

Many of the farm fields here have been plowed since the 1850s. Hikers walk the bluff trail above the beach for views of the Olympic Mountains.""",
'trivia':[T("What 'first' is Ebey's Landing?",["First national historical reserve","First national park in Washington","First lighthouse","First farm"],0,"Created in 1978."),
T("Which island is Ebey's Landing on?",["Whidbey","Bainbridge","San Juan","Vashon"],0,"In Puget Sound."),
T("Is most of the land privately owned?",["Yes","No","It's all federal","It's a military base"],0,"Farms are still worked.")],'refs':R('ebla')}
L['iafl']={'story':"""At the end of the last Ice Age, a glacier blocked the Clark Fork River in Montana, creating Glacial Lake Missoula, a lake holding as much water as Lakes Erie and Ontario combined. When the ice dam broke, the lake drained in a few days, sending a wall of water racing across Idaho, Washington and Oregon to the Pacific. It happened again and again, dozens of times, between about 18,000 and 15,000 years ago.

The floods scoured eastern Washington down to bare rock, creating the Channeled Scablands, and carved Dry Falls, a cliff about 3.5 miles wide and 400 feet high, once a waterfall far bigger than Niagara.

In the 1920s, geologist J Harlen Bretz proposed that huge floods made these landscapes. Other scientists ridiculed him for decades, until evidence proved him right. The Ice Age Floods National Geologic Trail, created in 2009, was the country's first national geologic trail.""",
'trivia':[T("What was Glacial Lake Missoula?",["A huge lake held back by an ice dam","A river","A volcano lake","An ocean bay"],0,"It drained in giant floods."),
T("What is Dry Falls?",["A former giant waterfall","A desert","A dam","A cave"],0,"About 3.5 miles wide."),
T("Who first proposed the giant floods?",["J Harlen Bretz","John Muir","Charles Darwin","John Wesley Powell"],0,"He was ridiculed for decades.")],'refs':R('iafl')}
L['klse']={'story':"""On July 17, 1897, the steamship Portland arrived in Seattle carrying miners from the Yukon, and newspapers reported it carried "a ton of gold." The Klondike Gold Rush was on. Within months, tens of thousands of people headed north, and Seattle made sure most of them passed through its stores first.

City promoters advertised Seattle as the gateway to the Klondike, and merchants sold stampeders the year's worth of supplies Canada required. The rush helped turn Seattle from a struggling town into a major city.

The Seattle unit of Klondike Gold Rush National Historical Park is in the historic Pioneer Square neighborhood, in a building from that era, with exhibits on the stampeders and the city that outfitted them.""",
'trivia':[T("What ship arrived in Seattle in July 1897?",["Titanic","Portland","Mayflower","Alaska"],1,"Reportedly with 'a ton of gold.'"),
T("What did Seattle sell to stampeders?",["Gold","Supplies for a year","Land","Tickets only"],1,"Canada required them."),
T("Which neighborhood is the park in?",["Pioneer Square","Capitol Hill","Ballard","Fremont"],0,"In a historic building.")],'refs':R('klse')}
L['laro']={'story':"""Grand Coulee Dam, completed in 1942 on the Columbia River in eastern Washington, was one of the biggest construction projects in history. Behind it formed Lake Franklin D. Roosevelt, about 130 miles long. Lake Roosevelt National Recreation Area, created in 1946, protects its shores.

The dam brought electricity and irrigation, but it came at a great cost to the Colville and Spokane tribes. The lake flooded Kettle Falls, one of the greatest salmon-fishing places in North America, where tribes had gathered for thousands of years. In 1940, about 8,000 people gathered for a Ceremony of Tears to mark its loss. The dam also blocked salmon from swimming upriver.

Today the recreation area is managed together with the Colville and Spokane tribes, and visitors boat, camp and visit Fort Spokane, an old Army post.""",
'trivia':[T("Which dam created Lake Roosevelt?",["Hoover Dam","Grand Coulee Dam","Bonneville Dam","Glen Canyon Dam"],1,"Completed in 1942."),
T("What famous fishing place did the lake flood?",["Celilo Falls","Kettle Falls","Niagara Falls","Snoqualmie Falls"],1,"Tribes gathered there for thousands of years."),
T("What was held in 1940 to mark the loss?",["A festival","A Ceremony of Tears","A parade","A treaty"],1,"About 8,000 people gathered.")],'refs':R('laro')}
L['mora']={'story':"""Mount Rainier, at 14,410 feet, is an active volcano and the most glaciated peak in the lower 48 states, wrapped in about 25 major glaciers. On clear days it towers over Seattle and Tacoma. Native peoples of the region call it Tahoma or Takhoma and tell stories about the mountain.

It became the fifth national park in 1899. The first recorded climb to the summit was made in 1870 by Hazard Stevens and Philemon Van Trump. Around the mountain, the Wonderland Trail loops about 93 miles through forests and meadows.

Paradise, on the mountain's south side, is one of the snowiest places on Earth where snowfall is measured regularly; in the winter of 1971–72 it got about 1,122 inches. In summer, its meadows fill with wildflowers.""",
'trivia':[T("How tall is Mount Rainier?",["10,410 feet","14,410 feet","20,310 feet","8,410 feet"],1,"It's an active volcano."),
T("When did Mount Rainier become a national park?",["1872","1899","1916","1968"],1,"The fifth national park."),
T("How much snow fell at Paradise in 1971–72?",["About 112 inches","About 1,122 inches","About 11 inches","About 500 inches"],1,"A world record.")],'refs':R('mora')}
L['noca']={'story':"""North Cascades National Park, in northern Washington, is sometimes called the American Alps. Its jagged peaks hold more than 300 glaciers, more than any other U.S. park outside Alaska. It was created in 1968, together with the Ross Lake and Lake Chelan national recreation areas.

The Upper Skagit and other Native peoples traveled through these mountains for thousands of years. In the 1900s, Seattle City Light built a series of dams on the Skagit River, creating turquoise lakes like Diablo and Ross, and the company towns of Newhalem and Diablo.

The tiny village of Stehekin, at the head of Lake Chelan, can be reached only by boat, floatplane or on foot. The park is one of the least visited in the country, with dense old-growth forests and wild backcountry.""",
'trivia':[T("What is North Cascades nicknamed?",["The American Alps","Little Switzerland","The Rockies of the West","Glacier Land"],0,"For its jagged peaks."),
T("How many glaciers are in the park?",["About 30","More than 300","About 3","3,000"],1,"More than any U.S. park outside Alaska."),
T("How can you reach Stehekin?",["By car","Only by boat, floatplane or foot","By train","By bus"],1,"At the head of Lake Chelan.")],'refs':R('noca')}
L['olym']={'story':"""Olympic National Park, on Washington's Olympic Peninsula, protects three very different worlds: glacier-capped mountains around Mount Olympus, lush temperate rainforests like the Hoh, which gets around 140 inches of rain a year, and about 70 miles of wild Pacific coastline with sea stacks and tide pools.

In 1909, Theodore Roosevelt protected the mountains as a national monument, largely to save the Roosevelt elk, named for him. It became a national park in 1938. Eight Native tribes have ties to these lands and waters.

From 2011 to 2014, two dams on the Elwha River were removed, the largest dam removal in U.S. history. Salmon have returned to swim upriver for the first time in about a century.""",
'trivia':[T("Which three ecosystems does Olympic protect?",["Mountains, rainforest and coast","Desert, prairie and lake","Tundra, swamp and dunes","Caves, canyons and cliffs"],0,"Very different worlds."),
T("Which animals did Roosevelt protect in 1909?",["Roosevelt elk","Grizzly bears","Bison","Wolves"],0,"They're named for him."),
T("What happened on the Elwha River from 2011 to 2014?",["Dams were removed","A dam was built","It dried up","It flooded"],0,"Salmon returned.")],'refs':R('olym')}
L['sajh']={'story':"""In 1859, both Britain and the United States claimed the San Juan Islands, between Vancouver Island and Washington. On June 15, an American farmer named Lyman Cutlar found a pig owned by the British Hudson's Bay Company rooting in his garden and shot it. When British authorities threatened to arrest him, American soldiers arrived, Britain sent warships, and soon hundreds of troops faced each other.

Neither side wanted a real war over a pig. They agreed to jointly occupy the island, and for 12 years the British at English Camp and the Americans at American Camp lived peacefully, even visiting each other for celebrations. In 1872, Germany's Kaiser Wilhelm I, asked to settle the dispute, awarded the islands to the United States.

The only casualty of the Pig War was the pig. San Juan Island National Historical Park preserves both camps.""",
'trivia':[T("What started the Pig War?",["A farmer shot a British pig","A pig race","A pig theft","A trade deal"],0,"In 1859."),
T("How many people died in the Pig War?",["None; only the pig","Hundreds","Dozens","One soldier"],0,"Neither side wanted war."),
T("Who decided the dispute in 1872?",["Queen Victoria","Kaiser Wilhelm I","President Grant","The Pope"],1,"He gave the islands to the U.S.")],'refs':R('sajh')}
L['whmi']={'story':"""In 1836, Marcus and Narcissa Whitman, Protestant missionaries, traveled west on the Oregon Trail, Narcissa among the first white women to cross the Rockies. They built a mission at Waiilatpu, near today's Walla Walla, Washington, among the Cayuse people.

The mission became a rest stop for Oregon Trail emigrants, and relations with the Cayuse grew strained as more settlers arrived. In 1847, a measles epidemic killed about half of the Cayuse, while Marcus Whitman's medicine seemed to save white children. Some Cayuse believed he was poisoning them. On November 29, 1847, Cayuse men killed the Whitmans and 11 others and took dozens of captives.

The killings led to the Cayuse War and pushed Congress to create the Oregon Territory in 1848. Whitman Mission National Historic Site tells the story from both missionary and Cayuse perspectives.""",
'trivia':[T("Which people did the Whitmans live among?",["Cayuse","Nez Perce","Shoshone","Lakota"],0,"At Waiilatpu."),
T("What disease killed about half the Cayuse in 1847?",["Smallpox","Measles","Cholera","Flu"],1,"It fueled the conflict."),
T("Which territory did Congress create in 1848?",["Washington Territory","Oregon Territory","Idaho Territory","Utah Territory"],1,"After the killings.")],'refs':R('whmi')}
L['wing']={'story':"""The Wing Luke Museum, in Seattle's Chinatown-International District, tells the stories of Asian Pacific Americans, from Chinese railroad workers and Japanese American farmers to Filipino cannery workers and newer immigrants from Southeast Asia. It's an affiliated area of the national park system, run by its own nonprofit.

It's named for Wing Luke, who came to Seattle from China as a child and in 1962 became the first person of color elected to the Seattle City Council, and the first Asian American elected to public office in the Pacific Northwest. He fought for civil rights and fair housing, and died in a plane crash in 1965.

The museum is in the East Kong Yick Building, built in 1910 by Chinese immigrants, where visitors can see the preserved rooms of an old hotel that once housed newly arrived workers.""",
'trivia':[T("Whose stories does the museum tell?",["Asian Pacific Americans","European immigrants only","Native Americans only","Pioneers"],0,"From many communities."),
T("What 'first' did Wing Luke achieve in Seattle?",["First person of color on the City Council","First mayor","First governor","First doctor"],0,"In 1962."),
T("What building is the museum in?",["East Kong Yick Building","Space Needle","Smith Tower","Pike Place Market"],0,"Built in 1910 by Chinese immigrants.")],'refs':R('wing')}
L['apis']={'story':"""The Apostle Islands, 21 islands scattered across Lake Superior off Wisconsin's northern tip, became a national lakeshore in 1970, with help from Wisconsin senator Gaylord Nelson, the founder of Earth Day. Waves have carved the sandstone cliffs into sea caves, arches and columns.

In cold winters, when the lake freezes solid enough, visitors can walk across the ice to the mainland ice caves, filled with icicles and frozen waterfalls. The lakeshore also has more lighthouses than any other national park, eight of them, which guided ships through these dangerous waters.

For the Ojibwe, nearby Madeline Island, Mooningwanekaaning, is a spiritual homeland, where their migration from the East ended.""",
'trivia':[T("How many islands make up the Apostle Islands?",["12","21","50","100"],1,"In Lake Superior."),
T("What can visitors walk to in cold winters?",["Ice caves","A volcano","A glacier","A desert"],0,"When the lake freezes."),
T("Which senator helped create the lakeshore and founded Earth Day?",["Gaylord Nelson","Paul Douglas","Hubert Humphrey","Joe McCarthy"],0,"In 1970.")],'refs':R('apis')}
L['iatr']={'story':"""About 15,000 years ago, the last great ice sheet stopped advancing and began to melt across Wisconsin, leaving behind a landscape of ridges, lakes and hills. The Ice Age National Scenic Trail, about 1,200 miles long, follows the edge of where the glacier reached.

Along the way, hikers see kettles, holes left by melting blocks of ice; moraines, ridges of rock the ice pushed up; eskers, winding ridges left by rivers under the ice; and drumlins, smooth hills shaped by flowing ice.

The idea for the trail came from Milwaukee lawyer Ray Zillmer in the 1950s. It became a national scenic trail in 1980 and is one of the few that lie entirely within one state. Volunteers are still building it.""",
'trivia':[T("What does the Ice Age Trail follow?",["The edge of the last glacier","A river","An old railroad","The Mississippi"],0,"Across Wisconsin."),
T("What is a kettle?",["A pot","A hole left by melting ice","A volcano","A cave"],1,"Many hold lakes."),
T("About how long is the trail?",["120 miles","1,200 miles","12,000 miles","500 miles"],1,"Entirely in Wisconsin.")],'refs':R('iatr')}
L['sacn']={'story':"""In 1968, the St. Croix River became one of the first eight rivers protected under the new Wild and Scenic Rivers Act. The Saint Croix National Scenic Riverway protects more than 200 miles of the St. Croix and its tributary, the Namekagon, along the Wisconsin–Minnesota border.

Ojibwe and Dakota peoples traveled the river by canoe, and it later became a fur trade route between Lake Superior and the Mississippi. In the 1800s, loggers floated millions of pine logs downriver. In 1886, a logjam at the Dalles of the St. Croix, a gorge of dark volcanic rock at Taylors Falls, stretched for miles.

Today canoeists paddle through quiet forests, and bald eagles, otters and beavers live along the banks.""",
'trivia':[T("When was the St. Croix protected?",["1868","1968","2008","1916"],1,"As one of the first wild and scenic rivers."),
T("Which two states does the St. Croix separate?",["Wisconsin and Minnesota","Iowa and Illinois","Michigan and Wisconsin","Minnesota and North Dakota"],0,"Along the border."),
T("What jammed the river in 1886?",["Ice","Pine logs","Boats","Rocks"],1,"For miles at Taylors Falls.")],'refs':R('sacn')}
L['blue']={'story':"""The Bluestone National Scenic River, protected in 1988, follows about 10.5 miles of the Bluestone River through a forested gorge in southern West Virginia. It runs between Pipestem Resort State Park and Bluestone State Park.

The gorge's steep walls and quiet water shelter smallmouth bass, freshwater mussels and many kinds of birds. A trail follows the river through the gorge.

The river flows into the New River just below, near the New River Gorge.""",
'trivia':[T("About how long is the protected stretch?",["About 10.5 miles","About 105 miles","About 1 mile","About 50 miles"],0,"Through a forested gorge."),
T("Which state is the Bluestone in?",["Virginia","West Virginia","Kentucky","Tennessee"],1,"In the southern part."),
T("Which fish is popular in the river?",["Smallmouth bass","Salmon","Tuna","Catfish only"],0,"It lives in the quiet water.")],'refs':R('blue')}
L['gari']={'story':"""The Gauley River, in West Virginia, is one of the most famous whitewater rivers in the world. Gauley River National Recreation Area, created in 1988, protects about 25 miles of it, dropping more than 650 feet through a rugged gorge with dozens of major rapids.

Each fall, during what's called Gauley Season, water is released from Summersville Dam for a set number of days, creating Class V rapids, among the most difficult that can be run, and drawing rafters from around the world.

Nearby, at Carnifex Ferry in 1861, Union forces won an early Civil War battle that helped secure western Virginia for the Union, leading to the creation of the state of West Virginia.""",
'trivia':[T("What is the Gauley famous for?",["Whitewater rafting","Fishing only","Gold","Caves"],0,"Among the best in the world."),
T("What is 'Gauley Season'?",["Fall dam releases that create big rapids","Ski season","Hunting season","Flower season"],0,"From Summersville Dam."),
T("What's the most difficult rapid class run here?",["Class II","Class V","Class I","Class X"],1,"Among the hardest runnable rapids.")],'refs':R('gari')}
L['hafe']={'story':"""At Harpers Ferry, the Potomac and Shenandoah rivers meet and cut through the Blue Ridge. Thomas Jefferson called the view one of the most stupendous scenes in nature. In 1799, a U.S. Armory was built here to make guns, and in 1803 Meriwether Lewis came to get supplies for his expedition west.

On October 16, 1859, abolitionist John Brown and 21 men, Black and white, raided the armory, hoping to start an uprising against slavery. They were trapped in the armory's fire engine house, now called John Brown's Fort, and captured by U.S. Marines led by Robert E. Lee. Brown was hanged, but his raid pushed the nation toward civil war. During the war, the town changed hands eight times, and in 1862 Stonewall Jackson captured about 12,500 Union soldiers here.

After the war, Storer College was founded here to educate freed people. In 1906, W.E.B. Du Bois and the Niagara Movement, forerunner of the NAACP, met at Storer.""",
'trivia':[T("Which two rivers meet at Harpers Ferry?",["Potomac and Shenandoah","Ohio and Mississippi","Hudson and Mohawk","James and York"],0,"They cut through the Blue Ridge."),
T("Who raided the armory in 1859?",["John Brown","Nat Turner","Stonewall Jackson","Harriet Tubman"],0,"Hoping to start an uprising against slavery."),
T("Which group met at Storer College in 1906?",["The Niagara Movement","The Confederate Congress","The Red Cross","The Sierra Club"],0,"Led by W.E.B. Du Bois.")],'refs':R('hafe')}
L['neri']={'story':"""Despite its name, the New River is one of the oldest rivers on Earth, and it has carved a gorge more than 1,000 feet deep through the mountains of West Virginia. In 2020, New River Gorge National Park and Preserve became the country's 63rd national park.

In the late 1800s, a railroad opened the gorge, and coal mining boomed. Company towns like Thurmond grew up along the tracks, full of miners from many backgrounds, including many Black miners and European immigrants. When the mines closed, most towns emptied; Thurmond still has a handful of residents and a historic depot.

The New River Gorge Bridge, completed in 1977, is about 876 feet above the river and was once the world's longest single-span steel arch bridge. Each October, on Bridge Day, the bridge closes to traffic and BASE jumpers parachute from it. The gorge is also famous for whitewater rafting and rock climbing.""",
'trivia':[T("What's surprising about the 'New' River?",["It's one of the oldest rivers on Earth","It was dug by people","It's underground","It flows uphill"],0,"It carved a deep gorge."),
T("What happens on Bridge Day?",["BASE jumpers parachute from the bridge","Cars race","The bridge is painted","Fireworks only"],0,"Each October."),
T("What industry built towns like Thurmond?",["Coal mining","Gold mining","Fishing","Logging only"],0,"Along the railroad.")],'refs':R('neri')}
L['deto']={'story':"""Devils Tower rises about 867 feet above its base in northeast Wyoming, a massive column of igneous rock with sides fluted by tall columns. It formed when magma pushed up underground and cooled; erosion later stripped away the softer rock around it. In 1906, President Theodore Roosevelt made it the first national monument.

More than 20 tribes have ties to the tower, which many call Bear Lodge. A Kiowa story tells of girls chased by a giant bear. They prayed, the rock rose up beneath them, and the bear's claws scratched the grooves in its sides as it tried to reach them; the girls became the stars. Out of respect, the park asks climbers to voluntarily avoid climbing in June, when many ceremonies are held.

On July 4, 1893, two local ranchers made the first known climb, using a wooden ladder of stakes driven into a crack. The tower became famous in the 1977 film Close Encounters of the Third Kind.""",
'trivia':[T("What 'first' is Devils Tower?",["First national monument","First national park","Tallest mountain","First state park"],0,"Named by Theodore Roosevelt in 1906."),
T("In the Kiowa story, what made the grooves in the tower?",["A giant bear's claws","Lightning","A river","Giants"],0,"The girls became stars."),
T("Why does the park ask climbers to avoid June?",["Heat","Out of respect for tribal ceremonies","Birds nesting","Snow"],1,"It's voluntary.")],'refs':R('deto')}
L['fola']={'story':"""In 1834, fur traders built Fort William where the Laramie River meets the North Platte in what's now Wyoming. Rebuilt as Fort John and known as Fort Laramie, it became a key trading post with the Lakota, Cheyenne and Arapaho. In 1849 the U.S. Army bought it to protect travelers on the Oregon, California and Mormon trails, and it became the most important military post on the Northern Plains.

Two major treaties were signed here. The 1851 treaty set boundaries for tribal lands. The 1868 Fort Laramie Treaty, after Red Cloud's War, promised the Lakota the Black Hills forever, a promise broken a few years later when gold was found. The Pony Express also had a station here.

The fort closed in 1890. Its restored buildings include Old Bedlam, officers' quarters built in 1849, the oldest standing building in Wyoming.""",
'trivia':[T("Which treaty promised the Lakota the Black Hills?",["1868 Fort Laramie Treaty","Treaty of Paris","Louisiana Purchase","Treaty of Guadalupe Hidalgo"],0,"The promise was broken."),
T("Which trails did Fort Laramie protect?",["Oregon, California and Mormon","Santa Fe only","Chisholm","Natchez Trace"],0,"It was a key stop."),
T("What is Old Bedlam?",["A saloon","Officers' quarters, Wyoming's oldest standing building","A jail","A horse"],1,"Built in 1849.")],'refs':R('fola')}
L['fobu']={'story':"""About 52 million years ago, a subtropical lake covered part of southwestern Wyoming. Fine mud settled on its bottom, and fish, plants, insects, birds, bats, turtles and crocodiles that died sank into it and were preserved in remarkable detail. Today the rock of Fossil Butte holds some of the most perfectly preserved fossils in the world.

Fish fossils are so common that one small fish, Knightia, is Wyoming's state fossil. Scientists have also found stingrays, palm fronds, and some of the oldest known bat fossils. Commercial fossil quarries operate on private land nearby.

Fossil Butte National Monument was created in 1972. Its visitor center displays hundreds of fossils, and in summer visitors can watch paleontologists at work.""",
'trivia':[T("How old are Fossil Butte's fossils?",["About 52 million years","About 52,000 years","About 520 million years","About 5,000 years"],0,"From an ancient lake."),
T("What is Wyoming's state fossil?",["Knightia, a fish","T. rex","Mammoth","Triceratops"],0,"It's very common here."),
T("Which surprising animals were found here?",["Stingrays and crocodiles","Penguins","Polar bears","Whales"],0,"The lake was subtropical.")],'refs':R('fobu')}
L['grte']={'story':"""The Teton Range rises about 7,000 feet straight up from the valley of Jackson Hole, with no foothills, because the mountains are being lifted along a fault while the valley drops. They're among the youngest mountains in the Rockies. Grand Teton reaches 13,775 feet. French trappers named the peaks les trois tétons.

Shoshone, Bannock, Crow and other peoples hunted and gathered in the valley for thousands of years. In 1929, the mountains became a national park, but the valley floor was privately owned. In the 1920s and 30s, John D. Rockefeller Jr., through the secretive Snake River Land Company, quietly bought ranches in the valley, angering many locals. He gave the land to the government, and in 1950 it became part of an expanded park.

Today bison, elk, moose and pronghorn roam the valley, and the old barns of Mormon Row, homesteaded around 1900, are among the most photographed buildings in the West.""",
'trivia':[T("Why do the Tetons have no foothills?",["Glaciers removed them","They rise along a fault as the valley drops","They were mined","They're volcanoes"],1,"They're among the youngest Rockies."),
T("Who secretly bought land in Jackson Hole for the park?",["John D. Rockefeller Jr.","Andrew Carnegie","Teddy Roosevelt","Brigham Young"],0,"Through the Snake River Land Company."),
T("What are Mormon Row's famous buildings?",["Churches","Old barns","Forts","Hotels"],1,"Homesteaded around 1900.")],'refs':R('grte')}
