import json
N="https://www.nps.gov/"
def T(q,opts,ans,why): return [q,opts,ans,why]
L={}
L['alag']={'story':"""The Alagnak starts at Kukaklek Lake in Katmai's backcountry and winds west across open tundra toward Bristol Bay. In 1980, its upper miles, along with the Nonvianuk River that feeds it, became a protected Wild River: no dams, no diversions, just water doing what it has always done.

What the river carries matters most. All five kinds of Pacific salmon run up the Alagnak, sockeye, king, silver, pink and chum, and those runs feed brown bears, eagles, people, and Bristol Bay, one of the richest salmon fisheries on Earth. In the early 1900s two canneries stood near the river's mouth, joined by a narrow-gauge railroad, and cannery work drew people from around the world.

People were here long before the canneries. Archaeologists have found sites from the Paleoarctic tradition, roughly 9,000 to 7,000 years old, and in 2004 they excavated Alagnak Village. Today Yup'ik, Sugpiaq Alutiiq and Dena'ina families from Levelock, Igiugig, Naknek and other villages still fish, hunt, pick berries and gather firewood along its banks. Much of the riverside land is Native corporation land or private allotments, so most cabins you pass are not park land.""",
'trivia':[T("Which lake does the Alagnak River flow out of?",["Kukaklek Lake","Lake Clark","Naknek Lake","Iliamna Lake"],0,"The Alagnak begins as the outflow of Kukaklek Lake in Katmai National Preserve."),
T("How many species of Pacific salmon run in the Alagnak?",["Two","Three","Four","All five"],3,"Sockeye, king, silver, pink and chum all use the river."),
T("What connected the two early-1900s canneries near the river's mouth?",["A plank road","A narrow-gauge railroad","A ferry line","A cable tram"],1,"A narrow-gauge railroad linked the two canneries.")],
'refs':[["NPS · History & culture",N+"alag/learn/historyculture/index.htm"],["NPS · Accessibility guide",N+"alag/planyourvisit/accessibility.htm"]]}

L['anch']={'story':"""Alaska's public lands are huge and split among many agencies: the Park Service, the Fish and Wildlife Service, the Forest Service, the Bureau of Land Management and the state. The Alaska Public Lands Information Centers exist so a traveler can learn about all of them in one stop, whichever agency manages the place they want to see.

There are four centers: in Anchorage, Fairbanks, Ketchikan and Tok. Each one works as a gateway. In Fairbanks the center sits inside the Morris Thompson Cultural and Visitors Center. In Anchorage it is downtown on West 4th Avenue. Rangers help with trip planning, run programs for all ages, and keep an events calendar for all four towns.

Think of it as the trailhead for the rest of this Alaska section. The parks that follow, from Kenai Fjords to Gates of the Arctic, are mostly roadless, so the planning you do here, about weather, access by small plane or boat, and bear safety, is often the difference between a good trip and a hard one.""",
'trivia':[T("How many Alaska Public Lands Information Centers are there?",["One","Two","Four","Ten"],2,"Anchorage, Fairbanks, Ketchikan and Tok."),
T("Which of these towns does NOT have a center?",["Tok","Ketchikan","Juneau","Fairbanks"],2,"The four are Anchorage, Fairbanks, Ketchikan and Tok."),
T("In Fairbanks, the center is inside which building?",["The Morris Thompson Cultural and Visitors Center","The University museum","The old train depot","City Hall"],0,"It shares the Morris Thompson Cultural and Visitors Center.")],
'refs':[["NPS · Alaska Public Lands",N+"anch/index.htm"]]}

