N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['saju']={'story':"""For nearly 400 years, Spain guarded San Juan, Puerto Rico, a key harbor at the entrance to the Caribbean. Work on Castillo San Felipe del Morro, El Morro, began in 1539 on a rocky point at the harbor mouth, and it grew over centuries into a six-level fortress. Castillo San Cristóbal, finished in the 1780s, was the largest fort Spain built in the Americas. Thick walls circled the old city.

The forts were tested many times. English raider Francis Drake attacked in 1595 and was driven off. An English force did capture El Morro in 1598, but disease forced them out. The Dutch besieged and burned the city in 1625 but couldn't take the fort, and a British attack in 1797 also failed. In 1898, during the Spanish-American War, the U.S. Navy bombarded San Juan, and Puerto Rico became a U.S. territory.

San Juan National Historic Site was created in 1949 and is a World Heritage Site. Visitors can walk the walls, tunnels and garitas, the domed sentry boxes that are a symbol of Puerto Rico.""",
'trivia':[T("When did work on El Morro begin?",["1539","1776","1898","1625"],0,"It grew over centuries."),
T("Which English raider failed to take San Juan in 1595?",["Francis Drake","Henry Morgan","Walter Raleigh","Blackbeard"],0,"He was driven off."),
T("What are garitas?",["Cannons","Domed sentry boxes","Ships","Gates"],1,"They're a symbol of Puerto Rico.")],'refs':R('saju')}
L['blrv']={'story':"""In 1790, a young English mechanic named Samuel Slater arrived in America. Britain banned the export of its textile machine designs, but Slater had memorized them. In Pawtucket, Rhode Island, working with merchant Moses Brown, he built water-powered spinning machines, and in 1793 Slater Mill opened. It's considered the birthplace of the American Industrial Revolution. In Britain, they called him Slater the Traitor.

Along the Blackstone River in Rhode Island and Massachusetts, mill villages spread, with company houses, stores and churches. Mill owners often hired whole families, including young children, a practice called the Rhode Island system. Later, immigrants from Ireland, French Canada and many other places worked the mills.

Blackstone River Valley National Historical Park, created in 2014, includes Slater Mill and mill villages like Slatersville, Ashton and Hopedale.""",
'trivia':[T("What did Samuel Slater smuggle out of Britain?",["Gold","Textile machine designs in his memory","Cotton","Steam engines"],1,"Britain banned exporting them."),
T("What opened in Pawtucket in 1793?",["Slater Mill","Brown University","A shipyard","A bank"],0,"Birthplace of the American Industrial Revolution."),
T("What was the 'Rhode Island system'?",["Hiring whole families","Using slaves","Robots","Night shifts only"],0,"Including young children.")],'refs':R('blrv')}
L['rowi']={'story':"""Roger Williams was a Puritan minister in Massachusetts who said government shouldn't control religion and that colonists had no right to Native land without buying it fairly. For these ideas, he was banished in 1635. In the winter of 1636, he fled south and was sheltered by the Narragansett and Wampanoag.

Williams got land from the Narragansett sachems Canonicus and Miantonomi and founded a settlement he called Providence. It welcomed people of all faiths, including Baptists, Quakers and Jews, an idea he called liberty of conscience. Rhode Island's 1663 royal charter guaranteed religious freedom, an early model for the First Amendment.

The Roger Williams National Memorial, created in 1965, sits on the site of the original settlement in Providence, near the spring where Williams and his followers first settled.""",
'trivia':[T("Why was Roger Williams banished from Massachusetts?",["Stealing","His ideas on religious freedom and Native land","Debt","War"],1,"He was banished in 1635."),
T("Which city did Williams found?",["Boston","Providence","Newport","Hartford"],1,"In 1636."),
T("What did Williams call religious freedom?",["Liberty of conscience","Free will","Tolerance","Separation"],0,"Rhode Island welcomed all faiths.")],'refs':R('rowi')}
L['tosy']={'story':"""Touro Synagogue, in Newport, Rhode Island, was dedicated in 1763. It's the oldest synagogue building still standing in the United States. Its congregation, Jeshuat Israel, traced its roots to Sephardic Jews, families whose ancestors had fled persecution in Spain and Portugal, who came to Newport because of Rhode Island's religious freedom.

The building was designed by architect Peter Harrison. Its simple outside hides an elegant interior, with 12 columns standing for the 12 tribes of Israel.

In 1790, President George Washington wrote to the congregation, promising that the United States "gives to bigotry no sanction, to persecution no assistance." The letter is read aloud at the synagogue every August. Touro became a national historic site in 1946.""",
'trivia':[T("When was Touro Synagogue dedicated?",["1663","1763","1863","1963"],1,"It's the oldest standing synagogue in the U.S."),
T("Which president wrote to the congregation in 1790?",["John Adams","George Washington","Thomas Jefferson","James Madison"],1,"Promising no sanction to bigotry."),
T("What do the 12 columns represent?",["The 12 months","The 12 tribes of Israel","12 founders","12 states"],1,"Inside the synagogue.")],'refs':R('tosy')}
L['chpi']={'story':"""Charles Pinckney was one of South Carolina's delegates to the Constitutional Convention in 1787. Only 29, he came with a detailed plan of his own, and historians believe dozens of its ideas made it into the final Constitution. He later served as governor, senator and minister to Spain.

His family's country plantation, Snee Farm, near Charleston, grew rice and indigo with the forced labor of enslaved Africans and their descendants. The site tells their story too, including the Gullah Geechee culture that grew along the coast, with its own language, foods and traditions blending African and American roots.

The farmhouse standing today was built in the 1820s, after Pinckney's time. Charles Pinckney National Historic Site was created in 1988.""",
'trivia':[T("What did Pinckney help write?",["The Declaration","The U.S. Constitution","The Bill of Rights","The Federalist Papers"],1,"At age 29."),
T("What crops grew at Snee Farm?",["Cotton and corn","Rice and indigo","Tobacco","Wheat"],1,"With enslaved labor."),
T("What culture grew along the Carolina coast?",["Gullah Geechee","Cajun","Creole","Amish"],0,"Blending African and American roots.")],'refs':R('chpi')}
L['cong']={'story':"""Congaree National Park, near Columbia, South Carolina, protects the largest stretch of old-growth bottomland hardwood forest left in the southeastern United States. The Congaree and Wateree rivers flood the forest several times a year, bringing nutrients that help trees grow enormous. Some loblolly pines and other trees here are among the tallest in eastern North America.

Logging cleared most such forests. In the 1950s and 60s, journalist Harry Hampton led a campaign to save this one, and it became a national monument in 1976 and a national park in 2003. During slavery, people who escaped hid in these swamps and formed communities.

A boardwalk loops through the forest of bald cypress and tupelo. In late spring, synchronous fireflies flash together in the dark, and paddlers follow Cedar Creek through the trees.""",
'trivia':[T("What kind of forest is Congaree known for?",["Desert","Old-growth bottomland hardwood","Rainforest","Pine barrens"],1,"The largest left in the Southeast."),
T("Who led the campaign to save it?",["Harry Hampton","John Muir","Rachel Carson","Jimmy Carter"],0,"A journalist."),
T("What flashes together in late spring?",["Lightning","Synchronous fireflies","Stars","Lanterns"],1,"It's a rare natural event.")],'refs':R('cong')}
L['cowp']={'story':"""On January 17, 1781, American General Daniel Morgan faced British Lieutenant Colonel Banastre Tarleton, feared for his harsh tactics, in a pasture called the Cowpens in northwestern South Carolina, a place where cattle were grazed.

Morgan placed militia in front and told them to fire just two volleys and then fall back. Tarleton's troops, thinking the Americans were fleeing, charged right into Morgan's Continental soldiers, while American cavalry swept around the sides. In under an hour, the British force was nearly destroyed, with most killed, wounded or captured.

The victory boosted American morale in the South and set off the chase that led to Guilford Courthouse and finally to Yorktown. Cowpens National Battlefield has trails through the pasture where it happened.""",
'trivia':[T("Who led the Americans at Cowpens?",["Nathanael Greene","Daniel Morgan","Francis Marion","George Washington"],1,"On January 17, 1781."),
T("What were the militia told to do?",["Charge first","Fire two volleys and fall back","Hide","Surrender"],1,"It lured the British in."),
T("What was a 'cowpens'?",["A fort","A pasture for grazing cattle","A town","A river"],1,"That's how the battlefield got its name.")],'refs':R('cowp')}
L['fosu']={'story':"""Fort Sumter sits on a man-made island at the mouth of Charleston Harbor. After South Carolina seceded in December 1860, Major Robert Anderson moved his small U.S. Army garrison into the unfinished fort. At 4:30 a.m. on April 12, 1861, Confederate guns opened fire. After 34 hours of bombardment, Anderson surrendered. No one was killed in the shelling, but the Civil War had begun.

Across the harbor, Fort Moultrie has its own famous history. On June 28, 1776, a fort of spongy palmetto logs there absorbed British cannonballs and drove off a British fleet, which is why South Carolina is the Palmetto State. The Seminole leader Osceola died as a prisoner at Fort Moultrie in 1838.

Sullivan's Island, where Fort Moultrie stands, was also the entry point for a huge share of the enslaved Africans brought into British North America. Fort Sumter is reached by ferry.""",
'trivia':[T("What began at Fort Sumter on April 12, 1861?",["The Revolution","The Civil War","The War of 1812","Reconstruction"],1,"Confederate guns opened fire."),
T("What helped Fort Moultrie survive in 1776?",["Palmetto logs","Steel walls","Sandbags","Ice"],0,"It's why SC is the Palmetto State."),
T("Which Seminole leader died at Fort Moultrie?",["Osceola","Billy Bowlegs","Micanopy","Wildcat"],0,"In 1838.")],'refs':R('fosu')}
L['kimo']={'story':"""In the fall of 1780, British Major Patrick Ferguson was raising Loyalist troops in the Carolinas, and he warned frontier settlers over the mountains to stop resisting or he would lay waste to their country. They answered by coming after him.

Militia from Virginia, North Carolina, South Carolina and what's now Tennessee caught up with Ferguson's Loyalists camped on top of Kings Mountain, in South Carolina, on October 7, 1780. The frontiersmen surrounded the ridge and fought their way up, Indian-style, from tree to tree. In about an hour, Ferguson was killed and his entire force killed, wounded or captured. Almost everyone on both sides was American.

The victory came after a string of American defeats in the South and helped turn the tide of the war. Kings Mountain National Military Park, created in 1931, has a battlefield trail to the ridge.""",
'trivia':[T("Who commanded the Loyalists at Kings Mountain?",["Banastre Tarleton","Patrick Ferguson","Cornwallis","Benedict Arnold"],1,"He was killed in the battle."),
T("What was unusual about the soldiers on both sides?",["Most were Americans","All were British","They were all cavalry","They were French"],0,"Patriots fought Loyalists."),
T("About how long did the battle last?",["About an hour","Three days","A week","A month"],0,"On October 7, 1780.")],'refs':R('kimo')}
L['nisi']={'story':"""The village of Ninety Six, in western South Carolina, got its name from traders who believed it was 96 miles from the Cherokee town of Keowee. It grew into a trading post and frontier town on old trading paths.

In November 1775, it saw one of the first land battles of the Revolution in the South, between Patriot and Loyalist militias. In 1781, British-allied Loyalists held a star-shaped earthen fort here. American General Nathanael Greene laid siege for 28 days, the longest field siege of the war. His engineer, Thaddeus Kosciuszko, even dug a tunnel toward the fort. When British reinforcements approached, Greene withdrew, but the British soon abandoned Ninety Six anyway.

Ninety Six National Historic Site, created in 1976, preserves the star fort's earthworks and the remains of Kosciuszko's tunnel.""",
'trivia':[T("Where does the name Ninety Six come from?",["96 settlers","The believed distance in miles to a Cherokee town","The year 1796","96 cannons"],1,"The town of Keowee."),
T("How long was Greene's siege?",["28 days","8 days","96 days","2 days"],0,"The longest field siege of the war."),
T("Who dug a tunnel toward the fort?",["Kosciuszko","Lafayette","Daniel Boone","Francis Marion"],0,"Its remains can still be seen.")],'refs':R('nisi')}
L['reer']={'story':"""In November 1861, Union forces captured the Sea Islands around Beaufort, South Carolina. White planters fled, leaving behind about 10,000 enslaved people. The region became the site of the Port Royal Experiment, an early test of what freedom could look like. Freed people farmed for wages, bought land, and went to school. In 1862, teachers from the North opened the Penn School on St. Helena Island, one of the first schools for formerly enslaved people.

On January 1, 1863, the Emancipation Proclamation was read aloud at Camp Saxton to Black soldiers of the 1st South Carolina Volunteers and freed people, who spontaneously sang "My Country, 'Tis of Thee." Robert Smalls, who in 1862 had escaped slavery by commandeering a Confederate ship, the Planter, later became a congressman and bought the Beaufort house where he had been enslaved.

The Reconstruction Era National Historical Park, created as a monument in 2017 and a park in 2019, is the first national park focused on Reconstruction, the period after the Civil War when the nation tried to rebuild with freedom and equal rights.""",
'trivia':[T("What was the Port Royal Experiment?",["A science lab","An early test of freedom for formerly enslaved people","A naval battle","A farm study"],1,"On the Sea Islands."),
T("How did Robert Smalls escape slavery?",["By train","By commandeering a Confederate ship","By balloon","By swimming"],1,"The Planter, in 1862."),
T("What 'first' is this park?",["First national park focused on Reconstruction","First park in SC","First school","First fort"],0,"Created in 2017 and 2019.")],'refs':R('reer')}
L['badl']={'story':"""The Lakota called this land mako sica, land bad, and French trappers called it a bad land to cross. Badlands National Park, in southwestern South Dakota, is a maze of sharp ridges, spires and canyons striped in red, tan and white, eroding about an inch a year.

That erosion uncovers some of the richest fossil beds in the world from about 30 million years ago, with ancient rhinos, horses, sabertoothed cats and more. Visitors sometimes spot fossils; the park asks you to report them. Bison, bighorn sheep and the endangered black-footed ferret, reintroduced in 1994, live in the surrounding prairie.

The park's southern Stronghold Unit is on the Pine Ridge Reservation and is managed with the Oglala Sioux Tribe. In 1890, Ghost Dancers gathered on Stronghold Table, shortly before the massacre at Wounded Knee. The Badlands became a national monument in 1939 and a national park in 1978.""",
'trivia':[T("What does mako sica mean?",["Land bad","Red rock","Many bison","High plains"],0,"It's Lakota."),
T("About how fast do the Badlands erode?",["About an inch a year","A foot a day","Not at all","A mile a year"],0,"Revealing fossils."),
T("Which endangered animal was reintroduced in 1994?",["Gray wolf","Black-footed ferret","Grizzly bear","Whooping crane"],1,"It lives in prairie dog towns.")],'refs':R('badl')}
L['jeca']={'story':"""In 1900, brothers Frank and Albert Michaud felt cold air rushing from a hole in a canyon in the Black Hills of South Dakota. Exploring, they found a cave lined with sparkling calcite crystals, like jewels, and named it Jewel Cave. It became a national monument in 1908.

For years only a few miles were known. Then, starting in 1959, rock-climbing couple Herb and Jan Conn spent decades exploring and mapping it, discovering over 60 miles of passages. Explorers are still at work: more than 200 miles have now been mapped, making it one of the longest caves in the world.

Scientists believe Jewel Cave and nearby Wind Cave may hold much more passage yet to be found, as shown by how much air the caves breathe in and out with changes in air pressure.""",
'trivia':[T("Who discovered Jewel Cave?",["Herb and Jan Conn","Frank and Albert Michaud","Lewis and Clark","Jim White"],1,"In 1900."),
T("Why is it called Jewel Cave?",["Gold inside","Sparkling calcite crystals","Hidden treasure","It's shaped like a ring"],1,"They look like jewels."),
T("About how much has been mapped?",["2 miles","More than 200 miles","20 miles","2,000 miles"],1,"It's one of the longest caves in the world.")],'refs':R('jeca')}
L['mimi']={'story':"""During the Cold War, the United States buried 1,000 Minuteman nuclear missiles in underground silos across the Great Plains, ready to launch within minutes. In South Dakota, a field of 150 missiles was controlled by teams of two Air Force officers working 24-hour shifts in underground launch control centers.

Minuteman Missile National Historic Site, created in 1999, preserves two of these sites: the Delta-01 Launch Control Facility, where officers lived and worked below ground beside the launch keys, and the Delta-09 missile silo, where you can look through a glass cover at an unarmed missile.

The South Dakota missiles were deactivated in the early 1990s under the START arms reduction treaty with the Soviet Union. The site tells the story of nuclear deterrence and the threat of nuclear war.""",
'trivia':[T("How many Minuteman missiles were buried across the Great Plains?",["100","1,000","10,000","50"],1,"Ready to launch within minutes."),
T("How many officers worked in each launch control center?",["One","Two","Ten","Fifty"],1,"On 24-hour shifts."),
T("Which treaty led to the missiles being deactivated?",["START","Versailles","NATO","Kyoto"],0,"In the early 1990s.")],'refs':R('mimi')}
L['mnrr']={'story':"""Most of the Missouri River has been tamed by dams. But along the border of South Dakota and Nebraska, two stretches still flow much as they did when Lewis and Clark paddled upstream in 1804, shifting their channels and building sandbars and islands. The Missouri National Recreational River protects about 100 miles of them.

Lewis and Clark camped along here and climbed Spirit Mound, a hill the local people believed was home to tiny spirits. The river corridor is home to bald eagles, piping plovers and the pallid sturgeon, a prehistoric-looking fish that's now endangered.

Today people paddle, fish and camp along the river, seeing one of the last places where the Big Muddy looks the way the explorers saw it.""",
'trivia':[T("Which explorers paddled this river in 1804?",["Lewis and Clark","Coronado","Marquette and Joliet","Pike"],0,"They climbed Spirit Mound."),
T("Why is this stretch special?",["It's still free-flowing","It's frozen","It's man-made","It's underground"],0,"Most of the Missouri is dammed."),
T("Which endangered fish lives here?",["Pallid sturgeon","Salmon","Bluegill","Trout"],0,"It looks prehistoric.")],'refs':R('mnrr')}
L['moru']={'story':"""Between 1927 and 1941, sculptor Gutzon Borglum and about 400 workers carved the faces of four presidents into a granite mountain in the Black Hills of South Dakota: George Washington, Thomas Jefferson, Theodore Roosevelt and Abraham Lincoln. Each face is about 60 feet tall. They removed about 450,000 tons of rock, mostly with dynamite, and no one died during the work. Borglum died in 1941, and his son Lincoln finished the project.

The Black Hills are sacred to the Lakota, who know the mountain as the Six Grandfathers. The 1868 Treaty of Fort Laramie promised the Black Hills to the Lakota, but after gold was found, the U.S. took them. In 1980 the Supreme Court ruled the land was taken illegally and awarded payment; the Lakota have refused the money, seeking the land's return.

Mount Rushmore draws about 2 million visitors a year. Behind Lincoln's head is an unfinished Hall of Records.""",
'trivia':[T("Which four presidents are on Mount Rushmore?",["Washington, Jefferson, T. Roosevelt, Lincoln","Washington, Adams, Lincoln, Grant","Jefferson, Madison, Lincoln, FDR","Washington, Lincoln, Kennedy, Reagan"],0,"Carved 1927–1941."),
T("What do the Lakota call the mountain?",["The Six Grandfathers","Paha Sapa only","Bear Butte","Thunder Peak"],0,"The Black Hills are sacred to them."),
T("Who was the sculptor?",["Gutzon Borglum","Daniel Chester French","Augustus Saint-Gaudens","Korczak Ziolkowski"],0,"His son finished the work.")],'refs':R('moru')}
L['wica']={'story':"""Wind Cave breathes. When the air pressure outside drops, air rushes out of its small natural entrance; when pressure rises, air rushes in. In 1881, brothers Jesse and Tom Bingham heard a whistling and, as the story goes, had a hat blown off by the wind from the hole.

In 1903, Wind Cave became the first cave in the world to be protected as a national park. It's famous for boxwork, thin blades of calcite that form a honeycomb pattern, and it has more of it than anywhere else on Earth. More than 160 miles of passages have been mapped.

For the Lakota, Wind Cave is sacred. Their tradition holds that the people and the bison emerged from the underworld here. Above ground, the park protects prairie where a herd of bison, descended from animals brought from the Bronx Zoo in 1913, still roams.""",
'trivia':[T("Why is it called Wind Cave?",["It's windy outside","Air rushes in and out of the entrance","Wind carved it","It's shaped like a horn"],1,"It follows air pressure changes."),
T("What 'first' is Wind Cave?",["First cave protected as a national park","Deepest cave","First cave discovered","Hottest cave"],0,"In 1903."),
T("What is boxwork?",["Honeycomb blades of calcite","A wooden fence","Bat nests","Crystals of ice"],0,"Wind Cave has the most on Earth.")],'refs':R('wica')}
L['anjo']={'story':"""Andrew Johnson never went to school. He was apprenticed to a tailor as a boy, ran away, and settled in Greeneville, Tennessee, where he opened a tailor shop. His wife, Eliza, helped him improve his reading and writing. The tailor shop became a gathering place for political debate, and Johnson rose to mayor, congressman, governor and senator.

When the Civil War began, Johnson was the only senator from a seceding state who stayed loyal to the Union. Lincoln chose him as vice president in 1864. When Lincoln was assassinated in April 1865, Johnson became the 17th president. He clashed with Congress over Reconstruction, opposing protections for formerly enslaved people, and in 1868 he became the first president to be impeached. The Senate acquitted him by a single vote.

The site includes his tailor shop, his homes, and his grave on a hill, where he was buried wrapped in an American flag with a copy of the Constitution under his head.""",
'trivia':[T("What was Andrew Johnson's first trade?",["Farmer","Tailor","Blacksmith","Printer"],1,"His tailor shop still stands."),
T("What 'first' is Johnson known for?",["First president impeached","First president born in a log cabin","First Tennessee president","First Democrat"],0,"Acquitted by one vote in 1868."),
T("What was Johnson buried with?",["His scissors","A copy of the Constitution","A Bible only","Nothing"],1,"Wrapped in an American flag.")],'refs':R('anjo')}
L['obed']={'story':"""On the Cumberland Plateau in eastern Tennessee, the Obed River and its tributaries, Clear Creek, Daddys Creek and the Emory River, have carved sandstone gorges as deep as 500 feet. The Obed Wild and Scenic River, protected in 1976, covers about 45 miles of these streams.

It's known for some of the best whitewater paddling in the Southeast, especially in winter and spring when the water is high, and for its cliffs, which draw rock climbers from across the country.

The gorges also shelter rare plants and fish, and a quiet forest of hemlock, rhododendron and mountain laurel.""",
'trivia':[T("How deep are the Obed's gorges?",["About 50 feet","As deep as 500 feet","5,000 feet","5 feet"],1,"They're carved in sandstone."),
T("What is the Obed famous for?",["Whitewater and rock climbing","Skiing","Surfing","Caves"],0,"Especially in winter and spring."),
T("Which plateau is the Obed on?",["Cumberland Plateau","Ozark Plateau","Colorado Plateau","Allegheny Plateau"],0,"In eastern Tennessee.")],'refs':R('obed')}
L['shil']={'story':"""On the morning of April 6, 1862, Confederate General Albert Sidney Johnston's army surprised Union General Ulysses S. Grant's troops camped near Pittsburg Landing on the Tennessee River, around a small log church called Shiloh, a Hebrew word meaning "place of peace." Union lines fell back, but troops held for hours in a thicket called the Hornet's Nest. Johnston was shot and bled to death, the highest-ranking officer killed in the war.

Reinforcements arrived overnight, and on April 7 the Union drove the Confederates from the field. The two days produced about 23,700 casualties, more than all of America's earlier wars combined. The country realized the war would be long and terrible.

Shiloh National Military Park also includes the Shiloh Indian Mounds, built by Mississippian people about 800 years ago, and a unit at Corinth, Mississippi, a key railroad crossing the armies fought over.""",
'trivia':[T("What does 'Shiloh' mean?",["Place of peace","Battlefield","River crossing","Hill"],0,"It was the name of a log church."),
T("What was the thicket where Union troops held called?",["Hornet's Nest","Devil's Den","The Wheatfield","Bloody Pond only"],0,"They held for hours."),
T("Which general was killed at Shiloh?",["Albert Sidney Johnston","Stonewall Jackson","Grant","Sherman"],0,"The highest-ranking officer killed in the war.")],'refs':R('shil')}
L['stri']={'story':"""On December 31, 1862, near Murfreesboro, Tennessee, Confederate General Braxton Bragg's army attacked Union General William Rosecrans's army along Stones River. The Confederates pushed the Union line back, but it held. After a pause on New Year's Day, Bragg attacked again on January 2, 1863, and was driven back by massed Union artillery. Bragg retreated.

It was one of the bloodiest battles of the war for its size, with nearly a third of the soldiers becoming casualties. After the Union defeat at Fredericksburg weeks earlier, the victory lifted Northern spirits; Lincoln wrote to Rosecrans that he had given the nation a hard-earned victory.

On the battlefield stands the Hazen Brigade Monument, built by Union soldiers in 1863, the oldest intact Civil War monument still in its original location.""",
'trivia':[T("Which city is Stones River near?",["Nashville","Murfreesboro","Memphis","Chattanooga"],1,"In Tennessee."),
T("What makes the Hazen Brigade Monument special?",["Oldest intact Civil War monument in its original location","Tallest","Gold-plated","Underwater"],0,"Built by soldiers in 1863."),
T("When did the battle begin?",["December 31, 1862","July 4, 1863","April 12, 1861","May 1864"],0,"It ended January 2, 1863.")],'refs':R('stri')}
