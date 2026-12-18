N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['ande']={'story':"""Camp Sumter, better known as Andersonville, was a Confederate prison in southwest Georgia. It opened in February 1864 to hold Union prisoners and was built for about 10,000 men. By that summer it held more than 30,000, packed inside a stockade with little shelter, a polluted creek for water, and starvation rations. About 45,000 men were held there over 14 months, and nearly 13,000 died.

After the war, the camp's commander, Captain Henry Wirz, was tried and hanged for war crimes. A former prisoner, Dorence Atwater, had secretly copied the list of the dead, and he and Clara Barton worked to mark their graves. The Andersonville National Cemetery holds them today.

The historic site also houses the National Prisoner of War Museum, opened in 1998, which honors all American prisoners of war, from the Revolution to recent conflicts.""",
'trivia':[T("About how many prisoners died at Andersonville?",["1,300","13,000","130,000","300"],1,"Nearly 13,000 out of about 45,000."),
T("Who copied the list of the dead?",["Dorence Atwater","Henry Wirz","Walt Whitman","Ulysses Grant"],0,"He and Clara Barton marked the graves."),
T("What museum is at Andersonville?",["Civil War Medicine","National Prisoner of War Museum","Confederate Museum","Georgia History"],1,"It honors all American POWs.")],'refs':R('ande')}
L['chat']={'story':"""The Chattahoochee River runs right through the northern suburbs of Atlanta, and the Chattahoochee River National Recreation Area, created in 1978, protects 48 miles of it. People call it the Hooch, and on summer days it fills with tubers, kayakers and anglers casting for trout in the cold water released from Buford Dam.

The river was long a boundary between Creek and Cherokee lands. In the 1800s, mills powered by its tributaries made cloth and paper. During the Civil War, Union troops burned mills at Roswell and Sope Creek in 1864 and sent hundreds of mill workers, mostly women, north as prisoners. Stone ruins of the mills still stand in the woods.

The poet Sidney Lanier wrote "Song of the Chattahoochee" in 1877, about the river rushing out of the hills. Today the park's trails and river access are just minutes from downtown.""",
'trivia':[T("What do locals call the river?",["The Hooch","Big Muddy","Old Man River","The Chatt"],0,"Tubing it is a summer tradition."),
T("What happened to mill workers at Roswell in 1864?",["They were promoted","They were sent north as prisoners","They went on strike","They built a fort"],1,"Most were women."),
T("Which poet wrote 'Song of the Chattahoochee'?",["Edgar Allan Poe","Sidney Lanier","Walt Whitman","Emily Dickinson"],1,"He wrote it in 1877.")],'refs':R('chat')}
L['chch']={'story':"""In September 1863, Union and Confederate armies fought along Chickamauga Creek in northwest Georgia. Over three days of thick woods and confusion, the Confederates broke through, winning their biggest victory in the West. Union General George Thomas held his ground on Horseshoe Ridge long enough for the army to escape, earning the nickname the Rock of Chickamauga. With about 34,000 casualties, it was the second-bloodiest battle of the war after Gettysburg.

The Union army retreated into Chattanooga, Tennessee, and was nearly starved out. In November, under Ulysses S. Grant, it fought back: at Lookout Mountain, Union troops climbed through fog in what became known as the Battle Above the Clouds, and then charged up Missionary Ridge and broke the Confederate line. Chattanooga became the gateway for Sherman's march to Atlanta.

In 1890, Chickamauga and Chattanooga became the first national military park, set aside by veterans of both sides, and a model for other battlefield parks.""",
'trivia':[T("Who was called the 'Rock of Chickamauga'?",["Grant","George Thomas","Sherman","Bragg"],1,"He held Horseshoe Ridge."),
T("What was the fight on Lookout Mountain nicknamed?",["Battle Above the Clouds","Battle of the Crater","Pickett's Charge","The Wilderness"],0,"Troops climbed through fog."),
T("What 'first' is Chickamauga and Chattanooga?",["First national military park","First national cemetery","First state park","First Union victory"],0,"It was set aside in 1890.")],'refs':R('chch')}
L['cuis']={'story':"""Cumberland Island is Georgia's largest barrier island, with maritime forest of live oaks hung with Spanish moss, salt marshes, and about 17 miles of empty beach. Wild horses roam its dunes. It became a national seashore in 1972 and can be reached only by ferry.

The Timucua lived here, then Spanish missionaries, then English soldiers. After the Revolution, the widow of General Nathanael Greene built a mansion called Dungeness. In the 1880s, Thomas and Lucy Carnegie, of the steel fortune, built a much bigger Dungeness. It burned in 1959, and its ruins are one of the island's most haunting sights. Other Carnegie houses, like Plum Orchard, still stand.

On the north end, the tiny First African Baptist Church was built by descendants of enslaved people who lived in the settlement there. In 1996, John F. Kennedy Jr. married Carolyn Bessette in the little church.""",
'trivia':[T("What animals roam free on Cumberland Island?",["Bison","Wild horses","Elk","Burros"],1,"They live on the dunes and marshes."),
T("Which wealthy family built the second Dungeness mansion?",["Carnegie","Rockefeller","Vanderbilt","Ford"],0,"Its ruins remain after a 1959 fire."),
T("How do you get to Cumberland Island?",["By car","By ferry","By train","By bridge"],1,"There's no bridge.")],'refs':R('cuis')}
L['fofr']={'story':"""In 1736, General James Oglethorpe, founder of the Georgia colony, built a fort and town called Frederica on St. Simons Island. Its job was to defend the young colony from Spanish Florida, just to the south. Several hundred soldiers and settlers lived here, with houses of tabby, the local concrete made of oyster shells. The brothers John and Charles Wesley, later famous for founding Methodism, preached here briefly in 1736.

In July 1742, a Spanish force landed on St. Simons to attack. At the Battle of Gully Hole Creek and the Battle of Bloody Marsh, Oglethorpe's troops ambushed them, and the Spanish soon sailed away. It ended Spain's attempts to take Georgia.

With the threat gone, the regiment was disbanded in 1749 and the town faded. Today you can walk among the tabby ruins and see the remains of the fort's magazine on the river.""",
'trivia':[T("Who founded Frederica?",["James Oglethorpe","John Wesley","George Washington","Pedro Menéndez"],0,"He founded the Georgia colony."),
T("Which battle ended Spain's attempts to take Georgia?",["Bloody Marsh","Bunker Hill","Mabila","Yorktown"],0,"It was fought in July 1742."),
T("Which famous brothers preached at Frederica?",["John and Charles Wesley","Orville and Wilbur Wright","William and Henry James","Jacob and Wilhelm Grimm"],0,"They later founded Methodism.")],'refs':R('fofr')}
L['fopu']={'story':"""Fort Pulaski was built between 1829 and 1847 to guard the Savannah River. A young Army engineer named Robert E. Lee worked on its early construction. With walls of about 25 million bricks, seven and a half feet thick, it was considered so strong that it was said "you might as well bombard the Rocky Mountains."

In April 1862, Union troops on nearby Tybee Island opened fire with new rifled cannons, which spun their shells for more accuracy and power. In about 30 hours, they blasted holes through the walls, and the Confederate garrison surrendered. The battle showed the world that old brick forts were obsolete.

Soon after, Union General David Hunter declared enslaved people in the area free, and many came to the fort seeking freedom. Later in the war, the fort held 600 Confederate officers as prisoners, known as the Immortal 600. You can still see cannonballs stuck in its walls.""",
'trivia':[T("Which future general worked on Fort Pulaski as a young engineer?",["Robert E. Lee","Ulysses Grant","Stonewall Jackson","William Sherman"],0,"He worked on its early construction."),
T("What new weapon breached the walls in 1862?",["Rifled cannons","Submarines","Machine guns","Rockets"],0,"They made brick forts obsolete."),
T("Who were the 'Immortal 600'?",["Confederate officers held as prisoners","Union sailors","Freedom seekers","Engineers"],0,"They were held at the fort.")],'refs':R('fopu')}
L['jica']={'story':"""Jimmy Carter was born on October 1, 1924, in Plains, Georgia, a farm town of a few hundred people. He grew up on his family's farm in nearby Archery, working in the peanut and cotton fields, and was one of the few white children there whose closest friends were Black. He went to the Naval Academy, served on submarines, then came home to run the family peanut business.

In 1976, running his presidential campaign from the old Plains train depot, he became the 39th president. After leaving office, Carter and his wife, Rosalynn, came back to Plains and lived in the same modest house for the rest of their lives. He taught Sunday school at Maranatha Baptist Church for decades and won the Nobel Peace Prize in 2002 for his work for peace and human rights.

Rosalynn died in 2023. Jimmy Carter died on December 29, 2024, at 100, the longest-lived president in American history, and was buried beside her in Plains. The park includes his boyhood farm, the high school he attended, and the depot.""",
'trivia':[T("What crop is the Carter family known for?",["Cotton","Peanuts","Corn","Tobacco"],1,"He ran the family peanut business."),
T("Where did Carter run his 1976 campaign?",["A hotel","The Plains train depot","His farmhouse","A church"],1,"The depot is part of the park."),
T("Which prize did Carter win in 2002?",["Pulitzer","Nobel Peace Prize","Grammy","Medal of Freedom only"],1,"For his work for peace and human rights.")],'refs':R('jica')}
L['kemo']={'story':"""In the summer of 1864, Union General William T. Sherman was driving toward Atlanta, a key Confederate rail center. Confederate General Joseph E. Johnston kept digging in on high ground, and Sherman kept going around him. At Kennesaw Mountain, Sherman tried something different.

On June 27, 1864, he ordered a frontal attack on the Confederate lines. At a spot now called Cheatham Hill, Union soldiers charged up the slope into point-blank fire at an angle in the trenches they called the Dead Angle. The assault failed, with about 3,000 Union casualties to about 1,000 Confederate.

Sherman went back to flanking, and Johnston pulled back. Atlanta fell on September 2, 1864, which helped President Lincoln win reelection that fall. Today the battlefield's trails pass original earthworks.""",
'trivia':[T("Which Union general attacked Kennesaw Mountain?",["Grant","Sherman","Meade","McClellan"],1,"He ordered a frontal assault on June 27, 1864."),
T("What did soldiers call the deadly angle at Cheatham Hill?",["The Dead Angle","The Hornet's Nest","Bloody Lane","The Slaughter Pen"],0,"Attackers faced point-blank fire."),
T("When did Atlanta fall?",["June 1864","September 1864","April 1865","December 1863"],1,"It helped Lincoln win reelection.")],'refs':R('kemo')}
L['malu']={'story':"""Martin Luther King Jr. was born on January 15, 1929, in a two-story house at 501 Auburn Avenue in Atlanta, on a street called Sweet Auburn, the heart of Black business and church life in the city. His father and grandfather were pastors of nearby Ebenezer Baptist Church, where King was baptized and later served as co-pastor with his father.

From here King became the leader of the civil rights movement, from the Montgomery bus boycott to the March on Washington. After his assassination in Memphis in 1968, he was brought home. His tomb, beside that of his wife, Coretta Scott King, sits in a reflecting pool at the King Center, which she founded.

The neighborhood became a national historic site in 1980 and a national historical park in 2018. Visitors can tour the birth home, sit in historic Ebenezer's sanctuary, and walk Sweet Auburn.""",
'trivia':[T("What street was King born on?",["Peachtree Street","Auburn Avenue","Dexter Avenue","Beale Street"],1,"It's called Sweet Auburn."),
T("At which church did King and his father serve?",["Ebenezer Baptist","16th Street Baptist","Dexter Avenue Baptist","Riverside Church"],0,"His grandfather was also its pastor."),
T("Who founded the King Center?",["Coretta Scott King","Ralph Abernathy","Andrew Young","Rosa Parks"],0,"The Kings' tomb is there.")],'refs':R('malu')}
L['ocmu']={'story':"""People have lived along the Ocmulgee River at what's now Macon, Georgia, for about 17,000 years. Around 900 to 1150, Mississippian people built a town here with large earthen mounds. The Great Temple Mound rises about 55 feet. The Earth Lodge, a round council chamber, has a clay floor about 1,000 years old, with a raised platform shaped like a bird and seats for about 50 people.

The Muscogee (Creek) Nation considers Ocmulgee part of its ancestral homeland. Around 1690, English traders set up a post here to trade with the Creek. In the 1830s the Creek were forced west to Indian Territory. In the 1840s, a railroad was cut right through one of the mounds.

Ocmulgee became a national monument in 1936, after big Depression-era excavations, and a national historical park in 2019. The Muscogee Nation is working with others to make the area a larger national park and preserve.""",
'trivia':[T("How tall is the Great Temple Mound?",["About 15 feet","About 55 feet","About 155 feet","About 5 feet"],1,"It was built about 900–1150."),
T("How old is the Earth Lodge floor?",["About 100 years","About 1,000 years","About 10,000 years","About 500 years"],1,"It has a bird-shaped platform."),
T("Which nation considers Ocmulgee ancestral homeland?",["Muscogee (Creek)","Navajo","Lakota","Seminole only"],0,"They were forced west in the 1830s.")],'refs':R('ocmu')}