L['aleu']={'story':"""Six months after Pearl Harbor, the war came to Alaska. From June 3 to 7, 1942, Japanese aircraft bombed Dutch Harbor on Unalaska Island, and Japanese forces landed on Kiska and on Attu, the westernmost island of the Aleutian chain. At its height, Kiska held about 6,800 Japanese personnel.

On May 11, 1943, about 12,500 American soldiers came ashore on Attu, expecting a fight of a few days. It lasted more than two weeks in fog, snow and mud. It ended on May 29 with a last desperate Japanese charge; only 28 or 29 Japanese soldiers survived. More than 500 Americans died. Attu was the only land battle of World War II fought in North America. When American and Canadian troops landed on Kiska that August, they found the island empty: the Japanese had slipped away under cover of fog weeks earlier.

The Unangax̂ people, who have lived in the Aleutians for about 4,000 years, paid a heavy price. Attu's villagers were taken to Japan as prisoners. Other Unangax̂ were removed by the U.S. government to crowded camps in Southeast Alaska, called duration villages, and some home villages, Biorka, Kashega and Makushin, never came back. The community later fought for, and won, restitution from the government. The national historic area, at Unalaska, tells both stories.""",
'trivia':[T("Which Aleutian island saw the only WWII land battle in North America?",["Kiska","Attu","Adak","Unalaska"],1,"U.S. troops retook Attu in May 1943."),
T("What did U.S. and Canadian troops find when they landed on Kiska in August 1943?",["A fortified army","An empty island","A Japanese hospital ship","A downed bomber crew"],1,"The Japanese garrison had secretly evacuated weeks earlier."),
T("What were the camps called where Unangax̂ people were relocated during the war?",["Duration villages","Liberty camps","Shelter towns","Relief stations"],0,"Some home villages never reopened afterward.")],
'refs':[["NPS · History & culture",N+"aleu/learn/historyculture/index.htm"],["NPS · Battle of Attu",N+"articles/000/battle-of-attu.htm"]]}

L['ania']={'story':"""About 3,500 years ago a mountain on the Alaska Peninsula, some 7,000 feet tall, blew apart and collapsed into itself. What's left is Aniakchak caldera: a bowl about six miles wide and roughly 2,000 feet deep. Inside it sits Surprise Lake, fed partly by warm springs, which drains through a gash in the caldera wall as the Aniakchak River and runs to the Pacific.

The eruption seems to have left a dead zone. The oldest human sites found nearby date to about 2,000 years ago, some 1,500 years after the blast, and archaeologists think the land couldn't support people for generations. By about 1,200 years ago, though, the population had grown dramatically. Alutiiq people, descendants of those early families, keep subsistence traditions here today. The volcano isn't finished: in 1931 it erupted again, building Vent Mountain inside the caldera and dropping ash on villages miles away.

Aniakchak was barely known to outsiders until the 1920s. It's still among the least-visited places in the whole park system, with some years logging about 100 recorded visits. Most people who make it fly in on floatplanes and land on Surprise Lake, when the fog allows.""",
'trivia':[T("About how wide is the Aniakchak caldera?",["Half a mile","Two miles","Six miles","Twenty miles"],2,"It's about six miles across and around 2,000 feet deep."),
T("What is the lake inside the caldera called?",["Crater Lake","Surprise Lake","Hidden Lake","Mirror Lake"],1,"Surprise Lake is the source of the Aniakchak River."),
T("When did Aniakchak last erupt?",["1812","1931","1980","2008"],1,"The 1931 eruption built Vent Mountain inside the caldera.")],
'refs':[["NPS · History & culture",N+"ania/learn/historyculture/index.htm"],["NPS · Aniakchak caldera",N+"places/aniakchak-caldera.htm"]]}

L['bela']={'story':"""During the last Ice Age so much water was locked in glaciers that the sea dropped about 300 feet, and the floor of the Bering and Chukchi Seas became dry land. This land bridge, called Beringia, linked Asia and North America. Mammoths, mastodons and steppe bison grazed across it, and more than 10,000 years ago people followed the herds into the Americas.

Bering Land Bridge National Preserve protects a small remaining piece of that world on the Seward Peninsula: about 2.7 million acres of tundra, lava fields, lakes and coast. Scientists study sites like Serpentine Hot Springs and Cape Espenberg for clues about who crossed and how they lived. The big Ice Age animals are gone, but reindeer, muskox, caribou and moose live here now.

So do people. Families from Seward Peninsula villages still hunt seals, fish, carve ivory and bone, and pick berries in spring, including the berries that go into akutaq, often called Eskimo ice cream.""",
'trivia':[T("What is the Ice Age land bridge between Asia and North America called?",["Laurentia","Beringia","Pangaea","Cascadia"],1,"Beringia was exposed when sea levels fell."),
T("Which of these Ice Age animals roamed the land bridge?",["Saber-tooth salmon","Woolly mammoth","Moa","Dodo"],1,"Mammoths, mastodons and steppe bison lived on Beringia."),
T("Which hot springs is a research site inside the preserve?",["Chena","Serpentine","Manley","Tenakee"],1,"Serpentine Hot Springs is one of the preserve's key sites.")],
'refs':[["NPS · History & culture",N+"bela/learn/historyculture/index.htm"]]}

