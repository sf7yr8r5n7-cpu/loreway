N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['afbg']={'story':"""In 1991, workers digging the foundation for a federal office building in Lower Manhattan uncovered human remains. They had found part of a cemetery used from about the 1690s to 1794 by free and enslaved Africans, who were barred from burying their dead in the city's churchyards. Historians estimate up to 15,000 people were buried there.

The discovery reminded the country that slavery was deeply part of New York's history; in the colonial era, the city had more enslaved people than almost any other except Charleston. African American activists pushed for the burials to be treated with respect, and researchers at Howard University studied the remains of 419 people, learning about their hard lives and African roots.

In 2003 the remains were reburied in a ceremony, and in 2006 the site became the African Burial Ground National Monument. Its memorial includes symbols from West African traditions.""",
'trivia':[T("When was the burial ground rediscovered?",["1891","1991","2001","1961"],1,"During construction in Lower Manhattan."),
T("About how many people may be buried there?",["About 150","Up to 15,000","About 1 million","About 40"],1,"Free and enslaved Africans."),
T("Which university studied the remains?",["Columbia","Howard","Harvard","NYU"],1,"They studied 419 people.")],'refs':R('afbg')}
L['cacl']={'story':"""Castle Clinton, at the tip of Manhattan in Battery Park, has had more jobs than almost any building in New York. It was built from 1808 to 1811 as a round stone fort on a small artificial island, to defend the harbor against the British. It never fired a shot.

In the 1820s it became Castle Garden, an entertainment hall. In 1850 the Swedish singer Jenny Lind, promoted by P.T. Barnum, sang here to a packed house. From 1855 to 1890, it was the country's first official immigration station, where about 8 million immigrants arrived, before Ellis Island opened. Then it became the New York Aquarium until 1941.

Today Castle Clinton sells tickets for the ferries to the Statue of Liberty and Ellis Island, and hosts summer concerts.""",
'trivia':[T("What was Castle Clinton originally?",["A theater","A fort","An aquarium","A prison"],1,"It was built from 1808 to 1811."),
T("About how many immigrants arrived here before Ellis Island?",["About 800,000","About 8 million","About 80 million","About 80,000"],1,"From 1855 to 1890."),
T("What does Castle Clinton do today?",["Sells ferry tickets to Liberty and Ellis Islands","Houses fish","Holds prisoners","Trains soldiers"],0,"It also hosts concerts.")],'refs':R('cacl')}
L['elro']={'story':"""Val-Kill, in Hyde Park, New York, is the only national historic site dedicated to a first lady. In 1925, Eleanor Roosevelt and two friends, Nancy Cook and Marion Dickerman, built a stone cottage here as a retreat. They also started Val-Kill Industries, a furniture factory meant to give local farm workers extra jobs.

After Franklin Roosevelt died in 1945, Eleanor made Val-Kill her home. As a U.S. delegate to the United Nations, she chaired the committee that wrote the Universal Declaration of Human Rights, adopted in 1948. She hosted world leaders here, from John F. Kennedy to Nikita Khrushchev, and wrote a daily newspaper column.

She lived at Val-Kill until her death in 1962. It became a national historic site in 1977.""",
'trivia':[T("What 'first' is Val-Kill?",["Only NHS dedicated to a first lady","First presidential library","First UN building","First cottage"],0,"It became a site in 1977."),
T("Which document did Eleanor help write?",["The Constitution","Universal Declaration of Human Rights","Social Security Act","Atlantic Charter"],1,"Adopted in 1948."),
T("What did Val-Kill Industries make?",["Cars","Furniture","Clothes","Food"],1,"It gave local workers jobs.")],'refs':R('elro')}
L['feha']={'story':"""On April 30, 1789, George Washington stood on the balcony of Federal Hall on Wall Street and took the oath of office as the first president of the United States. New York was then the nation's capital, and Federal Hall was its first capitol under the Constitution. Here the first Congress met and proposed the Bill of Rights.

Even earlier, when the building was New York's City Hall, it was the site of the 1735 trial of printer John Peter Zenger, accused of libeling the governor. The jury found him not guilty, an early victory for freedom of the press.

The original building was torn down in 1812. The Greek Revival building that stands there now was built in 1842 as the U.S. Custom House. A large statue of Washington marks the spot where he was sworn in.""",
'trivia':[T("What happened on Federal Hall's balcony on April 30, 1789?",["Declaration read","Washington's inauguration","Treaty signed","Bill of Rights ratified"],1,"New York was the capital."),
T("Whose 1735 trial was held here?",["John Peter Zenger","Aaron Burr","Benedict Arnold","Thomas Paine"],0,"An early free press victory."),
T("What did the first Congress propose here?",["Declaration of Independence","Bill of Rights","Articles of Confederation","Emancipation"],1,"In 1789.")],'refs':R('feha')}
L['fiis']={'story':"""Fire Island is a long, thin barrier island off the south shore of Long Island, New York. Fire Island National Seashore, created in 1964, protects much of it: ocean beaches, dunes, marshes, and small car-free communities reached by ferry.

Behind the dunes grows the Sunken Forest, a rare maritime holly forest about 300 years old, sheltered from salt spray. The Otis Pike Fire Island High Dune Wilderness is the only federally designated wilderness in New York State. The Fire Island Lighthouse, lit in 1858, was often the first sight of America for immigrants sailing into New York.

The seashore also includes the William Floyd Estate on Long Island, home of a signer of the Declaration of Independence. In 2012, Hurricane Sandy cut a new inlet through the island, which the park chose to let nature manage.""",
'trivia':[T("What is the Sunken Forest?",["A shipwreck","A maritime holly forest","A drowned town","A reef"],1,"About 300 years old."),
T("What was often immigrants' first sight of America?",["Fire Island Lighthouse","Statue of Liberty only","Empire State Building","Brooklyn Bridge"],0,"It was lit in 1858."),
T("What did Hurricane Sandy do in 2012?",["Destroyed the lighthouse","Cut a new inlet","Created a lake","Nothing"],1,"The park let nature manage it.")],'refs':R('fiis')}
L['fost']={'story':"""Fort Stanwix was built by the British in 1758 at the Oneida Carrying Place, a key portage between the Mohawk River and waterways leading to Lake Ontario, in what's now Rome, New York. In 1768, the Treaty of Fort Stanwix with the Haudenosaunee, or Iroquois Confederacy, set a boundary line for colonial settlement.

During the Revolution, American troops held the fort. In August 1777, British and Loyalist forces with Native allies besieged it for three weeks. A relief force was ambushed nearby in the bloody Battle of Oriskany, where Haudenosaunee nations fought on both sides. But the fort held, and when a second relief force under Benedict Arnold approached, the siege collapsed. It helped lead to the American victory at Saratoga.

The fort was rebuilt by the Park Service in the 1970s, in the middle of downtown Rome.""",
'trivia':[T("Which confederacy signed the 1768 Treaty of Fort Stanwix?",["Haudenosaunee (Iroquois)","Wabanaki","Powhatan","Creek"],0,"It set a settlement boundary."),
T("How long was the 1777 siege?",["Three days","Three weeks","Three months","Three years"],1,"The fort held."),
T("Which nearby battle saw Haudenosaunee fighting on both sides?",["Oriskany","Saratoga","Bunker Hill","Trenton"],0,"It was bloody.")],'refs':R('fost')}
L['gate']={'story':"""Gateway National Recreation Area, created in 1972, protects more than 26,000 acres of beaches, marshes, forts and airfields around New York Harbor, in New York and New Jersey, within reach of millions of city residents.

At Sandy Hook in New Jersey stands the oldest working lighthouse in the United States, lit in 1764. Jamaica Bay Wildlife Refuge, in Queens and Brooklyn, is a stopover for hundreds of species of migrating birds, right under the flight paths of JFK Airport. Floyd Bennett Field, New York City's first municipal airport, opened in 1931; famous flyers like Amelia Earhart and Howard Hughes flew from it, and in 1938 Douglas Corrigan left here for California and landed in Ireland, earning the nickname Wrong Way Corrigan.

Gateway also includes Jacob Riis Park beach, Fort Wadsworth on Staten Island, and Great Kills Park.""",
'trivia':[T("What's special about the Sandy Hook Lighthouse?",["Tallest","Oldest working lighthouse in the U.S.","Made of glass","Floating"],1,"It was lit in 1764."),
T("What was Floyd Bennett Field?",["NYC's first municipal airport","A baseball field","A farm","A fort"],0,"It opened in 1931."),
T("Who was 'Wrong Way' Corrigan?",["A pilot who landed in Ireland instead of California","A sailor","A ranger","A boxer"],0,"He left from Floyd Bennett Field in 1938.")],'refs':R('gate')}
L['gegr']={'story':"""Ulysses S. Grant led the Union to victory in the Civil War and served two terms as president. Dying of throat cancer in 1885, he raced to finish his memoirs to support his family; they became a bestseller. He asked to be buried in New York City, where he'd lived his last years.

About 90,000 people donated to build his tomb, which overlooks the Hudson River in Riverside Park. It's the largest mausoleum in North America. At its dedication on April 27, 1897, Grant's 75th birthday, about a million people came to watch the parade. His wife, Julia, was placed beside him after her death in 1902.

Above the entrance are carved the words "Let Us Have Peace," from Grant's 1868 campaign. The old joke asks, "Who's buried in Grant's Tomb?" Technically, no one: Grant and Julia are entombed above ground, not buried.""",
'trivia':[T("How many people donated to build Grant's Tomb?",["About 900","About 90,000","About 9 million","About 90"],1,"It's the largest mausoleum in North America."),
T("What words are carved over the entrance?",["Union Forever","Let Us Have Peace","Liberty and Justice","Remember the Fallen"],1,"From his 1868 campaign."),
T("Who is entombed with Grant?",["His son","His wife, Julia","General Sherman","Lincoln"],1,"She died in 1902.")],'refs':R('gegr')}
L['gois']={'story':"""Governors Island sits in New York Harbor, a short ferry ride from Lower Manhattan. The Lenape called it Paagganck, for its nut trees. In 1624, the first colonists of Dutch New Netherland landed here before moving to Manhattan, so it's sometimes called the birthplace of New York.

Later it became a military post for nearly 200 years. Fort Jay and the round, red-sandstone Castle Williams were built around 1800 to 1811 to guard the harbor. The Army stayed until 1966, then the Coast Guard until 1996. In 1909, Wilbur Wright took off from the island and flew around the Statue of Liberty, the first airplane flight over American waters.

The national monument, created in 2001, protects the two forts, and the rest of the island is now a park with bikes, hammocks and views of the skyline.""",
'trivia':[T("Who landed on Governors Island in 1624?",["English Pilgrims","Dutch colonists","French traders","Spanish explorers"],1,"The first New Netherland colonists."),
T("Who flew around the Statue of Liberty from here in 1909?",["Orville Wright","Wilbur Wright","Amelia Earhart","Charles Lindbergh"],1,"It was a first over American waters."),
T("What shape is Castle Williams?",["Square","Round","Star","Triangle"],1,"It's made of red sandstone.")],'refs':R('gois')}
L['hagr']={'story':"""Alexander Hamilton, one of America's founders and the first Secretary of the Treasury, built the Grange in 1802 on his country estate in upper Manhattan, in what's now Harlem. It was the only home he ever owned. He named it after his grandfather's estate in Scotland.

Hamilton lived here only two years. In July 1804, he was shot in a duel by Vice President Aaron Burr and died the next day. His wife, Eliza, lived on for 50 more years, working to preserve his legacy and founding New York's first private orphanage.

As the city grew, the house was moved twice. The second time, in 2008, it was lifted and rolled down a hill to its current spot in St. Nicholas Park, where it was restored to its 1802 look.""",
'trivia':[T("What did Hamilton call his house?",["Monticello","The Grange","Mount Vernon","Peacefield"],1,"After his grandfather's estate in Scotland."),
T("Who shot Hamilton in a duel?",["Thomas Jefferson","Aaron Burr","James Monroe","John Adams"],1,"In July 1804."),
T("How many times has the house been moved?",["Never","Once","Twice","Five times"],2,"Most recently in 2008.")],'refs':R('hagr')}
L['hart']={'story':"""After years of leading people out of slavery, Harriet Tubman made her home in Auburn, New York. In 1859 she bought land here from William Seward, Lincoln's future Secretary of State, and her parents and other family members came to live with her.

After the Civil War, Tubman cared for family, freed people, and the elderly and poor, often with little money of her own. She bought more land and opened the Harriet Tubman Home for the Aged in 1908. She was also active in the fight for women's right to vote, and in her church, Thompson AME Zion.

Tubman died in 1913 and is buried in Auburn's Fort Hill Cemetery with military honors. Harriet Tubman National Historical Park, created in 2017, includes her home, the Home for the Aged, and the church.""",
'trivia':[T("Who sold Tubman land in Auburn?",["Frederick Douglass","William Seward","Abraham Lincoln","Lucretia Mott"],1,"He later became Secretary of State."),
T("What did Tubman open in 1908?",["A school","A Home for the Aged","A newspaper","A church"],1,"She cared for the elderly and poor."),
T("Which other cause did Tubman support?",["Women's right to vote","Prohibition only","The gold standard","Westward expansion"],0,"She was active in suffrage.")],'refs':R('hart')}
L['hofr']={'story':"""Franklin Delano Roosevelt was born in 1882 at Springwood, his family's estate on the Hudson River in Hyde Park, New York. It was his home his whole life. As president he came back nearly 200 times, and he called it the Summer White House.

Roosevelt built the first presidential library here, opening it in 1941 and donating his papers to the public, starting a tradition every president since has followed. In 1939, he hosted King George VI and Queen Elizabeth of Britain nearby and famously served them hot dogs at a picnic, part of building support for Britain on the eve of war.

FDR died in April 1945 and is buried in the rose garden at Springwood, beside Eleanor. The home and library show his life, including the car with hand controls he designed so he could drive despite polio.""",
'trivia':[T("What was FDR's home called?",["Springwood","Val-Kill","Sagamore Hill","Lindenwald"],0,"He was born there in 1882."),
T("What 'first' did FDR create at Hyde Park?",["First presidential library","First radio station","First airport","First park"],0,"It opened in 1941."),
T("What did FDR serve the King and Queen of England in 1939?",["Lobster","Hot dogs","Turkey","Pizza"],1,"At a famous picnic.")],'refs':R('hofr')}
L['loea']={'story':"""At 97 Orchard Street, on Manhattan's Lower East Side, a five-story brick tenement built in 1863 was home to about 7,000 people from more than 20 countries over the next 70 years. Families squeezed into three-room apartments with no running water at first and outhouses in the backyard. In 1935 the landlord closed the apartments rather than make expensive upgrades, sealing them like a time capsule.

In 1988, the Lower East Side Tenement Museum opened in the building, and it became an affiliated national historic site in 1998. Restored apartments tell the stories of real families who lived here: German, Irish, Jewish, Italian and others, and, at the museum's newer building, Chinese, Puerto Rican and other families from later decades.

Guided tours, sometimes led by actors playing former residents, show how immigrants built their lives in America.""",
'trivia':[T("When was 97 Orchard Street built?",["1763","1863","1963","1913"],1,"About 7,000 people lived there."),
T("Why did the apartments close in 1935?",["A fire","The landlord avoided costly upgrades","A flood","War"],1,"It sealed them like a time capsule."),
T("Who lived in the tenement?",["Only one family","Immigrants from many countries","Soldiers","Students"],1,"From more than 20 countries.")],'refs':R('loea')}
L['mava']={'story':"""Martin Van Buren, the eighth president, was born in 1782 in Kinderhook, New York, the first president born as a U.S. citizen, after independence. He grew up speaking Dutch at home. A clever political organizer, he was nicknamed the Little Magician and helped build the Democratic Party.

His one term, starting in 1837, was hit by a financial panic and depression, and he lost reelection. In 1839 he bought an estate in Kinderhook and named it Lindenwald, for its linden trees. He lived there until his death in 1862, farming and running for president again in 1848 for the antislavery Free Soil Party.

One popular theory says the word "OK" spread partly through Van Buren's 1840 campaign, whose supporters called him Old Kinderhook. Lindenwald became a national historic site in 1974.""",
'trivia':[T("What 'first' was Van Buren?",["First president born a U.S. citizen","First president from New York","First president to fly","First Democrat"],0,"He was born in 1782."),
T("What was Van Buren's first language?",["English","Dutch","German","French"],1,"He grew up speaking it at home."),
T("What was his nickname?",["Little Magician","Old Hickory","Honest Abe","Silent Cal"],0,"He was a clever organizer.")],'refs':R('mava')}
L['npnh']={'story':"""National Parks of New York Harbor is a group of park sites around the harbor, managed together. They include the Statue of Liberty and Ellis Island, Governors Island, Castle Clinton, Federal Hall, Grant's Tomb, Hamilton Grange, the African Burial Ground, Stonewall, Theodore Roosevelt's birthplace, and Gateway's beaches and wildlife refuges.

Together they tell a huge range of American stories in one region: immigration, the founding of the nation, slavery and freedom, civil rights, and how people have used and defended the harbor.

Many can be reached by subway, bus or ferry, making New York one of the easiest places to visit several national parks in a single day.""",
'trivia':[T("Which landmark is part of National Parks of New York Harbor?",["Statue of Liberty","Empire State Building","Times Square","Central Park"],0,"So is Ellis Island."),
T("How can you reach many of these parks?",["By subway, bus or ferry","Only by car","Only by plane","They're closed"],0,"Several can be seen in one day."),
T("Which of these is NOT one of the harbor parks?",["Governors Island","Grand Canyon","Castle Clinton","Federal Hall"],1,"The Grand Canyon is in Arizona.")],'refs':R('npnh')}
L['sahi']={'story':"""Theodore Roosevelt built Sagamore Hill, a big shingled house in Oyster Bay on Long Island, in 1885 and lived there for the rest of his life. He raised six children here, and the house was full of noise, pets and books.

As president, from 1901 to 1909, Roosevelt spent summers here, and it became the Summer White House. In 1905 he helped negotiate the end of the Russo-Japanese War, meeting the countries' envoys at Oyster Bay; the next year he became the first American to win the Nobel Peace Prize. The North Room is filled with hunting trophies, gifts and art from around the world.

Roosevelt died at Sagamore Hill in his sleep on January 6, 1919, at 60. It became a national historic site in 1962.""",
'trivia':[T("Where is Sagamore Hill?",["Oyster Bay, Long Island","Hyde Park","Manhattan","Buffalo"],0,"Roosevelt lived there from 1885."),
T("What prize did Roosevelt win in 1906?",["Pulitzer","Nobel Peace Prize","Medal of Honor only","Oscar"],1,"For ending the Russo-Japanese War."),
T("What was Sagamore Hill called during his presidency?",["Summer White House","Little White House","Western White House","Rough Rider Ranch"],0,"He spent summers there.")],'refs':R('sahi')}
L['sapa']={'story':"""St. Paul's Church stands in Mount Vernon, New York, on what was the village green of Eastchester. In 1733, an election was held on this green, and the governor's allies stopped Quaker voters from casting ballots. Printer John Peter Zenger reported it in his newspaper, and later criticism of the governor led to Zenger's famous 1735 trial, where a jury upheld freedom of the press.

The stone church was begun in 1763. During the Revolution, it served as a hospital for British and Hessian soldiers after the Battle of Pell's Point in 1776. The churchyard holds graves going back to the 1700s, including soldiers of the Revolution.

St. Paul's Church became a national historic site in 1943. Its bell was cast at the same London foundry as the Liberty Bell.""",
'trivia':[T("Whose reporting began on this village green in 1733?",["Benjamin Franklin","John Peter Zenger","Thomas Paine","Samuel Adams"],1,"It led to a free press trial."),
T("What was the church used for during the Revolution?",["A fort","A hospital","A prison","A school"],1,"For British and Hessian soldiers."),
T("What is special about the church bell?",["It's gold","Cast at the same foundry as the Liberty Bell","It's cracked","It's the largest"],1,"In London.")],'refs':R('sapa')}
L['sara']={'story':"""In 1777, British General John Burgoyne marched south from Canada with an army, planning to split New England from the other colonies. American troops under General Horatio Gates dug in on Bemis Heights near Saratoga, New York.

The two sides fought on September 19 and October 7, 1777. In the second battle, Benedict Arnold, though without a command, rode into the fight and led a charge, until his leg was shattered by a musket ball. Burgoyne retreated, was surrounded, and surrendered his whole army on October 17. Saratoga convinced France to join the war on the American side, a turning point in the Revolution.

Arnold later betrayed his country, so the battlefield's Boot Monument honors his wounded leg without naming him. The park includes the battlefield, the Schuyler House, and the tall Saratoga Monument.""",
'trivia':[T("Which British general surrendered at Saratoga?",["Cornwallis","Burgoyne","Howe","Clinton"],1,"On October 17, 1777."),
T("Which country joined the war after Saratoga?",["Spain","France","Netherlands","Russia"],1,"It was a turning point."),
T("What does the Boot Monument honor?",["Washington's horse","Benedict Arnold's wounded leg","A lost soldier","A cannon"],1,"It doesn't name him.")],'refs':R('sara')}
L['stli']={'story':"""The Statue of Liberty was a gift from the people of France to the people of the United States, celebrating freedom and the friendship between the two nations. Sculptor Frédéric Auguste Bartholdi designed it, and Gustave Eiffel, later famous for the Eiffel Tower, engineered its iron skeleton. Its copper skin, about as thick as two pennies, has turned green with age.

Americans were supposed to pay for the pedestal, but money ran short until publisher Joseph Pulitzer ran a newspaper campaign, printing the name of every donor; more than 120,000 people gave, many less than a dollar. The statue was dedicated on October 28, 1886. Poet Emma Lazarus's sonnet "The New Colossus," with its lines "Give me your tired, your poor, your huddled masses yearning to breathe free," was later placed inside the pedestal.

At her feet lie broken chains, a symbol of freedom. The statue became a national monument in 1924, and visitors can climb to her crown.""",
'trivia':[T("Who engineered the statue's iron frame?",["Bartholdi","Gustave Eiffel","Pulitzer","Edison"],1,"He later built the Eiffel Tower."),
T("Why is the statue green?",["It's painted","Copper turned green with age","It's made of jade","Algae"],1,"It started copper-colored."),
T("Who raised money for the pedestal?",["Joseph Pulitzer","Andrew Carnegie","Congress","The King of France"],0,"With a newspaper campaign.")],'refs':R('stli')}
L['ston']={'story':"""In the early morning of June 28, 1969, police raided the Stonewall Inn, a gay bar on Christopher Street in New York's Greenwich Village. Raids like this were common; being gay was treated as a crime. But this time, patrons and neighbors fought back. Crowds gathered, and protests and clashes went on for several nights.

The Stonewall uprising became a turning point. Within months, new activist groups formed, and on the first anniversary in June 1970, people marched in what became the first Pride marches. Pride celebrations are now held around the world every June.

In 2016, President Obama made Stonewall the first national monument dedicated to LGBTQ history. It includes Christopher Park, across from the bar, which is still open.""",
'trivia':[T("When did the Stonewall uprising begin?",["June 28, 1969","July 4, 1976","1950","1989"],0,"After a police raid."),
T("What tradition began on the first anniversary?",["Pride marches","Fireworks","A parade of boats","A concert"],0,"In June 1970."),
T("What 'first' is the Stonewall National Monument?",["First national monument dedicated to LGBTQ history","First park in NYC","First memorial","First museum"],0,"Created in 2016.")],'refs':R('ston')}
L['thrb']={'story':"""Theodore Roosevelt was born on October 27, 1858, in a brownstone at 28 East 20th Street in Manhattan. He was a sickly child with severe asthma, but his father urged him to build his body, and he exercised in a home gym on the porch. He also filled the house with his natural history collection.

The original house was torn down in 1916. After Roosevelt died in 1919, the Women's Roosevelt Memorial Association bought the site and rebuilt the house as it had been, with the help of his sisters and his wife, and it opened in 1923. Many of the furnishings are original to the family.

It became a national historic site in 1962. Roosevelt is the only president born in New York City.""",
'trivia':[T("What health problem did young Roosevelt have?",["Asthma","Polio","Blindness","Deafness"],0,"He built his body with exercise."),
T("What happened to the original house?",["It burned","It was torn down in 1916 and rebuilt","It was moved","It's unchanged"],1,"It reopened in 1923."),
T("What 'only' is Roosevelt?",["Only president born in New York City","Only president from New York","Only Republican","Only Rough Rider"],0,"He was born in 1858.")],'refs':R('thrb')}
L['thri']={'story':"""On September 6, 1901, President William McKinley was shot by an anarchist, Leon Czolgosz, while greeting visitors at the Pan-American Exposition in Buffalo, New York. At first he seemed to be recovering, and Vice President Theodore Roosevelt went on a trip to the Adirondack Mountains.

Then McKinley's condition worsened. Roosevelt was hiking near Mount Marcy when a messenger found him, and he raced through the night by wagon and train to Buffalo. McKinley died on September 14. That afternoon, in the library of his friend Ansley Wilcox's house, Roosevelt took the oath of office. At 42, he became the youngest president in American history.

The Wilcox house became a national historic site in 1966, with exhibits on the assassination and Roosevelt's presidency.""",
'trivia':[T("Where was McKinley shot?",["Washington, D.C.","At the Pan-American Exposition in Buffalo","In Ohio","At the White House"],1,"On September 6, 1901."),
T("Where was Roosevelt when McKinley's condition worsened?",["Hiking in the Adirondacks","In Washington","In Cuba","At sea"],0,"Near Mount Marcy."),
T("How old was Roosevelt when sworn in?",["35","42","50","60"],1,"The youngest president ever.")],'refs':R('thri')}
L['thco']={'story':"""Thomas Cole, born in England in 1801, came to America as a teenager. In 1825 he traveled up the Hudson River and painted the wild Catskill Mountains, and his dramatic landscapes made him famous. He's considered the founder of the Hudson River School, the first major American art movement, which celebrated the country's wilderness.

Cole lived and painted at Cedar Grove, a house in Catskill, New York, from 1836 until his death in 1848. He worried about forests being cut down and the wild landscape changing, ideas that would later influence conservation. His student Frederic Church went on to become a famous painter, building his own home, Olana, across the river.

The Thomas Cole National Historic Site is an affiliated site run by a nonprofit. Visitors can see his restored studio and the views that inspired him.""",
'trivia':[T("Which art movement did Thomas Cole found?",["Impressionism","Hudson River School","Cubism","Regionalism"],1,"It celebrated American wilderness."),
T("What mountains did Cole famously paint?",["Rockies","Catskills","Smokies","Sierra"],1,"Starting in 1825."),
T("Which student of Cole built Olana?",["Frederic Church","Winslow Homer","Albert Bierstadt","Thomas Moran"],0,"Across the Hudson from Cedar Grove.")],'refs':R('thco')}
