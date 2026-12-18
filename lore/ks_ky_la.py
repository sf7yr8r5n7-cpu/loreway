N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['brvb']={'story':"""In 1950s Topeka, Kansas, Linda Brown, a Black third-grader, had to travel across town to the all-Black Monroe Elementary School, though a white school was much closer to her home. Her father, Oliver Brown, joined 12 other Black parents who tried to enroll their children in white schools and were turned away. With the NAACP, they sued.

Their case was combined with others from South Carolina, Virginia, Delaware and Washington, D.C. NAACP lawyer Thurgood Marshall argued it before the Supreme Court. On May 17, 1954, the court ruled unanimously that "separate educational facilities are inherently unequal," overturning the legal basis for school segregation.

Monroe Elementary became a national historic site in 1992. Its exhibits tell the story of the families and lawyers who fought, and of the long, hard struggle to actually integrate schools after the ruling.""",
'trivia':[T("Which school did Linda Brown attend?",["Sumner Elementary","Monroe Elementary","Central High","Topeka High"],1,"It was an all-Black school."),
T("Who argued the case before the Supreme Court?",["Thurgood Marshall","Earl Warren","Martin Luther King Jr.","Oliver Brown"],0,"He later became a justice."),
T("When was the Brown decision announced?",["May 17, 1954","July 4, 1964","August 28, 1963","1896"],0,"The vote was unanimous.")],'refs':R('brvb')}
L['fols']={'story':"""Fort Larned was built in 1859 to protect traffic on the Santa Fe Trail across the Kansas plains. It was also an Indian agency, where the government handed out promised goods to the Cheyenne, Arapaho, Kiowa and Comanche, so it saw both peace talks and war.

Its soldiers included Buffalo Soldiers of the 10th Cavalry, Black troops who served across the West after the Civil War. In 1867, General Winfield Hancock met Cheyenne leaders near the fort, and then burned an abandoned Cheyenne and Lakota village, setting off a summer of fighting.

When the railroad replaced the Santa Fe Trail, the fort was closed in 1878. Its stone buildings survived as part of a ranch, and today it's one of the best-preserved frontier army posts in the West. It became a national historic site in 1964.""",
'trivia':[T("Which trail did Fort Larned protect?",["Oregon Trail","Santa Fe Trail","Mormon Trail","Chisholm Trail"],1,"It was built in 1859."),
T("Which Black cavalry regiment served here?",["7th Cavalry","10th Cavalry","1st Cavalry","Rough Riders"],1,"They were called Buffalo Soldiers."),
T("What helped preserve the fort's buildings?",["They became part of a ranch","They were moved to a museum","They were rebuilt in 2000","A dam"],0,"It's one of the best-preserved frontier posts.")],'refs':R('fols')}
L['fosc']={'story':"""Fort Scott was built in 1842 on what the government called the permanent Indian frontier, a line of forts meant to separate white settlers from Native nations who had been moved west. That frontier didn't last long. The Army left in 1853, and the fort's buildings were sold.

The town of Fort Scott then landed in the middle of Bleeding Kansas, the violent struggle over whether Kansas would allow slavery, with pro-slavery and free-state settlers each using the old fort buildings as hotels. During the Civil War it was a major Union supply base. In October 1862, the 1st Kansas Colored Infantry, organized near here, became one of the first Black regiments to fight in combat, at Island Mound in Missouri.

The fort's restored buildings became a national historic site in 1978.""",
'trivia':[T("What 'line' was Fort Scott built on?",["The Mason-Dixon Line","The permanent Indian frontier","The Santa Fe Trail","The 100th meridian"],1,"It didn't last."),
T("What was the violent struggle in 1850s Kansas called?",["Bleeding Kansas","Kansas Fever","The Border Wars only","Dust Bowl"],0,"It was over slavery."),
T("Which regiment fought at Island Mound in 1862?",["1st Kansas Colored Infantry","54th Massachusetts","10th Cavalry","Rough Riders"],0,"One of the first Black regiments in combat.")],'refs':R('fosc')}
L['nico']={'story':"""In 1877, after Reconstruction ended in the South, a group of Black families from Kentucky traveled to the treeless plains of western Kansas to start a town. They named it Nicodemus. Their first winter, they lived in dugouts carved into the earth, and nearby Osage people helped them survive.

Nicodemus grew to a few hundred people, with churches, schools, stores, a hotel and newspapers. It hoped to become a railroad town, but in the late 1880s the railroad went elsewhere, and many people left. Still, families stayed and farmed.

Nicodemus is the oldest remaining Black town west of the Mississippi River. It became a national historic site in 1996. Each July, descendants come home for the Emancipation Celebration and Homecoming, a tradition since the town's early days.""",
'trivia':[T("Where did Nicodemus's founders come from?",["Kentucky","Alabama","New York","Texas"],0,"They arrived in 1877."),
T("Where did settlers live their first winter?",["Log cabins","Dugouts","Tents","A fort"],1,"They carved homes into the earth."),
T("What draws descendants back every July?",["A rodeo","The Emancipation Celebration and Homecoming","A harvest fair","A parade only"],1,"It's a longtime tradition.")],'refs':R('nico')}
L['tapr']={'story':"""Tallgrass prairie once covered about 170 million acres of North America, with grasses taller than a person. Almost all of it was plowed into farmland. Less than 4 percent survives, much of it in the Flint Hills of Kansas, where rocky soil kept plows out and cattle ranching kept the grass.

Tallgrass Prairie National Preserve, created in 1996, protects about 11,000 acres here, owned mostly by The Nature Conservancy and managed together with the Park Service. Big bluestem, Indian grass and hundreds of wildflower species grow here, and in 2009 bison returned to the preserve.

The historic Spring Hill Ranch has an 1881 limestone mansion and a huge three-story barn. Regular controlled burns keep the prairie healthy, just as fires set by lightning and Native peoples did for thousands of years.""",
'trivia':[T("How much of the original tallgrass prairie survives?",["Less than 4 percent","About half","About 20 percent","Nearly all"],0,"Most was plowed."),
T("Which region of Kansas holds the most tallgrass prairie?",["Flint Hills","Smoky Hills","High Plains","Ozarks"],0,"Its rocky soil kept plows out."),
T("Which animal returned to the preserve in 2009?",["Elk","Bison","Wolves","Pronghorn"],1,"A herd roams the prairie.")],'refs':R('tapr')}
L['abli']={'story':"""Abraham Lincoln was born on February 12, 1809, in a one-room log cabin on Sinking Spring Farm near Hodgenville, Kentucky. The farm was named for a spring that flows into a cave, which still runs today. His parents, Thomas and Nancy Lincoln, lost the farm in a land-title dispute when he was two, and later moved to Knob Creek nearby, also part of the park.

After Lincoln's assassination, people wanted to honor his birthplace. More than 100,000 people, many of them schoolchildren, gave small donations to build a granite and marble memorial. President Theodore Roosevelt laid the cornerstone in 1909, on the 100th anniversary of Lincoln's birth, and President Taft dedicated it in 1911. It was the first memorial to Lincoln.

Inside sits a symbolic log cabin. The memorial has 56 steps, one for each year of Lincoln's life.""",
'trivia':[T("When was Lincoln born?",["February 12, 1809","July 4, 1809","1776","February 22, 1732"],0,"In a log cabin in Kentucky."),
T("How many steps lead to the memorial?",["16","56","100","1,809"],1,"One for each year of his life."),
T("Which president laid the cornerstone in 1909?",["Taft","Theodore Roosevelt","Wilson","McKinley"],1,"It was Lincoln's 100th birthday.")],'refs':R('abli')}
L['biso']={'story':"""The Big South Fork of the Cumberland River has cut deep gorges into the Cumberland Plateau along the Kentucky–Tennessee border, leaving sandstone cliffs, natural arches and rock shelters. The Big South Fork National River and Recreation Area, created in 1974, protects about 125,000 acres for hiking, horseback riding, paddling and whitewater.

The area's history is about coal and timber. At Blue Heron, the Stearns Coal and Lumber Company ran a mining camp from 1937 to 1962. Families lived in company houses and miners loaded coal onto a towering tipple over the river. Today ghost-structure frames stand where the buildings were, with recorded memories of the people who lived there.

Twin Arches, one of the largest arch formations in the eastern U.S., is a favorite hike.""",
'trivia':[T("What was mined at Blue Heron?",["Gold","Coal","Copper","Salt"],1,"It was a company mining camp."),
T("Which two states does Big South Fork straddle?",["Kentucky and Tennessee","Kentucky and Ohio","Tennessee and Virginia","Kentucky and Indiana"],0,"It's on the Cumberland Plateau."),
T("What is Twin Arches?",["A bridge","A double natural arch","A church","A railroad"],1,"It's one of the largest in the East.")],'refs':R('biso')}
L['cane']={'story':"""Camp Nelson in central Kentucky began in 1863 as a Union Army supply depot. In 1864, the Army began enlisting enslaved men in Kentucky, which had stayed in the Union and kept slavery. Camp Nelson became the state's biggest recruiting center for United States Colored Troops, and more than 10,000 Black men enlisted there, gaining their freedom.

Their wives, children and parents followed, seeking safety. But they weren't legally free, and in November 1864 the Army expelled about 400 of them in freezing weather. More than 100 died. The public outcry led Congress, in March 1865, to free the wives and children of Black soldiers, and the camp built a Refugee Home for them.

Camp Nelson became a national monument in 2018. Part of the camp is now a national cemetery, and trails lead past fortifications and the refugee camp site.""",
'trivia':[T("About how many Black men enlisted at Camp Nelson?",["1,000","More than 10,000","100,000","500"],1,"Enlisting brought them freedom."),
T("What happened to soldiers' families in November 1864?",["They were freed","They were expelled in freezing weather","They were sent to Ohio","They were drafted"],1,"More than 100 died."),
T("What did Congress do in March 1865?",["Closed the camp","Freed soldiers' wives and children","Ended the war","Paid bonuses"],1,"The outcry forced the change.")],'refs':R('cane')}
L['cuga']={'story':"""Cumberland Gap is a natural notch in the Appalachian Mountains where Kentucky, Tennessee and Virginia meet. Animals made the first trail through it, and Native peoples followed, using it as part of the Warriors' Path. In 1775, Daniel Boone and a crew of axmen marked the Wilderness Road through the gap into Kentucky.

Over the next few decades, hundreds of thousands of settlers walked or rode through it heading west. During the Civil War, the gap changed hands four times, though no major battle was fought here.

The park was created in 1940. For years a highway ran through the gap itself; in 1996 tunnels opened under the mountain, and the old road was removed so the gap could look more like it did in Boone's day. The Pinnacle Overlook gives a view into three states, and the park also preserves the Hensley Settlement, a remote mountaintop farming community.""",
'trivia':[T("Who marked the Wilderness Road through the gap?",["Davy Crockett","Daniel Boone","Lewis and Clark","Andrew Jackson"],1,"He did it in 1775."),
T("Which three states meet at Cumberland Gap?",["Kentucky, Tennessee, Virginia","Kentucky, Ohio, Indiana","Tennessee, Georgia, Alabama","Virginia, West Virginia, Maryland"],0,"You can see them from Pinnacle Overlook."),
T("What replaced the highway through the gap in 1996?",["A bridge","Tunnels under the mountain","A ferry","A railroad"],1,"The old road was removed.")],'refs':R('cuga')}
L['fodo']={'story':"""In February 1862, Union General Ulysses S. Grant and Navy gunboats attacked Fort Donelson, a Confederate fort guarding the Cumberland River near Dover, Tennessee. After days of fighting in snow and bitter cold, the Confederate commanders were trapped. Cavalry officer Nathan Bedford Forrest led his men out before the surrender.

When Confederate General Simon Buckner asked for terms, Grant replied that "no terms except an unconditional and immediate surrender can be accepted." About 13,000 Confederate soldiers surrendered. It was the first major Union victory of the war, and it made Grant famous: newspapers said his initials, U.S., stood for Unconditional Surrender.

The win opened the Cumberland River to Union boats and led to the capture of Nashville. Enslaved people from the area fled to the Union lines here, seeking freedom. The battlefield's trails and earthworks sit above the river.""",
'trivia':[T("Which general captured Fort Donelson?",["Sherman","Grant","Thomas","McClellan"],1,"It made him famous."),
T("What did 'U.S.' come to stand for?",["United States","Unconditional Surrender","Union Soldier","Ulysses Simpson"],1,"After his surrender demand."),
T("Which river did the fort guard?",["Tennessee","Cumberland","Mississippi","Ohio"],1,"Its fall opened the way to Nashville.")],'refs':R('fodo')}
L['maca']={'story':"""Mammoth Cave is the longest known cave system in the world, with more than 420 miles of passages mapped, and more being found. It formed as water slowly dissolved limestone under a protective layer of sandstone.

People explored it thousands of years ago, carrying cane torches and mining minerals. During the War of 1812, enslaved workers mined saltpeter here to make gunpowder. In 1838, an enslaved teenager named Stephen Bishop became a cave guide. He crossed the Bottomless Pit on a ladder, explored miles of new passages, and drew a map used for decades. Other enslaved guides, like Mat and Nick Bransford, also led tours.

In the 1840s, a doctor even ran a tuberculosis hospital inside the cave, hoping the air would cure patients; it didn't. Mammoth Cave became a national park in 1941 and a World Heritage Site in 1981.""",
'trivia':[T("What is Mammoth Cave's claim to fame?",["Deepest cave","Longest known cave system","Oldest cave paintings","Hottest cave"],1,"More than 420 miles are mapped."),
T("Who was Stephen Bishop?",["A park founder","An enslaved cave guide and explorer","A bishop","A miner"],1,"He mapped much of the cave."),
T("What was mined in the cave in the War of 1812?",["Gold","Saltpeter","Coal","Diamonds"],1,"It was used to make gunpowder.")],'refs':R('maca')}
L['misp']={'story':"""On January 19, 1862, in a cold rain, Union and Confederate forces met near Mill Springs in southern Kentucky. Confederate General Felix Zollicoffer, confused in the fog and rain, rode toward Union troops thinking they were his own and was shot and killed.

Union General George Thomas, a Virginian who stayed loyal to the Union, led his troops to victory, and the Confederates retreated across the Cumberland River, leaving behind supplies. It was one of the first significant Union victories of the war, and it helped keep Kentucky in Union hands.

The battlefield became a national monument in 2020. It includes the Mill Springs National Cemetery and the Zollicoffer Park area, where soldiers are buried in a mass grave.""",
'trivia':[T("How was General Zollicoffer killed?",["In a duel","He rode into Union lines by mistake","Illness","A cannon"],1,"It was foggy and raining."),
T("Which Union general won at Mill Springs?",["George Thomas","Grant","Sherman","Burnside"],0,"He was a Virginian loyal to the Union."),
T("When did Mill Springs become a national monument?",["1862","1962","2020","1990"],2,"It also has a national cemetery.")],'refs':R('misp')}
L['cari']={'story':"""Along the Cane River near Natchitoches, Louisiana, Creole families, people of French, Spanish, African and Native heritage, built a distinctive culture over more than 200 years. Cane River Creole National Historical Park, created in 1994, protects two plantations, Oakland and Magnolia, and tells the story of everyone who lived and worked there.

At Oakland, the Prud'homme family farmed the same land for eight generations, from the 1780s into the 1990s. Its buildings, tools and store were left as they were. At Magnolia, a row of brick cabins housed enslaved people and, after emancipation, tenant farmers and sharecroppers. A huge mule-powered cotton press still stands.

The park's collections of everyday objects and family stories help show how plantation life changed from slavery to sharecropping to mechanized farming.""",
'trivia':[T("Which two plantations are in the park?",["Oakland and Magnolia","Oak Alley and Houmas","Laura and Whitney","Belle Meade and Hermitage"],0,"Both are on the Cane River."),
T("How long did the Prud'homme family farm Oakland?",["One generation","Eight generations","20 years","100 days"],1,"From the 1780s into the 1990s."),
T("What machine still stands at Magnolia?",["A steam engine","A mule-powered cotton press","A sugar mill","A tractor"],1,"It's huge and wooden.")],'refs':R('cari')}
L['jela']={'story':"""Jean Lafitte National Historical Park and Preserve tells the story of south Louisiana in six places. At Chalmette Battlefield, on January 8, 1815, Andrew Jackson's mixed force of soldiers, militia, free men of color, Choctaw warriors and pirates crushed a British army in the Battle of New Orleans. The peace treaty ending the War of 1812 had already been signed, but word hadn't arrived.

Among Jackson's allies was Jean Lafitte, a smuggler and pirate who ran his operations from Barataria Bay. The park's Barataria Preserve protects swamps, bayous and marsh where alligators, nutria and herons live, along boardwalk trails.

The park also has cultural centers in Lafayette, Thibodaux and Eunice telling the story of the Cajuns, descended from Acadians expelled from Nova Scotia by the British in 1755, and a visitor center in the French Quarter.""",
'trivia':[T("When was the Battle of New Orleans?",["July 4, 1776","January 8, 1815","1863","1803"],1,"After the peace treaty was signed."),
T("Who was Jean Lafitte?",["A general","A pirate and smuggler","A governor","A priest"],1,"He helped Jackson."),
T("Where did the Acadians come from?",["France","Nova Scotia","Haiti","Spain"],1,"They were expelled in 1755.")],'refs':R('jela')}
L['jazz']={'story':"""Jazz was born in New Orleans around 1900. It grew from many roots: African rhythms kept alive in Congo Square, where enslaved people gathered on Sundays to dance and drum; brass bands that played at parades and funerals; blues, ragtime, church music and Creole traditions.

Cornet player Buddy Bolden is often called the first jazz bandleader, famous for playing so loud he could be heard across the city. Louis Armstrong, born in New Orleans in 1901, learned cornet as a boy and became one of the most important musicians of the 20th century. Jelly Roll Morton, Sidney Bechet and many others came from here too.

New Orleans Jazz National Historical Park was created in 1994. Rangers, who are often musicians, give talks and live concerts, and the park helps visitors explore the neighborhoods where jazz began.""",
'trivia':[T("Where did enslaved people gather on Sundays to dance and drum?",["Jackson Square","Congo Square","Bourbon Street","Storyville"],1,"It's one of jazz's roots."),
T("Who is often called the first jazz bandleader?",["Buddy Bolden","Duke Ellington","Miles Davis","Count Basie"],0,"He played cornet."),
T("Which jazz legend was born in New Orleans in 1901?",["Louis Armstrong","Ella Fitzgerald","Charlie Parker","Benny Goodman"],0,"He learned cornet as a boy.")],'refs':R('jazz')}
L['popo']={'story':"""About 3,400 years ago, people in northeast Louisiana built one of the largest earthwork complexes in the world. At Poverty Point, they shaped six huge C-shaped ridges, one inside another, more than half a mile across, and several mounds. Mound A, the largest, contains about 8 million cubic feet of earth carried basket by basket.

What makes it amazing is that the builders weren't farmers. They were hunter-gatherers who fished, hunted and gathered wild plants. They traded for stone and copper from as far as the Great Lakes and the Appalachians, hundreds of miles away.

Poverty Point became a national monument in 1988 and a UNESCO World Heritage Site in 2014. It's managed by the state of Louisiana as a state historic site.""",
'trivia':[T("About how old is Poverty Point?",["About 340 years","About 3,400 years","About 34,000 years","About 1,000 years"],1,"It's one of the oldest big earthworks."),
T("What were the builders?",["Farmers","Hunter-gatherers","Spanish colonists","Mound robots"],1,"They didn't farm."),
T("When was Poverty Point named a World Heritage Site?",["1988","2014","1972","2000"],1,"It's managed by Louisiana.")],'refs':R('popo')}
