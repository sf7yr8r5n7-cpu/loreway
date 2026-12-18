N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['bicr']={'story':"""In the spring of 1963, Birmingham was called the most segregated city in America, and civil rights leaders chose it as the place to break segregation open. Martin Luther King Jr., Fred Shuttlesworth and their allies planned the campaign from Room 30 of the A.G. Gaston Motel, a Black-owned motel that is now the heart of this monument. Arrested for marching, King wrote his Letter from Birmingham Jail in April 1963.

In May, thousands of children and teenagers marched out of 16th Street Baptist Church in what became known as the Children's Crusade. In Kelly Ingram Park across the street, Public Safety Commissioner Bull Connor turned police dogs and fire hoses on them. Photos of those scenes went around the world and pushed the city, and the nation, toward change.

Four months later, on September 15, 1963, a Klan bomb exploded at 16th Street Baptist Church and killed four girls: Addie Mae Collins, Cynthia Wesley, Carole Robertson and Denise McNair. The grief helped build support for the Civil Rights Act of 1964. President Obama made these places a national monument in January 2017.""",
'trivia':[T("Where did King and his allies plan the 1963 campaign?",["A.G. Gaston Motel","City Hall","Woolworth's","Alabama State Capitol"],0,"They used Room 30 of the Black-owned motel."),
T("What was the May 1963 youth march called?",["The Long March","The Children's Crusade","Freedom Summer","The Poor People's March"],1,"Thousands of young people marched from 16th Street Baptist Church."),
T("How many girls died in the 1963 church bombing?",["One","Two","Four","Ten"],2,"Addie Mae Collins, Cynthia Wesley, Carole Robertson and Denise McNair.")],'refs':R('bicr')}
L['frri']={'story':"""In 1961 the Supreme Court had already ruled that segregated bus terminals serving interstate travelers were illegal, but across the Deep South the law was ignored. The Congress of Racial Equality sent Black and white volunteers, the Freedom Riders, to ride buses together from Washington, D.C., toward New Orleans and test it.

On Mother's Day, May 14, 1961, a Greyhound bus pulled into Anniston, Alabama. A mob attacked it, slashed the tires, and followed it out of town. A few miles west the bus stopped, and someone threw a firebomb through a window. The riders escaped the smoke only to be beaten. The same day, riders on a Trailways bus were attacked in Anniston and again in Birmingham.

The photo of the burning bus became one of the defining images of the movement. More riders kept coming, hundreds over that summer, and that fall the federal government ordered an end to segregation in interstate bus stations. The monument, created in 2017, includes the old Greyhound station in downtown Anniston and the roadside site where the bus burned.""",
'trivia':[T("What group organized the 1961 Freedom Rides?",["NAACP","CORE","SNCC alone","Urban League"],1,"The Congress of Racial Equality organized the first rides."),
T("What happened to the Greyhound bus outside Anniston?",["It was firebombed","It crashed","It was impounded","It broke down"],0,"A mob firebombed it on May 14, 1961."),
T("What were the Freedom Riders testing?",["Voting laws","Desegregation of interstate bus travel","School integration","Lunch counters only"],1,"Segregated interstate terminals had already been ruled illegal.")],'refs':R('frri')}
L['hobe']={'story':"""On March 27, 1814, at a sharp bend in the Tallapoosa River, General Andrew Jackson's army attacked a fortified town of the Red Sticks, a faction of the Muscogee (Creek) Nation that was fighting American expansion and fellow Creeks who went along with it. The Red Sticks, led by Menawa, had built a log wall across the neck of the peninsula.

Jackson's force included U.S. regulars, Tennessee militia, and Cherokee and Lower Creek allies. While the main force hammered the barricade, Cherokee warriors swam the river and attacked from behind. By evening, about 800 Red Stick warriors had been killed, the bloodiest single day for Native Americans in a war with the United States. A young officer named Sam Houston was badly wounded.

The Treaty of Fort Jackson that August forced the Creek Nation, including the Creeks who had fought beside Jackson, to give up about 23 million acres in what are now Alabama and Georgia. The victory made Jackson a national hero and set the stage for the removal policies he pushed as president.""",
'trivia':[T("Which river forms the 'horseshoe bend'?",["Coosa","Tallapoosa","Chattahoochee","Tennessee"],1,"The battle was fought inside a bend of the Tallapoosa."),
T("Who led the U.S. forces?",["Andrew Jackson","William Henry Harrison","Winfield Scott","Zachary Taylor"],0,"The victory made Jackson famous."),
T("About how many acres did the Treaty of Fort Jackson take from the Creek Nation?",["230,000","2.3 million","23 million","230 million"],2,"About 23 million acres in Alabama and Georgia.")],'refs':R('hobe')}
L['liri']={'story':"""The Little River does something unusual: for most of its length it flows along the top of Lookout Mountain in northeast Alabama. Over millions of years it has cut a canyon into the mountain's sandstone, one of the deepest gorges east of the Mississippi.

The preserve, created in 1992, protects the canyon, waterfalls, and rare plants that grow only on the wet ledges and rocky bars along the river. Little River Falls, near the canyon's head, is the centerpiece, and in wet seasons Grace's High Falls pours over the rim in a long, thin ribbon that's often called the tallest waterfall in Alabama.

A scenic drive follows the rim with overlooks, and the Little River Canyon Center near Fort Payne helps visitors explore. For centuries the canyon country was home to Cherokee communities, until the forced removals of the 1830s.""",
'trivia':[T("On top of which mountain does the Little River flow?",["Lookout Mountain","Cheaha Mountain","Sand Mountain","Monte Sano"],0,"Most of the river runs along Lookout Mountain."),
T("When was the preserve created?",["1916","1964","1992","2015"],2,"It became a national preserve in 1992."),
T("Which waterfall is often called Alabama's tallest?",["Grace's High Falls","Noccalula Falls","DeSoto Falls","Little River Falls"],0,"It's seasonal and pours over the canyon rim.")],'refs':R('liri')}
L['natr']={'story':"""Long before cars, the Natchez Trace was a path through the forests linking the Mississippi River at Natchez with the Cumberland River near Nashville. Chickasaw and Choctaw people used it for generations. In the early 1800s it became the route home for the Kaintucks, boatmen from the Ohio Valley who floated goods down the Mississippi, sold their flatboats for lumber, and walked roughly 450 miles back north.

The Old Trace had its share of danger, rough inns called stands, and famous travelers. In 1809, Meriwether Lewis, of Lewis and Clark, died of gunshot wounds at Grinder's Stand in Tennessee. He is buried beside the Trace. Steamboats soon made the long walk unnecessary, and the path faded.

The Natchez Trace Parkway now runs 444 miles through Mississippi, Alabama and Tennessee, with no commercial trucks and no billboards. Begun in the 1930s, it was finally completed in 2005. Along the way are sunken sections of the original trail, worn deep by countless feet and hooves.""",
'trivia':[T("How long is the Natchez Trace Parkway?",["144 miles","444 miles","844 miles","1,044 miles"],1,"It runs 444 miles from Natchez to near Nashville."),
T("Who were the 'Kaintucks'?",["Fur trappers","Boatmen walking home north","Soldiers","Mail riders only"],1,"They floated goods south, then walked back."),
T("Which explorer died along the Trace in 1809?",["William Clark","Meriwether Lewis","Zebulon Pike","Daniel Boone"],1,"He's buried near Grinder's Stand in Tennessee.")],'refs':R('natr')}
L['natt']={'story':"""The Natchez Trace National Scenic Trail lets you walk where the Old Trace travelers walked. Alongside the 444-mile Natchez Trace Parkway, about 60 miles of footpath in several sections run through Mississippi and Tennessee, from the Rocky Springs area near Port Gibson to the hills around Leiper's Fork.

The original Trace was a footpath before it was a road. Chickasaw and Choctaw people traveled it for generations. In the early 1800s the Kaintucks walked it home from Natchez after selling their flatboats, and mail riders and soldiers used it too. In places the old path is sunk several feet below the forest floor, worn down by feet, hooves and rain.

Hiking the trail today means passing old stand sites, abandoned town sites like Rocky Springs, cypress swamps and hardwood forest, often within a few steps of the parkway but feeling a century away.""",
'trivia':[T("About how many miles of footpath make up the scenic trail?",["About 6","About 60","About 600","About 6,000"],1,"It's in several sections alongside the parkway."),
T("What is a 'sunken trace'?",["A flooded road","A path worn deep into the ground","A tunnel","A bridge"],1,"Centuries of use wore the path below the forest floor."),
T("Which two Native nations traveled the Trace for generations?",["Cherokee and Creek","Chickasaw and Choctaw","Osage and Quapaw","Seminole and Shawnee"],1,"The route crossed Chickasaw and Choctaw lands.")],'refs':R('natt')}
L['ruca']={'story':"""Russell Cave, in the hills of northeast Alabama, was a shelter for people for more than 10,000 years. Its big entrance and steady temperature made it a winter home for hunter-gatherer families, who left behind layer after layer of hearths, tools, bones and pottery.

Amateur archaeologists from Chattanooga began digging in 1953 and realized how deep the record went. The Smithsonian Institution excavated next, in the 1950s, with support from the National Geographic Society, and found evidence of people from the Archaic period to the Mississippian era. National Geographic bought the land and gave it to the nation. President Kennedy proclaimed Russell Cave a national monument in 1961.

Visitors can't explore the deep cave passages, but you can stand in the shelter where families once cooked and worked, and watch demonstrations of ancient skills like flintknapping and spear-throwing with an atlatl.""",
'trivia':[T("For about how long did people use Russell Cave?",["100 years","1,000 years","More than 10,000 years","1 million years"],2,"It holds one of the longest records in the Southeast."),
T("Which organization bought the land and donated it?",["National Geographic Society","Rockefeller Foundation","State of Alabama","Smithsonian"],0,"It then became a national monument in 1961."),
T("What is an atlatl?",["A clay pot","A spear-throwing tool","A canoe","A fish trap"],1,"It added power and distance to a thrown spear.")],'refs':R('ruca')}
L['semo']={'story':"""In early 1965, Black citizens in Selma, Alabama, were still being blocked from registering to vote. After state trooper James Fowler shot activist Jimmie Lee Jackson during a night protest in nearby Marion, organizers called for a march to the state capitol in Montgomery, 54 miles away.

On Sunday, March 7, about 600 marchers led by John Lewis and Hosea Williams crossed the Edmund Pettus Bridge. On the other side, state troopers and deputies attacked them with clubs and tear gas. Television footage of Bloody Sunday shocked the country. Two days later, Martin Luther King Jr. led marchers back to the bridge and turned them around, waiting for a federal court's permission.

On March 21, protected by federalized troops, about 3,200 people set out. By the time they reached Montgomery on March 25, the crowd had grown to about 25,000. That August, President Johnson signed the Voting Rights Act. The route, along U.S. Highway 80, became a national historic trail in 1996.""",
'trivia':[T("Which bridge did marchers cross on Bloody Sunday?",["Edmund Pettus Bridge","Brooklyn Bridge","Tallapoosa Bridge","Dexter Avenue Bridge"],0,"Troopers attacked on the far side."),
T("How long is the route from Selma to Montgomery?",["12 miles","54 miles","154 miles","300 miles"],1,"Marchers covered it March 21–25, 1965."),
T("Which law followed the march in August 1965?",["Civil Rights Act","Voting Rights Act","Fair Housing Act","Equal Pay Act"],1,"President Johnson signed it on August 6.")],'refs':R('semo')}
L['trte']={'story':"""In 1830 Congress passed the Indian Removal Act, giving President Andrew Jackson power to push Native nations of the Southeast west of the Mississippi River. Over the next decade the Cherokee, Muscogee (Creek), Seminole, Chickasaw and Choctaw were forced from their homelands, many at gunpoint.

The Cherokee fought removal in court and won: in Worcester v. Georgia (1832) the Supreme Court ruled in their favor. It didn't stop the government. In 1838, U.S. soldiers rounded up about 16,000 Cherokee and held them in camps before sending them west by land and river in the fall and winter of 1838–39. Thousands died of disease, cold and hunger along the way and in the camps; around 4,000 is a commonly cited estimate.

The Cherokee call it Nunna daul Isunyi, the trail where they cried. The national historic trail, designated in 1987, covers about 5,000 miles of routes across nine states, from the Southeast to Indian Territory in what's now Oklahoma. Markers, roads and river landings along it remember those who made the journey.""",
'trivia':[T("What 1830 law led to forced removals?",["Homestead Act","Indian Removal Act","Dawes Act","Northwest Ordinance"],1,"It gave Jackson power to move tribes west."),
T("Which Supreme Court case ruled for the Cherokee in 1832?",["Marbury v. Madison","Worcester v. Georgia","Dred Scott v. Sandford","Plessy v. Ferguson"],1,"The government ignored the ruling."),
T("About how many states does the trail cross?",["Two","Five","Nine","Twenty"],2,"Routes cross nine states.")],'refs':R('trte')}
L['tuai']={'story':"""In 1941, under pressure from civil rights groups, the Army Air Corps agreed to train Black pilots, but in a separate program. Tuskegee Institute won the contract and built Moton Field, where cadets took primary flight training before moving on to nearby Tuskegee Army Air Field.

That spring, Eleanor Roosevelt visited and asked chief instructor Charles Alfred "Chief" Anderson to take her up. She came back smiling, and the photo helped win support for the program. Between 1941 and 1946, nearly 1,000 Black pilots earned their wings at Tuskegee, along with thousands of mechanics, navigators and support crew.

Flying P-51 Mustangs with red-painted tails, the 332nd Fighter Group escorted bombers over Europe and earned the nickname Red Tails. Their record helped persuade President Truman to desegregate the armed forces in 1948. Moton Field became a national historic site in 1998, with restored hangars telling their story.""",
'trivia':[T("What was the airfield where cadets learned to fly?",["Moton Field","Maxwell Field","Kitty Hawk","Randolph Field"],0,"Primary training happened at Moton Field."),
T("Which first lady flew with instructor 'Chief' Anderson?",["Eleanor Roosevelt","Bess Truman","Mamie Eisenhower","Edith Wilson"],0,"Her 1941 flight boosted the program."),
T("What nickname did the 332nd Fighter Group earn?",["Flying Tigers","Red Tails","Black Sheep","Blue Angels"],1,"Their planes had red-painted tails.")],'refs':R('tuai')}
L['tuin']={'story':"""Tuskegee Institute opened on July 4, 1881, with 30 students and one teacher, a 25-year-old named Booker T. Washington. Classes met in a church and a run-down shanty. Washington believed in education through skilled work, so students made the bricks and raised the buildings of their own campus.

In 1896 Washington recruited George Washington Carver to lead agriculture. Carver taught poor Southern farmers to rotate crops and grow soil-restoring plants like peanuts and sweet potatoes, and he developed hundreds of products from them. His wagon classroom, the Jesup Wagon, carried lessons right to the farms.

The historic site, created in 1974, includes The Oaks, Washington's home built by students, and the George Washington Carver Museum. Tuskegee University is still an active campus around it.""",
'trivia':[T("Who was Tuskegee Institute's first teacher?",["W.E.B. Du Bois","Booker T. Washington","Frederick Douglass","George Washington Carver"],1,"He started with 30 students in 1881."),
T("Which crop is Carver most famous for promoting?",["Cotton","Tobacco","Peanuts","Rice"],2,"Peanuts helped restore worn-out soil."),
T("Who made the bricks for the early campus buildings?",["Hired contractors","The students","The state","Prisoners"],1,"Students learned trades by building the campus.")],'refs':R('tuin')}