L['cakr']={'story':"""Cape Krusenstern is a beach that keeps a calendar. Wind and currents have piled up 114 ridges of gravel along the Chukchi Sea, each one a former shoreline, and the oldest lie farthest inland. In the 1950s archaeologist Louis Giddings walked these ridges and found houses, caches and camps spanning about 5,000 years, laid down in order like pages in a book.

Some of the ridges hold house pits from the Old Whaling culture, showing that people hunted whales along this coast around 1800 BCE. The ancestors of today's Iñupiat used this shore for centuries, and Iñupiat families from Kotzebue and Noatak still keep summer subsistence camps here, a tradition the Park Service describes as about 200 generations long.

Each summer, Sisualik on this coast hosted a great trade fair, called Qatŋut, for about two weeks in late July. Around 2,000 people came, some from as far as Siberia, to trade, dance, visit and compete in games. The gathering still happens, every two years in Kotzebue, across the sound.""",
'trivia':[T("How many beach ridges does Cape Krusenstern have?",["12","48","114","300"],2,"The 114 ridges record about 5,000 years of human use."),
T("Who excavated the beach ridges in the 1950s?",["Robert Griggs","Louis Giddings","Bob Marshall","John Muir"],1,"J. Louis Giddings was a leading Arctic archaeologist."),
T("What was the summer trade fair at Sisualik called?",["Qatŋut","Potlatch","Nalukataq","Rendezvous"],0,"About 2,000 people gathered, some from Siberia.")],
'refs':[["NPS · History & culture",N+"cakr/learn/historyculture/index.htm"]]}

L['dena']={'story':"""People have lived on these lands for perhaps 12,000 years. The Koyukon Athabascan name for the great mountain is Denali, often translated as "the high one." Gold prospectors nicknamed it McKinley in 1896, after the presidential candidate. When Congress protected the area in 1917, it became Mount McKinley National Park. Naturalist Charles Sheldon had pushed for it, largely to save the wildlife from market hunters.

On June 7, 1913, four men reached the 20,310-foot summit for the first time: Harry Karstens, Archdeacon Hudson Stuck, Robert Tatum and Walter Harper. Harper, the son of a Koyukon Athabascan mother, was the first to set foot on top. Two young Gwich'in men, John Fredson and Esaias George, supported the climb from base camp. Karstens later became the park's first superintendent.

The park grew to about 6 million acres in 1980 and was renamed Denali National Park and Preserve. The mountain's federal name has changed too: officially Denali in 2015, then back to Mount McKinley in 2025, though the park keeps the name Denali. Sled dogs have patrolled the park in winter for about a century, and Denali is still the only national park with its own working kennel.""",
'trivia':[T("Who was the first person to stand on the summit, in 1913?",["Hudson Stuck","Harry Karstens","Walter Harper","Robert Tatum"],2,"Walter Harper, an Alaska Native, reached the top first."),
T("When was the park first established?",["1872","1917","1959","1980"],1,"Mount McKinley National Park was created in 1917."),
T("What still patrols the park's wilderness in winter?",["Snowcats","Sled dogs","Drones","Reindeer teams"],1,"The park runs the only working sled dog kennel in a national park.")],
'refs':[["NPS · History & culture",N+"dena/learn/historyculture/index.htm"],["NPS · 1913 climb",N+"dena/learn/historyculture/1913ex.htm"]]}

