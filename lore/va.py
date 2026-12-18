N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['apco']={'story':"""On April 9, 1865, in the parlor of Wilmer McLean's brick house in the village of Appomattox Court House, Virginia, Confederate General Robert E. Lee surrendered his Army of Northern Virginia to Union General Ulysses S. Grant. McLean had moved here to escape the war after the first Battle of Bull Run was fought on his farm in 1861. People later said the war began in his front yard and ended in his parlor.

Grant's terms were generous. Confederate soldiers could go home and keep their horses and mules for spring planting, and officers kept their sidearms. Grant sent food to Lee's hungry troops. On April 12, Confederate soldiers marched in to stack their weapons, and Union General Joshua Chamberlain had his men salute them.

Other Confederate armies surrendered in the following weeks. The village has been restored to look as it did in 1865.""",
'trivia':[T("Whose house was the surrender in?",["Wilmer McLean","Robert E. Lee","Abraham Lincoln","Joshua Chamberlain"],0,"He had moved there to escape the war."),
T("What could Confederate soldiers keep?",["Their rifles","Their horses and mules","Their cannons","Nothing"],1,"For spring planting."),
T("When did Lee surrender?",["April 9, 1865","July 4, 1863","April 14, 1865","May 1, 1865"],0,"At Appomattox Court House.")],'refs':R('apco')}
L['arho']={'story':"""On a hill above the Potomac stands Arlington House, built between 1802 and 1818 by George Washington Parke Custis, Martha Washington's grandson, partly as a memorial to George Washington, with whom he had grown up. In 1831 his daughter, Mary Custis, married Lieutenant Robert E. Lee here, and the Lees lived at Arlington for about 30 years.

The estate was worked by enslaved people, including members of the Syphax and Gray families. When Virginia seceded in 1861, Lee resigned from the U.S. Army to fight for the Confederacy, and Union troops took over Arlington. In 1864, the Army began burying soldiers on the grounds, which became Arlington National Cemetery. Nearby, Freedman's Village gave homes to people who had escaped slavery.

Selina Gray, an enslaved housekeeper, protected Washington family heirlooms during the occupation. The house is now a memorial, with stories of both the Lee family and the people they enslaved.""",
'trivia':[T("Who built Arlington House?",["Robert E. Lee","George Washington Parke Custis","George Washington","Thomas Jefferson"],1,"Martha Washington's grandson."),
T("What did the grounds become in 1864?",["A fort","Arlington National Cemetery","A school","A farm"],1,"The Army began burying soldiers there."),
T("Who protected the Washington heirlooms?",["Mary Lee","Selina Gray","A Union general","Robert E. Lee"],1,"An enslaved housekeeper.")],'refs':R('arho')}
L['bowa']={'story':"""Booker T. Washington was born into slavery in 1856 on the Burroughs family's tobacco farm in Hale's Ford, Virginia. He lived with his mother and siblings in a one-room cabin with a dirt floor, and as a child he carried water and corn to the fields. He longed to go to school, but it was forbidden.

Freed at nine at the end of the Civil War, he moved with his family to West Virginia, worked in salt and coal mines, and walked hundreds of miles to attend Hampton Institute. In 1881 he founded Tuskegee Institute in Alabama. His autobiography, Up From Slavery, became a classic, and in 1901 he became the first African American invited to dine at the White House, with Theodore Roosevelt.

Booker T. Washington National Monument, created in 1956, preserves the farm where he was born, with a reconstructed cabin and farm animals.""",
'trivia':[T("What crop grew on the farm where Washington was born?",["Cotton","Tobacco","Rice","Sugar"],1,"In Hale's Ford, Virginia."),
T("What school did Washington found in 1881?",["Howard","Tuskegee Institute","Hampton","Morehouse"],1,"In Alabama."),
T("What was his famous autobiography?",["Up From Slavery","Narrative of the Life","The Souls of Black Folk","Native Son"],0,"It became a classic.")],'refs':R('bowa')}
L['came']={'story':"""On April 26, 1607, three English ships, the Susan Constant, Godspeed and Discovery, reached the mouth of the Chesapeake Bay after a long voyage. The colonists went ashore at a point they named Cape Henry, after King James's son, and raised a wooden cross. Two weeks later they moved upriver to found Jamestown.

The colonists were attacked on their first night by Native people defending their land. The cape later became important for navigation: the Old Cape Henry Lighthouse, finished in 1792, was the first lighthouse built by the new federal government.

In September 1781, just offshore, a French fleet defeated the British in the Battle of the Capes, trapping General Cornwallis at Yorktown. The memorial is on an active Army base, Fort Story.""",
'trivia':[T("When did the Jamestown colonists first land at Cape Henry?",["April 26, 1607","July 4, 1776","1620","1585"],0,"Before founding Jamestown."),
T("What 'first' is the Old Cape Henry Lighthouse?",["First lighthouse built by the new federal government","Oldest in the world","Tallest in Virginia","First electric light"],0,"Finished in 1792."),
T("What sea battle was fought offshore in 1781?",["Battle of the Capes","Battle of Lake Erie","Battle of Hampton Roads","Midway"],0,"It trapped Cornwallis.")],'refs':R('came')}
L['cajo']={'story':"""Between 1607 and 1609, Captain John Smith of the Jamestown colony explored the Chesapeake Bay and its rivers in a small open boat, a shallop, with a crew of about a dozen men. They traveled around 3,000 miles, meeting, trading and sometimes fighting with the Powhatan and other Native nations who lived around the bay.

Smith's map of the Chesapeake, published in 1612, was so accurate that it was used for decades. It showed hundreds of Native towns along the shores.

In 2006 the route became the Captain John Smith Chesapeake National Historic Trail, the first national historic trail on water. Paddlers and boaters can follow it through six states and Washington, D.C., and smart buoys along the way share information about the bay.""",
'trivia':[T("What kind of boat did Smith explore in?",["A shallop","A steamboat","A canoe made of bark","A submarine"],0,"A small open boat."),
T("What 'first' is this trail?",["First national historic trail on water","Longest trail","First trail in Virginia","First bike trail"],0,"Created in 2006."),
T("When was Smith's famous map published?",["1607","1612","1776","1850"],1,"It was used for decades.")],'refs':R('cajo')}
L['cebe']={'story':"""Belle Grove, a stone manor house in Virginia's Shenandoah Valley, was built in 1797 for Isaac Hite and his wife, Nelly, a sister of James Madison. Like many valley farms, it depended on the labor of enslaved people.

On October 19, 1864, the farm was in the middle of one of the last big battles in the valley. At dawn, Confederate General Jubal Early's army surprised and routed the Union army camped along Cedar Creek. Union General Philip Sheridan, returning from Washington, rode about 12 miles from Winchester, rallying fleeing troops as he went. That afternoon his army counterattacked and crushed Early's force. "Sheridan's Ride" became a famous poem.

The victory ended Confederate control of the Shenandoah Valley and helped Lincoln's reelection. Cedar Creek and Belle Grove National Historical Park was created in 2002.""",
'trivia':[T("Which general made a famous ride to rally his troops?",["Sheridan","Early","Lee","Jackson"],0,"He rode about 12 miles from Winchester."),
T("Whose sister lived at Belle Grove?",["James Madison's","George Washington's","Thomas Jefferson's","Robert E. Lee's"],0,"Nelly Hite."),
T("What did the Union victory end?",["Confederate control of the Shenandoah Valley","The war","Slavery","Reconstruction"],0,"In October 1864.")],'refs':R('cebe')}
L['colo']={'story':"""Colonial National Historical Park tells the story of the beginning and the end of colonial America, just 23 miles apart. At Jamestown, in 1607, English colonists founded the first permanent English settlement in North America. At Yorktown, in 1781, American and French forces defeated the British in the decisive battle of the Revolutionary War.

The 23-mile Colonial Parkway connects the two, passing through Colonial Williamsburg, Virginia's capital in between. The scenic road was built from the 1930s to 1950s with no billboards or commercial traffic.

Together, the sites cover the arrival of the English, the founding of representative government, the first Africans brought to English Virginia, and the birth of a new nation.""",
'trivia':[T("Which two places does the park connect?",["Jamestown and Yorktown","Boston and Concord","Philadelphia and Valley Forge","Richmond and Petersburg"],0,"23 miles apart."),
T("What happened at Yorktown in 1781?",["Colonists landed","The decisive battle of the Revolution","The Constitution was signed","A fort was built"],1,"The British surrendered."),
T("What scenic road links the sites?",["Colonial Parkway","Skyline Drive","Blue Ridge Parkway","Natchez Trace"],0,"It passes through Williamsburg.")],'refs':R('colo')}
L['fomr']={'story':"""In August 1619, an English privateer ship, the White Lion, arrived at Point Comfort, on the tip of the Virginia peninsula, carrying "20 and odd" Africans who had been captured from a Portuguese slave ship. They were traded for food, the first recorded Africans brought to English-speaking North America. Their arrival marks the start of slavery in what became the United States.

From 1819 to 1834, the Army built Fort Monroe at Point Comfort, the largest stone fort ever built in the United States, surrounded by a moat. It stayed in Union hands during the Civil War. In May 1861, three enslaved men escaped to the fort, and General Benjamin Butler refused to return them, calling them contraband of war. Thousands more followed, and the fort became known as Freedom's Fortress.

After the war, Confederate President Jefferson Davis was imprisoned here. Fort Monroe became a national monument in 2011.""",
'trivia':[T("What happened at Point Comfort in 1619?",["The first recorded Africans arrived in English North America","Jamestown was founded","A battle","A treaty"],0,"Aboard the White Lion."),
T("What nickname did Fort Monroe earn in the Civil War?",["Freedom's Fortress","Rock of the South","Castle Union","The Stronghold"],0,"Freedom seekers found refuge there."),
T("Who was imprisoned at Fort Monroe after the war?",["Robert E. Lee","Jefferson Davis","John Wilkes Booth","Stonewall Jackson"],1,"The Confederate president.")],'refs':R('fomr')}
L['frsp']={'story':"""Four major Civil War battles were fought in and around Fredericksburg, Virginia, halfway between Washington and Richmond, making it one of the bloodiest landscapes in North America. In December 1862, Union troops charged again and again up open ground toward a stone wall at Marye's Heights and were cut down.

At Chancellorsville in May 1863, Robert E. Lee boldly split his outnumbered army and won his greatest victory, but his best general, Stonewall Jackson, was accidentally shot by his own men and died days later. In May 1864, Grant and Lee fought in the tangled Wilderness and at Spotsylvania Court House, where soldiers fought hand to hand for nearly a day at a spot called the Bloody Angle.

Altogether, about 85,000 men were wounded and 15,000 killed. Clara Barton and Walt Whitman were among those who cared for the wounded here.""",
'trivia':[T("Where were Union troops cut down in December 1862?",["Marye's Heights","Little Round Top","Henry Hill","Cemetery Ridge"],0,"At a stone wall."),
T("Who was accidentally shot at Chancellorsville?",["Robert E. Lee","Stonewall Jackson","J.E.B. Stuart","James Longstreet"],1,"By his own men."),
T("What was the site of nearly a day of hand-to-hand fighting?",["The Bloody Angle","The Crater","Burnside Bridge","Devil's Den"],0,"At Spotsylvania in May 1864.")],'refs':R('frsp')}
L['gewa']={'story':"""George Washington was born on February 22, 1732, at his family's plantation on Popes Creek in Westmoreland County, Virginia, along the Potomac River. He lived here only until about age three, when the family moved, but he returned as a teenager to stay with his half-brother.

The original house burned in 1779. In 1931, a memorial house was built near the site, in the style of a Virginia plantation house, though no one knows exactly what the original looked like. A colonial farm on the grounds raises animals and crops of Washington's era, worked by enslaved people in his time.

The Washington family burial ground holds 32 family members, including his father, grandfather and great-grandfather. The monument was created in 1930.""",
'trivia':[T("When was George Washington born?",["February 22, 1732","July 4, 1776","1750","February 12, 1809"],0,"At Popes Creek, Virginia."),
T("What happened to the original house?",["It burned in 1779","It was moved","It still stands","It became a museum"],0,"A memorial house was built in 1931."),
T("Which river is the birthplace on?",["James","Potomac","Rappahannock","Shenandoah"],1,"In Westmoreland County.")],'refs':R('gewa')}
L['grfa']={'story':"""Just 15 miles from Washington, D.C., the Potomac River crashes over a series of steep, jagged falls and squeezes into Mather Gorge. Great Falls Park, on the Virginia side, offers overlooks of the rapids and trails along the cliffs.

The falls blocked boats from carrying goods upriver, and in 1785 George Washington founded the Patowmack Company to build canals around them. Its canal at Great Falls, finished in 1802, used a series of locks to lift boats around the falls. The company went bankrupt, but the ruins of its locks still stand, as do traces of Matildaville, a town founded by Henry "Light-Horse Harry" Lee that faded away.

Today kayakers run the rapids and rock climbers scale the gorge walls. Floods have reached remarkable heights here; markers show how high the water has risen.""",
'trivia':[T("Who founded the Patowmack Company in 1785?",["George Washington","Thomas Jefferson","Ben Franklin","John Adams"],0,"To build canals around the falls."),
T("What is the gorge below the falls called?",["Mather Gorge","Royal Gorge","Tallulah Gorge","Potomac Gap"],0,"The river squeezes through it."),
T("Which ghost town is in the park?",["Matildaville","Bodie","Harpers Ferry","Rhyolite"],0,"Founded by Henry Lee.")],'refs':R('grfa')}
L['grsp']={'story':"""Green Springs is a rural district of about 14,000 acres in Louisa County, Virginia, with large manor houses and farms from the 1700s and 1800s set among unusually rich soil, a rarity in the Virginia Piedmont. It's one of the best-preserved historic farm landscapes in the region.

In the 1970s, residents fought plans for a state prison and later for a vermiculite strip mine. They donated preservation easements on their land to keep it rural, and the district became a National Historic Landmark in 1974.

The National Park Service holds many of the easements, but almost all the land is privately owned and lived on, so most of it can only be seen from public roads.""",
'trivia':[T("What makes Green Springs' soil special?",["It's unusually rich","It's sandy","It's red clay","It's volcanic"],0,"Rare in the Virginia Piedmont."),
T("What did residents fight in the 1970s?",["A highway","A prison and a mine","An airport","A dam"],1,"They donated easements."),
T("Who owns most of the land?",["The Park Service","Private owners","The state","A university"],1,"See it from public roads.")],'refs':R('grsp')}
L['jame']={'story':"""On May 14, 1607, about 104 English men and boys landed on a marshy peninsula on the James River and built a triangular fort. Jamestown became the first permanent English settlement in North America. It stood in Tsenacomoco, the land of the Powhatan chiefdom, whose paramount chief, Wahunsenacah, controlled dozens of towns. His daughter, Pocahontas, later married colonist John Rolfe.

The first years were deadly. In the Starving Time of 1609–10, about 80 percent of the colonists died, and archaeologists have found evidence that some resorted to cannibalism. Tobacco eventually made the colony profitable. In 1619, the first representative assembly in English America met here, and the first recorded Africans arrived in Virginia that same year.

For centuries people thought the fort had washed into the river. In 1994, archaeologists of the Jamestown Rediscovery project found it, along with millions of artifacts.""",
'trivia':[T("When was Jamestown founded?",["1607","1620","1492","1776"],0,"The first permanent English settlement."),
T("What was the winter of 1609–10 called?",["The Starving Time","The Great Freeze","Black Winter","The Long Night"],0,"About 80 percent died."),
T("When was the original fort rediscovered?",["1907","1994","1957","2019"],1,"By Jamestown Rediscovery.")],'refs':R('jame')}
L['mawa']={'story':"""Maggie Lena Walker was born in Richmond, Virginia, in 1864, the daughter of a formerly enslaved woman who worked as a laundress. She became a teacher and then a leader of the Independent Order of St. Luke, a Black mutual aid society.

In 1903 she founded the St. Luke Penny Savings Bank, becoming the first woman of any race to charter a bank in the United States. She believed Black families should save, own homes and build businesses. She also started a newspaper and a department store, and fought segregation and for women's right to vote, all while using a wheelchair later in life.

Her 25-room home in Richmond's Jackson Ward, once called the Harlem of the South, became a national historic site in 1978, furnished as it was when her family lived there.""",
'trivia':[T("What 'first' did Maggie Walker achieve?",["First woman to charter a U.S. bank","First Black senator","First woman doctor","First Black mayor"],0,"In 1903."),
T("What was her bank called?",["St. Luke Penny Savings Bank","Freedman's Bank","Jackson Ward Bank","Richmond Trust"],0,"It helped families save."),
T("What was Jackson Ward nicknamed?",["Harlem of the South","Black Wall Street","Little Africa","Sweet Auburn"],0,"It was Richmond's Black business district.")],'refs':R('mawa')}
L['mana']={'story':"""On July 21, 1861, the first major battle of the Civil War was fought along Bull Run near Manassas Junction, Virginia. Many in Washington expected a quick Union win, and some civilians rode out with picnic baskets to watch. Instead, after hard fighting on Henry Hill, the Union army broke and fled back toward Washington.

During the fight, Confederate General Barnard Bee pointed to Thomas Jackson's brigade, standing firm, and reportedly said it stood like a stone wall. Jackson became Stonewall Jackson. Judith Henry, an elderly widow who couldn't leave her house on Henry Hill, was killed by artillery fire, one of the first civilian deaths of the war.

The armies returned in August 1862 for the Second Battle of Manassas, where Lee won another big victory. Manassas National Battlefield Park was created in 1940.""",
'trivia':[T("How did Stonewall Jackson get his nickname?",["From his strength","His brigade stood like a stone wall","He built walls","He was hard to defeat in chess"],1,"At First Manassas."),
T("What did some Washington civilians bring to watch the battle?",["Picnic baskets","Rifles","Cameras","Tents"],0,"They expected a quick Union win."),
T("Who was one of the first civilians killed in the war?",["Judith Henry","Jennie Wade","Clara Barton","Mary Lee"],0,"In her house on Henry Hill.")],'refs':R('mana')}
L['pete']={'story':"""Petersburg, Virginia, was a major railroad hub supplying the Confederate capital at Richmond. In June 1864, after failing to break through, Ulysses S. Grant settled in for a siege. It lasted 292 days, the longest siege in American military history, as both armies dug miles of trenches.

On July 30, 1864, Union soldiers who had been coal miners from Pennsylvania exploded about 8,000 pounds of gunpowder in a tunnel they had dug under the Confederate lines, blasting a huge crater. But the follow-up attack was badly managed; soldiers poured into the crater and were trapped, and many United States Colored Troops were killed, some after trying to surrender. It was called the Battle of the Crater.

Grant gradually cut the railroads. On April 2, 1865, Union troops broke through, and Lee abandoned Petersburg and Richmond. A week later he surrendered at Appomattox.""",
'trivia':[T("How long did the siege of Petersburg last?",["29 days","292 days","2 years","92 days"],1,"The longest siege in American military history."),
T("What blasted the Crater?",["A meteor","Gunpowder in a tunnel","An earthquake","A train wreck"],1,"Dug by former coal miners."),
T("Why was Petersburg important?",["It was a railroad hub","It had gold","It was the capital","It had a port"],0,"It supplied Richmond.")],'refs':R('pete')}
L['prwi']={'story':"""Prince William Forest Park, about 35 miles south of Washington, protects the largest stretch of eastern Piedmont forest in the national park system. In the 1930s, the land was farmed out and eroded, and the government bought it as a New Deal project. The Civilian Conservation Corps built cabin camps where children from Washington, D.C., could spend summers in the woods.

During World War II, the camps were taken over by the Office of Strategic Services, the forerunner of the CIA, and used to train spies in secret, including in demolition, radio work and parachuting. The cabin camps were returned to the park after the war.

Today families still stay in the historic cabins, and trails follow Quantico Creek past the ruins of an old pyrite mine.""",
'trivia':[T("Who built the cabin camps in the 1930s?",["Civilian Conservation Corps","The Army","Boy Scouts","A railroad"],0,"For city children."),
T("What were the camps used for in WWII?",["Hospitals","Training spies","Prisoner camps","Factories"],1,"By the Office of Strategic Services."),
T("What was once mined in the park?",["Gold","Pyrite","Coal","Diamonds"],1,"Its ruins remain.")],'refs':R('prwi')}
L['rich']={'story':"""Richmond was the capital of the Confederacy, and for four years Union armies tried to take it. In 1862, General George McClellan's army came within sight of the city's church steeples, but in the Seven Days Battles, Robert E. Lee drove them back.

In 1864, Ulysses S. Grant pushed toward Richmond. At Cold Harbor, on June 3, a massive Union frontal assault was cut down in a short time, one of the most lopsided defeats of the war; Grant later said he regretted ordering it. The city's Chimborazo Hospital was one of the largest military hospitals of its time.

Richmond finally fell on April 3, 1865, and Lincoln walked through its streets the next day, greeted by freed people. Richmond National Battlefield Park includes more than a dozen sites, with its main visitor center at the Tredegar Iron Works, which made cannons for the Confederacy.""",
'trivia':[T("Which city was the Confederate capital?",["Atlanta","Richmond","Charleston","Montgomery"],1,"For most of the war."),
T("Which Union assault did Grant later regret?",["Cold Harbor","Gettysburg","Shiloh","Vicksburg"],0,"On June 3, 1864."),
T("Where is the main visitor center?",["Tredegar Iron Works","The Capitol","Chimborazo","Hollywood Cemetery"],0,"It made Confederate cannons.")],'refs':R('rich')}
L['shen']={'story':"""Shenandoah National Park stretches along the Blue Ridge Mountains in Virginia, and its 105-mile Skyline Drive follows the crest, with dozens of overlooks across the Shenandoah Valley. The park was established in 1935 and dedicated by Franklin Roosevelt in 1936.

Creating it came at a cost. Hundreds of families lived in the mountains, and the state took their land; some resisted and were forcibly removed. In its early years the park was segregated, with Lewis Mountain set aside for Black visitors, until full integration in 1950. President Herbert Hoover had a fishing retreat here called Rapidan Camp, which can still be visited.

The forest has grown back over old farms, and black bears are now common. The Appalachian Trail runs about 100 miles through the park, and Old Rag Mountain is one of the most popular hikes in the East.""",
'trivia':[T("How long is Skyline Drive?",["15 miles","105 miles","505 miles","1,050 miles"],1,"Along the Blue Ridge."),
T("What was Lewis Mountain set aside for?",["Black visitors during segregation","Rangers","Horses","Presidents"],0,"Until 1950."),
T("Whose retreat was Rapidan Camp?",["Herbert Hoover","FDR","Eisenhower","Theodore Roosevelt"],0,"He went there to fish.")],'refs':R('shen')}
L['wotr']={'story':"""Wolf Trap, in Vienna, Virginia, is the only national park dedicated to the performing arts. In 1966, Catherine Filene Shouse donated her farm and money to build an outdoor theater, so people could enjoy music, dance and theater in a natural setting.

The Filene Center, a huge open-sided amphitheater, opened in 1971. It burned down in 1982, and was rebuilt and reopened in 1984. Each summer it hosts concerts of all kinds, from opera and symphony to rock, country, jazz and musicals, with thousands of people sitting on the lawn.

The Wolf Trap Foundation, a nonprofit partner, runs the performances, while the Park Service cares for the grounds.""",
'trivia':[T("What is special about Wolf Trap?",["Only national park for the performing arts","It has wolves","It's a fort","It's a zoo"],0,"Music, dance and theater."),
T("Who donated the land?",["Catherine Filene Shouse","Jacqueline Kennedy","John D. Rockefeller","The Smithsonian"],0,"In 1966."),
T("What happened to the Filene Center in 1982?",["It burned","It flooded","It moved","It won an award"],0,"It reopened in 1984.")],'refs':R('wotr')}
L['york']={'story':"""In late September 1781, about 17,000 American and French troops under George Washington and the Comte de Rochambeau surrounded British General Charles Cornwallis and his army at Yorktown, Virginia. A French fleet blocked the Chesapeake Bay, so the British couldn't escape by sea.

The allies dug siege trenches and bombarded the town. On the night of October 14, American troops led by Alexander Hamilton stormed one key British fort, Redoubt 10, while French troops took Redoubt 9. Cornwallis tried to escape across the York River, but a storm scattered his boats. On October 17 he asked for terms, negotiated at the Moore House.

On October 19, 1781, the British army marched out and laid down its arms at Surrender Field. Though the war didn't officially end until 1783, Yorktown effectively won American independence. The Yorktown Victory Monument stands above the river.""",
'trivia':[T("Who led the attack on Redoubt 10?",["Alexander Hamilton","Lafayette","Benedict Arnold","John Paul Jones"],0,"On October 14, 1781."),
T("Why couldn't Cornwallis escape by sea?",["A French fleet blocked the bay","Ice","His ships sank","Pirates"],0,"The Battle of the Capes."),
T("When did the British surrender at Yorktown?",["October 19, 1781","July 4, 1776","1783","1812"],0,"At Surrender Field.")],'refs':R('york')}
