N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['alpo']={'story':"""In the 1830s, Pennsylvania wanted to compete with New York's Erie Canal by linking Philadelphia and Pittsburgh. The problem was the Allegheny Mountains. The solution was the Allegheny Portage Railroad, opened in 1834: 36 miles of track over the mountains, with ten inclined planes where stationary steam engines hauled railcars, and even canal boats in sections, up and down the slopes by rope.

Travelers rode the canal to the mountains, crossed by rail, and floated on toward Pittsburgh. The English writer Charles Dickens made the trip in 1842 and admired the views. The railroad also included the Staple Bend Tunnel, the first railroad tunnel in the United States.

In 1854, the Pennsylvania Railroad's new line, with its famous Horseshoe Curve, crossed the mountains without inclines, and the Portage Railroad closed.""",
'trivia':[T("How did the railroad get over the mountains?",["Tunnels only","Inclined planes pulled by stationary steam engines","Horses","Bridges"],1,"There were ten inclined planes."),
T("What did travelers sometimes carry over the mountains?",["Canal boats","Cars","Planes","Houses"],0,"Boats rode in sections."),
T("What 'first' is at the site?",["First railroad tunnel in the U.S.","First steam engine","First canal","First bridge"],0,"The Staple Bend Tunnel.")],'refs':R('alpo')}
L['cibs']={'story':"""In 1879, Army officer Richard Henry Pratt opened the Carlisle Indian Industrial School in Carlisle, Pennsylvania, the first federal off-reservation boarding school for Native American children. His motto was "Kill the Indian in him, and save the man." The aim was to strip children of their languages, religions and cultures.

Over nearly 40 years, more than 7,800 students from over 140 tribal nations were sent here, many far from home and often without their families' consent. Their hair was cut, their clothes and names replaced, and they were punished for speaking their own languages. Students were sent to work for white families in an "outing" program. Some, like the athlete Jim Thorpe, became famous; many suffered, and about 180 children died and were buried in the school cemetery.

The school closed in 1918. Since 2017, the Army has been returning children's remains to their tribes. The site became a national monument to tell the story of federal boarding schools and the families affected by them.""",
'trivia':[T("When did the Carlisle school open?",["1779","1879","1979","1918"],1,"It was the first of its kind."),
T("About how many students attended?",["780","More than 7,800","78,000","Over 1 million"],1,"From over 140 tribal nations."),
T("Which famous athlete attended Carlisle?",["Jesse Owens","Jim Thorpe","Babe Ruth","Joe Louis"],1,"He became an Olympic champion.")],'refs':R('cibs')}
L['edal']={'story':"""Edgar Allan Poe lived in several cities, but Philadelphia was where he was most productive. From 1838 to 1844 he worked here as an editor and writer, and around 1843 he rented this small brick house with his young wife, Virginia, and her mother, Maria Clemm. It's the only one of his Philadelphia homes that survives.

During his Philadelphia years, Poe wrote some of his best-known stories, including "The Tell-Tale Heart," "The Black Cat" and "The Gold-Bug," which won a newspaper prize. He also invented the modern detective story with "The Murders in the Rue Morgue."

The house's cellar looks a lot like the one described in "The Black Cat." Poe moved to New York in 1844, where he published "The Raven." A raven statue stands outside the site.""",
'trivia':[T("What genre did Poe help invent?",["Science fiction only","The detective story","Romance","Westerns"],1,"With 'The Murders in the Rue Morgue.'"),
T("Which story's cellar resembles the house's cellar?",["The Black Cat","The Raven","Annabel Lee","The Pit and the Pendulum"],0,"It's spooky."),
T("Where did Poe move after Philadelphia?",["Boston","New York","Baltimore","Richmond"],1,"Where he published 'The Raven.'")],'refs':R('edal')}
L['eise']={'story':"""In 1950, General Dwight D. Eisenhower and his wife, Mamie, bought a farm next to the Gettysburg battlefield. After moving 30-plus times in his Army career, it was the only home they ever owned.

During his presidency, the farm became a weekend retreat and, after his 1955 heart attack, a temporary White House while he recovered. Eisenhower brought world leaders here to talk informally on the porch, including Britain's Winston Churchill, France's Charles de Gaulle and, in 1959, Soviet leader Nikita Khrushchev, during the Cold War.

Eisenhower raised prize Angus cattle and retired here in 1961. The site became a national historic site in 1967, and visitors arrive by shuttle from the Gettysburg visitor center.""",
'trivia':[T("What was special about the Gettysburg farm for the Eisenhowers?",["Only home they ever owned","Born there","A gift from Congress","A rental"],0,"They bought it in 1950."),
T("Which Soviet leader visited in 1959?",["Stalin","Khrushchev","Brezhnev","Gorbachev"],1,"During the Cold War."),
T("What cattle did Eisenhower raise?",["Longhorns","Angus","Holsteins","Herefords"],1,"Prize Angus.")],'refs':R('eise')}
L['flni']={'story':"""On the morning of September 11, 2001, terrorists hijacked four airliners. Two hit the World Trade Center and one hit the Pentagon. The fourth, United Airlines Flight 93 from Newark to San Francisco, was taken over about 46 minutes after takeoff.

Through phone calls, the 33 passengers and 7 crew members learned about the other attacks. They voted to fight back. As they tried to retake the cockpit, the hijackers crashed the plane into a field near Shanksville, Pennsylvania, at 10:03 a.m. Everyone aboard died. Investigators believe the hijackers were aiming for the U.S. Capitol in Washington, about 20 minutes away.

The Flight 93 National Memorial includes a white marble Wall of Names, a boulder marking the crash site, and the Tower of Voices, a 93-foot tower with 40 wind chimes, one for each person aboard.""",
'trivia':[T("How many passengers and crew were on Flight 93?",["40","93","100","20"],0,"33 passengers and 7 crew."),
T("What was the likely target?",["The White House","The U.S. Capitol","The Pentagon","Camp David"],1,"About 20 minutes away."),
T("How many chimes are in the Tower of Voices?",["9","40","93","100"],1,"One for each person aboard.")],'refs':R('flni')}
L['fone']={'story':"""In 1754, a 22-year-old Virginia officer named George Washington led troops into western Pennsylvania, land claimed by both Britain and France. On May 28, his men, along with allies led by the Seneca leader Tanacharison, attacked a French party at a spot now called Jumonville Glen. The French commander was killed.

Expecting a counterattack, Washington built a small round stockade in a meadow and named it Fort Necessity. On July 3, 1754, about 600 French soldiers and Native allies surrounded it. In pouring rain, with flooded trenches and wet gunpowder, Washington surrendered, the only time in his career. These clashes helped start the French and Indian War, which spread around the world.

The park includes a reconstructed fort, Jumonville Glen, General Edward Braddock's grave from his defeat in 1755, and the Mount Washington Tavern on the old National Road.""",
'trivia':[T("How old was Washington at Fort Necessity?",["22","32","42","18"],0,"He was a Virginia officer."),
T("What happened on July 3, 1754?",["Washington's only surrender","A peace treaty","Washington's victory","The fort burned"],0,"In pouring rain."),
T("Which war did these clashes help start?",["Revolutionary War","French and Indian War","War of 1812","Civil War"],1,"It spread around the world.")],'refs':R('fone')}
L['frhi']={'story':"""Albert Gallatin was born in Switzerland in 1761 and came to America as a young man. He settled on the Monongahela River in western Pennsylvania and built a home he called Friendship Hill.

Gallatin became a congressman and then, from 1801 to 1814, the longest-serving Secretary of the Treasury in American history. He cut the national debt while helping pay for the Louisiana Purchase and the Lewis and Clark expedition, who named the Gallatin River in Montana for him. He later served as a diplomat, helped negotiate the end of the War of 1812, and co-founded New York University.

Friendship Hill became a national historic site in 1978. Trails wind through the woods and down to the river.""",
'trivia':[T("Where was Albert Gallatin born?",["England","Switzerland","France","Pennsylvania"],1,"He came to America as a young man."),
T("Which job did Gallatin hold longer than anyone else?",["Secretary of State","Secretary of the Treasury","Speaker","Chief Justice"],1,"From 1801 to 1814."),
T("Which river did Lewis and Clark name for him?",["Gallatin River","Jefferson River","Madison River","Missouri River"],0,"In Montana.")],'refs':R('frhi')}
L['gett']={'story':"""For three days, July 1 to 3, 1863, about 160,000 soldiers fought around the small town of Gettysburg, Pennsylvania. Confederate General Robert E. Lee had invaded the North for the second time. Union General George Meade's army held the high ground south of town.

On July 2, Colonel Joshua Chamberlain's 20th Maine held Little Round Top in a desperate bayonet charge. On July 3, about 12,500 Confederates marched across open fields toward the Union center in Pickett's Charge. It failed, with terrible losses. Lee retreated. With about 51,000 casualties, Gettysburg was the largest battle ever fought in North America. One townsperson, Jennie Wade, was killed by a stray bullet while baking bread.

On November 19, 1863, President Lincoln spoke at the dedication of the Soldiers' National Cemetery. His Gettysburg Address, just 272 words, called for "a new birth of freedom." The park's visitor center displays a huge 1884 cyclorama painting of Pickett's Charge.""",
'trivia':[T("What was the Confederate attack on July 3 called?",["Pickett's Charge","Bloody Lane","The Crater","Sherman's March"],0,"It failed with terrible losses."),
T("Which regiment held Little Round Top?",["54th Massachusetts","20th Maine","1st Minnesota","Iron Brigade"],1,"Led by Joshua Chamberlain."),
T("About how many words was the Gettysburg Address?",["72","272","2,720","1,000"],1,"Lincoln gave it November 19, 1863.")],'refs':R('gett')}
L['glde']={'story':"""Gloria Dei, known as Old Swedes' Church, was built from 1698 to 1700 by Swedish settlers along the Delaware River in what's now South Philadelphia. It's the oldest church in Pennsylvania. The Swedes had come in the 1630s and 40s to New Sweden, before William Penn founded Philadelphia.

Gloria Dei served the Swedish Lutheran community for generations and later became an Episcopal church, which it still is. Its churchyard holds graves from the colonial era, including Revolutionary War soldiers.

Betsy Ross, the famous flagmaker, married her second husband, Joseph Ashburn, here in 1777. The church became a national historic site in 1942.""",
'trivia':[T("Who built Gloria Dei?",["English Quakers","Swedish settlers","Dutch traders","German farmers"],1,"From 1698 to 1700."),
T("What record does Gloria Dei hold?",["Oldest church in Pennsylvania","Tallest church","Largest church","First synagogue"],0,"It's in South Philadelphia."),
T("Which famous flagmaker married here in 1777?",["Mary Pickersgill","Betsy Ross","Martha Washington","Dolley Madison"],1,"She married Joseph Ashburn.")],'refs':R('glde')}
L['hofu']={'story':"""Hopewell Furnace, in the hills of southeastern Pennsylvania, was an iron plantation that ran from 1771 to 1883. A furnace fired by charcoal turned local iron ore into pig iron and cast products. During the Revolution, it made cannon and shot for the Continental Army. Later it was famous for its cast-iron stoves.

Running the furnace took a whole community. Woodcutters cut thousands of acres of forest, colliers slowly burned the wood into charcoal in big mounds, miners dug ore, and molders cast the iron. Workers and their families, including free and enslaved Black workers in its early years, lived in the village around the furnace.

Newer furnaces using coal made Hopewell obsolete, and it shut down in 1883. It became a national historic site in 1938, with a restored village, furnace and waterwheel.""",
'trivia':[T("What fuel did Hopewell's furnace burn?",["Coal","Charcoal","Oil","Gas"],1,"Colliers made it from wood."),
T("What did Hopewell make during the Revolution?",["Uniforms","Cannon and shot","Ships","Paper"],1,"For the Continental Army."),
T("What made Hopewell obsolete?",["Newer coal-fired furnaces","A fire","A flood","War"],0,"It closed in 1883.")],'refs':R('hofu')}
L['inde']={'story':"""In the Pennsylvania State House, now called Independence Hall, the Second Continental Congress adopted the Declaration of Independence on July 4, 1776. Eleven years later, in the same room, delegates wrote the U.S. Constitution. Philadelphia then served as the nation's capital from 1790 to 1800.

The Liberty Bell, cast in London in 1752 and recast in Philadelphia, hung in the State House steeple. It cracked, and its famous crack was widened in a repair attempt in the 1840s. Abolitionists in the 1830s named it the Liberty Bell because of its inscription: "Proclaim liberty throughout all the land unto all the inhabitants thereof."

Independence National Historical Park, created in 1948, also includes Carpenters' Hall, where the First Continental Congress met in 1774, Franklin Court, and the President's House site, which tells the stories of the people George Washington enslaved there, including Ona Judge, who escaped in 1796.""",
'trivia':[T("What was adopted at Independence Hall on July 4, 1776?",["The Constitution","The Declaration of Independence","The Bill of Rights","The Articles"],1,"The Constitution came in 1787."),
T("Who named the Liberty Bell?",["Benjamin Franklin","Abolitionists in the 1830s","John Hancock","Congress"],1,"Because of its inscription."),
T("Who escaped from the President's House in 1796?",["Ona Judge","Harriet Tubman","Sally Hemings","Frederick Douglass"],0,"She was enslaved by George Washington.")],'refs':R('inde')}
L['jofl']={'story':"""Above the steel town of Johnstown, Pennsylvania, an old earthen dam held back Lake Conemaugh, a private lake owned by the South Fork Fishing and Hunting Club, whose members included wealthy Pittsburgh industrialists like Andrew Carnegie and Henry Clay Frick. The club had lowered and poorly maintained the dam.

On May 31, 1889, after days of heavy rain, the South Fork Dam gave way. About 20 million tons of water roared 14 miles down the valley, carrying trees, houses and railroad cars. It slammed into Johnstown, and 2,209 people were killed. Lawsuits against the club failed.

Clara Barton and the young American Red Cross came to help, staying five months in their first major disaster relief effort. The Johnstown Flood National Memorial, created in 1964, includes the remains of the dam and the club's clubhouse.""",
'trivia':[T("When did the South Fork Dam fail?",["May 31, 1889","July 4, 1876","1906","1937"],0,"After days of heavy rain."),
T("How many people died in Johnstown?",["209","2,209","22,000","20"],1,"It was a huge disaster."),
T("Which organization led relief in its first major disaster?",["The Salvation Army","The American Red Cross","FEMA","The Army"],1,"Led by Clara Barton.")],'refs':R('jofl')}
L['lode']={'story':"""The Lower Delaware Wild and Scenic River protects stretches of the Delaware River and several of its tributaries between the Delaware Water Gap and Washington Crossing, along the Pennsylvania–New Jersey border. It was designated in 2000 and is managed together by the Park Service, the two states, and local towns.

The river corridor is full of history. At its southern end, George Washington and his army crossed the icy Delaware on Christmas night, 1776, to make a surprise attack on Trenton. Canal towpaths run along both banks, and old covered bridges and river towns like Frenchtown and New Hope draw visitors.

Today the river is popular for tubing, canoeing, fishing and biking the canal paths.""",
'trivia':[T("Who crossed the Delaware on Christmas night, 1776?",["Benedict Arnold","George Washington","Lafayette","Cornwallis"],1,"To attack Trenton."),
T("Which two states does the river separate here?",["New York and Vermont","Pennsylvania and New Jersey","Delaware and Maryland","Ohio and West Virginia"],1,"Along the border."),
T("What runs along both banks of the river?",["Canal towpaths","Highways only","Railroads only","Walls"],0,"Popular for biking.")],'refs':R('lode')}
L['stea']={'story':"""Steamtown National Historic Site, in Scranton, Pennsylvania, sits in an old rail yard of the Delaware, Lackawanna and Western Railroad, in a region once built on coal and railroads. It celebrates the era of steam locomotives, which powered American railroads from the 1830s until diesel engines replaced them in the 1950s.

The collection began with Nelson Blount, a businessman who bought steam engines and cars in the 1950s and 60s as they were being scrapped. It includes a giant Union Pacific Big Boy, one of the largest steam locomotives ever built.

Steamtown became a national historic site in 1986. Visitors can explore the working roundhouse and turntable, the repair shops, and in season ride steam excursion trains.""",
'trivia':[T("Which railroad's yard is Steamtown in?",["Union Pacific","Delaware, Lackawanna and Western","Pennsylvania Railroad","B&O"],1,"In Scranton."),
T("What replaced steam locomotives in the 1950s?",["Electric cars","Diesel engines","Airplanes","Horses"],1,"Steam was retired."),
T("What giant locomotive is in the collection?",["Big Boy","Thomas","General","Jupiter"],0,"A Union Pacific Big Boy.")],'refs':R('stea')}
L['thko']={'story':"""Thaddeus Kosciuszko was a Polish military engineer who came to America in 1776 to fight for independence. He designed the fortifications that helped the Americans win at Saratoga in 1777, and the defenses of West Point on the Hudson River.

He went home to lead a 1794 uprising against Russia for Polish independence, was wounded and imprisoned, and then returned to America. He stayed in a Philadelphia boardinghouse in 1797–98, where visitors, including Thomas Jefferson, came to see him. Kosciuszko left money in his will asking Jefferson to use it to free and educate enslaved people, including Jefferson's own; Jefferson never carried it out.

The Thaddeus Kosciuszko National Memorial, in that boardinghouse, was created in 1972. At about 0.02 acres, it's the smallest unit in the national park system.""",
'trivia':[T("Which country was Kosciuszko from?",["France","Poland","Germany","Russia"],1,"He fought for American independence."),
T("Which fortifications did he design?",["Saratoga and West Point","Fort Sumter","Fort McHenry","Bunker Hill"],0,"They helped win at Saratoga."),
T("What record does this memorial hold?",["Smallest unit in the park system","Oldest","Most visited","Tallest"],0,"About 0.02 acres.")],'refs':R('thko')}
L['vafo']={'story':"""In December 1777, after losing Philadelphia to the British, George Washington led about 12,000 soldiers to winter at Valley Forge, about 18 miles away. They built log huts and settled in. Food, clothing and blankets were scarce, and disease spread; nearly 2,000 soldiers died that winter, mostly of illness.

But Valley Forge also became a turning point. In February 1778, Baron Friedrich von Steuben, a former Prussian officer, arrived and drilled the army in marching, formations and bayonet use, writing a training manual. When the army left in June, it was a more disciplined fighting force. Word also came that France had joined the war.

Washington's headquarters was the stone house of Isaac Potts. Valley Forge was preserved as a state park in 1893 and became a national historical park in 1976, for the nation's bicentennial.""",
'trivia':[T("About how many soldiers died at Valley Forge that winter?",["About 200","Nearly 2,000","About 20,000","None"],1,"Mostly of disease."),
T("Who drilled the army at Valley Forge?",["Lafayette","Baron von Steuben","Kosciuszko","Benedict Arnold"],1,"A former Prussian officer."),
T("When did Valley Forge become a national historical park?",["1777","1893","1976","2001"],2,"For the bicentennial.")],'refs':R('vafo')}
