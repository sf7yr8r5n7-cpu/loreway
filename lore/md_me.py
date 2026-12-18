N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['anti']={'story':"""On September 17, 1862, Confederate General Robert E. Lee's army, on its first invasion of the North, met Union General George McClellan's army along Antietam Creek near Sharpsburg, Maryland. In about 12 hours of fighting, through a cornfield, along a sunken farm road soon called Bloody Lane, and across a stone bridge later named for Union General Ambrose Burnside, about 23,000 soldiers were killed, wounded or missing. It was the bloodiest single day in American history.

Clara Barton brought supplies and nursed wounded men under fire, earning the name the Angel of the Battlefield. Days later, photographs of the dead by Alexander Gardner went on display in New York, showing Americans the reality of war for the first time.

Lee retreated to Virginia. That gave President Lincoln the victory he needed, and on September 22, 1862, he issued the preliminary Emancipation Proclamation. Antietam National Battlefield's roads and fields still look much as they did in 1862.""",
'trivia':[T("What record does Antietam hold?",["Longest battle","Bloodiest single day in U.S. history","First battle of the war","Largest cavalry fight"],1,"About 23,000 casualties."),
T("What was the sunken road nicknamed?",["Bloody Lane","Dead Angle","Hornet's Nest","Devil's Den"],0,"Fighting there was fierce."),
T("What did Lincoln issue after Antietam?",["Gettysburg Address","Preliminary Emancipation Proclamation","Homestead Act","Draft law"],1,"On September 22, 1862.")],'refs':R('anti')}
L['asis']={'story':"""Assateague Island is a 37-mile barrier island stretching from Maryland into Virginia, with beaches, dunes, marshes and pine forests. In the 1950s, developers laid out a resort town with thousands of lots on the island. Then, in March 1962, a huge nor'easter called the Ash Wednesday storm smashed through, destroying roads and buildings. In 1965 the island became a national seashore instead.

Assateague is famous for its wild horses. Legend says they swam ashore from a wrecked Spanish ship; more likely they descend from horses colonists let loose to graze. The Maryland herd is managed by the Park Service. The Virginia herd, owned by the Chincoteague Volunteer Fire Company, swims across the channel each July for the Pony Penning, a tradition made famous by the 1947 book Misty of Chincoteague.

Visitors are warned to keep their distance: the horses kick, bite and steal food.""",
'trivia':[T("What stopped a resort town on Assateague?",["A law","The 1962 Ash Wednesday storm","A fire","Wild horses"],1,"The nor'easter destroyed roads and buildings."),
T("Which book made the pony swim famous?",["Black Beauty","Misty of Chincoteague","The Black Stallion","War Horse"],1,"It was published in 1947."),
T("Who owns the Virginia herd?",["The Park Service","Chincoteague Volunteer Fire Company","A ranch","The state"],1,"The ponies swim each July.")],'refs':R('asis')}
L['bawa']={'story':"""The Baltimore–Washington Parkway opened in 1954 as a scenic gateway into the nation's capital. The Park Service manages the southern part, about 19 miles, as a parkway with landscaped medians, stone-faced bridges and no commercial trucks.

It was designed in the tradition of earlier parkways, meant to give drivers a pleasant, park-like approach to Washington rather than a plain highway. Along it are the U.S. Department of Agriculture's research center and NASA's Goddard Space Flight Center.

Today it carries heavy commuter traffic, but its tree-lined edges still make it feel different from the interstates around it.""",
'trivia':[T("When did the parkway open?",["1904","1954","1994","1934"],1,"It's a gateway to the capital."),
T("Which vehicles are banned from the NPS part of the parkway?",["Motorcycles","Commercial trucks","Buses","Bicycles"],1,"It was designed for pleasure driving."),
T("Which space center is near the parkway?",["Johnson","Goddard","Kennedy","Marshall"],1,"NASA's Goddard is in Greenbelt.")],'refs':R('bawa')}
L['cato']={'story':"""In the 1930s, the hills of Catoctin Mountain in Maryland had been stripped of trees for charcoal and farming. The federal government bought the land as a New Deal project to restore the forest and build camps where city families and children could enjoy the outdoors. Workers built cabins, lodges and trails, including Camp Greentop, one of the first camps for children with disabilities.

In 1942, President Franklin Roosevelt chose one of the camps as a secret presidential retreat, cooler and safer than Washington in wartime. He called it Shangri-La. President Eisenhower renamed it Camp David after his grandson. In 1978, President Carter brought Egypt's Anwar Sadat and Israel's Menachem Begin here to negotiate the Camp David Accords.

Camp David is closed to the public and not marked on maps, but the rest of Catoctin Mountain Park offers trails to rocky overlooks, streams and campgrounds.""",
'trivia':[T("What did FDR call his retreat?",["Shangri-La","Camp David","Hilltop","Little White House"],0,"Eisenhower renamed it."),
T("Who was Camp David named for?",["Eisenhower's grandson","Eisenhower's father","King David","A ranger"],0,"His grandson was David Eisenhower."),
T("What peace agreement was reached there in 1978?",["Paris Accords","Camp David Accords","Oslo Accords","Dayton Accords"],1,"Between Egypt and Israel.")],'refs':R('cato')}
L['clba']={'story':"""Clara Barton was a government clerk when the Civil War began. She started gathering supplies for wounded soldiers and then went to the battlefields herself, at places like Antietam, nursing men under fire. After the war, she ran an office that helped families find thousands of missing soldiers.

In 1881 she founded the American Red Cross. From 1897 until her death in 1912, she lived in this big house in Glen Echo, Maryland, which also served as the Red Cross headquarters and a warehouse for disaster supplies. Its closets and rooms were built to hold blankets and goods ready to ship.

It was the first national historic site dedicated to the accomplishments of a woman, designated in 1974. The house is currently being restored.""",
'trivia':[T("What did Clara Barton found in 1881?",["The YMCA","The American Red Cross","Girl Scouts","Salvation Army"],1,"Her house was its headquarters."),
T("What was she called during the Civil War?",["Angel of the Battlefield","Lady with the Lamp","Mother of Mercy","Iron Nurse"],0,"She nursed soldiers under fire."),
T("What 'first' is the Clara Barton site?",["First NHS honoring a woman's accomplishments","First hospital","First museum","First state park"],0,"It was designated in 1974.")],'refs':R('clba')}
L['fofo']={'story':"""Fort Foote was built in 1863 on a high bluff above the Potomac River to guard the water approach to Washington during the Civil War. It was named for Rear Admiral Andrew Foote. The fort's earthen walls held some of the largest guns of the war.

Two of its huge 15-inch Rodman cannons still sit at the fort. Each weighs about 25 tons and could fire a shot weighing more than 400 pounds. Getting them up the bluff took enormous effort.

The guns were never fired at an enemy. Today Fort Foote is a quiet wooded park where you can see the earthworks and the giant cannons overlooking the river.""",
'trivia':[T("What did Fort Foote guard?",["Baltimore Harbor","The Potomac approach to Washington","The Chesapeake","Annapolis"],1,"It was built in 1863."),
T("How much does each Rodman cannon weigh?",["About 2.5 tons","About 25 tons","About 250 tons","About 500 pounds"],1,"Two still sit at the fort."),
T("Were Fort Foote's guns ever fired at an enemy?",["Yes, often","No","Once","Only in 1814"],1,"They were a deterrent.")],'refs':R('fofo')}
L['fomc']={'story':"""On September 13 and 14, 1814, during the War of 1812, a British fleet bombarded Fort McHenry, which guarded Baltimore's harbor, for about 25 hours, just weeks after the British had burned Washington. The fort held.

Francis Scott Key, a Washington lawyer, was on a ship in the harbor, where he'd gone to negotiate a prisoner's release. At dawn on September 14, he saw a huge American flag still flying over the fort. Inspired, he wrote a poem, later set to music as "The Star-Spangled Banner." It became the national anthem in 1931. The flag, 30 by 42 feet, was sewn by Baltimore flagmaker Mary Pickersgill and is now at the Smithsonian.

Fort McHenry is the only place in the park system designated both a national monument and a historic shrine. A huge replica flag flies over the star-shaped fort.""",
'trivia':[T("Who wrote the poem that became the national anthem?",["Francis Scott Key","Mary Pickersgill","Paul Revere","James Madison"],0,"He watched from a ship."),
T("Who sewed the giant flag?",["Betsy Ross","Mary Pickersgill","Dolley Madison","Clara Barton"],1,"It's now at the Smithsonian."),
T("When did 'The Star-Spangled Banner' become the national anthem?",["1814","1865","1931","1976"],2,"More than a century later.")],'refs':R('fomc')}
L['fowa']={'story':"""Fort Washington sits on a bluff above the Potomac River, guarding the water route to the capital, across from Mount Vernon. The first fort here, Fort Warburton, was finished in 1809. In August 1814, as a British fleet sailed up the river, its commander blew up the fort and abandoned it without a fight. He was dismissed from the Army.

A new, stronger masonry fort, Fort Washington, was built from 1815 to 1824. It stood ready through the Civil War but never had to defend against attack. Its walls, drawbridge and casemates are well preserved.

Today the park has trails, picnic areas, a lighthouse and great views of the Potomac.""",
'trivia':[T("What happened to Fort Warburton in 1814?",["It defeated the British","Its commander blew it up and fled","It burned by accident","It was sold"],1,"He was dismissed from the Army."),
T("What famous home is across the river?",["Monticello","Mount Vernon","Arlington House","Montpelier"],1,"George Washington's home."),
T("Was the rebuilt fort ever attacked?",["Yes, in the Civil War","No","Yes, in 1898","Yes, in WWII"],1,"It stood ready but never fought.")],'refs':R('fowa')}
L['glec']={'story':"""Glen Echo started in 1891 as a Chautauqua, a summer center for education and culture, on the bluffs above the Potomac. When that faded, it became an amusement park, from 1911 to 1968, with a roller coaster, a swimming pool, the Spanish Ballroom, and a carousel built by the Dentzel company in 1921, which still runs today.

Glen Echo was whites-only. In the summer of 1960, Howard University students and local activists began picketing and held a sit-in on the carousel. Some were arrested. The protests continued, and in 1961 the park was integrated.

The amusement park closed in 1968, and the Park Service took over in 1971. Today Glen Echo is an arts and culture park with dance classes and social dances in the Spanish Ballroom, studios, and carousel rides.""",
'trivia':[T("What did Glen Echo start as in 1891?",["A fort","A Chautauqua","A farm","A hotel"],1,"A summer education center."),
T("Where did students hold a sit-in in 1960?",["The ballroom","The carousel","The pool","The roller coaster"],1,"It helped integrate the park."),
T("What year was the carousel built?",["1891","1921","1961","1971"],1,"It was made by the Dentzel company.")],'refs':R('glec')}
L['gree']={'story':"""Greenbelt Park is a forest of more than 1,100 acres, just 12 miles from downtown Washington, D.C. It has hiking and horse trails, picnic areas and a campground, one of the closest places to camp near the capital.

It's next to the city of Greenbelt, Maryland, one of the planned "green towns" built by the federal government during the New Deal in the 1930s, with homes surrounded by green space. The forest land became a national park area in 1950.

The woods are second-growth forest that grew back on old farmland. Today they're home to deer, foxes, and many kinds of birds, and offer a quick escape from city noise.""",
'trivia':[T("How far is Greenbelt Park from downtown Washington?",["2 miles","12 miles","52 miles","100 miles"],1,"It's a quick escape."),
T("What kind of town is Greenbelt, Maryland?",["A colonial port","A planned New Deal town","A mining town","A college town"],1,"It was built in the 1930s."),
T("What can you do at Greenbelt Park that's rare near D.C.?",["Ski","Camp","Surf","Climb mountains"],1,"It has a campground.")],'refs':R('gree')}
L['hamp']={'story':"""When it was finished in 1790, the Hampton mansion near Towson, Maryland, was one of the largest houses in the United States. It was built by Charles Ridgely, whose family fortune came from ironworks, farms and trade.

That wealth depended on enslaved people. By 1829, Hampton was one of the largest slaveholding estates in Maryland, with more than 300 enslaved people working in the ironworks, fields and house. After Maryland abolished slavery in 1864, many stayed on as paid workers. The park preserves stone slave quarters as well as the mansion, telling both stories.

The Ridgely family lived here for seven generations. In 1948 Hampton became the first national historic site chosen for its architecture.""",
'trivia':[T("When was the Hampton mansion finished?",["1690","1790","1890","1990"],1,"It was among the largest U.S. houses."),
T("What was the Ridgely fortune based on?",["Gold","Ironworks, farms and trade","Shipping only","Tobacco only"],1,"And on enslaved labor."),
T("What 'first' is Hampton?",["First NHS chosen for architecture","First fort","First farm","First museum"],0,"It was designated in 1948.")],'refs':R('hamp')}
L['haha']={'story':"""Harmony Hall is a brick Georgian house built in the 1700s along the Potomac River in Prince George's County, Maryland, near Fort Washington. It stands on land that was once part of the large plantations of colonial Maryland, worked by enslaved people.

Nearby are the remains of the earlier Want Water house and its landing, from the early 1700s, when tobacco from these plantations was shipped down the river to England.

The Park Service acquired the property in the 1960s to help protect the historic landscape around Fort Washington and the view across the river toward Mount Vernon. The house is not generally open to the public.""",
'trivia':[T("What style is Harmony Hall?",["Victorian","Georgian","Modern","Spanish"],1,"It dates to the 1700s."),
T("What crop was shipped from these plantations?",["Cotton","Tobacco","Rice","Sugar"],1,"It went down the river to England."),
T("Which river does Harmony Hall sit beside?",["Potomac","Hudson","James","Susquehanna"],0,"Near Fort Washington.")],'refs':R('haha')}
L['hatu']={'story':"""Harriet Tubman was born into slavery around 1822 in Dorchester County, on Maryland's Eastern Shore, and named Araminta Ross. As a child she worked in fields and forests and suffered a head injury that caused lifelong spells. In 1849 she escaped north to Philadelphia.

Then she came back, again and again. Over about a decade she returned to Maryland around 13 times and led about 70 people to freedom, including family members, using the woods, marshes and waterways she knew so well. She never lost a passenger. During the Civil War she served as a Union scout and spy, and in 1863 she helped lead the Combahee River Raid in South Carolina, which freed more than 700 people.

The national historical park, created in 2017, protects the marshes and farm fields where she lived and worked, near the Harriet Tubman Underground Railroad Visitor Center run with the state of Maryland.""",
'trivia':[T("What was Harriet Tubman's birth name?",["Araminta Ross","Mary Green","Sojourner","Ann Smith"],0,"She later took the name Harriet."),
T("About how many people did she guide to freedom in Maryland?",["About 7","About 70","About 700","About 7,000"],1,"She returned about 13 times."),
T("Which Civil War raid did she help lead?",["Combahee River Raid","Harpers Ferry","Fort Sumter","Shiloh"],0,"It freed more than 700 people.")],'refs':R('hatu')}
L['mono']={'story':"""In July 1864, Confederate General Jubal Early marched north toward Washington, D.C., which had been stripped of many of its defenders. On July 9, a much smaller Union force under General Lew Wallace stood in his way along the Monocacy River near Frederick, Maryland.

Wallace lost the battle, but he held Early up for a full day. That delay gave Union reinforcements time to reach Washington, and when Early arrived at the city's edge on July 11, the defenses were ready. Monocacy became known as the Battle That Saved Washington.

Lew Wallace later became famous for something else: he wrote the bestselling novel Ben-Hur. The battlefield's farms, like the Thomas and Best farms, still stand along the river.""",
'trivia':[T("What is Monocacy called?",["The Battle That Saved Washington","The Battle Above the Clouds","Bloody Lane","The Wilderness"],0,"It delayed Early by a day."),
T("Who led the Union force?",["Lew Wallace","George Meade","Grant","Sherman"],0,"He lost but bought time."),
T("What novel did Lew Wallace later write?",["Ben-Hur","Moby-Dick","Little Women","Uncle Tom's Cabin"],0,"It became a bestseller.")],'refs':R('mono')}
L['oxhi']={'story':"""Oxon Cove Park and Oxon Hill Farm, across the Potomac from Alexandria, is a working farm park where visitors can see cows, horses, pigs, goats and chickens, and help with chores like milking a cow and gathering eggs.

The land has a long farming history. In colonial times it was part of a plantation. From 1891 to 1967 it was a farm for St. Elizabeths Hospital, a federal psychiatric hospital in Washington, where patients worked in the fields and barns as part of their therapy, raising food for the hospital.

The Mount Welby farmhouse, from the early 1800s, still stands.""",
'trivia':[T("What can visitors do at Oxon Hill Farm?",["Ride roller coasters","See farm animals and help with chores","Hike mountains","Watch rockets"],1,"Kids can help milk a cow."),
T("Which hospital ran the farm from 1891 to 1967?",["Walter Reed","St. Elizabeths","Johns Hopkins","Bethesda"],1,"Patients worked the fields."),
T("Which river is Oxon Hill Farm beside?",["Hudson","Potomac","James","Delaware"],1,"It's across from Alexandria.")],'refs':R('oxhi')}
L['pisc']={'story':"""When you stand on George Washington's porch at Mount Vernon and look across the Potomac, you see mostly fields and forest, just as Washington did. That's because of Piscataway Park, on the Maryland shore.

In the 1950s, plans for development and an oil tank farm threatened the view. Local landowners, led by people like Alice Ferguson and Congresswoman Frances Bolton, bought land and donated easements to protect it. Congress created the park in the 1960s. The Accokeek Foundation runs programs here, including a colonial farm.

The land is part of the ancestral homeland of the Piscataway people, who lived along the river for thousands of years. Their sacred site, Moyaone, was a major village. The Piscataway still hold ceremonies here.""",
'trivia':[T("Which famous view does the park protect?",["From the Capitol","From Mount Vernon","From the White House","From Arlington"],1,"The view across the Potomac."),
T("Whose homeland is the park part of?",["Piscataway people","Lenape","Cherokee","Powhatan only"],0,"Moyaone was a major village."),
T("What threatened the view in the 1950s?",["A dam","An oil tank farm and development","A highway bridge","A mine"],1,"Locals bought land to stop it.")],'refs':R('pisc')}
L['stsp']={'story':"""In the summer of 1814, during the War of 1812, a British fleet sailed into the Chesapeake Bay. In August, British troops defeated American forces at Bladensburg, Maryland, and marched into Washington, burning the White House and the Capitol on August 24.

The British then turned to Baltimore. On September 12, American militia fought them at North Point, and on September 13 and 14, British ships bombarded Fort McHenry, which held. Francis Scott Key watched and wrote the poem that became "The Star-Spangled Banner."

The Star-Spangled Banner National Historic Trail, created in 2008, follows about 560 miles of land and water routes through Maryland, Virginia and Washington, D.C., where these events unfolded.""",
'trivia':[T("What did the British burn on August 24, 1814?",["The White House and Capitol","Fort McHenry","Baltimore","Mount Vernon"],0,"After winning at Bladensburg."),
T("Which fort held during the bombardment?",["Fort Washington","Fort McHenry","Fort Foote","Fort Monroe"],1,"It guarded Baltimore."),
T("How long is the trail?",["About 56 miles","About 560 miles","About 5,600 miles","About 160 miles"],1,"It includes land and water routes.")],'refs':R('stsp')}
L['thst']={'story':"""Thomas Stone was a Maryland lawyer who signed the Declaration of Independence in 1776 and helped draft the Articles of Confederation, the first U.S. constitution. He was known as a quiet, cautious man who at first hoped to reconcile with Britain, before supporting independence.

His home, Haberdeventure, near Port Tobacco in Charles County, Maryland, was built in the 1770s. Like many Maryland planters, Stone relied on the labor of enslaved people, who grew tobacco and wheat on the plantation. The park tells their stories too.

Stone died in 1787, just months after his wife, Margaret. The house and grounds became a national historic site in 1978.""",
'trivia':[T("Which document did Thomas Stone sign?",["The Constitution","Declaration of Independence","Bill of Rights","Emancipation Proclamation"],1,"He represented Maryland."),
T("What was Stone's home called?",["Haberdeventure","Montpelier","Monticello","Gunston Hall"],0,"It's near Port Tobacco."),
T("What else did Stone help draft?",["Articles of Confederation","Federalist Papers","Bill of Rights","Monroe Doctrine"],0,"The first U.S. constitution.")],'refs':R('thst')}
L['acad']={'story':"""For thousands of years, the Wabanaki peoples have lived on and around Mount Desert Island, on the coast of Maine. In 1604, the French explorer Samuel de Champlain sailed past and named it l'Isle des Monts Déserts, the island of bare mountains.

By the late 1800s, wealthy families built summer cottages here. Some of them, led by George Dorr and Charles Eliot, worked to protect the land, and in 1916 it became a national monument. In 1919 it became Lafayette National Park, the first national park east of the Mississippi, and it was renamed Acadia in 1929. John D. Rockefeller Jr. funded about 45 miles of carriage roads, with 17 granite bridges, where no cars are allowed.

Cadillac Mountain, at 1,530 feet, is the highest point on the U.S. Atlantic coast. From October to early March it's one of the first places in the country to see the sunrise.""",
'trivia':[T("What 'first' does Acadia hold?",["First national park east of the Mississippi","First park in the U.S.","First seashore","First monument"],0,"It became a national park in 1919."),
T("Who funded the carriage roads?",["John D. Rockefeller Jr.","Andrew Carnegie","Henry Ford","J.P. Morgan"],0,"About 45 miles of them."),
T("What is special about Cadillac Mountain?",["It's a volcano","It's the highest point on the U.S. Atlantic coast","It's the tallest mountain in Maine","It has a glacier"],1,"It catches early sunrises.")],'refs':R('acad')}
L['frpe']={'story':"""Frances Perkins was the first woman to serve in a presidential cabinet. As Franklin Roosevelt's Secretary of Labor from 1933 to 1945, she helped create Social Security, the minimum wage, the 40-hour work week, unemployment insurance and limits on child labor, the foundations of the New Deal.

Her commitment came from what she saw. In 1911, she watched from the street as workers jumped to their deaths from the Triangle Shirtwaist Factory fire in New York, where locked doors had trapped them. She later called it the day the New Deal began.

Perkins's family had roots in Newcastle, Maine, going back to the 1750s, and she spent summers at the family homestead, the Brick House, all her life. The national monument there was established in December 2024.""",
'trivia':[T("What 'first' did Frances Perkins achieve?",["First woman senator","First woman in a presidential cabinet","First woman governor","First woman judge"],1,"She was Secretary of Labor."),
T("Which program did she help create?",["Social Security","NASA","Medicare","The Peace Corps"],0,"Along with the minimum wage."),
T("Which 1911 disaster did she witness?",["San Francisco earthquake","Triangle Shirtwaist Factory fire","Titanic sinking","Johnstown Flood"],1,"It shaped her life's work.")],'refs':R('frpe')}
L['kaww']={'story':"""Katahdin Woods and Waters National Monument covers about 87,500 acres of forests, rivers and mountains in northern Maine, just east of Baxter State Park and Mount Katahdin. It was created in 2016 on land donated by Roxanne Quimby, co-founder of the Burt's Bees company, who had bought it from timber companies.

For centuries the Penobscot people traveled these rivers. In the 1800s, loggers floated logs down the East Branch of the Penobscot River in huge spring drives. Henry David Thoreau passed through the area on trips to Katahdin in the 1840s and 50s and wrote about it in The Maine Woods.

There are few roads and no big visitor facilities. People come to paddle, hike, snowshoe, and see some of the darkest night skies in the eastern United States.""",
'trivia':[T("Who donated the land for the monument?",["Roxanne Quimby","Rockefeller","L.L. Bean","The Penobscot Nation"],0,"She co-founded Burt's Bees."),
T("Which mountain is nearby?",["Mount Washington","Katahdin","Cadillac","Mansfield"],1,"It's in Baxter State Park."),
T("Which writer wrote The Maine Woods?",["Thoreau","Longfellow","Stephen King","E.B. White"],0,"He traveled near Katahdin.")],'refs':R('kaww')}
L['maac']={'story':"""In 1755, the British forced thousands of French-speaking Acadians from their homes in what's now Nova Scotia, scattering them across the Atlantic world. Some later settled in New Brunswick, and in 1785 a group paddled up the St. John River to the valley along today's Maine–Canada border.

They built farms and villages, and their descendants still speak French, keep Acadian traditions, and celebrate their culture in the Upper St. John Valley of northern Maine. The Maine Acadian Culture program, created by Congress in 1990, works with local museums and historical sites to share this heritage.

Sites include the Acadian Landing site in Madawaska, marked by a cross, and the Acadian Village museum in Van Buren, with historic buildings from the valley.""",
'trivia':[T("Who expelled the Acadians in 1755?",["The French","The British","The Spanish","The Americans"],1,"They were forced from Nova Scotia."),
T("Which river valley did Acadians settle in Maine?",["Kennebec","St. John","Penobscot","Androscoggin"],1,"They arrived in 1785."),
T("What language do many valley families still speak?",["Spanish","French","German","Gaelic"],1,"They keep Acadian traditions.")],'refs':R('maac')}
L['roca']={'story':"""Campobello Island lies in New Brunswick, Canada, just across a bridge from Lubec, Maine. Franklin Delano Roosevelt spent summers here from childhood, sailing and exploring, and later with his own family in a big red-shingled cottage.

In August 1921, at age 39, Roosevelt fell ill at Campobello and was diagnosed with polio, which left him unable to walk without help. He came back only a few times, but he later became president, and his "beloved island" stayed close to his heart.

In 1964, the United States and Canada created Roosevelt Campobello International Park, the only park in the world jointly owned and run by two countries. Visitors tour the Roosevelt cottage, which still has many family belongings.""",
'trivia':[T("Which country is Campobello Island in?",["United States","Canada","Mexico","Greenland"],1,"It's in New Brunswick."),
T("What illness struck FDR there in 1921?",["Polio","Tuberculosis","Flu","Measles"],0,"He was 39."),
T("What's unique about the park?",["Run jointly by two countries","Underwater","Oldest park","Largest park"],0,"The U.S. and Canada share it.")],'refs':R('roca')}
L['sacr']={'story':"""In 1604, French nobleman Pierre Dugua and mapmaker Samuel de Champlain led about 79 men to a small island in the St. Croix River, on today's Maine–New Brunswick border. They built houses, gardens and a storehouse, planning a French colony in North America, three years before the English settled Jamestown.

The winter was brutal. Ice in the river cut them off from fresh water and wood, and they had few fresh foods. Scurvy struck, and 35 of the men died. Passamaquoddy people, who knew the area, traded with them and later shared game. In 1605 the survivors moved across the Bay of Fundy to Port Royal, in Nova Scotia.

Saint Croix Island International Historic Site, created in 1984, commemorates one of the earliest European settlements in North America north of Florida. Visitors can see it from the shore; the island itself is closed to protect its graves.""",
'trivia':[T("Who led the 1604 settlement?",["Champlain and Dugua","John Smith","Henry Hudson","Cartier"],0,"It was a French colony."),
T("What disease killed 35 men that winter?",["Smallpox","Scurvy","Flu","Malaria"],1,"They lacked fresh food."),
T("Where did survivors move in 1605?",["Quebec","Port Royal","Jamestown","Boston"],1,"Across the Bay of Fundy.")],'refs':R('sacr')}
