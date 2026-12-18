N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['arpo']={'story':"""In 1686, Henri de Tonti, a French explorer, left a handful of men near the mouth of the Arkansas River to trade with the Quapaw people. That small post was the first European settlement in the lower Mississippi Valley. Over the next two centuries it changed hands from France to Spain to the United States, and moved several times as the river shifted.

In 1783 the post saw the only Revolutionary War fighting in what's now Arkansas, when a British-allied force attacked the Spanish fort in the Colbert Incident. When Arkansas became a territory in 1819, Arkansas Post was its first capital, briefly, before the government moved to Little Rock in 1821.

The Civil War brought one more battle. In January 1863, Union gunboats and troops captured Fort Hindman, a Confederate fort here, taking nearly 5,000 prisoners. Today the memorial preserves the old town site, the Quapaw story, and a quiet bayou landscape that's good for birding.""",
'trivia':[T("Who founded Arkansas Post in 1686?",["Hernando de Soto","Henri de Tonti","La Salle","Bernardo de Gálvez"],1,"Tonti left men to trade with the Quapaw."),
T("Arkansas Post was the first capital of what?",["Louisiana","Arkansas Territory","Missouri","The Confederacy"],1,"The capital moved to Little Rock in 1821."),
T("Which Native nation lived near the post?",["Quapaw","Navajo","Lakota","Seminole"],0,"French traders came to trade with the Quapaw.")],'refs':R('arpo')}
L['buff']={'story':"""In 1972 the Buffalo became the first river in the country to be named a national river. Plans had called for dams that would have flooded the valley; local people and conservationists fought them off, and Congress protected about 135 miles of free-flowing water through the Ozark Mountains.

Tall limestone bluffs line the river, some rising hundreds of feet. Off a side trail, Hemmed-In Hollow Falls drops about 200 feet, often called the tallest waterfall between the Appalachians and the Rockies. Elk, which had vanished from Arkansas, were brought back in the 1980s and now graze the fields near Boxley.

People lived along the river for thousands of years, from bluff-shelter dwellers to the Osage, then Ozark homesteaders. At Rush, a zinc-mining boomtown in the late 1800s and early 1900s, empty stone buildings still stand in the woods.""",
'trivia':[T("What 'first' does the Buffalo hold?",["First national river","Longest river in Arkansas","First dam in the Ozarks","First wild-salmon river"],0,"It was named the first national river in 1972."),
T("Which large animal was brought back to the Buffalo valley?",["Bison","Elk","Black bear","Moose"],1,"Elk were reintroduced in the 1980s."),
T("What was mined at the ghost town of Rush?",["Gold","Coal","Zinc","Copper"],2,"Rush was a zinc boomtown.")],'refs':R('buff')}
L['fosm']={'story':"""Fort Smith began in 1817 as a small army post at the meeting of the Arkansas and Poteau Rivers, on the edge of what would become Indian Territory. Later, thousands of Cherokee, Choctaw and other people forced west on the Trail of Tears passed nearby.

The site is most famous for its courthouse. From 1875 to 1896, Judge Isaac C. Parker presided over the federal court here, with jurisdiction over a huge stretch of Indian Territory. He sentenced about 160 people to death, and 79 were hanged, earning him the name the Hanging Judge. Parker also argued that tribes deserved respect and fair treatment, and he saw his court as bringing law to a lawless region.

To enforce the court's orders, hundreds of deputy U.S. marshals rode into Indian Territory, and many died in the line of duty. One of the best known was Bass Reeves, born enslaved, who became one of the most successful lawmen of the West.""",
'trivia':[T("Which judge is the Fort Smith courthouse famous for?",["Roy Bean","Isaac C. Parker","John Marshall","Wyatt Earp"],1,"He served from 1875 to 1896."),
T("Which famous deputy U.S. marshal rode for the Fort Smith court?",["Bat Masterson","Bass Reeves","Wild Bill Hickok","Pat Garrett"],1,"Reeves was born enslaved and became a legendary lawman."),
T("When was the first fort built?",["1717","1817","1861","1890"],1,"It stood where two rivers meet.")],'refs':R('fosm')}
L['hosp']={'story':"""Rain that fell around 4,000 years ago seeps deep into the Ouachita Mountains, is heated by the earth, and comes back up at about 143°F from 47 springs. People have soaked in it for a very long time, and in 1832, decades before Yellowstone, Congress set the springs aside as a federal reservation, making Hot Springs the oldest area in today's national park system. It became a national park in 1921.

The town grew into a famous spa. Bathhouse Row's eight grand bathhouses, built mostly between 1892 and 1923, offered steam rooms, massage, and treatments that promised cures. Baseball teams held spring training here, and gangsters like Al Capone came to relax.

Today the Fordyce Bathhouse is the park's visitor center, restored to show what a 1915 spa looked like, and two bathhouses still offer baths. You can also fill a jug with spring water for free from public fountains downtown.""",
'trivia':[T("About how hot is the spring water?",["About 80°F","About 143°F","About 212°F","About 300°F"],1,"It averages about 143°F."),
T("Hot Springs was set aside by Congress in which year?",["1832","1872","1916","1921"],0,"That's 40 years before Yellowstone."),
T("Which bathhouse is now the visitor center?",["Buckstaff","Quapaw","Fordyce","Ozark"],2,"It's restored to its 1915 look.")],'refs':R('hosp')}
L['chsc']={'story':"""In September 1957, nine Black students enrolled at Little Rock Central High School, three years after the Supreme Court ruled school segregation unconstitutional. Governor Orval Faubus ordered the Arkansas National Guard to keep them out. On the first day, 15-year-old Elizabeth Eckford arrived alone and walked through a screaming mob, a moment caught in photographs that shocked the nation.

After weeks of standoff, President Eisenhower sent soldiers of the Army's 101st Airborne Division to escort the students inside. They were Ernest Green, Elizabeth Eckford, Jefferson Thomas, Terrence Roberts, Carlotta Walls, Minnijean Brown, Gloria Ray, Thelma Mothershed and Melba Pattillo. Inside, they faced harassment all year. In May 1958 Ernest Green became the school's first Black graduate.

Central High is still a working high school, the only one in the country inside a national historic site. The visitor center across the street tells the Little Rock Nine's story.""",
'trivia':[T("How many students integrated Central High in 1957?",["Three","Six","Nine","Twelve"],2,"They became known as the Little Rock Nine."),
T("Which army division escorted the students?",["1st Cavalry","101st Airborne","82nd Airborne","10th Mountain"],1,"Eisenhower sent the 101st Airborne."),
T("Who was the school's first Black graduate?",["Ernest Green","Terrence Roberts","Melba Pattillo","Jefferson Thomas"],0,"He graduated in May 1958.")],'refs':R('chsc')}
L['peri']={'story':"""On March 7 and 8, 1862, about 26,000 soldiers fought in the hills of northwest Arkansas. Union General Samuel Curtis's army had chased Confederates out of Missouri. Confederate General Earl Van Dorn swung around to attack it from behind, and the fighting raged around Elkhorn Tavern, a stop on the Telegraph Road.

Pea Ridge was unusual for its mix of soldiers: it included Cherokee and other Native troops fighting for the Confederacy, among them men under Stand Watie, who would become the last Confederate general to surrender. On the second day, Union artillery broke the Confederate line and Van Dorn retreated.

The victory kept Missouri in Union hands for most of the war. Today a driving tour follows the battlefield, and a reconstructed Elkhorn Tavern stands where the fighting was fiercest.""",
'trivia':[T("Which building was at the center of the fighting?",["Elkhorn Tavern","Pea Ridge Church","Fort Smith","Telegraph Station"],0,"It stood on the Telegraph Road."),
T("Which state did the Union victory secure?",["Kansas","Missouri","Texas","Tennessee"],1,"Missouri stayed largely in Union hands."),
T("Which Cherokee leader fought at Pea Ridge?",["Sequoyah","Stand Watie","John Ross","Major Ridge"],1,"He later was the last Confederate general to surrender.")],'refs':R('peri')}
L['wicl']={'story':"""William Jefferson Blythe III was born in Hope, Arkansas, on August 19, 1946, three months after his father died in a car accident. While his mother, Virginia, trained as a nurse in New Orleans, the boy lived with his grandparents, Eldridge and Edith Cassidy, in this two-story house on Hervey Street.

His grandmother taught him to read early. His grandfather ran a small grocery store that served both Black and white customers in a segregated town, something Clinton later said shaped his views on race. He later took his stepfather's last name, Clinton.

He went on to become governor of Arkansas and, in 1993, the 42nd president of the United States. The house joined the national park system in 2010, restored to look as it did in the 1940s.""",
'trivia':[T("In which Arkansas town was Bill Clinton born?",["Little Rock","Hope","Hot Springs","Fayetteville"],1,"He was born there in 1946."),
T("Who raised him in this house while his mother trained as a nurse?",["His grandparents","His aunt","A neighbor","His father"],0,"Eldridge and Edith Cassidy."),
T("What was Clinton's birth name?",["William Jefferson Blythe III","William Cassidy","William Jefferson Hope","Bill Roger Clinton"],0,"He later took his stepfather's surname.")],'refs':R('wicl')}
