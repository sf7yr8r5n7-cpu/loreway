N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['amme']={'story':"""In June 1944, U.S. Marines and Army troops invaded Saipan, in the Mariana Islands, held by Japan since World War I. The battle lasted about three weeks and was one of the bloodiest of the Pacific war. More than 3,000 Americans and nearly all of the roughly 30,000 Japanese defenders died, along with thousands of civilians, including Chamorro and Carolinian islanders and Japanese settlers.

As the battle ended, hundreds of Japanese civilians, told that Americans would torture them, jumped to their deaths from the island's northern cliffs, now called Suicide Cliff and Banzai Cliff. Capturing the Marianas put Japan within range of American B-29 bombers. From neighboring Tinian, the Enola Gay took off in August 1945 to drop the atomic bomb on Hiroshima.

American Memorial Park, created in 1978, honors the Americans and Marianas people who died in the campaign, with a Court of Honor listing more than 5,000 names, and also serves as a community park for Saipan.""",
'trivia':[T("When did U.S. forces invade Saipan?",["December 1941","June 1944","August 1945","1898"],1,"The battle lasted about three weeks."),
T("Which plane took off from nearby Tinian for Hiroshima?",["Spirit of St. Louis","Enola Gay","Memphis Belle","Air Force One"],1,"In August 1945."),
T("Which islanders were among the civilian victims?",["Chamorro and Carolinian","Hawaiian","Maori","Samoan"],0,"Thousands of civilians died.")],'refs':R('amme')}
L['brcr']={'story':"""In June 1864, Union General William T. Sherman was marching on Atlanta, depending on a single railroad for supplies. He feared that Confederate cavalry commander Nathan Bedford Forrest would cut it, so he sent a force of about 8,000 men under General Samuel Sturgis into north Mississippi to keep Forrest busy.

On June 10, at a crossroads near Baldwyn, Mississippi, Forrest attacked with about 3,500 men. In the summer heat, he hit the Union cavalry before the infantry could arrive, exhausted from marching, and drove them into a disorderly retreat. United States Colored Troops fought a rearguard action that helped the rest escape. It was one of Forrest's most famous victories.

But the larger goal worked: Forrest was kept busy, and Sherman's supply line held. The small battlefield site is near Baldwyn.""",
'trivia':[T("Who won at Brices Cross Roads?",["Sherman","Forrest","Sturgis","Grant"],1,"Against a much larger force."),
T("Why did Sherman send troops into Mississippi?",["To capture Vicksburg","To keep Forrest from his railroad","To find gold","To free prisoners"],1,"His supply line depended on one railroad."),
T("Who fought a rearguard action for the Union?",["United States Colored Troops","Navy sailors","Native scouts","Cavalry only"],0,"They helped others escape.")],'refs':R('brcr')}
L['memy']={'story':"""Medgar Evers, a World War II veteran from Mississippi, became the NAACP's first field secretary in the state in 1954. He organized voter registration drives and boycotts, investigated violence against Black Mississippians, including the murder of Emmett Till, and pushed to integrate the University of Mississippi.

Just after midnight on June 12, 1963, Evers came home to the small ranch house in Jackson where he lived with his wife, Myrlie, and their three children. As he got out of his car carrying T-shirts that read "Jim Crow Must Go," he was shot in the back in his driveway. He died within the hour. White supremacist Byron De La Beckwith was tried twice in the 1960s; all-white juries couldn't reach verdicts. He was finally convicted in 1994.

Myrlie Evers-Williams kept up the fight, later leading the NAACP. Their home became a national monument in 2019.""",
'trivia':[T("What job did Medgar Evers hold?",["Mayor","NAACP field secretary for Mississippi","Senator","Teacher"],1,"Beginning in 1954."),
T("When was the killer finally convicted?",["1963","1964","1994","2004"],2,"After two earlier mistrials."),
T("What did Myrlie Evers-Williams later lead?",["The NAACP","SCLC","CORE","Urban League"],0,"She kept up the fight.")],'refs':R('memy')}
L['natc']={'story':"""Natchez, on bluffs above the Mississippi River, was one of the richest towns in America before the Civil War, thanks to cotton grown by enslaved people. Natchez National Historical Park tells that whole story.

At Melrose, a grand Greek Revival mansion built in the 1840s, you can see how wealthy planters lived, and the outbuildings where enslaved people worked. The William Johnson House belonged to a free Black barber and businessman who kept a diary from 1835 to 1851, one of the most detailed records of daily life in the antebellum South. He also enslaved people himself.

The park also includes the site of Fort Rosalie, built by the French in 1716 on the homeland of the Natchez people, who rose up against the French in 1729. And it includes the Forks of the Road, the site of one of the largest slave markets in the Deep South.""",
'trivia':[T("Who was William Johnson?",["A planter","A free Black barber and diarist","A French soldier","A steamboat captain"],1,"His diary covers 1835–1851."),
T("What crop made Natchez rich?",["Sugar","Cotton","Rice","Tobacco"],1,"It was grown by enslaved people."),
T("What was the Forks of the Road?",["A crossroads market for enslaved people","A fort","A church","A ferry"],0,"One of the largest in the Deep South.")],'refs':R('natc')}
L['tupe']={'story':"""In July 1864, Sherman again needed to keep Nathan Bedford Forrest away from his supply railroad. He sent about 14,000 Union troops under General Andrew Jackson Smith into north Mississippi.

On July 14 and 15, near Tupelo, Confederate forces under Stephen D. Lee and Forrest attacked Smith's men, who were dug in on high ground. The Confederates were driven back with heavy losses, and Forrest was wounded. Smith withdrew afterward, short on supplies, but his mission succeeded: Forrest never got at Sherman's railroad.

The one-acre battlefield site sits in the city of Tupelo, not far from the headquarters of the Natchez Trace Parkway.""",
'trivia':[T("What was the Union goal at Tupelo?",["To capture Tupelo","To keep Forrest away from Sherman's railroad","To free prisoners","To build a fort"],1,"It succeeded."),
T("Who commanded the Union force?",["A.J. Smith","Grant","Sturgis","Sheridan"],0,"Andrew Jackson Smith."),
T("How big is the battlefield site?",["One acre","One square mile","100 acres","1,000 acres"],0,"It's in the city of Tupelo.")],'refs':R('tupe')}
L['vick']={'story':"""Vicksburg, on high bluffs above the Mississippi River, was the last big Confederate stronghold on the river. Abraham Lincoln called it the key: if the Union took it, the Confederacy would be split in two. After months of failed attempts, General Ulysses S. Grant crossed the river and approached from the east.

After two bloody assaults failed in May 1863, Grant laid siege to the city. For 47 days, Union guns pounded Vicksburg. Residents dug caves into the hillsides to live in, and food ran so short that people ate mules and rats. On July 4, 1863, the day after the Union victory at Gettysburg, Confederate General John Pemberton surrendered. The Union now controlled the Mississippi.

Vicksburg National Military Park, created in 1899, has more than 1,300 monuments. It also displays the USS Cairo, a Union ironclad gunboat sunk by a mine in 1862, raised from the river in 1964.""",
'trivia':[T("How long was the siege of Vicksburg?",["7 days","47 days","147 days","7 months"],1,"It ended July 4, 1863."),
T("Where did many residents live during the siege?",["In tents","In caves","On boats","In the courthouse"],1,"They dug caves in the hillsides."),
T("What sunken ship is on display at the park?",["USS Monitor","USS Cairo","USS Arizona","CSS Hunley"],1,"It was raised in 1964.")],'refs':R('vick')}
L['biho']={'story':"""In the summer of 1877, about 750 Nez Perce people, fleeing the U.S. Army, crossed into Montana and camped in the Big Hole Valley to rest. They believed the war was behind them.

At dawn on August 9, soldiers and volunteers under Colonel John Gibbon attacked the sleeping camp, firing into the tipis. Many of the dead were women, children and elders; somewhere between 60 and 90 Nez Perce were killed. Nez Perce warriors quickly fought back, pinning the soldiers down on a wooded hillside for a day while the families packed up and escaped.

The Nez Perce continued their flight toward Canada for another two months. Big Hole National Battlefield, now part of Nez Perce National Historical Park, preserves the valley and the frames of tipi poles marking where the camp stood.""",
'trivia':[T("Whose camp was attacked at Big Hole?",["Lakota","Nez Perce","Crow","Cheyenne"],1,"In August 1877."),
T("Who led the attack?",["Custer","John Gibbon","Howard","Miles"],1,"His troops attacked at dawn."),
T("Where were the Nez Perce trying to go?",["Mexico","Canada","Oregon","Oklahoma"],1,"They fled for two more months.")],'refs':R('biho')}
L['bica']={'story':"""Bighorn Canyon, on the Montana–Wyoming border, is a deep gorge cut by the Bighorn River, with cliffs up to about 1,000 feet. In 1965, Yellowtail Dam was completed, named for Crow leader Robert Yellowtail, and it backed up Bighorn Lake, about 70 miles long. The recreation area was created in 1966.

Much of the canyon is surrounded by the Crow Reservation; the Apsáalooke, or Crow, have lived here for centuries. The Bozeman Trail, a route to Montana's goldfields, passed nearby in the 1860s, and Fort C.F. Smith was built to guard it until the Lakota and their allies forced the Army to abandon it in 1868.

The Pryor Mountain Wild Horse Range covers part of the area. Its horses are thought to descend from Spanish colonial horses, and they roam high, dry plateaus above the canyon.""",
'trivia':[T("Who is Yellowtail Dam named for?",["A ranger","Crow leader Robert Yellowtail","A river","A bird"],1,"It was completed in 1965."),
T("Which wild horses live near Bighorn Canyon?",["Pryor Mountain horses","Chincoteague ponies","Brumbies","Przewalski's horses"],0,"They may descend from Spanish horses."),
T("Which trail passed nearby in the 1860s?",["Oregon Trail","Bozeman Trail","Santa Fe Trail","Mormon Trail"],1,"It led to Montana's goldfields.")],'refs':R('bica')}
L['fous']={'story':"""From 1828 to 1867, Fort Union, near where the Yellowstone River meets the Missouri on today's Montana–North Dakota border, was the most important fur trading post on the upper Missouri. It was run by John Jacob Astor's American Fur Company, and it wasn't a military fort; it was a business.

Assiniboine, Crow, Blackfeet, Plains Cree, Lakota and other nations came to trade buffalo robes and furs for guns, cloth, beads, kettles and other goods. Famous visitors included painters George Catlin and Karl Bodmer, and naturalist John James Audubon. In 1837, a steamboat carried smallpox upriver, and the epidemic killed thousands of Native people.

As the buffalo declined, Fort Union shut down in 1867. It was torn down for materials, but the Park Service rebuilt much of it in the 1980s and 90s. Each June, a Rendezvous brings traders and reenactors back.""",
'trivia':[T("What kind of 'fort' was Fort Union?",["A military fort","A fur trading post","A prison","A railroad station"],1,"It was a business."),
T("Which company ran Fort Union?",["Hudson's Bay Company","American Fur Company","North West Company","Wells Fargo"],1,"It was founded by John Jacob Astor."),
T("What disaster struck in 1837?",["A flood","A smallpox epidemic","A fire","A blizzard"],1,"It killed thousands of Native people.")],'refs':R('fous')}
L['glac']={'story':"""Glacier National Park, created in 1910 in northwest Montana, is called the Crown of the Continent, a name given by conservationist George Bird Grinnell, who pushed for the park. The Blackfeet, Salish, Kootenai and Pend d'Oreille peoples have deep ties to these mountains; the eastern edge of the park borders the Blackfeet Reservation.

From Triple Divide Peak, water can flow to the Pacific Ocean, the Gulf of Mexico, or Hudson Bay. In 1932, Glacier and Canada's Waterton Lakes National Park became the world's first International Peace Park. The Going-to-the-Sun Road, finished in 1933, crosses the Continental Divide at Logan Pass, and the park's red Jammer buses have carried visitors since the 1930s.

In 1850 there were around 150 glaciers here. Warming temperatures have melted most of them, and only about 25 are still large enough to count as active glaciers.""",
'trivia':[T("What is Glacier's nickname?",["Crown of the Continent","Roof of America","Big Sky Park","Land of Ice"],0,"George Bird Grinnell named it."),
T("Where can water from Triple Divide Peak flow?",["Only the Pacific","Pacific, Gulf of Mexico or Hudson Bay","Atlantic only","Great Lakes"],1,"It's a rare triple divide."),
T("About how many active glaciers remain?",["About 25","About 150","About 500","None"],0,"There were about 150 in 1850.")],'refs':R('glac')}
L['grko']={'story':"""In 1862, Canadian fur trader Johnny Grant built a ranch in Montana's Deer Lodge Valley. Four years later he sold it to Conrad Kohrs, a German immigrant who'd made money selling beef to gold miners. Kohrs became one of the cattle kings of the open range, running tens of thousands of cattle across millions of acres in Montana and nearby states.

Cowboys drove herds across open grassland before fences and railroads. Then the terrible winter of 1886–87 killed huge numbers of cattle across the northern plains, and the open range era began to end. Kohrs and his partner John Bielenberg adapted, fencing land and raising hay.

Kohrs's grandson kept the ranch going and worked to preserve it, and it became a national historic site in 1972. It's still a working cattle ranch, where visitors can see the ranch house, bunkhouse and blacksmith shop, and watch cowboys at work.""",
'trivia':[T("Who built the original ranch in 1862?",["Conrad Kohrs","Johnny Grant","Buffalo Bill","Charles Goodnight"],1,"He was a Canadian fur trader."),
T("What ended the open range era in the northern plains?",["The winter of 1886–87","A war","Gold rush","A drought only"],0,"It killed huge numbers of cattle."),
T("Is the ranch still working?",["Yes","No","Only on weekends","It's a museum only"],0,"Visitors can watch cowboys at work.")],'refs':R('grko')}
L['libi']={'story':"""In June 1876, thousands of Lakota, Northern Cheyenne and Arapaho people were camped along the Little Bighorn River in Montana, many having left their reservations to hunt and live freely, led by figures like Sitting Bull and Crazy Horse. The U.S. Army set out to force them back.

On June 25, Lieutenant Colonel George Armstrong Custer and the 7th Cavalry attacked the huge village. Custer divided his regiment. The warriors overwhelmed his own battalion, and Custer and every soldier with him, about 210 men, were killed on what's now called Last Stand Hill. Other companies held out on a nearby hill until help arrived.

It was a great victory for the Lakota and Cheyenne, but within a year most were forced onto reservations. The site was renamed from Custer Battlefield to Little Bighorn Battlefield National Monument in 1991. An Indian Memorial, dedicated in 2003, honors the Native people who fought here, and red granite markers show where warriors fell.""",
'trivia':[T("Which regiment did Custer lead?",["7th Cavalry","10th Cavalry","1st Infantry","Rough Riders"],0,"He divided it before attacking."),
T("Which Lakota leaders were at Little Bighorn?",["Sitting Bull and Crazy Horse","Red Cloud and Spotted Tail","Geronimo and Cochise","Chief Joseph"],0,"Thousands were camped there."),
T("What was the site called before 1991?",["Custer Battlefield","Last Stand Park","Montana Battlefield","Sioux Memorial"],0,"It was renamed to honor all who fought.")],'refs':R('libi')}