L['gaar']={'story':"""There are no roads, no trails and no campgrounds in Gates of the Arctic. It lies entirely north of the Arctic Circle in the Brooks Range, and it's regularly among the least-visited national parks in the country. Most people arrive by floatplane.

The name comes from Bob Marshall, a young Forest Service forester who came north in 1929 looking for what he called "blank spaces on maps." Following the North Fork of the Koyukuk River, he passed between two peaks, Frigid Crags and Boreal Mountain, and called them the Gates of the Arctic. Walking through, he wrote, felt like leaving the world of man behind. He spent a year in the mining town of Wiseman and wrote a book about it, and his writing helped inspire the people who later fought to protect this range.

But the land was never empty. People have lived in the Brooks Range for more than 13,000 years, and the park holds thousands of archaeological sites. Families traditionally moved among seasonal camps; year-round villages are recent, from the 1900s. Today eleven resident-zone communities, including the Nunamiut village of Anaktuvuk Pass, still depend on these lands.""",
'trivia':[T("Who named the Gates of the Arctic?",["John Muir","Bob Marshall","Jack London","Theodore Roosevelt"],1,"Forester Bob Marshall named the peaks around 1929."),
T("Which two peaks form the 'gates'?",["Denali and Foraker","Frigid Crags and Boreal Mountain","Doonerak and Arrigetch","Igikpak and Kaiyuh"],1,"They flank the North Fork of the Koyukuk River."),
T("How many maintained trails are in the park?",["None","Five","Fifty","Over 200"],0,"Visitors navigate trackless country.")],
'refs':[["NPS · History & culture",N+"gaar/learn/historyculture/index.htm"],["NPS · What is Gates of the Arctic?",N+"gaar/learn/what-is-gates-of-the-arctic.htm"]]}

L['glba']={'story':"""When Captain George Vancouver sailed past in 1794, Glacier Bay barely existed. His chart showed a wall of ice, a single great glacier filling the valley. When John Muir paddled in by canoe about 85 years later, the ice had pulled back many miles, retreating in places as fast as a mile a year and leaving a newborn bay behind it.

The Huna Tlingit had lived here for countless generations before either of them, and their oral history remembers the ice advancing and driving them from their homeland. In 1916 a plant ecologist from Minnesota, William S. Cooper, arrived to study how life returns to bare rock after a glacier leaves. He came back for decades, and his reports to the Ecological Society of America led to protection: Glacier Bay became a national monument on February 26, 1925.

In 1980, the Alaska National Interest Lands Conservation Act made it Glacier Bay National Park and Preserve. The ice is still moving, and so is the story: today the park is a place to watch, in real time, how forest grows back where glaciers once stood.""",
'trivia':[T("What did Vancouver's 1794 chart show where the bay is now?",["Open water","One great glacier","A Tlingit village","A volcano"],1,"The bay was almost entirely ice."),
T("Which scientist's studies led to Glacier Bay's protection?",["William S. Cooper","Robert Griggs","Louis Giddings","Charles Sheldon"],0,"Cooper studied how plants recolonize land after glaciers."),
T("When did Glacier Bay become a national monument?",["1794","1879","1925","1980"],2,"February 26, 1925; it became a national park in 1980.")],
'refs':[["NPS · History & culture",N+"glba/learn/historyculture/index.htm"]]}

L['inup']={'story':"""At the top of Alaska, on the Arctic Ocean, sits Utqiaġvik, a town known for decades as Barrow. In 2016 residents voted, by just six votes, to restore its Iñupiaq name. The Iñupiat Heritage Center there, dedicated in February 1999, tells the story of the people who have thrived for thousands of years in one of Earth's harshest climates.

At the heart of that story is the bowhead whale, agviq in Iñupiaq. Each spring crews wait at open leads in the sea ice, as they have for generations, and a successful hunt feeds whole communities. In the 1800s, New England whalers sailed this far north too, after bowhead baleen and blubber. Many Iñupiat worked on those ships, hunted to feed the crews, made their warm fur clothing, and sheltered whalers when their ships wrecked on this coast.

The center is an affiliated area of the National Park Service, owned and run by the North Slope Borough. It's linked by law to New Bedford Whaling National Historical Park in Massachusetts, so the two places tell the American whaling story from both ends. Inside are traditional fur parkas and boots, masks, an exhibit on life at whale camp, and a room where elders and artists teach traditional crafts.""",
'trivia':[T("What is the Iñupiaq word for the bowhead whale?",["Agviq","Qayaq","Umiak","Nanuq"],0,"The bowhead is central to Iñupiat life."),
T("What was Utqiaġvik called before 2016?",["Nome","Barrow","Kotzebue","Prudhoe"],1,"Voters restored the traditional name in 2016."),
T("Which national park in Massachusetts is the center linked to?",["Lowell","Minute Man","New Bedford Whaling","Cape Cod"],2,"Both tell the story of American commercial whaling.")],
'refs':[["NPS · Iñupiat Heritage Center",N+"inup/index.htm"],["NPS · About the center",N+"inup/aboutthecenter.htm"]]}

