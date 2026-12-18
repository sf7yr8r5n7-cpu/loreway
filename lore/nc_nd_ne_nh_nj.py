N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['blri']={'story':"""The Blue Ridge Parkway winds 469 miles along the crest of the Appalachian Mountains, connecting Shenandoah National Park in Virginia with Great Smoky Mountains National Park in North Carolina. Construction began in 1935 as a Depression-era project to create jobs, and it took 52 years to finish. The last piece, the Linn Cove Viaduct, curving around the side of Grandfather Mountain, opened in 1987.

Landscape architect Stanley Abbott designed it as a road to be enjoyed slowly, with no billboards, no trucks and speed limits around 45 miles per hour, along with overlooks, farms and forests. It's often one of the most visited units of the national park system.

Along the way are pieces of mountain life: Mabry Mill, a water-powered gristmill in Virginia; old farmsteads; and the Folk Art Center near Asheville, where Appalachian craftspeople show their work.""",
'trivia':[T("How long is the Blue Ridge Parkway?",["69 miles","469 miles","1,469 miles","200 miles"],1,"It links two national parks."),
T("What was the last piece completed in 1987?",["Mabry Mill","Linn Cove Viaduct","Grandfather Mountain tunnel","Folk Art Center"],1,"It curves around Grandfather Mountain."),
T("When did construction begin?",["1905","1935","1965","1987"],1,"As a Depression-era jobs project.")],'refs':R('blri')}
L['caha']={'story':"""Cape Hatteras, on North Carolina's Outer Banks, was authorized in 1937 as the first national seashore. Its barrier islands stretch far out into the Atlantic, where the warm Gulf Stream and cold Labrador Current meet. The shifting shoals offshore have sunk so many ships that the area is called the Graveyard of the Atlantic. The Union ironclad USS Monitor went down off Hatteras in a storm in 1862.

The black-and-white striped Cape Hatteras Lighthouse, about 198 feet tall, is the tallest brick lighthouse in the United States. By the 1990s the ocean had crept to within about 120 feet of it, so in 1999 engineers moved the whole lighthouse about 2,900 feet inland on rails.

Lifesaving stations once guarded the coast, and crews rowed out in storms to rescue sailors. On Ocracoke Island, the pirate Blackbeard was killed in battle in 1718.""",
'trivia':[T("What is the sea off Cape Hatteras called?",["Devil's Triangle","Graveyard of the Atlantic","Pirate Alley","Storm Bay"],1,"Many ships sank there."),
T("What happened to the lighthouse in 1999?",["It fell","It was moved about 2,900 feet inland","It was painted red","It was torn down"],1,"It was rolled on rails."),
T("Which pirate was killed at Ocracoke in 1718?",["Captain Kidd","Blackbeard","Anne Bonny","Calico Jack"],1,"He died in battle.")],'refs':R('caha')}
L['calo']={'story':"""Cape Lookout National Seashore, created in 1966, protects about 56 miles of undeveloped barrier islands on North Carolina's southern Outer Banks. There are no roads to it; you get there by ferry or private boat.

The Cape Lookout Lighthouse, finished in 1859, is painted with a black-and-white diamond pattern so sailors could recognize it by day. On Shackleford Banks, wild horses, said to descend from Spanish horses, roam the dunes and marshes.

At the north end is Portsmouth Village, once a busy port where cargo was moved from big ships to smaller boats. Storms and changing trade emptied it, and the last residents left in 1971. Its church, post office, school and houses still stand, a ghost town by the sea.""",
'trivia':[T("What pattern is painted on the Cape Lookout Lighthouse?",["Stripes","Black-and-white diamonds","Spirals","Checkerboard"],1,"It helped sailors recognize it by day."),
T("What roams Shackleford Banks?",["Wild horses","Bison","Deer only","Goats"],0,"They may descend from Spanish horses."),
T("When did Portsmouth Village's last residents leave?",["1871","1921","1971","2001"],2,"It's now a ghost town.")],'refs':R('calo')}
L['carl']={'story':"""Carl Sandburg, the son of Swedish immigrants, became one of America's most beloved poets, writing about workers, cities and the prairie in a plain, powerful voice. He won three Pulitzer Prizes, two for poetry and one for his multivolume biography of Abraham Lincoln.

In 1945, Sandburg, his wife Lilian (called Paula), and their family moved to Connemara, a farm in Flat Rock, North Carolina, chosen partly because Paula needed room for her prizewinning dairy goats. Sandburg wrote in an upstairs study, often late into the night, while Paula ran a herd that became nationally famous.

Sandburg lived here until his death in 1967. The house still holds about 12,000 of his books, and descendants of Paula's goats still live in the barn.""",
'trivia':[T("How many Pulitzer Prizes did Sandburg win?",["One","Two","Three","Five"],2,"One was for his Lincoln biography."),
T("What did Paula Sandburg raise at Connemara?",["Horses","Dairy goats","Sheep","Chickens"],1,"Her herd was nationally famous."),
T("Whose biography did Sandburg write?",["George Washington","Abraham Lincoln","Thomas Jefferson","Benjamin Franklin"],1,"It won a Pulitzer.")],'refs':R('carl')}
L['fora']={'story':"""In the 1580s, Sir Walter Raleigh sent English colonists to Roanoke Island, on today's North Carolina coast. In 1587, a group of about 115 men, women and children arrived under governor John White. That August, his granddaughter Virginia Dare was born, the first English child born in the Americas.

White sailed to England for supplies, but war with Spain kept him from returning for three years. When he finally came back in 1590, the colonists were gone. The only clue was the word CROATOAN carved on a post, the name of a nearby island and its Native people. What happened to the Lost Colony is still a mystery.

Fort Raleigh National Historic Site preserves the area. Since 1937, an outdoor drama called The Lost Colony has been performed here. During the Civil War, Roanoke Island also became home to a Freedmen's Colony for people who escaped slavery.""",
'trivia':[T("Who was Virginia Dare?",["A queen","The first English child born in the Americas","A Native leader","A ship"],1,"She was born in 1587."),
T("What word was carved on a post in 1590?",["HELP","CROATOAN","ROANOKE","GONE"],1,"It's the only clue."),
T("Who sent the colonists to Roanoke?",["Queen Elizabeth directly","Sir Walter Raleigh","John Smith","Francis Drake"],1,"In the 1580s.")],'refs':R('fora')}
L['grsm']={'story':"""Great Smoky Mountains National Park, on the North Carolina–Tennessee border, is the most visited national park in the country, with more than 12 million visits some years. The mountains get their name from the blue mist that hangs over them, made by water and compounds released by the forest.

This was the homeland of the Cherokee, and the Eastern Band of Cherokee still lives next to the park on the Qualla Boundary. Unlike western parks carved from federal land, the Smokies had to be bought from timber companies and about 1,200 families. People in North Carolina and Tennessee donated money, even schoolchildren gave pennies, and John D. Rockefeller Jr. gave $5 million. The park was established in 1934, and Franklin Roosevelt dedicated it in 1940. Because of the original land deal, there's no entrance fee.

The Smokies are called the salamander capital of the world. In June, at Elkmont, thousands of synchronous fireflies flash in unison. Old farms and churches still stand in Cades Cove.""",
'trivia':[T("What gives the Smokies their name?",["Forest fires","A blue mist from the forest","Factories","Volcanoes"],1,"Water and plant compounds make it."),
T("What flashes in unison at Elkmont each June?",["Lightning","Synchronous fireflies","Lanterns","Stars"],1,"It's a rare natural show."),
T("Why is there no entrance fee?",["Congress forgot","Because of the original land deal","It's too big","Rockefeller pays it"],1,"A condition from Tennessee's land transfer.")],'refs':R('grsm')}
L['guco']={'story':"""On March 15, 1781, near Guilford Courthouse in North Carolina, American General Nathanael Greene's army fought British General Charles Cornwallis. Greene had been leading the British on a long chase across the Carolinas, wearing them down.

Greene set up three lines of defense. After hard fighting, he pulled his army back in good order, leaving the British in control of the field. Technically, Cornwallis won, but he lost about a quarter of his army. A British politician, Charles James Fox, said another such victory would ruin the British army.

Cornwallis marched his weakened army to Virginia, where, seven months later, he was trapped and surrendered at Yorktown. In 1917, Guilford Courthouse became the first Revolutionary War battlefield preserved as a national military park.""",
'trivia':[T("Who led the American army at Guilford Courthouse?",["George Washington","Nathanael Greene","Daniel Morgan","Francis Marion"],1,"He wore down the British."),
T("What did Cornwallis lose in his 'victory'?",["His ships","About a quarter of his army","His horse","Nothing"],1,"He then marched to Virginia."),
T("Where did Cornwallis finally surrender?",["Saratoga","Yorktown","Charleston","Trenton"],1,"Seven months later.")],'refs':R('guco')}
L['mocr']={'story':"""In February 1776, about 1,600 Loyalists, many of them Scottish Highlanders, marched toward the coast of North Carolina to join British forces. Patriot militia under Richard Caswell and Alexander Lillington got to the bridge over Moores Creek first.

They removed planks from the bridge and, according to tradition, greased the remaining log girders with soap and tallow. At dawn on February 27, the Highlanders charged across with broadswords, shouting "King George and broadswords!" They were cut down by Patriot gunfire, and the attack collapsed in minutes. Hundreds of Loyalists were captured.

The victory ended British hopes of an easy campaign in the South that year. Less than two months later, on April 12, 1776, North Carolina's Halifax Resolves became the first official call by a colony for independence.""",
'trivia':[T("What did Patriots do to the bridge?",["Burned it","Removed planks and greased the girders","Built a wall","Nothing"],1,"The Highlanders slipped and fell."),
T("What weapons did the Highlanders charge with?",["Muskets only","Broadswords","Spears","Cannons"],1,"They shouted 'King George and broadswords!'"),
T("What did North Carolina adopt on April 12, 1776?",["Halifax Resolves","Declaration of Independence","Constitution","Bill of Rights"],0,"A first call for independence.")],'refs':R('mocr')}
L['ovvi']={'story':"""In September 1780, British Major Patrick Ferguson threatened to march over the mountains and lay waste to the settlements of frontier people who resisted the Crown. The settlers, called the Overmountain Men, decided to strike first.

About 1,000 militiamen gathered at Sycamore Shoals in what's now Tennessee, crossed the Appalachian Mountains through snow, and joined others from Virginia and the Carolinas. On October 7, 1780, they surrounded Ferguson's Loyalist army on Kings Mountain in South Carolina and fought from tree to tree up the slopes. In about an hour, Ferguson was killed and his army destroyed.

Thomas Jefferson later called it the turn of the tide of success. The Overmountain Victory National Historic Trail, created in 1980, follows about 330 miles of their route through four states.""",
'trivia':[T("Who were the Overmountain Men?",["British soldiers","Frontier militiamen","French sailors","Cherokee warriors"],1,"They crossed the Appalachians."),
T("Where was the battle fought?",["Kings Mountain","Bunker Hill","Cowpens","Guilford"],0,"On October 7, 1780."),
T("What happened to Major Ferguson?",["He escaped","He was killed","He surrendered and went home","He won"],1,"His army was destroyed.")],'refs':R('ovvi')}
L['wrbr']={'story':"""Wilbur and Orville Wright, bicycle makers from Dayton, Ohio, chose the sand dunes of Kitty Hawk, North Carolina, for their flying experiments because the Weather Bureau said it had steady winds, and the sand made for soft landings. They came every fall from 1900, testing gliders and learning to control them.

On December 17, 1903, at Kill Devil Hills, Orville lay on the lower wing of their engine-powered Flyer while Wilbur ran alongside. The plane flew for 12 seconds and 120 feet, the first powered, controlled flight of a heavier-than-air machine with a pilot. They flew three more times that day; Wilbur's last flight went 852 feet in 59 seconds.

A tall granite monument was finished on top of Big Kill Devil Hill in 1932. Stone markers on the ground show where each of the four flights landed.""",
'trivia':[T("How long was the first powered flight?",["12 seconds","12 minutes","2 seconds","1 hour"],0,"It went 120 feet."),
T("Why did the Wrights choose Kitty Hawk?",["Family lived there","Steady winds and soft sand","Close to Dayton","No reason"],1,"The Weather Bureau recommended it."),
T("What did the Wright brothers build for a living?",["Cars","Bicycles","Boats","Clocks"],1,"They had a shop in Dayton.")],'refs':R('wrbr')}
L['knri']={'story':"""Along the Knife River in central North Dakota, the Hidatsa people lived for hundreds of years in villages of large, round earthlodges, made of a wooden frame covered with willow, grass and earth. Each lodge could house an extended family of 10 to 20 people. The Hidatsa farmed corn, beans and squash, hunted bison, and ran a trading center that drew people from across the plains.

In the winter of 1804–05, Lewis and Clark camped nearby, at Fort Mandan. Here they hired a French-Canadian trader, Toussaint Charbonneau, and his young Shoshone wife, Sacagawea, who had been living in one of the Hidatsa villages.

In 1837, smallpox devastated the Hidatsa and their Mandan neighbors, and the survivors moved upriver. Today you can see the round depressions left by hundreds of lodges, and step inside a reconstructed earthlodge.""",
'trivia':[T("What kind of homes did the Hidatsa build?",["Tipis","Earthlodges","Longhouses","Adobe pueblos"],1,"Each housed an extended family."),
T("Who joined Lewis and Clark from here?",["Pocahontas","Sacagawea and Charbonneau","Sitting Bull","York"],1,"In the winter of 1804–05."),
T("What devastated the villages in 1837?",["A flood","Smallpox","A war","A drought"],1,"Survivors moved upriver.")],'refs':R('knri')}
L['thro']={'story':"""In 1883, a young New Yorker named Theodore Roosevelt came to the badlands of Dakota Territory to hunt bison. He fell in love with the land and bought a share in the Maltese Cross Ranch. On February 14, 1884, his mother and his wife both died, in the same house, on the same day. Grieving, Roosevelt returned to the badlands, started a second ranch, the Elkhorn, and threw himself into the cowboy life.

He saw how overhunting and overgrazing were destroying the land and wildlife, and those lessons shaped him. As president he protected about 230 million acres of public land. He later said he never would have been president if not for his experiences in North Dakota.

Theodore Roosevelt National Park, created as a memorial park in 1947 and a national park in 1978, protects colorful badlands along the Little Missouri River, where bison, wild horses, elk and prairie dogs roam. His Maltese Cross cabin can be seen near Medora.""",
'trivia':[T("What did Roosevelt first come to hunt?",["Elk","Bison","Bears","Deer"],1,"He arrived in 1883."),
T("What happened on February 14, 1884?",["He became president","His mother and wife died","He bought a ranch","He married"],1,"Both died the same day."),
T("Which river runs through the park?",["Missouri","Little Missouri","Yellowstone","Red"],1,"It flows through the badlands.")],'refs':R('thro')}
L['agfo']={'story':"""About 20 million years ago, a drought in what's now western Nebraska drove animals to the last waterholes, where many died. Their bones piled up and were buried, creating one of the richest fossil beds of that time. They include a small two-horned rhinoceros, Menoceras; Moropus, a horse-like animal with claws; and Daeodon, a huge pig-like animal sometimes called the terrible pig.

The land belonged to rancher James Cook, who let scientists from big museums dig here in the early 1900s. The fossil hills also hold strange spiral shapes called devil's corkscrews, which turned out to be the burrows of an ancient beaver.

Cook was a close friend of the Lakota leader Red Cloud, who visited the ranch often. Red Cloud and his people gave Cook many gifts, and that collection is now displayed at the monument's visitor center, created in 1997.""",
'trivia':[T("What are 'devil's corkscrews'?",["Plants","Ancient beaver burrows","Snake fossils","Tornado tracks"],1,"They spiral into the rock."),
T("Which Lakota leader was a friend of rancher James Cook?",["Sitting Bull","Red Cloud","Crazy Horse","Spotted Tail"],1,"His gifts are displayed at the monument."),
T("About how old are the fossils?",["20 million years","2 million years","200 million years","20,000 years"],0,"From the Miocene.")],'refs':R('agfo')}
L['home']={'story':"""On May 20, 1862, President Abraham Lincoln signed the Homestead Act. It offered 160 acres of public land to almost any adult citizen, or person who intended to become one, including women, immigrants and, after the Civil War, African Americans, who lived on it for five years and improved it.

One of the first claims was filed just after midnight on January 1, 1863, by Daniel Freeman, a Union soldier, for land near Beatrice, Nebraska. That land is now Homestead National Historical Park. Over the next 123 years, about 1.6 million homesteads were granted, covering about 270 million acres, roughly 10 percent of the United States. The last homestead claim was made in Alaska in 1979 and patented in 1988.

The act changed the country, and it also came at a cost: much of the land had been taken from Native nations. The park tells both sides, with a heritage center, a restored tallgrass prairie, and a one-room schoolhouse.""",
'trivia':[T("How many acres did the Homestead Act offer?",["40","160","640","1,000"],1,"If you lived on it five years."),
T("Who filed one of the first claims?",["Daniel Freeman","Abraham Lincoln","Laura Ingalls","Willa Cather"],0,"On January 1, 1863."),
T("About how much of the U.S. was homesteaded?",["1 percent","About 10 percent","Half","Three-quarters"],1,"About 270 million acres.")],'refs':R('home')}
L['niob']={'story':"""The Niobrara National Scenic River, protected in 1991, follows 76 miles of a spring-fed river across northern Nebraska. It's famous for floating by canoe, kayak or tube past sandstone bluffs and more than 200 waterfalls tumbling in from side canyons.

The valley is a biological crossroads, where eastern forest, western pine forest, northern birch and the tallgrass and mixed-grass prairies all meet, so plants and animals normally found hundreds of miles apart live side by side.

Smith Falls, which drops about 63 feet, is the tallest waterfall in Nebraska. The river is managed together with the Fort Niobrara National Wildlife Refuge, home to bison and elk.""",
'trivia':[T("What's the most popular way to see the Niobrara?",["Hiking","Floating by canoe or tube","Driving","Horseback"],1,"The river is spring-fed."),
T("What's Nebraska's tallest waterfall?",["Smith Falls","Niobrara Falls","Fort Falls","Snake Falls"],0,"It drops about 63 feet."),
T("Why is the valley a 'biological crossroads'?",["Several ecosystems meet there","It's a highway hub","It's an airport","Rivers cross"],0,"East, west and north meet.")],'refs':R('niob')}
L['scbl']={'story':"""Scotts Bluff rises about 800 feet above the North Platte River in western Nebraska. For travelers on the Oregon, California and Mormon trails in the 1840s and 50s, it was a major landmark, a sign they'd finished the flat plains and the mountains lay ahead. The Lakota had their own name for it, meaning "hill that is hard to go around."

The bluff is named for Hiram Scott, a fur trader who fell sick and, according to the story, was left behind by his companions in 1828 and died nearby. Wagon trains passed through Mitchell Pass, beside the bluff, and you can still see the swales their wheels cut.

The photographer and painter William Henry Jackson passed here in 1866 as a young bullwhacker on a wagon train. The monument's museum holds many of his paintings and sketches. A road and trail climb to the top of the bluff.""",
'trivia':[T("Who is Scotts Bluff named for?",["Winfield Scott","Hiram Scott, a fur trader","Walter Scott","Dred Scott"],1,"He died nearby in 1828."),
T("Which pass did wagons go through?",["South Pass","Mitchell Pass","Donner Pass","Raton Pass"],1,"Wheel ruts still show."),
T("Whose paintings are in the museum?",["William Henry Jackson","Thomas Moran","Frederic Remington","Charles Russell"],0,"He passed by in 1866.")],'refs':R('scbl')}
L['saga']={'story':"""Augustus Saint-Gaudens was the leading American sculptor of the late 1800s. Born in Dublin and raised in New York, he created famous public monuments: the Robert Gould Shaw and 54th Massachusetts Memorial in Boston, the gilded Sherman Monument in New York's Central Park, and the Standing Lincoln in Chicago.

In 1885 he began spending summers in Cornish, New Hampshire, at a house he named Aspet. Other artists followed, forming the Cornish Art Colony. In 1900, ill with cancer, he moved here year-round and worked until his death in 1907. One of his last projects was redesigning American gold coins at President Theodore Roosevelt's request; his $20 double eagle is often called the most beautiful U.S. coin.

It became the first national park site dedicated to a visual artist. Today the gardens display casts of his sculptures, and summer concerts are held on the lawn.""",
'trivia':[T("What did Saint-Gaudens create for Boston?",["Paul Revere statue","Shaw and 54th Massachusetts Memorial","Bunker Hill Monument","Freedom Trail"],1,"It honors the Black regiment."),
T("Which coin did he design?",["Lincoln penny","$20 double eagle","Buffalo nickel","Quarter"],1,"Often called the most beautiful U.S. coin."),
T("What was his home called?",["Aspet","Monticello","Olana","Connemara"],0,"It's in Cornish, New Hampshire.")],'refs':R('saga')}
L['dewa']={'story':"""At the Delaware Water Gap, the Delaware River cuts straight through Kittatinny Mountain, between New Jersey and Pennsylvania. The recreation area protects about 40 miles of the river and the forests, waterfalls and old farms along it.

It exists because of a dam that was never built. In the 1960s, the government planned the Tocks Island Dam, which would have flooded the valley. It bought land and moved thousands of people out of their homes and villages. Then opposition grew over the environment and cost, and the dam was canceled in the 1970s. The land became a park instead.

The Appalachian Trail crosses here, and hikers climb Mount Tammany for views of the gap. At Millbrook Village, a rebuilt 1800s village, volunteers demonstrate old crafts.""",
'trivia':[T("What did the river cut through to make the Water Gap?",["Kittatinny Mountain","Mount Tammany only","Pocono Plateau","Catskills"],0,"Between NJ and PA."),
T("What project would have flooded the valley?",["Tocks Island Dam","Hoover Dam","Delaware Canal","Gap Reservoir"],0,"It was canceled in the 1970s."),
T("Which famous trail crosses the Water Gap?",["Pacific Crest","Appalachian Trail","Oregon Trail","Lewis and Clark"],1,"Hikers climb Mount Tammany.")],'refs':R('dewa')}
L['elis']={'story':"""From 1892 to 1954, about 12 million immigrants passed through Ellis Island in New York Harbor on their way into the United States. The first was Annie Moore, a teenager from Ireland, on January 1, 1892. Today about 40 percent of Americans have an ancestor who came through here.

The first station burned in 1897, and the grand main building opened in 1900. Newcomers climbed the stairs to the Great Hall while doctors watched for signs of illness, then were questioned by inspectors. Most got through in a few hours. About 2 percent were sent back, usually for disease or because they were thought likely to need public support, so it was also called the Island of Tears.

Ellis Island became part of the Statue of Liberty National Monument in 1965, and the immigration museum opened in 1990. Visitors can search arrival records for their own family names.""",
'trivia':[T("About how many immigrants passed through Ellis Island?",["1 million","12 million","50 million","120,000"],1,"From 1892 to 1954."),
T("Who was the first immigrant processed?",["Annie Moore","Emma Lazarus","Ellis Smith","Maria Rossi"],0,"A teenager from Ireland."),
T("What nickname reflected those turned away?",["Island of Tears","Isle of Hope only","Rock of Doom","Gate of Gold"],0,"About 2 percent were sent back.")],'refs':R('elis')}
L['greg']={'story':"""The Great Egg Harbor River winds about 60 miles through the Pinelands of southern New Jersey to the Atlantic. In 1992, 129 miles of the river and its tributaries were designated a National Wild and Scenic River.

The name goes back to 1614, when Dutch explorer Cornelius Jacobsen Mey found the river's mouth full of nesting birds and called it Eyren Haven, egg harbor. The river's tea-colored water comes from tannins in cedar swamps.

Unlike most park units, the river is managed by local communities with Park Service support. It's popular for quiet canoeing past white cedars and pitch pines.""",
'trivia':[T("Where did the river's name come from?",["A Dutch explorer who saw nesting birds","An egg farm","A Lenape word","A ship"],0,"He called it Eyren Haven."),
T("Why is the water tea-colored?",["Pollution","Tannins from cedar swamps","Clay","Iron mines"],1,"It's natural."),
T("Which region does the river flow through?",["Catskills","Pinelands","Adirondacks","Poconos"],1,"In southern New Jersey.")],'refs':R('greg')}
L['morr']={'story':"""During the winter of 1779–80, the Continental Army camped at Jockey Hollow near Morristown, New Jersey. It was the coldest winter of the century. More than 20 snowstorms buried the camp, and soldiers built more than 1,000 log huts. Food and clothing ran out; men went days without eating. Many historians consider it worse than the more famous winter at Valley Forge.

George Washington made his headquarters in the Ford Mansion, the home of a widow, Theodosia Ford. Morristown's hills protected the army and let it watch the British in New York. In January 1781, unpaid and hungry soldiers of the Pennsylvania Line mutinied at Jockey Hollow and marched toward Philadelphia, until Congress agreed to address their grievances.

Morristown became the first national historical park in 1933.""",
'trivia':[T("Where did the army camp in winter 1779–80?",["Valley Forge","Jockey Hollow","Brooklyn","Yorktown"],1,"It was the coldest winter of the century."),
T("Where was Washington's headquarters?",["Ford Mansion","Mount Vernon","Fraunces Tavern","White House"],0,"The home of Theodosia Ford."),
T("What 'first' is Morristown?",["First national historical park","First battle","First fort","First capital"],0,"It was created in 1933.")],'refs':R('morr')}
L['pine']={'story':"""The New Jersey Pinelands, also called the Pine Barrens, cover about 1.1 million acres, nearly a quarter of the most densely populated state. In 1978, Congress made it the first national reserve, a new kind of protected area where people still live and work under shared rules.

Below the sandy soil lies the Kirkwood-Cohansey aquifer, holding an estimated 17 trillion gallons of some of the purest water in the country. Above ground grow pitch pines, dwarf pine forests, cedar swamps and cranberry bogs. The first cultivated blueberries were developed here, at Whitesbog, in 1916, by Elizabeth White and a scientist named Frederick Coville.

The Pinelands also have old iron-making villages like Batsto, and the legend of the Jersey Devil, a winged creature said to have been born in 1735 as the 13th child of a woman named Mother Leeds.""",
'trivia':[T("What 'first' is the Pinelands?",["First national reserve","First national park","First seashore","First state park"],0,"It was created in 1978."),
T("Which fruit was first cultivated in the Pinelands?",["Strawberries","Blueberries","Cranberries","Apples"],1,"At Whitesbog in 1916."),
T("What legendary creature haunts the Pinelands?",["Bigfoot","The Jersey Devil","Mothman","Chupacabra"],1,"Said to be born in 1735.")],'refs':R('pine')}
L['pagr']={'story':"""The Passaic River drops about 77 feet at the Great Falls in Paterson, New Jersey, one of the biggest waterfalls in the eastern United States. In 1791, Alexander Hamilton, then Treasury Secretary, picked this spot to build America's first planned industrial city, to free the young nation from depending on British factories.

Canals called raceways carried water to power mills. Paterson made cotton cloth, Samuel Colt's first revolvers in 1836, and locomotives, but it became most famous for silk, earning the nickname Silk City. In 1913, about 25,000 silk workers went on a long strike for an eight-hour day and better conditions.

Paterson Great Falls National Historical Park was authorized in 2009. Nearby Hinchliffe Stadium, one of the last remaining stadiums where Negro League baseball teams played, has been restored.""",
'trivia':[T("Who chose Paterson as an industrial city?",["Thomas Edison","Alexander Hamilton","Ben Franklin","George Washington"],1,"In 1791."),
T("What was Paterson's nickname?",["Steel City","Silk City","Motor City","Gotham"],1,"It made silk."),
T("What were Paterson's first revolvers made by?",["Samuel Colt","Smith & Wesson","Winchester","Remington"],0,"In 1836.")],'refs':R('pagr')}
L['edis']={'story':"""In 1887, Thomas Edison built a huge laboratory complex in West Orange, New Jersey, which he called an invention factory. He already had invented the phonograph and a practical light bulb at Menlo Park. Here, his teams worked on improved phonographs, batteries, cement and much more.

Edison's lab helped invent motion pictures. His assistant William Dickson developed the Kinetograph camera, and in 1893 they built the Black Maria, the world's first film studio, a tar-paper building that turned on a track to follow the sun. Edison held 1,093 U.S. patents, more than anyone of his time.

Edison lived nearby at Glenmont, a 29-room mansion, with his wife, Mina. The park preserves the labs, machine shops, his library office with its cot for naps, and the house.""",
'trivia':[T("What did Edison call his West Orange lab?",["Invention factory","Wizard's den","Light house","Idea mill"],0,"It opened in 1887."),
T("What was the Black Maria?",["A car","The world's first film studio","A train","A battery"],1,"It turned to follow the sun."),
T("About how many U.S. patents did Edison hold?",["93","1,093","10,093","500"],1,"More than anyone of his time.")],'refs':R('edis')}
