N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['adam']={'story':"""In Quincy, Massachusetts, two small saltbox houses stand about 75 feet apart. John Adams was born in one in 1735, and his son John Quincy Adams was born in the other in 1767. From here John and Abigail Adams wrote hundreds of letters to each other during the Revolution, including Abigail's famous plea to "remember the ladies."

In 1787 the Adamses bought a larger house they called Peacefield. Four generations of the family lived there, including two presidents, a diplomat, and historians. In 1870 the family built the Stone Library beside it to hold John Quincy Adams's collection of about 14,000 books.

The park was created in 1946. Both presidents and their wives, Abigail and Louisa Catherine, are buried in a crypt in Quincy's United First Parish Church, a short walk away.""",
'trivia':[T("Which two presidents were born in Quincy?",["John Adams and John Quincy Adams","Washington and Jefferson","Madison and Monroe","Kennedy and Bush"],0,"Their birthplaces stand side by side."),
T("What did the Adamses call their bigger house?",["Monticello","Peacefield","Mount Vernon","Montpelier"],1,"Four generations lived there."),
T("Who wrote 'remember the ladies'?",["Abigail Adams","Martha Washington","Dolley Madison","Louisa Adams"],0,"She wrote it to John in 1776.")],'refs':R('adam')}
L['boaf']={'story':"""In the 1800s, the north slope of Beacon Hill in Boston was home to one of the most active free Black communities in the country. The Black Heritage Trail connects its historic places. The African Meeting House, built in 1806 by Black workers, is the oldest Black church building still standing in the United States. William Lloyd Garrison founded the New England Anti-Slavery Society there in 1832, and Frederick Douglass spoke from its pulpit.

Next door, the Abiel Smith School, opened in 1835, was the first public school building in the country built for Black children. Black parents later fought to end segregated schools in Boston, and won in 1855. The home of Lewis and Harriet Hayden sheltered many people escaping slavery.

The trail starts at the Robert Gould Shaw and 54th Massachusetts Regiment Memorial, a bronze relief by Augustus Saint-Gaudens honoring the Black regiment that attacked Fort Wagner in 1863.""",
'trivia':[T("What's special about the African Meeting House?",["Oldest Black church building still standing in the U.S.","First library","First college","Oldest bank"],0,"It was built in 1806."),
T("Which regiment does the trail's memorial honor?",["54th Massachusetts","1st Kansas","10th Cavalry","442nd"],0,"It attacked Fort Wagner in 1863."),
T("When did Black parents win desegregated schools in Boston?",["1835","1855","1954","1974"],1,"After a long campaign.")],'refs':R('boaf')}
L['boha']={'story':"""Boston Harbor Islands National Recreation Area, created in 1996, includes 34 islands and peninsulas, some just a short ferry ride from downtown. They hold forts, lighthouses, beaches and trails, and a long and sometimes dark history.

During King Philip's War in 1675–76, Native people who had converted to Christianity, called Praying Indians, were forced onto Deer Island and held there through the winter with little food or shelter; many died. On Georges Island, Fort Warren held Confederate prisoners during the Civil War. Little Brewster Island has Boston Light, first built in 1716 as the first lighthouse in America and rebuilt in 1783. It was the last U.S. lighthouse with an official keeper, until 2023.

Spectacle Island was once a city dump. It was capped with dirt dug from Boston's Big Dig highway project and is now a green island with beaches and views of the skyline.""",
'trivia':[T("What was the first lighthouse in America?",["Portland Head","Boston Light","Cape Cod Light","Sandy Hook"],1,"It was first built in 1716."),
T("Who was held on Deer Island in 1675–76?",["British soldiers","Christian Native Americans","Pirates","Pilgrims"],1,"Many died that winter."),
T("What was Spectacle Island before it became a park?",["A fort","A city dump","A farm","A prison"],1,"Dirt from the Big Dig covered it.")],'refs':R('boha')}
L['bost']={'story':"""Boston National Historical Park, created in 1974, protects many of the places along the Freedom Trail where the American Revolution began. At the Old State House, British soldiers fired into a crowd on March 5, 1770, in the Boston Massacre. At the Old South Meeting House, thousands met on December 16, 1773, before colonists dumped 342 chests of tea into the harbor.

On the night of April 18, 1775, two lanterns hung in the steeple of the Old North Church signaled that British troops were leaving by water. Paul Revere, whose 1680 house is the oldest in downtown Boston, rode to warn the countryside. Two months later, at Bunker Hill in Charlestown, colonists fought the British in one of the war's first major battles; a granite obelisk marks the spot.

The park also includes Faneuil Hall, a meeting hall and market since 1742, and the Charlestown Navy Yard, home of USS Constitution, Old Ironsides, the oldest commissioned warship afloat in the world.""",
'trivia':[T("What did two lanterns in the Old North Church mean?",["The British were coming by land","The British were coming by water","A fire","A celebration"],1,"'One if by land, two if by sea.'"),
T("What happened at the Old State House on March 5, 1770?",["Boston Tea Party","Boston Massacre","Declaration signing","Paul Revere's ride"],1,"British soldiers fired into a crowd."),
T("What is Old Ironsides?",["A cannon","USS Constitution","A statue","A bell"],1,"It's the oldest commissioned warship afloat.")],'refs':R('bost')}
L['caco']={'story':"""Cape Cod National Seashore, signed into law by President John F. Kennedy in 1961, protects about 40 miles of Atlantic beaches, dunes, ponds and marshes on the outer Cape. Kennedy, who summered nearby in Hyannis Port, knew the Cape well.

The Wampanoag have lived here for thousands of years. In November 1620, the Pilgrims' Mayflower first anchored at what's now Provincetown, at the tip of the Cape, and signed the Mayflower Compact on board before later settling at Plymouth. In 1903, Guglielmo Marconi sent one of the first wireless messages across the Atlantic from a station at Wellfleet, a greeting from President Theodore Roosevelt to King Edward VII.

Henry David Thoreau walked these beaches in the 1840s and 50s and wrote a book called Cape Cod. Today there are historic lighthouses, life-saving stations, and dune shacks in the Provincetown dunes where artists and writers once stayed.""",
'trivia':[T("Where did the Mayflower first anchor in 1620?",["Plymouth","Provincetown","Boston","Nantucket"],1,"The Pilgrims later moved to Plymouth."),
T("What did Marconi send from Wellfleet in 1903?",["A telegraph cable","A wireless message across the Atlantic","A radio show","A letter"],1,"A greeting from Teddy Roosevelt."),
T("Which president signed the law creating the seashore?",["Kennedy","Eisenhower","Johnson","Nixon"],0,"He summered nearby.")],'refs':R('caco')}
L['frla']={'story':"""Frederick Law Olmsted is called the father of American landscape architecture. With Calvert Vaux, he designed New York's Central Park in 1858, and he went on to shape parks, parkways, college campuses and neighborhoods across the country.

In 1883 he moved his home and office to Fairsted, a house in Brookline, Massachusetts, and created the world's first full-scale landscape architecture office here. Olmsted and his sons' firm designed projects like Boston's Emerald Necklace park system, the U.S. Capitol grounds, Niagara Falls reservation, Stanford University's campus, and the grounds of Biltmore Estate.

The firm worked from Fairsted until 1979, producing thousands of projects. The site, now a national historic site, holds its archives: about a million documents, including plans and photographs that cities still use to restore Olmsted parks.""",
'trivia':[T("Which famous New York park did Olmsted co-design?",["Prospect Park only","Central Park","Bryant Park","Battery Park"],1,"He designed it with Calvert Vaux in 1858."),
T("What is Fairsted?",["A park","Olmsted's home and office","A college","A ship"],1,"It's in Brookline."),
T("What Boston park system did his firm design?",["Emerald Necklace","Boston Common","Freedom Trail","Harbor Walk"],0,"It links parks across the city.")],'refs':R('frla')}
L['jofi']={'story':"""John Fitzgerald Kennedy was born on May 29, 1917, in an upstairs bedroom of this modest house at 83 Beals Street in Brookline, Massachusetts. He was the second of nine children of Joseph and Rose Kennedy, and the family lived here until 1920, when they moved to a bigger house nearby.

After President Kennedy's assassination in 1963, his family bought the house back. His mother, Rose, restored it to look the way it did in 1917, using family furniture and her own memories, and recorded a narration that visitors can still hear.

It became a national historic site in 1967. The neighborhood around it shows the world the young Kennedys grew up in: a local church, school, and streets they walked.""",
'trivia':[T("When was JFK born?",["May 29, 1917","1946","January 20, 1961","1900"],0,"He was born in Brookline."),
T("Who restored the house?",["Jackie Kennedy","Rose Kennedy","Ted Kennedy","The Park Service alone"],1,"She used her memories."),
T("How many children did Joseph and Rose Kennedy have?",["Three","Five","Nine","Twelve"],2,"JFK was the second.")],'refs':R('jofi')}
L['long']={'story':"""This Georgian mansion in Cambridge, Massachusetts, has two famous chapters. In July 1775, George Washington arrived to take command of the new Continental Army, and he used the house as his headquarters through the siege of Boston until the British left in March 1776.

In 1837 a young Harvard professor, Henry Wadsworth Longfellow, rented a room here. After he married Fanny Appleton, her father bought them the house as a wedding gift. Longfellow wrote many of his most famous poems here, including "Paul Revere's Ride," "Evangeline" and "The Song of Hiawatha," and became the most popular American poet of his time. In 1861, Fanny died after her dress caught fire.

The house and its gardens became a national historic site in 1972, with Longfellow's books, furniture and art still inside.""",
'trivia':[T("Who used the house as headquarters in 1775–76?",["George Washington","Benedict Arnold","John Hancock","Lafayette"],0,"During the siege of Boston."),
T("Which poet lived here?",["Emily Dickinson","Henry Wadsworth Longfellow","Walt Whitman","Ralph Waldo Emerson"],1,"He lived here from 1837 to 1882."),
T("Which famous poem did he write about a midnight ride?",["The Raven","Paul Revere's Ride","O Captain! My Captain!","The Road Not Taken"],1,"It made Revere a legend.")],'refs':R('long')}
L['lowe']={'story':"""In the 1820s, Boston investors built a planned industrial city on the Merrimack River and named it Lowell. A system of canals carried river water to turn the wheels of huge textile mills. It became one of the biggest industrial centers in the country.

The first workers were mostly young women from New England farms, called mill girls. They lived in company boardinghouses, worked about 13 hours a day, and published their own literary magazine, the Lowell Offering. They also went on strike in the 1830s, among the first American factory workers to do so. Later, immigrants from Ireland, Greece, French Canada, Portugal and many other places took the jobs.

Lowell National Historical Park, created in 1978, was one of the first national parks focused on industry. In the Boott Mills weave room, dozens of power looms still run, and the noise shows what working there was like.""",
'trivia':[T("Who were the first Lowell mill workers?",["Immigrant men","Young women from farms","Children only","Enslaved people"],1,"They were called mill girls."),
T("What did the mill girls publish?",["A newspaper called The Liberator","The Lowell Offering","A cookbook","A Bible"],1,"It was a literary magazine."),
T("What powered the mills?",["Steam only","River water through canals","Electricity","Wind"],1,"Canals carried Merrimack River water.")],'refs':R('lowe')}
L['mima']={'story':"""On April 19, 1775, British troops marched from Boston to seize colonial military supplies in Concord. Warned by Paul Revere, William Dawes and others, local militia, the minute men, gathered. At Lexington, shots were fired and eight colonists were killed. At Concord's North Bridge, the militia fired on the British and forced them back, the moment Ralph Waldo Emerson later called "the shot heard round the world."

As the British marched back to Boston, thousands of militiamen fired at them from behind walls and trees along the road, now called the Battle Road. Revere himself had been captured along it the night before. The fighting that day began the American Revolution.

Minute Man National Historical Park was created in 1959. Daniel Chester French's Minute Man statue stands at the North Bridge, and the park also includes The Wayside, a house where Louisa May Alcott and Nathaniel Hawthorne each lived.""",
'trivia':[T("Where was 'the shot heard round the world' fired?",["Lexington Green","Concord's North Bridge","Bunker Hill","Boston Common"],1,"Emerson coined the phrase."),
T("What is the Battle Road?",["A highway","The route of the British retreat","A trail in Boston","A railroad"],1,"Militia fired from behind walls."),
T("Who sculpted the Minute Man statue?",["Augustus Saint-Gaudens","Daniel Chester French","Gutzon Borglum","Paul Revere"],1,"He also made the Lincoln statue.")],'refs':R('mima')}
L['nebe']={'story':"""In the 1800s, New Bedford, Massachusetts, was the whaling capital of the world, sometimes called the city that lit the world because whale oil fueled lamps everywhere. By the 1850s, hundreds of whaling ships sailed from here on voyages that could last three or four years.

Whaling crews were some of the most diverse workplaces of their time, including Wampanoag, African American, Azorean and Cape Verdean sailors. In 1841, a young Herman Melville sailed from here on a whaler, and he later set the opening of Moby-Dick in New Bedford, including the Seamen's Bethel chapel, which still stands. Frederick Douglass arrived here in 1838 after escaping slavery, and he lived and worked in New Bedford's free Black community.

New Bedford Whaling National Historical Park was created in 1996. It includes historic streets, the Seamen's Bethel, and the whaling museum, with a half-scale model of the whaling ship Lagoda.""",
'trivia':[T("What did whale oil from New Bedford mostly fuel?",["Cars","Lamps","Ships' engines","Trains"],1,"It was called the city that lit the world."),
T("Which author sailed on a whaler from here?",["Mark Twain","Herman Melville","Jack London","Edgar Allan Poe"],1,"He wrote Moby-Dick."),
T("Who settled in New Bedford after escaping slavery in 1838?",["Frederick Douglass","Harriet Tubman","Sojourner Truth","Nat Turner"],0,"He lived and worked there.")],'refs':R('nebe')}
L['neen']={'story':"""The New England National Scenic Trail runs about 235 miles from the shore of Long Island Sound in Guilford, Connecticut, north through Connecticut and Massachusetts to the New Hampshire border. It was designated in 2009, combining three older trails: the Mattabesett, Metacomet and Monadnock.

Much of it follows traprock ridges, made of ancient lava that cooled into hard basalt about 200 million years ago. The cliffs give long views over river valleys, towns and forests. Along the way are waterfalls, mountain summits, colonial stone walls and dinosaur footprints.

The trail passes within reach of millions of people, and it's maintained largely by volunteers with the Appalachian Mountain Club and the Connecticut Forest and Park Association.""",
'trivia':[T("Where does the trail begin in the south?",["Boston","Long Island Sound","Hartford","Cape Cod"],1,"At Guilford, Connecticut."),
T("What are traprock ridges made of?",["Limestone","Ancient lava (basalt)","Sand","Granite only"],1,"About 200 million years old."),
T("About how long is the trail?",["35 miles","235 miles","2,350 miles","500 miles"],1,"It runs to the New Hampshire border.")],'refs':R('neen')}
L['sama']={'story':"""Salem Maritime, created in 1938, was the first national historic site in the country. After the Revolution, Salem's ships sailed around the world, bringing back pepper from Sumatra, tea and porcelain from China, and goods from India. For a time, Salem ships were the first American vessels to reach many Asian ports, and the town's merchants became some of America's first millionaires.

Derby Wharf stretches nearly half a mile into the harbor, and at its end is a small lighthouse. Docked nearby is the Friendship of Salem, a full-size replica of a 1797 East Indiaman merchant ship.

At the Custom House, the writer Nathaniel Hawthorne worked as a customs official from 1846 to 1849. He described the building in the introduction to his novel The Scarlet Letter, claiming he found the scarlet A in its attic.""",
'trivia':[T("What was Salem Maritime's 'first'?",["First national park","First national historic site","First lighthouse","First port"],1,"It was designated in 1938."),
T("What spice made Salem merchants rich?",["Cinnamon","Pepper","Nutmeg","Saffron"],1,"It came from Sumatra."),
T("Which author worked at the Custom House?",["Nathaniel Hawthorne","Herman Melville","Edgar Allan Poe","Henry Thoreau"],0,"He mentions it in The Scarlet Letter.")],'refs':R('sama')}
L['sair']={'story':"""In 1646, colonists in Saugus, Massachusetts, built the first integrated ironworks in North America, with a blast furnace, forge and rolling and slitting mill, all powered by waterwheels on the Saugus River. It turned bog iron, dug from local swamps, into bars, nails and tools.

Skilled ironworkers came from England and Wales. In 1650, after the Battle of Dunbar in Scotland, Scottish prisoners of war were shipped to New England and some were forced to work here as indentured servants. The business struggled with debts and lawsuits and shut down around 1670.

The site was excavated and rebuilt in the 1950s. Today the furnace, forge, mill and seven working waterwheels stand along the river, and it became a national historic site in 1968.""",
'trivia':[T("When did the Saugus Iron Works begin?",["1646","1776","1846","1607"],0,"It was the first of its kind in North America."),
T("What powered the ironworks?",["Steam","Waterwheels","Horses","Wind"],1,"Seven wheels turn today."),
T("Who were forced to work here after 1650?",["Native Americans","Scottish prisoners of war","Pirates","Africans only"],1,"They came after the Battle of Dunbar.")],'refs':R('sair')}
L['spar']={'story':"""In 1777, during the Revolution, George Washington and Henry Knox chose a hilltop in Springfield, Massachusetts, as an arsenal for the Continental Army. In 1787, during Shays' Rebellion, farmers tried to seize its weapons and were driven off with cannon fire. In 1794 the Springfield Armory began making muskets, becoming the first national armory.

For nearly 175 years, it designed and built U.S. military weapons, including the M1 rifle that American soldiers carried in World War II. Its machinists also developed new tools, like Thomas Blanchard's lathe, which could copy irregular shapes like gunstocks and helped make mass production possible.

The armory closed in 1968, and it became a national historic site in 1974. It holds one of the largest collections of historic firearms in the world. Longfellow's poem "The Arsenal at Springfield" compared its racks of muskets to the pipes of an organ.""",
'trivia':[T("Who chose Springfield for an arsenal in 1777?",["Washington and Knox","Jefferson and Madison","Adams and Hancock","Hamilton and Burr"],0,"It supplied the Continental Army."),
T("Which rebellion tried to seize its weapons in 1787?",["Whiskey Rebellion","Shays' Rebellion","Bacon's Rebellion","Nat Turner's Rebellion"],1,"Farmers were driven off."),
T("Which World War II rifle was developed here?",["M1 Garand","AK-47","Springfield 1861","Winchester"],0,"American soldiers carried it.")],'refs':R('spar')}
L['waro']={'story':"""In the summer of 1781, a French army of about 5,000 soldiers under General Rochambeau marched from Newport, Rhode Island, to join George Washington's Continental Army near New York. Instead of attacking New York, the allied armies secretly turned south and marched hundreds of miles to Virginia, where British General Cornwallis had camped at Yorktown.

With a French fleet blocking the Chesapeake Bay, the combined armies besieged Yorktown. On October 19, 1781, Cornwallis surrendered, the decisive victory of the Revolutionary War. The march was one of the largest troop movements of the war, and towns along the way remember the French camps and the soldiers' parades.

The Washington–Rochambeau Revolutionary Route National Historic Trail, created in 2009, follows about 680 miles of the route through nine states and Washington, D.C.""",
'trivia':[T("Who led the French army?",["Lafayette","Rochambeau","de Grasse","Napoleon"],1,"He marched with about 5,000 soldiers."),
T("Where did Cornwallis surrender?",["Saratoga","Yorktown","Trenton","Charleston"],1,"On October 19, 1781."),
T("What blocked the British in the Chesapeake?",["Ice","A French fleet","A storm","A dam"],1,"It trapped Cornwallis.")],'refs':R('waro')}
