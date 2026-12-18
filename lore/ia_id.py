N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['efmo']={'story':"""On the bluffs above the Mississippi River in northeast Iowa are more than 200 earthen mounds, and 31 of them are shaped like animals: bears and birds, seen best from above. They were built roughly 850 to 1,400 years ago by people of the Late Woodland period, who carried basketloads of earth to shape them. One row, the Marching Bear Group, has ten bears walking in a line.

The mounds weren't homes. Many held burials, and they likely had deep spiritual meaning, marking clans, seasons or sacred places. About 20 Native nations today have ties to the people who built them.

Effigy Mounds became a national monument in 1949. Trails climb the bluffs to the mounds and to overlooks of the Mississippi.""",
'trivia':[T("What shapes are the effigy mounds?",["Squares","Animals like bears and birds","Stars","Circles only"],1,"31 are shaped like animals."),
T("What is the Marching Bear Group?",["A band","A line of ten bear mounds","A statue","A herd of bears"],1,"They walk in a line."),
T("Which river do the mounds overlook?",["Missouri","Mississippi","Ohio","Des Moines"],1,"They're on bluffs in northeast Iowa.")],'refs':R('efmo')}
L['heho']={'story':"""Herbert Hoover was born on August 10, 1874, in a two-room cottage in West Branch, Iowa, the son of a Quaker blacksmith. By age nine he was an orphan, and he was sent to live with an uncle in Oregon. He was in Stanford University's first class and became a world-traveling mining engineer and millionaire.

During World War I, Hoover organized food relief for Belgium and later much of Europe, feeding millions of people and earning the nickname the Great Humanitarian. He was elected the 31st president in 1928, but the stock market crashed months after he took office, and the Great Depression shaped how people remembered him.

He and his wife, Lou Henry Hoover, are buried in West Branch on a hill above his birthplace. The site includes the cottage, his father's blacksmith shop, a Quaker meetinghouse, a one-room schoolhouse, and his presidential library.""",
'trivia':[T("What did Hoover's father do?",["Farmer","Blacksmith","Banker","Preacher"],1,"His shop is reconstructed at the site."),
T("What nickname did Hoover earn in WWI?",["The Great Humanitarian","Old Hickory","The Rough Rider","Silent Cal"],0,"He organized food relief."),
T("Which crisis began soon after he became president?",["World War I","The Great Depression","The Civil War","The Dust Bowl only"],1,"The market crashed in 1929.")],'refs':R('heho')}
L['lecl']={'story':"""After the Louisiana Purchase in 1803, President Thomas Jefferson sent Meriwether Lewis and William Clark to explore the new territory and find a water route to the Pacific. Their Corps of Discovery set out from Camp Dubois near St. Louis in May 1804, heading up the Missouri River.

They spent their first winter with the Mandan and Hidatsa in North Dakota, where they met Sacagawea, a Shoshone woman who joined them with her husband and newborn son. York, a man enslaved by Clark, took part in every step and voted on decisions along the way. Native nations guided, fed and traded with them; the Nez Perce helped them survive after crossing the Bitterroot Mountains. In November 1805 they reached the Pacific and wintered at Fort Clatsop in Oregon.

They returned to St. Louis in September 1806. Only one man died on the trip, Sergeant Charles Floyd, probably of appendicitis. The national historic trail, designated in 1978, follows about 4,900 miles of their route through 16 states.""",
'trivia':[T("Who sent Lewis and Clark west?",["George Washington","Thomas Jefferson","James Madison","John Adams"],1,"After the Louisiana Purchase."),
T("Which Shoshone woman joined the expedition?",["Pocahontas","Sacagawea","Sacheen","Winona"],1,"She traveled with her infant son."),
T("How many members of the Corps died?",["None","One","Ten","Half"],1,"Sergeant Charles Floyd, in 1804.")],'refs':R('lecl')}
L['ciro']={'story':"""In southern Idaho, granite spires and domes rise from the sagebrush like the buildings of a city. Some of the rock is about 2.5 billion years old, among the oldest exposed in the West. California Trail emigrants passing through in the 1840s to 60s named it the City of Rocks, and one wrote that it looked like a dismantled, rock-built city of the Stone Age.

Wagon trains camped among the rocks, and emigrants painted their names on the granite with axle grease. You can still read many of them, at places like Register Rock and Camp Rock. Shoshone and Bannock people had traveled and hunted here long before.

The national reserve, created in 1988, is managed with Idaho State Parks. Today it's one of the country's top rock-climbing areas, with hundreds of routes, and wagon ruts from the trail can still be seen.""",
'trivia':[T("Who named the City of Rocks?",["Shoshone hunters","California Trail emigrants","Mormon farmers","Park rangers"],1,"They passed through in the 1840s–60s."),
T("What did emigrants use to write their names on the rocks?",["Paint","Axle grease","Chalk","Blood"],1,"Many names can still be read."),
T("What is the reserve famous for today?",["Skiing","Rock climbing","Surfing","Mining"],1,"It has hundreds of routes.")],'refs':R('ciro')}
L['crmo']={'story':"""Craters of the Moon is a sea of black lava in central Idaho, formed by eruptions along a crack in the earth called the Great Rift. The lava flows date from about 15,000 to about 2,000 years ago, and geologists expect eruptions here again someday. Cinder cones, spatter cones and lava tube caves dot the landscape.

In the 1920s, explorer Robert Limbert hiked across the lava fields and wrote about their strange, moonlike beauty, helping convince President Coolidge to make it a national monument in 1924. In 1969, Apollo 14 astronauts came here to study volcanic geology before going to the Moon.

The monument and preserve now cover about 750,000 acres. Despite the harsh look, it's home to wildflowers that bloom in spring, pikas and mule deer, and it's an International Dark Sky Park.""",
'trivia':[T("What is the Great Rift?",["A canyon","A crack in the earth that erupted","A river","A glacier"],1,"Lava poured from it."),
T("Who trained here in 1969?",["Olympic athletes","Apollo 14 astronauts","Navy SEALs","Smokejumpers"],1,"They studied volcanic geology."),
T("How old are the youngest lava flows?",["About 2,000 years","About 2 million years","About 200 years","About 20 million years"],0,"Eruptions may happen again.")],'refs':R('crmo')}
L['hafo']={'story':"""About 3.5 million years ago, the Snake River area in southern Idaho was a wetland with lakes, rivers and grasslands, home to horses, camels, mastodons, saber-toothed cats and beavers. Floods buried them in sediment, and now the river bluffs hold one of the richest fossil records of that time in the world.

In 1928, rancher Elmer Cook showed a fossil bone to a government geologist. The Smithsonian Institution dug here in the late 1920s and 1930s and found the remains of more than 100 horses. The Hagerman horse, Equus simplicidens, is one of the oldest known members of the modern horse genus, and looked a lot like a zebra. It's Idaho's state fossil.

The monument was created in 1988. More than 200 species have been found here, and scientists still dig every summer.""",
'trivia':[T("What is the Hagerman horse thought to resemble?",["A pony","A zebra","A camel","A deer"],1,"It's one of the oldest of its genus."),
T("About how old are the fossils?",["3.5 million years","350 million years","35,000 years","350 years"],0,"They date to the Pliocene."),
T("Who first reported the fossils?",["A rancher named Elmer Cook","A Smithsonian scientist","A schoolteacher","A miner"],0,"He showed a bone in 1928.")],'refs':R('hafo')}
L['miin']={'story':"""On March 30, 1942, Japanese Americans living on Bainbridge Island, Washington, were the first to be forced from their homes under Executive Order 9066. They had six days' notice. Many were later sent to Minidoka, a camp in the high desert of south-central Idaho.

At its peak, Minidoka held about 9,400 people, and about 13,000 passed through it, mostly from Washington, Oregon and Alaska. They lived in tar-paper barracks behind barbed wire, but they also farmed, built schools and churches, and published a newspaper. Hundreds of men from Minidoka served in the U.S. Army, and their names are listed on the camp's Honor Roll.

Minidoka became a national monument in 2001 and a national historic site in 2008. The site also includes the Bainbridge Island Japanese American Exclusion Memorial, whose motto is Nidoto Nai Yoni: Let it not happen again.""",
'trivia':[T("Where were the first people removed under EO 9066?",["Los Angeles","Bainbridge Island","Seattle","San Francisco"],1,"They had six days' notice."),
T("What does Nidoto Nai Yoni mean?",["Welcome home","Let it not happen again","Never forget","Peace"],1,"It's the Bainbridge memorial's motto."),
T("Which states did most Minidoka prisoners come from?",["Washington, Oregon and Alaska","California only","Hawaii","Texas"],0,"About 13,000 passed through.")],'refs':R('miin')}
L['nepe']={'story':"""The Nez Perce, who call themselves Nimiipuu, have lived for thousands of years in the valleys and plateaus where Idaho, Oregon and Washington meet. In 1805 they saved the starving Lewis and Clark expedition after its crossing of the Bitterroot Mountains, feeding the men and caring for their horses.

Treaties and a gold rush later shrank their land. In 1877, the U.S. Army ordered the non-treaty bands, including those of Chief Joseph, Looking Glass and White Bird, onto a small reservation. After a few young men killed settlers, war broke out. About 750 Nez Perce, mostly families, fled about 1,170 miles through Idaho, Wyoming and Montana, outfighting and outrunning soldiers for nearly four months.

In October 1877, about 40 miles from refuge in Canada, they were trapped at Bear Paw in Montana. Chief Joseph surrendered, and his words have been remembered ever since: "From where the sun now stands I will fight no more forever." The park includes 38 sites in four states.""",
'trivia':[T("What do the Nez Perce call themselves?",["Nimiipuu","Diné","Lakota","Ojibwe"],0,"It means 'the people.'"),
T("How far did the Nez Perce flee in 1877?",["About 117 miles","About 1,170 miles","About 11,700 miles","About 17 miles"],1,"Through Idaho, Wyoming and Montana."),
T("Where did Chief Joseph surrender?",["Little Bighorn","Bear Paw","Wounded Knee","Big Hole"],1,"About 40 miles from Canada.")],'refs':R('nepe')}
L['oreg']={'story':"""Starting in the early 1840s, families loaded wagons in Missouri and set out on a 2,000-mile journey to Oregon's Willamette Valley, chasing free land and new starts. In 1843, about 1,000 people made the trip in what was called the Great Migration. Over the next two decades, hundreds of thousands followed on the Oregon, California and Mormon trails.

Most walked beside their wagons, covering about 15 miles a day. They watched for landmarks like Chimney Rock in Nebraska and Independence Rock in Wyoming, which they hoped to reach by the Fourth of July to beat the snow in the mountains. Disease, especially cholera, killed far more travelers than conflicts did. The trail crossed the homelands of many Native nations, who often traded with and guided emigrants, and whose lands and buffalo herds suffered from the flood of people.

The trail became a national historic trail in 1978. Near Guernsey, Wyoming, wagon wheels cut ruts several feet deep into the sandstone, and they're still there.""",
'trivia':[T("About how long was the Oregon Trail?",["200 miles","2,000 miles","20,000 miles","500 miles"],1,"It ran from Missouri to Oregon."),
T("When did emigrants hope to reach Independence Rock?",["By New Year's","By the Fourth of July","By Easter","By Thanksgiving"],1,"To beat the mountain snow."),
T("What killed the most travelers?",["Conflicts","Disease, especially cholera","Bears","Snakes"],1,"Cholera spread fast in the camps.")],'refs':R('oreg')}
L['yell']={'story':"""On March 1, 1872, President Ulysses S. Grant signed a law making Yellowstone the world's first national park. Explorers had brought back stories of boiling springs and spouting geysers that people didn't believe. The 1871 Hayden expedition, with artist Thomas Moran and photographer William Henry Jackson, brought back pictures that convinced Congress.

Yellowstone sits on top of a supervolcano. Its last big eruption, about 640,000 years ago, left a caldera about 30 by 45 miles, and the heat below feeds more than 10,000 hydrothermal features, about half of the world's geysers, including Old Faithful. At least 27 Native American tribes have connections to the land.

From 1886 to 1918 the U.S. Army ran the park, before the Park Service existed. Wolves, wiped out by the 1920s, were brought back in 1995, and they changed the whole ecosystem. Bison here are descended from wild herds that have lived in the area since prehistoric times.""",
'trivia':[T("When did Yellowstone become the first national park?",["1872","1916","1890","1903"],0,"Grant signed the law on March 1."),
T("About what share of the world's geysers are in Yellowstone?",["A tenth","About half","All of them","A quarter"],1,"It has more than 10,000 hydrothermal features."),
T("When were wolves brought back to Yellowstone?",["1926","1965","1995","2010"],2,"They changed the ecosystem.")],'refs':R('yell')}