L['katm']={'story':"""For several days in early June 1912, earthquakes shook the Alaska Peninsula. People in Katmai Village fled. Then, on June 6, a brand-new volcano, Novarupta, exploded. For about 60 hours ash and pumice darkened the sky. It was the largest eruption of the 20th century, putting out roughly 30 times as much magma as Mount St. Helens did in 1980. Six miles away, the top of Mount Katmai collapsed into a deep crater as the magma beneath it drained out. Katmai Village vanished under several feet of ash.

In 1916 botanist Robert Griggs, leading a National Geographic expedition, crossed Katmai Pass and saw a valley filled with thousands of steaming vents. He named it the Valley of Ten Thousand Smokes and called it one of the great wonders of the world. His reports led President Wilson to create Katmai National Monument in 1918. For decades everyone believed Mount Katmai itself had erupted. Not until the 1950s and 60s did geologists prove the real vent was Novarupta.

The smokes have mostly faded now. Katmai today is famous for brown bears fishing for salmon at Brooks Falls, but people have used the Brooks River for nearly 5,000 years, and humans have lived in Katmai for more than 9,000.""",
'trivia':[T("Which volcano actually erupted in 1912?",["Mount Katmai","Novarupta","Mount Redoubt","Mount Augustine"],1,"Mount Katmai collapsed, but the magma came out at Novarupta."),
T("Who named the Valley of Ten Thousand Smokes?",["Robert Griggs","John Muir","Harry Karstens","Bob Marshall"],0,"Griggs reached it in 1916."),
T("About how much more magma did Novarupta erupt than Mount St. Helens in 1980?",["Twice as much","5 times","30 times","1,000 times"],2,"Around 30 times as much.")],
'refs':[["NPS · History & culture",N+"katm/learn/historyculture/index.htm"],["NPS · Robert Griggs",N+"katm/blogs/Robert-Griggs-Katmai-s-First-Champion.htm"],["NPS · The Great Eruption of 1912",N+"articles/aps-v11-i1-c2.htm"]]}

L['kefj']={'story':"""Kenai Fjords is crowned by the Harding Icefield, about 700 square miles of ice hiding a buried mountain range. More than 30 glaciers pour off it. Some end in the sea, some in lakes, and one, Exit Glacier, ends on land near the road from Seward, which makes it the easiest glacier in the park to reach. A strenuous trail climbs about 4 miles beside it to an overlook of the icefield.

This coast is sinking. The Pacific plate grinds under Alaska here and drags the Kenai Mountains down, which is why the valleys are drowned fjords. On Good Friday 1964, the great Alaska earthquake dropped parts of the shoreline up to six feet in a few minutes, flooding forests at the water's edge.

People have lived and worked along these fjords for thousands of years, including Sugpiaq families with camps along the coast. Later came hunters, fishermen, fox farmers, and gold miners in the Nuka Bay district in the 1920s. The park was created in 1980 to protect the icefield, its glaciers, and the coast they carve.""",
'trivia':[T("About how big is the Harding Icefield?",["7 square miles","70 square miles","700 square miles","7,000 square miles"],2,"It covers about 700 square miles of the Kenai Mountains."),
T("Which glacier can you reach by road?",["Aialik","Bear","Exit","Holgate"],2,"Exit Glacier is near Seward."),
T("What did the 1964 earthquake do to this coast?",["Raised it 20 feet","Dropped it up to 6 feet","Created a new island","Nothing"],1,"The shoreline sank in minutes.")],
'refs':[["NPS · History & culture",N+"kefj/learn/historyculture/index.htm"],["NPS · Harding Icefield",N+"kefj/learn/nature/the-harding-icefield.htm"]]}

