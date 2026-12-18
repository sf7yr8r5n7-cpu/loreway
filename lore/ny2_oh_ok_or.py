N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['upde']={'story':"""The Upper Delaware Scenic and Recreational River protects 73 miles of the Delaware River along the New York–Pennsylvania border, protected in 1978. It's a favorite for canoeing, rafting and fishing, and in winter bald eagles gather along the river to fish in open water.

At Lackawaxen stands Roebling's Delaware Aqueduct, built in 1848 to carry the Delaware and Hudson Canal across the river. Designed by John Roebling, who later designed the Brooklyn Bridge, it's the oldest existing wire suspension bridge in the United States, and it now carries cars. Nearby is the home of western novelist Zane Grey, who lived and fished here in the early 1900s.

Most of the land along the river is privately owned, and the Park Service works with towns and landowners to protect it.""",
'trivia':[T("Who designed the Delaware Aqueduct?",["John Roebling","Gustave Eiffel","Thomas Edison","Alexander Hamilton"],0,"He later designed the Brooklyn Bridge."),
T("What did the aqueduct first carry across the river?",["A railroad","A canal","A highway","A pipeline"],1,"The Delaware and Hudson Canal."),
T("Which birds gather on the river in winter?",["Flamingos","Bald eagles","Penguins","Parrots"],1,"They fish in open water.")],'refs':R('upde')}
L['vama']={'story':"""Frederick W. Vanderbilt, a grandson of railroad tycoon Cornelius Vanderbilt, built this Beaux-Arts mansion on the Hudson River in Hyde Park, New York, finishing it in 1899. Designed by the famous firm McKim, Mead and White, it's a showplace of the Gilded Age, when America's richest families built palaces filled with European art and furniture.

Yet for the Vanderbilts it was only a spring and fall country home, used a few weeks a year. The estate had formal Italian gardens, farms, and a staff of dozens to run it.

After Vanderbilt died in 1938, his wife's niece, Margaret Van Alen, at the suggestion of neighbor Franklin Roosevelt, donated it to the nation. It became a national historic site in 1940.""",
'trivia':[T("What era is the Vanderbilt Mansion a showplace of?",["Colonial","Gilded Age","Roaring Twenties","Civil War"],1,"It was finished in 1899."),
T("How often did the Vanderbilts use it?",["Year-round","A few weeks a year","Never","Only summers"],1,"It was a country home."),
T("Which neighbor suggested donating it?",["Franklin Roosevelt","Thomas Edison","John Muir","Eleanor Roosevelt"],0,"It became a site in 1940.")],'refs':R('vama')}
L['wori']={'story':"""On July 19 and 20, 1848, about 300 people crowded into the Wesleyan Chapel in Seneca Falls, New York, for the first women's rights convention in the United States. It was organized by Elizabeth Cady Stanton, Lucretia Mott and three other women, who had drafted a Declaration of Sentiments around a table in the M'Clintock House nearby.

Modeled on the Declaration of Independence, it stated that "all men and women are created equal" and listed the wrongs done to women, who couldn't vote, own property once married, or attend most colleges. The call for the right to vote was the most controversial; Frederick Douglass spoke strongly in favor. In the end, 100 people signed it: 68 women and 32 men.

It took 72 more years for women to win the vote nationally. Women's Rights National Historical Park, created in 1980, includes the chapel, Stanton's home, and the M'Clintock House.""",
'trivia':[T("Where was the first women's rights convention held?",["Boston","Seneca Falls","Philadelphia","New York City"],1,"In July 1848."),
T("What document did the convention adopt?",["Bill of Rights","Declaration of Sentiments","Emancipation Proclamation","Constitution"],1,"It said men and women are created equal."),
T("Which abolitionist spoke for women's voting rights there?",["Frederick Douglass","John Brown","William Lloyd Garrison","Harriet Tubman"],0,"He supported the call for the vote.")],'refs':R('wori')}
L['chyo']={'story':"""Charles Young was born into slavery in Kentucky in 1864. In 1889 he became the third African American to graduate from West Point, facing years of isolation there. He served with the Buffalo Soldiers, the Black cavalry regiments of the West.

In 1903, Young led Buffalo Soldiers to Sequoia and General Grant national parks, where he became the first Black superintendent of a national park. In one summer his troops built more road into Giant Forest than had been built in the previous three years. He later served as a military attaché in Haiti and Liberia, and became the first Black colonel in the U.S. Army.

When World War I came, the Army forced him into retirement on medical grounds, likely to keep him from commanding white officers. To prove his fitness, he rode a horse about 500 miles from Ohio to Washington. His home, Youngsholm, in Wilberforce, Ohio, became a national monument in 2013.""",
'trivia':[T("Which national park did Young lead as superintendent?",["Yellowstone","Sequoia","Yosemite","Glacier"],1,"He was the first Black superintendent."),
T("How did Young prove his fitness in 1918?",["Ran a marathon","Rode a horse about 500 miles","Climbed a mountain","Swam a river"],1,"From Ohio to Washington."),
T("What rank did Young become the first Black officer to hold?",["General","Colonel","Admiral","Major"],1,"In the U.S. Army.")],'refs':R('chyo')}
L['cuva']={'story':"""Cuyahoga Valley National Park follows the Cuyahoga River between Cleveland and Akron, Ohio, protecting forests, waterfalls, farms and wetlands in the middle of a busy region. It became a national recreation area in 1974 and a national park in 2000.

The river is famous for catching fire. Oil and industrial waste on the water in Cleveland burned many times, and a fire on June 22, 1969, drew national attention. Along with other disasters, it helped lead to the creation of the Environmental Protection Agency and the Clean Water Act. Today the river is much cleaner, and beavers, bald eagles and herons have returned.

The Towpath Trail follows the old Ohio and Erie Canal, which opened in the 1820s and 30s and helped make Ohio a booming state. Visitors can bike the towpath and ride back on the Cuyahoga Valley Scenic Railroad, or visit Brandywine Falls.""",
'trivia':[T("What famously happened on the Cuyahoga River in 1969?",["It froze","It caught fire","It flooded Cleveland","It dried up"],1,"Oil and waste burned on the water."),
T("Which law did the river fire help lead to?",["Clean Water Act","Homestead Act","Wilderness Act","Antiquities Act"],0,"And the EPA."),
T("Which old canal does the Towpath Trail follow?",["Erie Canal","Ohio and Erie Canal","C&O Canal","Panama Canal"],1,"It opened in the 1820s and 30s.")],'refs':R('cuva')}
L['daav']={'story':"""Wilbur and Orville Wright ran a bicycle shop in Dayton, Ohio, and used the money and skills from it to build their flying machines. After their first flights at Kitty Hawk in 1903, they came home and kept working at Huffman Prairie, a cow pasture outside Dayton. In 1904 and 1905 they learned to turn, circle and stay up for longer, and their 1905 Wright Flyer III became the world's first practical airplane.

The Wrights' high school classmate Paul Laurence Dunbar became one of the first nationally famous African American poets. As young men, the Wrights printed a newspaper Dunbar edited, the Dayton Tattler. Dunbar's house is part of the park.

Dayton Aviation Heritage National Historical Park, created in 1992, includes the Wright Cycle Company building, Huffman Prairie, the Wright Flyer III at Carillon Park, and Hawthorn Hill, Orville's later home.""",
'trivia':[T("What business did the Wright brothers run?",["A car dealer","A bicycle shop","A newspaper only","A farm"],1,"In Dayton, Ohio."),
T("Where did the Wrights learn practical flying in 1904–05?",["Kitty Hawk","Huffman Prairie","Chicago","Paris"],1,"A cow pasture outside Dayton."),
T("Which poet was the Wrights' classmate?",["Paul Laurence Dunbar","Langston Hughes","Walt Whitman","Robert Frost"],0,"They printed his newspaper.")],'refs':R('daav')}
L['fila']={'story':"""The First Ladies National Historic Site in Canton, Ohio, honors the women who have served as first lady, and their influence on American history. It includes the Saxton House, the family home of Ida Saxton McKinley, wife of President William McKinley, where the couple lived for years.

Nearby is the National First Ladies' Library, founded in 1996 by Mary Regula, which collects books, papers and stories about first ladies, from Martha Washington's management of public receptions to Eleanor Roosevelt's work for human rights.

The site was created in 2000. Exhibits explore how first ladies have championed causes, hosted world leaders and shaped the role of the White House.""",
'trivia':[T("Whose family home is the Saxton House?",["Ida Saxton McKinley","Mary Todd Lincoln","Martha Washington","Eleanor Roosevelt"],0,"She married William McKinley."),
T("Which city is the site in?",["Columbus","Canton","Cleveland","Dayton"],1,"In northeast Ohio."),
T("What does the First Ladies' Library collect?",["Gowns only","Books and papers about first ladies","Cars","Paintings of presidents"],1,"It was founded in 1996.")],'refs':R('fila')}
L['hocu']={'story':"""About 2,000 years ago, people of the Hopewell culture in southern Ohio built huge earthworks: perfect circles, squares and octagons made of earthen walls, some enclosing dozens of acres, along with burial mounds. They weren't villages; they were ceremonial centers where people gathered from far away.

The Hopewell traded across much of the continent. In their mounds, archaeologists found obsidian from the Yellowstone area, shark teeth and shells from the Gulf of Mexico, mica from the Appalachians, and copper from the Great Lakes, crafted into beautiful objects. Some earthworks, like the octagon at Newark, line up with the rising and setting of the moon over its 18.6-year cycle.

Hopewell Culture National Historical Park protects several sites, including Mound City. In 2023, the Hopewell Ceremonial Earthworks were named a UNESCO World Heritage Site.""",
'trivia':[T("What shapes did the Hopewell build with earth?",["Circles, squares and octagons","Pyramids","Animal shapes only","Towers"],0,"Some enclose dozens of acres."),
T("What did some earthworks track?",["The 18.6-year lunar cycle","Volcanoes","Comets","Tides"],0,"The Newark octagon is aligned to the moon."),
T("Where did Hopewell obsidian come from?",["Local rivers","The Yellowstone area","Japan","Mexico City"],1,"Showing huge trade networks.")],'refs':R('hocu')}
L['jaga']={'story':"""James A. Garfield, a Civil War general and congressman, bought a farm in Mentor, Ohio, in 1876. During the 1880 presidential race, he ran a front porch campaign from it; supporters and reporters came by train, and he spoke to crowds from his porch. Reporters nicknamed the farm Lawnfield.

Garfield won and became the 20th president. On July 2, 1881, only four months into his term, he was shot at a Washington train station by Charles Guiteau, a disappointed office seeker. Doctors probing for the bullet with unwashed hands likely caused the infections that killed him on September 19.

His widow, Lucretia, added a library wing to the house in 1885 to hold his papers, creating what's considered the first presidential memorial library. The home became a national historic site in 1980.""",
'trivia':[T("What kind of campaign did Garfield run in 1880?",["Whistle-stop","Front porch","Radio","Door-to-door"],1,"Crowds came to his farm."),
T("What likely caused Garfield's death?",["The bullet alone","Infections from doctors' unwashed hands","Poison","Heart attack"],1,"He died September 19, 1881."),
T("What did Lucretia Garfield create in 1885?",["A hospital","The first presidential memorial library","A college","A statue"],1,"She added a library wing.")],'refs':R('jaga')}
L['pevi']={'story':"""On September 10, 1813, during the War of 1812, an American fleet under 28-year-old Commodore Oliver Hazard Perry met a British squadron on Lake Erie near Put-in-Bay, Ohio. Perry's flagship, the Lawrence, was battered until almost no one aboard could fight. Perry climbed into a rowboat and, under fire, rowed to another ship, the Niagara, and led it back into battle.

Within minutes, the British surrendered. Perry sent a famous message to General William Henry Harrison: "We have met the enemy and they are ours." The victory gave the U.S. control of Lake Erie and helped win back Detroit.

Perry's Victory and International Peace Memorial, a 352-foot granite column completed in 1915, honors the battle and the lasting peace among Britain, Canada and the United States since the war. An elevator takes visitors to the observation deck.""",
'trivia':[T("Which lake was the battle fought on?",["Lake Michigan","Lake Erie","Lake Ontario","Lake Superior"],1,"Near Put-in-Bay, Ohio."),
T("How did Perry reach the Niagara?",["Swam","Rowed in a small boat under fire","Flew","Walked"],1,"His flagship was battered."),
T("What famous message did Perry send?",["Don't give up the ship","We have met the enemy and they are ours","I have not yet begun to fight","Remember the Raisin"],1,"To William Henry Harrison.")],'refs':R('pevi')}
L['wiho']={'story':"""William Howard Taft was born in 1857 in this house in Cincinnati's Mount Auburn neighborhood, into a family devoted to public service. He became a lawyer and judge, governor of the Philippines, and Secretary of War before being elected the 27th president in 1908.

Taft never loved being president; his real dream was the Supreme Court. In 1921, President Harding appointed him Chief Justice, making Taft the only person ever to serve as both president and chief justice. He called it the happiest job of his life, and he pushed for the Supreme Court Building in Washington.

The house became a national historic site in 1969. Exhibits cover the whole Taft family, including his son, Senator Robert Taft.""",
'trivia':[T("What makes Taft unique?",["Only president who was also Chief Justice","Youngest president","First president from Ohio","Shortest term"],0,"He was appointed in 1921."),
T("Which city was Taft born in?",["Columbus","Cincinnati","Cleveland","Toledo"],1,"In the Mount Auburn neighborhood."),
T("Which number president was Taft?",["20th","27th","32nd","16th"],1,"Elected in 1908.")],'refs':R('wiho')}
L['chic']={'story':"""In southern Oklahoma, mineral springs bubble up near the town of Sulphur. In 1902, the Chickasaw and Choctaw nations sold the land around them to the federal government so the springs could be protected for everyone, and it became the Sulphur Springs Reservation. In 1906 it was renamed Platt National Park.

People came for the healing waters. In the 1930s, the Civilian Conservation Corps built stone pavilions, trails and bridges that still stand. In 1976, Platt was combined with the new Arbuckle Recreation Area to form Chickasaw National Recreation Area, one of the few times a national park lost that title.

Today visitors swim in Travertine Creek, boat on the Lake of the Arbuckles, and sample spring water at Bromide Hill.""",
'trivia':[T("Which two nations sold the land in 1902?",["Cherokee and Creek","Chickasaw and Choctaw","Osage and Kiowa","Comanche and Apache"],1,"To protect the springs."),
T("What was the park called from 1906 to 1976?",["Platt National Park","Sulphur National Park","Arbuckle Park","Spring Park"],0,"It lost its national park title."),
T("Who built the stone pavilions in the 1930s?",["Civilian Conservation Corps","Army","Railroad","Chickasaw Nation"],0,"They still stand.")],'refs':R('chic')}
L['okci']={'story':"""At 9:02 a.m. on April 19, 1995, a truck bomb exploded outside the Alfred P. Murrah Federal Building in downtown Oklahoma City. It killed 168 people, including 19 children, many of them in a daycare center inside, and injured hundreds more. It was the deadliest act of domestic terrorism in U.S. history. The bomber, Timothy McVeigh, was executed in 2001.

The Oklahoma City National Memorial opened on the site in 2000. Two bronze gates mark the moments before and after: 9:01, the last moment of peace, and 9:03, when healing began. Between them is a reflecting pool. On the lawn, 168 empty chairs, 19 of them smaller for the children, stand where the building was.

An American elm that survived the blast, now called the Survivor Tree, still grows on the site, and seeds from it have been planted around the country.""",
'trivia':[T("How many people died in the bombing?",["68","168","268","19"],1,"Including 19 children."),
T("What do the 9:01 and 9:03 gates represent?",["Opening hours","The moments before and after the bombing","Train times","Dates"],1,"Peace before, healing after."),
T("What is the Survivor Tree?",["An oak planted later","An elm that survived the blast","A statue","A painting"],1,"Its seeds are planted around the country.")],'refs':R('okci')}
L['waba']={'story':"""At dawn on November 27, 1868, in snow and bitter cold, Lieutenant Colonel George Armstrong Custer led the 7th Cavalry in an attack on a Cheyenne village along the Washita River in western Oklahoma. It was the village of Black Kettle, a peace chief who had survived the Sand Creek Massacre four years earlier and was still seeking peace.

Black Kettle and his wife, Medicine Woman Later, were killed trying to escape across the river. Dozens of Cheyenne were killed, including women and children, and the soldiers captured dozens more and killed hundreds of ponies. Custer withdrew when warriors from nearby villages began gathering.

The Army called it a victory; the Cheyenne remember it as a massacre. Washita Battlefield National Historic Site was created in 1996, and Cheyenne and Arapaho people help tell its story.""",
'trivia':[T("Whose village was attacked at the Washita?",["Black Kettle","Sitting Bull","Geronimo","Red Cloud"],0,"A peace chief who survived Sand Creek."),
T("Who led the attack?",["Custer","Chivington","Sheridan","Crook"],0,"With the 7th Cavalry."),
T("What season was the attack?",["Summer","Winter, in snow","Spring","Fall harvest"],1,"November 27, 1868.")],'refs':R('waba')}
L['crla']={'story':"""About 7,700 years ago, Mount Mazama, a tall volcano in southern Oregon, erupted with enormous force and collapsed into itself, leaving a huge bowl. Over centuries, rain and snow filled it. With no rivers flowing in or out, Crater Lake is one of the clearest lakes in the world, and at 1,943 feet, it's the deepest lake in the United States.

The Klamath people witnessed the eruption, and their oral tradition tells of a battle between Llao, spirit of the underworld, and Skell, spirit of the sky. In 1853, gold prospectors stumbled on the lake and called it Deep Blue Lake. A Kansas schoolboy named William Gladstone Steel read about it, visited in 1885, and campaigned for 17 years until it became a national park in 1902.

Wizard Island rises from the water, and a tree stump called the Old Man of the Lake has been floating upright in the lake since at least 1896.""",
'trivia':[T("How was Crater Lake formed?",["A meteor","A volcano collapsed and filled with water","A glacier","An earthquake"],1,"Mount Mazama erupted about 7,700 years ago."),
T("What record does Crater Lake hold?",["Largest lake","Deepest lake in the U.S.","Saltiest lake","Highest lake"],1,"It's 1,943 feet deep."),
T("What is the Old Man of the Lake?",["A statue","A floating tree stump","A ranger","A fish"],1,"It's floated upright since at least 1896.")],'refs':R('crla')}
L['fova']={'story':"""In 1825, the British Hudson's Bay Company built Fort Vancouver on the Columbia River, in what's now Vancouver, Washington. It became the headquarters of the company's fur trade across the Pacific Northwest. Under chief factor Dr. John McLoughlin, it was a busy village of Hawaiians, French Canadians, Métis, Native people, Scots and English, with farms, mills and shops.

When American settlers arrived on the Oregon Trail in the 1840s, often exhausted and hungry, McLoughlin helped them with food and supplies on credit, even though they threatened his company's control. After the 1846 treaty made the area American, the company left by 1860, and the U.S. Army set up Vancouver Barracks. A young Ulysses S. Grant was stationed here in 1852–53.

The Park Service rebuilt the fort's stockade and buildings. Nearby Pearson Field is one of the oldest operating airfields in the country; in 1937 a Soviet crew landed there after the first nonstop flight over the North Pole.""",
'trivia':[T("Which company built Fort Vancouver?",["American Fur Company","Hudson's Bay Company","North West Company","Wells Fargo"],1,"In 1825."),
T("Who was the fort's famous chief factor?",["John McLoughlin","Kit Carson","John Jacob Astor","Lewis"],0,"He helped American settlers."),
T("Which future president was stationed here?",["Lincoln","Ulysses S. Grant","Theodore Roosevelt","Eisenhower"],1,"In 1852–53.")],'refs':R('fova')}
L['joda']={'story':"""In central Oregon, layers of rock at John Day Fossil Beds hold about 40 million years of history, from roughly 45 to 5 million years ago, in one of the most complete fossil records of the Age of Mammals anywhere. Scientists have found fossils of early horses, rhinos, saber-toothed cats, camels and more than 2,000 kinds of plants and animals.

The Painted Hills, striped in red, gold and black, are made of ancient volcanic ash that weathered into soil. In the 1860s, a minister and geologist named Thomas Condon began collecting fossils here and became Oregon's first state geologist.

The river is named for John Day, a fur trapper who, according to the story, was robbed and stripped of his clothes near its mouth in 1812. The monument, created in 1975, has three units, and its Thomas Condon Paleontology Center has a working fossil lab.""",
'trivia':[T("What colors stripe the Painted Hills?",["Blue and white","Red, gold and black","Green and purple","Pink only"],1,"They're weathered volcanic ash."),
T("Who began collecting fossils here in the 1860s?",["Thomas Condon","John Day","Earl Douglass","Charles Darwin"],0,"A minister and geologist."),
T("What era do the fossils cover?",["Age of Dinosaurs","Age of Mammals","Ice Age only","Cambrian"],1,"About 45 to 5 million years ago.")],'refs':R('joda')}
L['lewi']={'story':"""In November 1805, after a year and a half of travel, the Lewis and Clark expedition reached the mouth of the Columbia River and the Pacific Ocean. William Clark wrote in his journal, "Ocian in view! O! the joy." The Corps of Discovery voted, including York, an enslaved man, and Sacagawea, on where to spend the winter.

They built Fort Clatsop near today's Astoria, Oregon, and stayed 106 days. It rained on all but about a dozen of them. They traded with the Clatsop people and their leader Coboway, made salt by boiling seawater at a camp in what's now Seaside, and prepared for the trip home.

Lewis and Clark National Historical Park includes a replica of Fort Clatsop, the Salt Works, and Cape Disappointment in Washington, where the expedition first saw the ocean.""",
'trivia':[T("What did Clark write when he saw the ocean?",["Land ho!","Ocian in view! O! the joy","We made it","Pacific at last"],1,"His spelling was creative."),
T("What was their winter fort called?",["Fort Clatsop","Fort Vancouver","Fort Mandan","Fort Astoria"],0,"They stayed 106 days."),
T("How did they make salt?",["Mined it","Boiled seawater","Traded for all of it","Found a salt lake"],1,"At a camp in Seaside.")],'refs':R('lewi')}
L['orca']={'story':"""In 1874, a hunter named Elijah Davidson followed his dog into a hole in the mountainside of southern Oregon, chasing a bear. Lighting matches to see, he found himself in a cave of marble, formed as acidic water dissolved the rock. The poet Joaquin Miller later called it the Marble Halls of Oregon.

Oregon Caves became a national monument in 1909. In 1934, a six-story lodge called the Chateau was built at the entrance, with a mountain stream running right through its dining room. Ranger-led tours take visitors through narrow passages, past flowstone and the fossil bones of a grizzly bear and a jaguar.

In 2014 the park was expanded with a surrounding preserve of old-growth forest, including one of Oregon's widest Douglas fir trees.""",
'trivia':[T("How was the cave discovered?",["By miners","A hunter followed his dog chasing a bear","By a ranger","By kids playing"],1,"In 1874."),
T("What rock is the cave made of?",["Granite","Marble","Basalt","Sandstone"],1,"It's called the Marble Halls of Oregon."),
T("What runs through the Chateau's dining room?",["A railroad","A mountain stream","A cave tunnel","A road"],1,"It was built in 1934.")],'refs':R('orca')}
