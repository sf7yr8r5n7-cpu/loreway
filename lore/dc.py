N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['afam']={'story':"""More than 200,000 Black soldiers and sailors served the Union in the Civil War, most in the United States Colored Troops. Many had escaped slavery; they fought for the freedom of their families, often for less pay than white soldiers and at greater risk if captured.

This memorial in Washington's U Street neighborhood honors them. Its centerpiece, the Spirit of Freedom sculpture by Ed Hamilton, shows uniformed soldiers and a sailor on one side and a family on the other. It was dedicated in 1998. Curved walls around it, the Wall of Honor, list the names of the more than 209,000 men who served in the USCT, along with their white officers.

Descendants can look up an ancestor's name and find the plaque. Across the street, the African American Civil War Museum tells their stories.""",
'trivia':[T("About how many Black troops served the Union?",["2,000","20,000","More than 200,000","2 million"],2,"Most served in the U.S. Colored Troops."),
T("What is the sculpture called?",["Spirit of Freedom","The Liberator","Emancipation","Freedom's Call"],0,"It's by sculptor Ed Hamilton."),
T("In which D.C. neighborhood is the memorial?",["Georgetown","U Street","Capitol Hill","Anacostia"],1,"It was dedicated in 1998.")],'refs':R('afam')}
L['anac']={'story':"""Anacostia Park stretches along the Anacostia River in southeast Washington, about 1,200 acres of fields, trails, playgrounds and riverbank. The Nacotchtank people, whose name gave the river its name, lived along these shores when Europeans arrived.

In the summer of 1932, thousands of World War I veterans and their families, the Bonus Army, camped on the Anacostia Flats, demanding early payment of bonuses they'd been promised. On July 28, Army troops under General Douglas MacArthur drove them out with tear gas and burned their camp. The images shocked the nation in the middle of the Depression.

Today the park is a neighborhood gathering place, with a roller-skating pavilion, ballfields, boating, and the Anacostia Riverwalk Trail along a river that's slowly being cleaned up.""",
'trivia':[T("Who camped on the Anacostia Flats in 1932?",["Civil War veterans","The Bonus Army","Coxey's Army","Suffragists"],1,"They were World War I veterans."),
T("Which general drove the Bonus Army out?",["Patton","MacArthur","Pershing","Eisenhower alone"],1,"Troops used tear gas and burned the camp."),
T("Which people gave the river its name?",["Nacotchtank","Powhatan","Lenape","Iroquois"],0,"They lived along its shores.")],'refs':R('anac')}
L['bepa']={'story':"""Just steps from the U.S. Capitol, this brick house was headquarters of the National Woman's Party from 1929. The party, led by Alice Paul, used bold tactics to win votes for women. In 1917 its members became the first group to picket the White House, standing silently with banners. Many were arrested and jailed, and some who went on hunger strikes were force-fed.

Their pressure helped push through the 19th Amendment in 1920. Alice Paul then wrote the Equal Rights Amendment, introduced in 1923, and worked for it from this house for decades. The house is named for Paul and for Alva Belmont, a wealthy supporter who helped fund the party.

President Obama made it the Belmont-Paul Women's Equality National Monument in 2016. Inside are banners, furniture and documents from the long fight for women's rights.""",
'trivia':[T("Who led the National Woman's Party?",["Susan B. Anthony","Alice Paul","Elizabeth Cady Stanton","Eleanor Roosevelt"],1,"She also wrote the ERA."),
T("What did suffragists start doing at the White House in 1917?",["Picketing","Dining","Lobbying indoors","Painting"],0,"They were called Silent Sentinels."),
T("Which amendment gave women the right to vote?",["15th","18th","19th","21st"],2,"It was ratified in 1920.")],'refs':R('bepa')}
L['cahi']={'story':"""Pierre L'Enfant's 1791 plan for Washington included small parks wherever avenues met. On Capitol Hill, those parks, like Lincoln Park, Stanton Park and Marion Park, became green squares in residential neighborhoods.

Lincoln Park holds two important statues. The Emancipation Memorial, dedicated in 1876, was paid for mostly by donations from formerly enslaved people, starting with $5 from a freedwoman named Charlotte Scott. Frederick Douglass spoke at its dedication. Its image of a kneeling freed man has long been debated. Across the park, a statue of educator Mary McLeod Bethune, dedicated in 1974, was the first statue of an African American woman in a public park in D.C.

Today these little parks are dog-walking spots, playgrounds and places to sit, with the Capitol dome rising nearby.""",
'trivia':[T("Whose plan created the small parks of Capitol Hill?",["Pierre L'Enfant","Thomas Jefferson","Frederick Law Olmsted","Daniel Burnham"],0,"His 1791 plan placed parks where avenues met."),
T("Who funded the Emancipation Memorial?",["Congress","Formerly enslaved people","A railroad","A newspaper"],1,"Charlotte Scott gave the first $5."),
T("Whose statue in Lincoln Park was dedicated in 1974?",["Harriet Tubman","Mary McLeod Bethune","Sojourner Truth","Rosa Parks"],1,"It was a first for D.C. parks.")],'refs':R('cahi')}
L['cawo']={'story':"""Carter G. Woodson, the son of formerly enslaved parents, worked in West Virginia coal mines as a teenager and didn't attend high school until he was 20. He went on to earn a Ph.D. from Harvard in 1912, only the second African American to do so, after W.E.B. Du Bois.

Woodson believed Black history was being ignored or distorted, so in 1915 he founded the Association for the Study of Negro Life and History. From this rowhouse on Ninth Street NW, where he lived and worked from 1922 until his death in 1950, he published the Journal of Negro History and books for schools.

In February 1926 he launched Negro History Week, timed to the birthdays of Abraham Lincoln and Frederick Douglass. It grew into Black History Month. Woodson is often called the father of Black history. His home became a national historic site in 2003.""",
'trivia':[T("What did Woodson launch in February 1926?",["Juneteenth","Negro History Week","The NAACP","Howard University"],1,"It grew into Black History Month."),
T("Which university gave Woodson his Ph.D.?",["Howard","Harvard","Yale","Oberlin"],1,"He was the second African American to earn one there."),
T("Whose birthdays was the February week timed to?",["Lincoln and Douglass","Washington and Jefferson","King and Parks","Tubman and Truth"],0,"Both were born in February.")],'refs':R('cawo')}
L['choh']={'story':"""On July 4, 1828, President John Quincy Adams broke ground for the Chesapeake and Ohio Canal, planned to carry boats from Washington to the Ohio River. That same day in Baltimore, construction began on the B&O Railroad, its rival. The railroad won the race. The canal reached Cumberland, Maryland, in 1850, about 184.5 miles, and never went farther.

For about 75 years, mule-drawn canal boats carried coal, grain and lumber downriver through 74 lift locks. Families often lived aboard, and lockkeepers lived in small houses beside the locks. Near Paw Paw, West Virginia, workers dug a tunnel more than 3,000 feet long through a mountain. Floods finally ended the canal in 1924.

In 1954, Supreme Court Justice William O. Douglas led a hike along the towpath to stop a plan to pave it into a highway. It worked, and the canal became a national historical park in 1971. Today the towpath is a favorite route for hikers and cyclists.""",
'trivia':[T("What rival project began the same day as the canal?",["The Erie Canal","The B&O Railroad","The National Road","The Pony Express"],1,"Both broke ground on July 4, 1828."),
T("How many lift locks were on the canal?",["7","74","740","24"],1,"Boats climbed about 600 feet."),
T("Who led a 1954 hike to save the canal?",["Justice William O. Douglas","Eleanor Roosevelt","John Muir","Teddy Roosevelt"],0,"The towpath became a park instead of a road.")],'refs':R('choh')}
L['cbpo']={'story':"""The Chesapeake Bay is the largest estuary in the United States, where fresh water from about 150 rivers and streams mixes with salt water from the Atlantic. Its watershed covers about 64,000 square miles in six states and Washington, D.C., and more than 18 million people live in it.

Powhatan, Piscataway, Nanticoke and other peoples fished and farmed around the bay for thousands of years. In 1607 to 1609, Captain John Smith explored and mapped it in a small open boat, traveling about 3,000 miles. His route is now the Captain John Smith Chesapeake National Historic Trail, created in 2006 as the country's first water-based national historic trail.

The bay is famous for blue crabs, oysters and watermen, and for the long effort to clean its waters. The Park Service's Chesapeake Bay office connects visitors with parks, trails and access points all around it.""",
'trivia':[T("What is the Chesapeake Bay?",["The largest U.S. estuary","A freshwater lake","A saltwater lagoon in Florida","A fjord"],0,"Fresh and salt water mix there."),
T("Who explored and mapped the bay in 1607–09?",["Henry Hudson","Captain John Smith","Christopher Newport","Pocahontas"],1,"He traveled about 3,000 miles."),
T("Which seafood is the bay most famous for?",["Lobster","Blue crabs","Salmon","Shrimp"],1,"Blue crabs and oysters are icons.")],'refs':R('cbpo')}
L['cwdw']={'story':"""When the Civil War began, Washington was nearly surrounded by the slave state of Maryland and faced Confederate Virginia across the Potomac. The Union rushed to fortify it. By 1865, a ring of 68 forts and 93 artillery batteries, linked by trenches and roads, circled the capital, making it one of the most heavily defended cities in the world.

The defenses were tested in July 1864, when Confederate General Jubal Early's army reached the edge of the city. At Fort Stevens, on July 11 and 12, President Abraham Lincoln climbed the parapet to watch the fighting and came under enemy fire, the only time a sitting president has. Early pulled back.

Many forts are now neighborhood parks, like Fort Stevens, Fort Totten, Fort Marcy and Fort Dupont, where you can still see the earthworks in the woods.""",
'trivia':[T("About how many forts ringed Washington by 1865?",["8","68","168","680"],1,"There were also 93 batteries."),
T("Which president came under fire at Fort Stevens?",["Lincoln","Grant","Johnson","Davis"],0,"It's the only time a sitting president has."),
T("Which Confederate general attacked in July 1864?",["Robert E. Lee","Jubal Early","Stonewall Jackson","J.E.B. Stuart"],1,"He pulled back after Fort Stevens.")],'refs':R('cwdw')}
L['coga']={'story':"""Constitution Gardens, on the National Mall between the Washington Monument and the Lincoln Memorial, used to be covered with buildings. During World War I, the Navy built huge temporary office buildings here, and they stayed for more than 50 years until they were finally torn down around 1970.

In their place came a 50-acre park of lawns, trees and a lake, dedicated in 1976 for the nation's bicentennial. On a small island in the lake is the Memorial to the 56 Signers of the Declaration of Independence, with each signer's name and signature carved in granite blocks.

It's one of the quieter corners of the Mall, a place to watch ducks and take a break between the big memorials.""",
'trivia':[T("What stood on the site before Constitution Gardens?",["A farm","Temporary Navy buildings","A railroad station","A canal"],1,"They lasted over 50 years."),
T("When was the park dedicated?",["1876","1926","1976","2001"],2,"For the bicentennial."),
T("What memorial sits on the island in the lake?",["Signers of the Declaration","Korean War","Lincoln","George Mason"],0,"It honors 56 signers.")],'refs':R('coga')}
L['dsds']={'story':"""In August 1990, Iraq invaded its neighbor Kuwait. The United States led a coalition of dozens of nations in Operation Desert Shield to protect Saudi Arabia, and then, starting in January 1991, Operation Desert Storm to drive Iraqi forces out. About 700,000 American troops took part. After weeks of air attacks, the ground war lasted about 100 hours before Kuwait was liberated.

The Desert Shield and Desert Storm Memorial, near the Lincoln Memorial at Constitution Avenue and 23rd Street, honors those who served and the several hundred Americans who died. It was built with private donations, including from Kuwait, and was dedicated on October 24, 2026, the newest memorial on the National Mall.

Its design is an oasis between two curving walls shaped like desert dunes, with a long bronze relief of troops in action, and a coalition shield engraved with the names of the countries that joined the effort.""",
'trivia':[T("Which country did the coalition liberate?",["Iraq","Kuwait","Saudi Arabia","Iran"],1,"Iraq had invaded it in 1990."),
T("About how long did the ground war last?",["100 hours","100 days","10 months","1 week"],0,"Air attacks came first."),
T("When was the memorial dedicated?",["1991","2001","2016","2026"],3,"It's the Mall's newest memorial.")],'refs':R('dsds',[["Stars and Stripes · Dedication","https://www.stripes.com/veterans/2026-10-24/desert-shield-desert-storm-memorial-dedication-23249383.html"]])}
L['ddem']={'story':"""Dwight D. Eisenhower grew up in Abilene, Kansas, and became Supreme Allied Commander in Europe during World War II. He planned and ordered the D-Day invasion of Normandy on June 6, 1944, the largest seaborne invasion in history. He later served two terms as the 34th president, ending the Korean War, building the Interstate Highway System, and sending troops to enforce school integration in Little Rock.

The memorial, designed by architect Frank Gehry, opened in September 2020, during the pandemic. Its most striking feature is a huge woven stainless-steel tapestry showing the cliffs at Pointe du Hoc in Normandy in peace time.

Statues show Eisenhower as a general with his troops before D-Day, as president, and as a boy from Kansas, looking out at what he would become.""",
'trivia':[T("Which invasion did Eisenhower command?",["Pearl Harbor","D-Day in Normandy","Iwo Jima","Inchon"],1,"It took place June 6, 1944."),
T("Which architect designed the memorial?",["Maya Lin","Frank Gehry","I.M. Pei","Frank Lloyd Wright"],1,"It opened in 2020."),
T("What big road system did Eisenhower create?",["Route 66","Interstate Highways","Lincoln Highway","Blue Ridge Parkway"],1,"It's formally named for him.")],'refs':R('ddem')}
L['foth']={'story':"""On the night of April 14, 1865, five days after Lee's surrender, President Abraham Lincoln and his wife Mary attended the comedy Our American Cousin at Ford's Theatre. During the third act, actor John Wilkes Booth slipped into the presidential box and shot Lincoln in the head. Booth jumped to the stage, broke his leg, and escaped on horseback.

Soldiers carried the unconscious president across the street to a boarding house owned by William Petersen. He died there at 7:22 the next morning. Booth was found and killed 12 days later in Virginia.

The government took over the theater and used it as offices; in 1893 its floors collapsed, killing 22 clerks. It was restored and reopened as a working theater in 1968. You can see the presidential box, see a play, and visit the Petersen House.""",
'trivia':[T("What play was Lincoln watching?",["Hamlet","Our American Cousin","Uncle Tom's Cabin","The Merchant of Venice"],1,"It was a comedy."),
T("Where did Lincoln die?",["The White House","The Petersen House","Ford's Theatre","A hospital"],1,"It's across the street."),
T("When did Ford's reopen as a working theater?",["1865","1893","1968","2001"],2,"It still stages plays.")],'refs':R('foth')}
L['fodu']={'story':"""Fort Dupont Park, in southeast Washington, is one of the largest city parks in D.C., covering more than 370 acres of forest. During the Civil War, Fort Dupont was one of the earthen forts built to defend the capital, and its walls can still be seen in the woods.

In the 1930s the Civilian Conservation Corps built trails and planted trees here. In the 1970s and 80s, summer concerts in the park's outdoor theater brought in jazz, soul and gospel stars like Ella Fitzgerald and Nancy Wilson, and the series became a beloved neighborhood tradition.

Today the park has hiking and mountain biking trails, community gardens where neighbors grow vegetables, and an ice rink.""",
'trivia':[T("What was Fort Dupont originally?",["A Civil War fort","A farm","A prison","A school"],0,"It helped defend Washington."),
T("What New Deal group built trails here in the 1930s?",["Civilian Conservation Corps","Peace Corps","Red Cross","Boy Scouts"],0,"They also planted trees."),
T("What were the park's famous summer events?",["Rodeos","Jazz and soul concerts","Car races","Fireworks only"],1,"Stars like Ella Fitzgerald performed.")],'refs':R('fodu')}
L['frde']={'story':"""Franklin Delano Roosevelt was elected president four times and led the country through the Great Depression and World War II. He once said he wanted only a small stone memorial, the size of his desk. A block of marble like that sits outside the National Archives. The big memorial came much later.

Designed by landscape architect Lawrence Halprin and dedicated in 1997, the FDR Memorial spreads along the Tidal Basin in four outdoor rooms, one for each of his terms, with waterfalls, quotations carved in granite, and sculptures like a breadline from the Depression. It includes his dog Fala, and Eleanor Roosevelt, the first time a first lady was honored in a presidential memorial.

FDR used a wheelchair after polio but usually hid it in public. After disability activists campaigned, a statue of him in a wheelchair was added at the entrance in 2001.""",
'trivia':[T("How many terms is the memorial organized around?",["Two","Three","Four","Five"],2,"Each term has an outdoor room."),
T("Which dog appears at the memorial?",["Buddy","Fala","Checkers","Bo"],1,"Fala was FDR's Scottish terrier."),
T("What was added in 2001?",["A statue of FDR in a wheelchair","A fountain","A museum","A bell"],0,"Disability activists campaigned for it.")],'refs':R('frde')}
L['frdo']={'story':"""Frederick Douglass escaped from slavery in Maryland in 1838 and became one of the most powerful speakers and writers in American history. He published newspapers, wrote three autobiographies, advised Abraham Lincoln, and fought for the end of slavery and for women's rights.

In 1877 he bought a house called Cedar Hill on a hill in Anacostia, overlooking the city. A neighborhood restriction had barred Black and Irish buyers. Douglass lived here until his death in 1895, writing in a small stone building behind the house that he called the Growlery. His library still holds more than 1,000 books.

His second wife, Helen Pitts Douglass, worked to preserve the house. It became part of the national park system in 1962. From the porch, you can see the Capitol dome.""",
'trivia':[T("What was Douglass's house called?",["Cedar Hill","Monticello","Arlington","The Oaks"],0,"It's in Anacostia."),
T("What did Douglass call his stone study?",["The Den","The Growlery","The Library","The Lodge"],1,"It's behind the house."),
T("In what year did Douglass escape slavery?",["1818","1838","1858","1865"],1,"He escaped from Maryland.")],'refs':R('frdo')}
L['gwmp']={'story':"""The George Washington Memorial Parkway began in 1930 as the Mount Vernon Memorial Highway, built for the 200th anniversary of Washington's birth in 1932. It was one of the first parkways in the country designed for pleasure driving, with stone bridges and views of the Potomac River.

Today the parkway runs along the river in Virginia and Maryland, from Mount Vernon past Alexandria and Arlington toward Great Falls. Along the way are many park sites: Theodore Roosevelt Island, the LBJ Memorial Grove, Gravelly Point to watch planes land at Reagan National Airport, and the Mount Vernon Trail for bikers and runners.

It connects places that tell American history, from Washington's home to the Arlington hills and the cliffs above the Potomac.""",
'trivia':[T("What was the parkway first called?",["Mount Vernon Memorial Highway","Potomac Drive","Lincoln Highway","Arlington Road"],0,"It opened for the 1932 bicentennial."),
T("Whose 200th birthday was it built for?",["Lincoln","Washington","Jefferson","Madison"],1,"Washington was born in 1732."),
T("Which island in the Potomac is part of the parkway?",["Theodore Roosevelt Island","Roosevelt Island NYC","Ellis Island","Mason Neck"],0,"It's a memorial island.")],'refs':R('gwmp')}
L['keaq']={'story':"""Kenilworth Park and Aquatic Gardens is the only national park site devoted to water plants. It started in 1880, when Walter Shaw, a Civil War veteran, planted a few water lilies from his home state of Maine in ponds on his land along the Anacostia River. They thrived, and he turned his hobby into a business selling lilies.

His daughter, Helen Fowler, expanded the gardens and collected lotuses from around the world. The gardens are famous for a lotus grown from ancient seeds found in a dry lake bed in Manchuria, which sprouted after centuries.

The government bought the gardens in 1938. Today they're at their peak in July, when lotus blossoms rise above the ponds, and the boardwalk leads into the last tidal marsh in Washington, D.C.""",
'trivia':[T("What kind of plants is the park devoted to?",["Cacti","Water plants","Roses","Trees"],1,"Especially water lilies and lotus."),
T("Who started the gardens in 1880?",["Walter Shaw","Frederick Douglass","George Washington","Helen Keller"],0,"He planted lilies from Maine."),
T("When are the lotuses at their peak?",["January","April","July","October"],2,"Summer is lotus season.")],'refs':R('keaq')}
L['kowa']={'story':"""The Korean War began in June 1950, when North Korea invaded South Korea, and ended in an armistice on July 27, 1953. About 1.8 million Americans served, and more than 36,000 died. It's sometimes called the Forgotten War.

The memorial, dedicated in 1995, shows 19 stainless-steel soldiers walking through a field in ponchos, as if on patrol in bad weather. Their reflection in a polished granite wall doubles them to 38, a nod to the 38th parallel that divided Korea. Etched into the wall are more than 2,400 faces from photographs of people who served.

In 2022 a Wall of Remembrance was added, listing the names of the more than 36,000 Americans who died and over 7,000 Korean soldiers who fought alongside them in the U.S. Army. Carved nearby are the words Freedom Is Not Free.""",
'trivia':[T("How many soldier statues are there?",["12","19","38","50"],1,"With reflections, they make 38."),
T("Why does the number 38 matter?",["38 states","The 38th parallel","38 battles","38 months"],1,"It divided North and South Korea."),
T("What was added to the memorial in 2022?",["A museum","A Wall of Remembrance with names","A fountain","A flag"],1,"It lists the fallen.")],'refs':R('kowa')}
L['lyba']={'story':"""Lyndon Baines Johnson Memorial Grove, on Columbia Island in the Potomac, is a quiet grove of white pines, dogwoods and azaleas. It was dedicated in 1976, three years after Johnson's death, and is one of the few memorials to a president that's mostly a landscape.

At its center stands a rough granite monolith from Texas, Johnson's home state. Paths wind among the trees, and you can see the Washington Monument and Capitol across the river.

The grove honors his love of nature and the work of his wife, Lady Bird Johnson, who led a national campaign to beautify highways and cities with flowers and trees. As president, Johnson signed dozens of conservation laws, including the Wilderness Act.""",
'trivia':[T("What stands at the center of the grove?",["A statue","A Texas granite monolith","A fountain","A flagpole"],1,"It's from Johnson's home state."),
T("Which first lady led a beautification campaign?",["Jackie Kennedy","Lady Bird Johnson","Eleanor Roosevelt","Pat Nixon"],1,"She planted flowers and trees across the country."),
T("Which conservation law did LBJ sign in 1964?",["Wilderness Act","Antiquities Act","Organic Act","Clean Air Act of 1990"],0,"He signed many conservation laws.")],'refs':R('lyba')}
L['linc']={'story':"""The Lincoln Memorial was dedicated on May 30, 1922. Architect Henry Bacon modeled it on a Greek temple, with 36 columns for the 36 states in the Union when Lincoln died. Inside, Daniel Chester French's statue of a seated Lincoln, 19 feet tall, was carved from 28 blocks of Georgia marble. The Gettysburg Address and Lincoln's Second Inaugural Address are carved on the walls.

The memorial became a stage for civil rights. On Easter Sunday 1939, after the Daughters of the American Revolution refused to let Black singer Marian Anderson perform in their hall, she sang on the memorial steps to about 75,000 people. On August 28, 1963, Martin Luther King Jr. gave his I Have a Dream speech from those same steps. A marker shows where he stood.

At its dedication, the audience was segregated. Robert Moton, president of Tuskegee Institute, gave a speech, but was seated apart from the white guests.""",
'trivia':[T("How many columns does the memorial have?",["13","36","50","100"],1,"One for each state when Lincoln died."),
T("Who sang on the steps on Easter Sunday 1939?",["Billie Holiday","Marian Anderson","Mahalia Jackson","Ella Fitzgerald"],1,"About 75,000 people came."),
T("What famous speech was given here in 1963?",["Gettysburg Address","I Have a Dream","Ich bin ein Berliner","Four Freedoms"],1,"A marker shows where King stood.")],'refs':R('linc')}
L['mlkm']={'story':"""The Martin Luther King Jr. Memorial opened in 2011, the first memorial on the National Mall honoring an African American and one of the few honoring someone who wasn't a president. It sits on the Tidal Basin between the Lincoln and Jefferson Memorials.

Its design comes from a line in King's I Have a Dream speech: "out of the mountain of despair, a stone of hope." Visitors walk through a split Mountain of Despair to reach the Stone of Hope, from which a 30-foot granite figure of King emerges, arms crossed, looking out across the water. It was carved by Chinese sculptor Lei Yixin.

A curving wall holds 14 quotes from King's speeches and writings. The memorial's address, 1964 Independence Avenue, recalls the year the Civil Rights Act became law.""",
'trivia':[T("What emerges from the Stone of Hope?",["A dove","A granite figure of King","A flame","A bell"],1,"It's about 30 feet tall."),
T("What's the memorial's street address number?",["1963","1964","1968","2011"],1,"It recalls the Civil Rights Act."),
T("Which speech inspired the design?",["Letter from Birmingham Jail","I Have a Dream","I've Been to the Mountaintop","Beyond Vietnam"],1,"'Out of the mountain of despair, a stone of hope.'")],'refs':R('mlkm')}
L['mamc']={'story':"""Mary McLeod Bethune was born in South Carolina in 1875, the 15th of 17 children of formerly enslaved parents. In 1904 she started a school for Black girls in Florida with $1.50, which grew into Bethune-Cookman University.

In 1935 she founded the National Council of Negro Women, bringing together dozens of Black women's organizations. She advised President Franklin Roosevelt and led his informal "Black Cabinet" of African American advisers. From 1943 to 1949 she lived in this Vermont Avenue townhouse, which was also the council's first headquarters.

The house became a national historic site in 1982. It holds the National Archives for Black Women's History, one of the largest collections of materials on African American women.""",
'trivia':[T("What organization did Bethune found in 1935?",["NAACP","National Council of Negro Women","Urban League","SCLC"],1,"It united many women's groups."),
T("Which president did Bethune advise?",["Hoover","Franklin Roosevelt","Truman","Eisenhower"],1,"She led his 'Black Cabinet.'"),
T("With how much money did she start her school?",["$1.50","$150","$1,500","$15,000"],0,"It grew into Bethune-Cookman University.")],'refs':R('mamc')}
L['nace']={'story':"""National Capital Parks–East manages a dozen park sites east of the Anacostia River and out into Maryland. Together they cover thousands of acres of city parks, historic homes, forests and farms.

They include Anacostia Park, Fort Dupont Park, the Frederick Douglass and Mary McLeod Bethune and Carter G. Woodson national historic sites, Kenilworth Aquatic Gardens, and in Maryland, places like Oxon Hill Farm, where kids can see farm animals, and Greenbelt Park, a forest with a campground minutes from the city.

These parks show a different side of Washington, away from the monuments: neighborhoods, river life, Civil War forts and Black history.""",
'trivia':[T("Which river do many of these parks sit east of?",["Potomac","Anacostia","Hudson","James"],1,"That's how the group got its name."),
T("Which historic site is NOT part of National Capital Parks–East?",["Frederick Douglass NHS","Lincoln Memorial","Kenilworth Aquatic Gardens","Fort Dupont Park"],1,"The Lincoln Memorial is on the National Mall."),
T("What can kids see at Oxon Hill Farm?",["Farm animals","Dinosaurs","Rockets","Pandas"],0,"It's a working historical farm.")],'refs':R('nace')}
L['nama']={'story':"""In 1791, Pierre L'Enfant designed the new capital with a grand, open avenue running west from the Capitol. For a century it didn't look like much: there were gardens, cattle pens, even a railroad station on the Mall. In 1901–02, the McMillan Plan cleared it out and laid the foundation for the long green space and memorials we see today.

The National Mall and Memorial Parks now cover about 1,000 acres and include the Washington Monument, Lincoln and Jefferson Memorials, war memorials, and the cherry trees of the Tidal Basin. It's often called America's front yard.

It's also where Americans come to make their voices heard: inaugurations, celebrations, and huge protests and marches, from the 1963 March on Washington to many since.""",
'trivia':[T("Who designed the original plan for the Mall?",["Pierre L'Enfant","Thomas Jefferson","Benjamin Banneker alone","Robert Mills"],0,"His plan dates to 1791."),
T("What plan cleared the Mall in 1901–02?",["McMillan Plan","L'Enfant Plan","New Deal","Burnham Project"],0,"It removed a railroad station."),
T("What's the Mall often called?",["America's front yard","The Green Mile","The People's Park","Capitol Square"],0,"It's a stage for national events.")],'refs':R('nama')}
L['paav']={'story':"""Pennsylvania Avenue links the Capitol and the White House, and it's sometimes called America's Main Street. Thomas Jefferson rode it after his second inauguration in 1805, starting a tradition: nearly every president since has paraded down it after being sworn in. Funeral processions and victory parades have passed here too, like the Grand Review of the Union Armies in 1865.

By the 1960s the avenue had become shabby. John F. Kennedy is said to have noticed during his 1961 inaugural parade and called for a fix. In 1965 it was named a national historic site, and decades of work brought new buildings, plazas and trees.

Along the way today are Freedom Plaza, the U.S. Navy Memorial, the Old Post Office tower and the National Archives.""",
'trivia':[T("What does Pennsylvania Avenue connect?",["Capitol and White House","Lincoln and Jefferson Memorials","Georgetown and Arlington","Union Station and the Mall"],0,"It's America's Main Street."),
T("Who began the inaugural parade tradition in 1805?",["Washington","Jefferson","Madison","Adams"],1,"He rode it after his second inauguration."),
T("Which president pushed to fix up the avenue?",["Eisenhower","Kennedy","Nixon","Reagan"],1,"He noticed it during his 1961 parade.")],'refs':R('paav')}
L['pohe']={'story':"""The Potomac Heritage National Scenic Trail isn't one trail but a network of trails linking the Chesapeake Bay to the Allegheny Highlands. Designated in 1983, it connects paths in Virginia, Maryland, Washington, D.C., and Pennsylvania.

Major pieces include the Mount Vernon Trail along the Virginia shore, the C&O Canal towpath, and the Great Allegheny Passage, which continues on to Pittsburgh. Together they let hikers and cyclists follow the Potomac River from the tidewater to the mountains.

The trail passes places where George Washington surveyed land, where Native people traveled, and where Civil War armies crossed the river.""",
'trivia':[T("What does the trail network connect?",["Chesapeake Bay and the Allegheny Highlands","Maine and Georgia","Boston and New York","Ohio and Indiana"],0,"It follows the Potomac."),
T("Which canal's towpath is part of it?",["Erie Canal","C&O Canal","Panama Canal","Miami Canal"],1,"The towpath runs 184.5 miles."),
T("When was it designated?",["1883","1933","1983","2013"],2,"It's a national scenic trail.")],'refs':R('pohe')}
L['rocr']={'story':"""Rock Creek Park, created by Congress in 1890, was one of the first large city parks set aside by the federal government. It runs through the middle of northwest Washington along Rock Creek, more than 1,700 acres of forest, meadows and trails.

President Theodore Roosevelt loved it. He took guests on punishing point-to-point hikes, climbing rocks and wading the creek rather than going around. The park also holds Peirce Mill, a gristmill from the 1820s that still grinds grain, and Fort Stevens, where Lincoln came under fire in 1864.

Today it has miles of trails, horseback riding, a nature center with the only planetarium in the national park system, and deer, foxes and owls in the middle of a city.""",
'trivia':[T("When was Rock Creek Park created?",["1790","1890","1990","1940"],1,"It was one of the first federal city parks."),
T("Which president took guests on rugged hikes here?",["Lincoln","Theodore Roosevelt","Wilson","Coolidge"],1,"He went over obstacles, not around."),
T("What old building still grinds grain?",["Peirce Mill","Glen Echo Mill","Mount Vernon Mill","Great Falls Mill"],0,"It dates to the 1820s.")],'refs':R('rocr')}
L['whho']={'story':"""The cornerstone of the White House was laid in October 1792. It was designed by Irish-born architect James Hoban and built by enslaved and free workers, including immigrant stonemasons. John Adams was the first president to live in it, moving in in 1800.

During the War of 1812, British troops burned it on August 24, 1814. First Lady Dolley Madison made sure Gilbert Stuart's portrait of George Washington was saved before she fled. The house was rebuilt, and by 1901 Theodore Roosevelt had made "White House" its official name. In 1948, when the old structure was found to be unsafe, Harry Truman's family moved out while the inside was completely rebuilt within the original walls.

President's Park, managed by the Park Service, includes the White House grounds, Lafayette Square to the north, and the Ellipse to the south, where the National Christmas Tree is lit each year.""",
'trivia':[T("Who was the first president to live in the White House?",["George Washington","John Adams","Thomas Jefferson","James Madison"],1,"He moved in in 1800."),
T("Who burned the White House in 1814?",["The French","The British","Confederates","Rioters"],1,"It was during the War of 1812."),
T("Which painting did Dolley Madison save?",["Declaration of Independence","Gilbert Stuart's Washington","Lincoln's portrait","Washington Crossing the Delaware"],1,"She saved it before fleeing.")],'refs':R('whho')}
L['this']={'story':"""Theodore Roosevelt Island is an 88-acre wooded island in the Potomac River, a living memorial to the president who protected about 230 million acres of public land. Before it was a memorial, it was Analostan Island, home of the Mason family's plantation, and earlier a place used by the Nacotchtank people. During the Civil War, the 1st U.S. Colored Infantry trained here.

The Theodore Roosevelt Memorial Association bought the island in 1931 and gave it to the nation, and the land was allowed to grow back into forest. In 1967 a memorial plaza was dedicated with a 17-foot bronze statue of Roosevelt, arm raised as if giving a speech, and stone tablets carved with his words on nature, youth, manhood and the state.

There are no cars on the island. You walk across a footbridge from Virginia and follow trails through woods and marshes.""",
'trivia':[T("What was the island called before?",["Analostan Island","Mason Neck","Columbia Island","Roosevelt Isle"],0,"It was the Mason family's plantation."),
T("How tall is the Roosevelt statue?",["7 feet","17 feet","27 feet","70 feet"],1,"It was dedicated in 1967."),
T("How do visitors reach the island?",["Ferry","A footbridge","A road bridge","A tunnel"],1,"There are no cars on the island.")],'refs':R('this')}
L['thje']={'story':"""The Jefferson Memorial was dedicated on April 13, 1943, the 200th anniversary of Thomas Jefferson's birth. Architect John Russell Pope gave it a round, domed design like the Pantheon in Rome, a style Jefferson loved and used at Monticello and the University of Virginia.

Because metal was needed for World War II, the 19-foot statue of Jefferson inside was first made of painted plaster. The bronze statue replaced it in 1947. Around the walls are passages from the Declaration of Independence and Jefferson's other writings.

The memorial stands on the Tidal Basin, surrounded by cherry trees given by the city of Tokyo in 1912. When workers began cutting trees to build the memorial in 1938, a group of women chained themselves to the trees in protest. Some trees were lost, but the memorial was built.""",
'trivia':[T("What was the first statue inside made of?",["Bronze","Plaster","Marble","Wood"],1,"Metal was needed for the war."),
T("Which ancient building inspired the design?",["Parthenon","Pantheon","Colosseum","Pyramid"],1,"Jefferson loved that style."),
T("Which city gave the famous cherry trees?",["Kyoto","Tokyo","Osaka","Seoul"],1,"They were a gift in 1912.")],'refs':R('thje')}
L['vive']={'story':"""In 1981 a design contest drew 1,421 entries for a memorial to Americans who served in the Vietnam War. The winner was Maya Lin, a 21-year-old architecture student at Yale. Her design was simple and radical: two long black granite walls cut into the earth, meeting in a V, carved with the names of the dead.

Many people objected at first, saying it looked like a scar. Today it's one of the most visited and moving memorials in the country. More than 58,000 names are listed in the order they died, starting and ending at the center, so the war's beginning and end meet. The polished stone reflects visitors as they search for names, and people leave letters, photos and medals, which the Park Service collects and saves.

The memorial was dedicated in 1982. A statue of three servicemen was added in 1984, and the Vietnam Women's Memorial in 1993.""",
'trivia':[T("Who designed the Wall?",["Maya Lin","Frank Gehry","I.M. Pei","Jan Scruggs"],0,"She was a 21-year-old Yale student."),
T("About how many names are on the Wall?",["5,800","More than 58,000","580,000","580"],1,"They're listed in order of death."),
T("What happens to items left at the Wall?",["They're thrown away","The Park Service saves them","They're sold","They're burned"],1,"They're kept in a collection.")],'refs':R('vive')}
L['wamo']={'story':"""The Washington Monument's cornerstone was laid on July 4, 1848. Then construction stopped for over 20 years, because of money troubles, politics and the Civil War. When work resumed, the builders couldn't get marble from the same quarry, so you can still see a change in color about 150 feet up.

It was finished on December 6, 1884, topped with a small pyramid of aluminum, then a rare metal. At about 555 feet, it was the tallest structure in the world until the Eiffel Tower opened in 1889, and it's still the tallest stone structure of its kind. Inside the walls are about 190 carved memorial stones donated by states, cities, groups and other countries.

An earthquake in 2011 cracked the stones and closed the monument for nearly three years. Today an elevator carries visitors to the top for views across Washington.""",
'trivia':[T("Why does the monument change color partway up?",["Paint","Different marble after a long pause","Lightning","Pollution"],1,"Work stopped for over 20 years."),
T("What metal was used for its tip?",["Gold","Aluminum","Copper","Silver"],1,"Aluminum was rare then."),
T("Which structure passed it as world's tallest in 1889?",["Statue of Liberty","Eiffel Tower","Empire State Building","Brooklyn Bridge"],1,"The Eiffel Tower opened in 1889.")],'refs':R('wamo')}
L['wwim']={'story':"""More than 4.7 million Americans served in World War I, and 116,516 died. For decades there was no national memorial in Washington to honor them. In 2014 Congress chose Pershing Park, a small park near the White House named for General John J. Pershing, who led the American Expeditionary Forces, as the site.

The memorial was formally opened with a flag raising on April 16, 2021. Its centerpiece, a 58-foot-long bronze relief called A Soldier's Journey by sculptor Sabin Howard, was unveiled in September 2024. Its 38 figures follow one American soldier as he leaves his family, goes to war, fights, and comes home changed.

Each evening, a bugler plays taps at the memorial. Pershing's statue still stands in the park.""",
'trivia':[T("How many Americans died in World War I?",["About 16,000","116,516","1.1 million","416,000"],1,"More than 4.7 million served."),
T("Which general is the park named for?",["Pershing","MacArthur","Patton","Grant"],0,"He led the American Expeditionary Forces."),
T("What is the bronze sculpture called?",["A Soldier's Journey","The Doughboy","Over There","Heroes Return"],0,"It has 38 figures.")],'refs':R('wwim',[["NPS · World War I Memorial","https://www.nps.gov/places/000/national-world-war-i-memorial.htm"]])}
L['wwii']={'story':"""About 16 million Americans served in World War II, and more than 400,000 died. The World War II Memorial, dedicated on May 29, 2004, sits at the center of the National Mall between the Washington Monument and the Lincoln Memorial.

Its 56 granite pillars, arranged in a circle around a pool and fountains, stand for the states and territories at the time, and two arches are labeled Atlantic and Pacific for the two theaters of war. The Freedom Wall holds 4,048 gold stars, each representing 100 Americans who died. Bronze panels show scenes from home and battle.

Look carefully and you might find a hidden engraving of Kilroy, a cartoon figure peeking over a wall, which soldiers drew all over the world during the war.""",
'trivia':[T("How many pillars does the memorial have?",["13","48","56","100"],2,"They represent states and territories."),
T("Each gold star on the Freedom Wall represents how many deaths?",["1","10","100","1,000"],2,"There are 4,048 stars."),
T("What cartoon is hidden on the memorial?",["Mickey Mouse","Kilroy","Popeye","Snoopy"],1,"Soldiers drew 'Kilroy was here' everywhere.")],'refs':R('wwii')}
L['frst']={'story':"""On December 7, 1787, Delaware became the first state to ratify the U.S. Constitution, which is why it's called the First State. First State National Historical Park, made a national park unit in 2013, tells Delaware's early story through a group of sites in Delaware and nearby Pennsylvania.

The story starts with the Lenape people. In 1638, Swedish colonists landed at Fort Christina, in what's now Wilmington, founding New Sweden. Old Swedes Church, built in 1699, is one of the oldest churches still standing in the country. Later came the Dutch and the English. At the New Castle Court House on June 15, 1776, Delaware's leaders voted to separate from both Britain and Pennsylvania.

The park also includes Dover Green, where the Constitution was ratified, and the John Dickinson Plantation, home of the "Penman of the Revolution," who freed the people he enslaved in the 1770s and 80s.""",
'trivia':[T("Why is Delaware called the First State?",["First colony","First to ratify the Constitution","First to declare war","First to join the Union army"],1,"It ratified on December 7, 1787."),
T("Who founded New Sweden in 1638?",["Dutch traders","Swedish colonists","English Quakers","French priests"],1,"They landed at Fort Christina."),
T("When was Old Swedes Church built?",["1638","1699","1776","1787"],1,"It's one of the oldest churches still standing.")],'refs':R('frst')}