L['klgo']={'story':"""In 1897 word reached Seattle: there was gold in the Klondike. Within months tens of thousands of stampeders, from 33 countries, poured off ships at Skagway and Dyea, Alaska. Their destination was Dawson City in Canada's Yukon, hundreds of miles away over the coast mountains.

Canadian authorities wouldn't let them across the border without a year's worth of supplies. With clothes and gear added, it came to about a ton per person, the famous ton of goods. From Dyea, the Chilkoot Trail ran 33 miles to Lake Bennett. Carrying 50 to 80 pounds at a time, some stampeders walked nearly 1,000 miles shuttling their loads. In winter the last climb to the pass was the Golden Stairs, steps cut into the snow where people climbed in a single file. Tlingit packers, who had controlled this route long before the rush, hauled loads for pay. At the lakes, stampeders built boats and floated some 560 miles down the Yukon to Dawson.

Klondike Gold Rush National Historical Park was created in 1976. Today the Chilkoot Trail is shared with Parks Canada, and over 15,000 people a year hike, backpack or run it, past hundreds of artifacts the stampeders left behind.""",
'trivia':[T("How much gear did Canada require each stampeder to bring?",["A week's food","About a ton","A single backpack","100 pounds"],1,"A year's supplies came to about a ton."),
T("How long is the Chilkoot Trail?",["8 miles","33 miles","120 miles","560 miles"],1,"From Dyea, Alaska to Lake Bennett, British Columbia."),
T("What was the steep final winter climb to the pass called?",["The Golden Stairs","The Devil's Ladder","Heartbreak Hill","The Long Pull"],0,"Steps cut into the snow led to the summit.")],
'refs':[["NPS · History & culture",N+"klgo/learn/historyculture/index.htm"],["NPS · The historic Chilkoot Trail",N+"klgo/learn/historyculture/historic-chilkoot-trail.htm"]]}

L['kova']={'story':"""Thirty-five miles above the Arctic Circle lies something you don't expect: sand dunes. The Great Kobuk Sand Dunes cover about 25 square miles, with crests around 100 feet high, and the Park Service calls them the largest active dunes in the Arctic. On a summer day the sand can reach 100°F. The dunes are leftovers of the Ice Age: glaciers ground rock into fine sand, and wind blew it into this ice-free valley.

Every spring and fall, hundreds of thousands of caribou of the Western Arctic Herd cross the Kobuk River. At Onion Portage, a river crossing called Paatitaaq, Iñupiat hunters have met the herd for thousands of years; the Park Service puts the tradition at around 8,000 to 10,000 years. The tools changed, from qayaqs and spears to motorboats and rifles, but the meeting at the river continues.

Archaeologist Louis Giddings dug at Onion Portage in the 1960s and found layer upon layer of camps, one of the longest records of human life in the Arctic. In 1898 the Kobuk had its own short gold rush, which didn't pan out. The park is among the least visited in the country: only a few thousand people reach it in a year.""",
'trivia':[T("How hot can the Kobuk sand dunes get in summer?",["About 40°F","About 70°F","About 100°F","About 140°F"],2,"Despite the Arctic location, the sand can reach about 100°F."),
T("What animals cross the Kobuk River at Onion Portage?",["Bison","Caribou","Muskox","Elk"],1,"The Western Arctic caribou herd crosses there."),
T("Where did the dunes' sand come from?",["A dried-up sea","Glaciers grinding rock","Volcanic ash","Desert winds from Asia"],1,"Glaciers produced it; wind carried it into the valley.")],
'refs':[["NPS · History & culture",N+"kova/learn/historyculture/index.htm"],["NPS · Great Kobuk Sand Dunes",N+"kova/learn/nature/great-kobuk-sand-dunes.htm"]]}

L['lacl']={'story':"""The Dena'ina people have lived around Lake Clark for thousands of years. They call it Qizhjeh Vena, which the Park Service translates as "a place where people gathered lake." The park holds historic cabins, ancestral trails and village sites, and a park anthropologist works with local people to record Dena'ina place names before they're lost. Russian explorers and missionaries came in the 1700s, followed by prospectors, trappers and traders.

The park's most famous cabin belonged to Richard "Dick" Proenneke. He first visited Upper Twin Lake in 1962. In the late 1960s, in his early fifties, he came back to stay. He built a log cabin beside the lake using only hand tools, many he made himself, and he lived there for some 30 years with no electricity, running water or phone. He filmed his work and kept detailed journals. A friend turned them into the book One Man's Wilderness, and his footage became the film Alone in the Wilderness.

In 1978 the land around his cabin became part of Lake Clark National Monument, and in 1980 a national park and preserve. Proenneke left the cabin to the Park Service, and today rangers lead summer tours there for visitors who fly in on floatplanes.""",
'trivia':[T("What did Dick Proenneke use to build his cabin?",["A chainsaw","Only hand tools","A prefab kit","Logs flown in from Anchorage"],1,"Many of the tools he made himself."),
T("About how long did Proenneke live at Twin Lakes?",["One summer","5 years","30 years","60 years"],2,"He lived there about three decades."),
T("Which people have lived around Lake Clark for thousands of years?",["Tlingit","Dena'ina","Unangax̂","Haida"],1,"The Dena'ina are Athabascan people.")],
'refs':[["NPS · History & culture",N+"lacl/learn/historyculture/index.htm"],["NPS · Proenneke's cabin",N+"lacl/learn/historyculture/proennekes-cabin.htm"]]}

L['noat']={'story':"""The Noatak River flows more than 400 miles from the Brooks Range to the Chukchi Sea, and almost all of it is wild. Congress protected it as what the Park Service calls the largest unaltered river basin in the United States. Parts of the valley stayed free of ice during the Ice Age, a corridor where plants, animals and people moving out of Beringia could live.

People have been here a long time. A five-year Park Service survey of the Noatak's major tributaries found evidence of people living in the area for well over 11,000 years. The Iñupiat of the upper Noatak were traditionally known as the Nuataaġmiut, and the Noatak's caribou, fish and berries still sustain families in Noatak village and Kotzebue.

There are no roads or trails here, and most visitors are river travelers, dropped by floatplane for a long float through tundra and mountains. Even in August, snow can dust the peaks above camp.""",
'trivia':[T("What were the Iñupiat of the upper Noatak traditionally called?",["Nunamiut","Nuataaġmiut","Kobukmiut","Malimiut"],1,"Nuataaġmiut means people of the Noatak."),
T("For how long have people lived along the Noatak, according to NPS surveys?",["About 500 years","About 2,000 years","Well over 11,000 years","A million years"],2,"A five-year survey of the tributaries found this."),
T("Which sea does the Noatak River empty into?",["Bering Sea","Beaufort Sea","Chukchi Sea","Gulf of Alaska"],2,"It reaches the Chukchi Sea near Kotzebue.")],
'refs':[["NPS · History & culture",N+"noat/learn/historyculture/index.htm"]]}

L['sitk']={'story':"""In 1799 Alexander Baranov of the Russian-American Company built a trading post near Sitka on land the Tlingit had agreed to share. In 1802 the Tlingit destroyed it. Baranov returned in the fall of 1804 with the warship Neva and a force of Russians and Aleut hunters. The Kiks.ádi clan had built a wooden fort, Shis'kí Noow, at the mouth of the Indian River, and their war leader K'alyaan led its defense. They drove back the first assault and wounded Baranov.

After about a week of siege, and with their gunpowder nearly gone, the Kiks.ádi slipped away at night and walked across the island in what they remember as the Survival March. Baranov built New Archangel, which became the capital of Russian America. Sitka was where the U.S. flag went up when Alaska was transferred in 1867. Historians still call 1804 the last major battle between Alaska Natives and Europeans. The Russians held the town, but they never conquered the Tlingit.

The park was first set aside in 1890 and became a national monument in 1910, making it Alaska's oldest federally designated park. Its forest trail is lined with totem poles, including the K'alyaan Pole, raised to honor those who died. The park also includes the Russian Bishop's House, one of the last Russian colonial buildings in North America.""",
'trivia':[T("Who led the Tlingit defense in 1804?",["Baranov","K'alyaan","Lisyansky","Shakes"],1,"K'alyaan was the Kiks.ádi war leader."),
T("What did the Russians name their settlement at Sitka?",["New Archangel","Fort Ross","Kodiak","St. Paul"],0,"New Archangel became the capital of Russian America."),
T("What year did the Sitka site become a national monument?",["1867","1890","1910","1972"],2,"It's the oldest federally designated park in Alaska.")],
'refs':[["NPS · History & culture",N+"sitk/learn/historyculture/index.htm"],["NPS · The Battle of 1804",N+"sitk/learn/historyculture/battle1804.htm"],["NPS · Park history",N+"sitk/learn/historyculture/park-history.htm"]]}

L['wrst']={'story':"""Wrangell–St. Elias is the largest national park in the United States: 13.2 million acres, about the size of six Yellowstones. It holds some of the continent's highest peaks and huge glaciers. The Ahtna, Upper Tanana, Eyak and Tlingit peoples have ties to this land, and people here used local copper long before outsiders came.

In 1900 prospectors spotted green ore high in the Wrangell Mountains, some of it close to 78 percent copper. A group of investors known as the Alaska Syndicate built a 196-mile railroad from Cordova to reach it. The first train of ore rolled out of Kennecott in April 1911, carrying about $250,000 worth of copper. By the time the mines closed in 1938, they had produced about $200 million worth. At its peak about 500 to 600 men worked three 8-hour shifts, and the mill town had a school, a hospital and a recreation hall. Christmas Day was one of only two days a year the mill shut down.

The last train left on November 10, 1938, and Kennecott became a ghost town. The red mill buildings still stand on the mountainside. The Park Service bought the site in 1998 and is stabilizing it, and the old railbed is now the McCarthy Road into the park.""",
'trivia':[T("How big is Wrangell–St. Elias?",["1 million acres","5 million acres","13.2 million acres","50 million acres"],2,"It's the largest U.S. national park."),
T("What metal was mined at Kennecott?",["Gold","Silver","Copper","Coal"],2,"About $200 million worth of copper by 1938."),
T("How long was the railroad from Cordova to Kennecott?",["26 miles","196 miles","600 miles","1,000 miles"],1,"Its railbed is now the McCarthy Road.")],
'refs':[["NPS · History & culture",N+"wrst/learn/historyculture/index.htm"],["NPS · Kennecott Mines",N+"places/kennecott-mines.htm"],["NPS · History of the area",N+"wrst/learn/historyculture/human-history.htm"]]}

L['yuch']={'story':"""The Yukon and Charley Rivers country, along the Canada border east of Fairbanks, is one of the quieter corners of the park system. But it has seen a lot of people pass through. A stone spear point found near Slaven's Roadhouse on the Yukon is about 4,000 years old. Han Gwich'in Athabascan people were living along the river when the gold rush began.

After the Klondike strike, the Yukon became a highway. Steamboats, miners, geologists, soldiers, trappers and homesteaders came downriver, and roadhouses sprang up for travelers. Slaven's Roadhouse, built for miners on Coal Creek, still stands and now serves as a public-use cabin for river travelers. Miners left cabins and gear behind, including a blacksmith shop on Fourth of July Creek and the cabin of a man remembered as Christopher "Phonograph" Nelson at the foot of Nation Bluff.

Some of the history is still within living memory. In 2009, archaeologists excavated the childhood home of Isaac Juneby at Snare Creek while he described growing up there. Today the preserve covers the whole Charley River basin, protected from its source to the Yukon.""",
'trivia':[T("How old is the stone point found near Slaven's Roadhouse?",["About 400 years","About 4,000 years","About 40,000 years","About 400,000 years"],1,"It came from test excavations at the roadhouse."),
T("Which people lived along this part of the Yukon before the gold rush?",["Han Gwich'in","Tlingit","Yup'ik","Haida"],0,"Han Gwich'in Athabascans lived here."),
T("What is Slaven's Roadhouse used for today?",["A gold mine","A public-use cabin","A trading post","A ranger airport"],1,"River travelers can stay there.")],
'refs':[["NPS · History & culture",N+"yuch/learn/historyculture/index.htm"]]}



