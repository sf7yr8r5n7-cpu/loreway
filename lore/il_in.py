N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['till']={'story':"""In August 1955, Emmett Till, a 14-year-old from Chicago, was visiting relatives near Money, Mississippi. After a white woman, Carolyn Bryant, claimed he had whistled at or spoken to her in a store, her husband and his half-brother kidnapped Emmett from his great-uncle's home at night, beat him, shot him, and threw his body into the Tallahatchie River.

His mother, Mamie Till-Mobley, insisted on an open-casket funeral at Roberts Temple Church of God in Christ in Chicago. "Let the people see what they did to my boy," she said. Tens of thousands came, and photos of his body in Jet magazine shocked the country. An all-white jury in Sumner, Mississippi, acquitted the killers in about an hour. Months later they admitted the murder to a magazine, protected from being tried again.

Emmett's death and his mother's courage helped spark the civil rights movement; Rosa Parks said she thought of him when she refused to give up her bus seat. The monument, created in 2023, includes Roberts Temple in Chicago, Graball Landing on the river, and the courthouse in Sumner.""",
'trivia':[T("Where was Emmett Till from?",["Memphis","Chicago","Detroit","New York"],1,"He was visiting relatives in Mississippi."),
T("Why did Mamie Till-Mobley choose an open casket?",["Tradition","So people could see what was done to her son","By law","To avoid a trial"],1,"Photos shocked the nation."),
T("Which civil rights figure said she thought of Emmett Till?",["Rosa Parks","Ella Baker","Fannie Lou Hamer","Coretta Scott King"],0,"She thought of him on the Montgomery bus.")],'refs':R('till')}
L['liho']={'story':"""This is the only home Abraham Lincoln ever owned. He and Mary Todd Lincoln bought the house in Springfield, Illinois, in 1844 for $1,200 and lived here for 17 years, while Lincoln built his law practice and his political career. Three of their four sons were born here, and one, Eddie, died here at age three.

Lincoln walked to his law office downtown and to the Illinois State Capitol, where he gave his "House Divided" speech in 1858. In May 1860, he got the news in Springfield that the Republican Party had nominated him for president, and crowds gathered outside this house to celebrate.

The family left for Washington in February 1861. Lincoln never came back alive; he was buried in Springfield in 1865. The home and four surrounding blocks of 1850s houses became a national historic site in 1971.""",
'trivia':[T("What makes this house special?",["It's where Lincoln was born","It's the only home Lincoln owned","It's the White House model","It's a log cabin"],1,"He lived here 17 years."),
T("What famous speech did Lincoln give in Springfield in 1858?",["Gettysburg Address","House Divided","Second Inaugural","Cooper Union"],1,"He gave it at the State Capitol."),
T("How much did the Lincolns pay for the house?",["$120","$1,200","$12,000","$120,000"],1,"They bought it in 1844.")],'refs':R('liho')}
L['mopi']={'story':"""In the 1840s, members of the Church of Jesus Christ of Latter-day Saints faced violence and were driven out of Nauvoo, Illinois, after their founder Joseph Smith was killed in 1844. Their new leader, Brigham Young, decided to lead them west, beyond the reach of the United States.

In 1846 thousands crossed Iowa in a muddy, miserable trek and spent the winter at Winter Quarters, near today's Omaha. In April 1847, Young set out with an advance party of about 148 people. On July 24, 1847, they entered the Salt Lake Valley, where Young is remembered as saying, "This is the right place." By the time the railroad arrived in 1869, about 70,000 Latter-day Saints had traveled the trail, some pulling their belongings in handcarts.

The national historic trail, designated in 1978, covers about 1,300 miles from Nauvoo to Salt Lake City through five states.""",
'trivia':[T("Who led the Latter-day Saints west?",["Joseph Smith","Brigham Young","John Taylor","Parley Pratt"],1,"He led the 1847 advance party."),
T("When did the first party enter the Salt Lake Valley?",["July 24, 1847","July 4, 1776","June 1844","May 1869"],0,"It's celebrated as Pioneer Day in Utah."),
T("What did some pioneers pull instead of driving wagons?",["Sleds","Handcarts","Boats","Nothing"],1,"Handcart companies walked the trail.")],'refs':R('mopi')}
L['neph']={'story':"""Frank McWorter was born enslaved in South Carolina in 1777. In Kentucky, he mined saltpeter, used to make gunpowder, on his own time and saved enough to buy his wife's freedom and then his own. He became known as Free Frank.

In 1836 he founded New Philadelphia in western Illinois, the first town in the United States known to be platted and registered by an African American. He sold lots to Black and white settlers, and used the money to buy freedom for 16 members of his family. New Philadelphia grew into an integrated farm town, and it may have been a stop on the Underground Railroad.

When a railroad bypassed the town in 1869, it slowly faded, and today nothing stands above ground. Archaeologists have uncovered house foundations and everyday objects that tell its story. It became a national historic site in 2022.""",
'trivia':[T("Who founded New Philadelphia?",["Frederick Douglass","Frank McWorter","John Brown","Abraham Lincoln"],1,"He was known as Free Frank."),
T("How did McWorter earn money to buy freedom?",["Mining saltpeter","Selling cotton","Fishing","Blacksmithing"],0,"Saltpeter was used for gunpowder."),
T("What caused the town to fade?",["A fire","A railroad bypassed it","A flood","A war"],1,"Today only archaeology remains.")],'refs':R('neph')}
L['pull']={'story':"""In 1880, George Pullman, maker of luxurious railroad sleeping cars, began building a factory and a whole town for his workers on Chicago's south side. Pullman had brick rowhouses, parks, a library, a church and a grand hotel, but the company owned everything and controlled tenants' lives.

In 1894, during a depression, Pullman cut wages but not rents. Workers went on strike, and the American Railway Union, led by Eugene Debs, refused to handle Pullman cars, halting trains across much of the country. President Cleveland sent federal troops, and the strike was crushed. Within days of the strike's end, Congress made Labor Day a national holiday.

Pullman also hired thousands of Black men as sleeping car porters. In 1925, A. Philip Randolph organized them into the Brotherhood of Sleeping Car Porters, which became the first Black-led union to win a contract with a major company, in 1937. Pullman became a national monument in 2015 and a national historical park in 2023.""",
'trivia':[T("What did the Pullman Company make?",["Steel","Railroad sleeping cars","Cars","Pianos"],1,"George Pullman built a town for workers."),
T("Which national holiday followed the 1894 strike?",["Memorial Day","Labor Day","Independence Day","Thanksgiving"],1,"Congress acted within days."),
T("Who organized the Brotherhood of Sleeping Car Porters?",["A. Philip Randolph","Eugene Debs","Booker T. Washington","Marcus Garvey"],0,"It won a major contract in 1937.")],'refs':R('pull')}
L['spra']={'story':"""On August 14, 1908, in Springfield, Illinois, Abraham Lincoln's hometown, a white mob gathered outside the jail, demanding two Black men held there. When the sheriff secretly moved them out of town, the mob turned on the city's Black residents. For two days they burned homes and businesses and lynched two men: Scott Burton, a barber, and William Donnegan, an 84-year-old shoemaker who had known Lincoln.

The state militia finally restored order. Several people died, and thousands of Black residents fled the city. Many white Americans were shocked that such violence had happened in the North, in Lincoln's own city.

In response, a group of Black and white activists, including W.E.B. Du Bois and Ida B. Wells, founded the National Association for the Advancement of Colored People, the NAACP, in 1909. Archaeologists later found the foundations of homes destroyed in the riot. President Biden made it a national monument in 2024.""",
'trivia':[T("Which city was the riot in?",["Chicago","Springfield, Illinois","St. Louis","Peoria"],1,"It was Lincoln's hometown."),
T("Which organization was founded in response?",["Urban League","NAACP","CORE","SCLC"],1,"It was founded in 1909."),
T("What did archaeologists uncover?",["Foundations of destroyed homes","Weapons","A church","A newspaper"],0,"They show what was lost.")],'refs':R('spra')}
L['gero']={'story':"""In early 1779, during the Revolutionary War, Lieutenant Colonel George Rogers Clark of Virginia learned that British Lieutenant Governor Henry Hamilton had retaken Fort Sackville at Vincennes, in what's now Indiana. Rather than wait for spring, Clark led about 170 men on a march of about 180 miles across the flooded Illinois country in February. They waded through icy water, sometimes up to their shoulders, with little food.

They arrived at Vincennes on February 23 and tricked the British into thinking they had a bigger army. Hamilton surrendered the fort on February 25, 1779. The victory strengthened American claims to the Northwest Territory, which later became Ohio, Indiana, Illinois, Michigan and Wisconsin.

The memorial, a round granite building with columns, was built on the likely site of the fort in the 1930s and dedicated by President Franklin Roosevelt in 1936. Inside are murals of the campaign and a statue of Clark.""",
'trivia':[T("Which fort did Clark capture?",["Fort Sackville","Fort Pitt","Fort Wayne","Fort Detroit"],0,"Hamilton surrendered it in 1779."),
T("How did Clark's men cross the flooded country?",["By boat","Wading through icy water","On horseback","On a road"],1,"Sometimes up to their shoulders."),
T("Which president dedicated the memorial?",["Wilson","Franklin Roosevelt","Truman","Eisenhower"],1,"He dedicated it in 1936.")],'refs':R('gero')}
L['indu']={'story':"""Along the southern shore of Lake Michigan, wind has built dunes up to 200 feet tall, and behind them lie wetlands, prairies, oak savannas and forests. In the 1890s, University of Chicago botanist Henry Cowles studied how plants take over the dunes in stages, from beach grass to forest. His work made the Indiana Dunes a birthplace of the science of ecology in America.

Steel mills and ports were spreading along the lakeshore. Starting in the early 1900s, people fought for decades to save the dunes. In 1966, after a long campaign by activists like Dorothy Buell and Senator Paul Douglas, Congress created Indiana Dunes National Lakeshore. It became a national park in 2019.

The park has more than 1,100 kinds of native plants, among the most of any national park. Mount Baldy, a big moving dune, creeps inland several feet a year. The park also has five houses from the 1933 Chicago World's Fair, moved here by boat and truck.""",
'trivia':[T("Which scientist studied plant succession here in the 1890s?",["Henry Cowles","Charles Darwin","Gregor Mendel","John Muir"],0,"His work helped found American ecology."),
T("When did Indiana Dunes become a national park?",["1916","1966","2019","2001"],2,"It was a lakeshore from 1966."),
T("What is Mount Baldy?",["A mountain","A moving dune","A lighthouse","A forest"],1,"It moves inland each year.")],'refs':R('indu')}
L['libo']={'story':"""In 1816, when Abraham Lincoln was seven, his family moved from Kentucky to the forests of southern Indiana. They cleared land and farmed, and young Abe swung an axe almost every day. He lived here for 14 years, from age 7 to 21, longer than anywhere else in his life before he moved to Springfield.

In 1818, his mother, Nancy Hanks Lincoln, died of milk sickness, an illness from drinking milk from cows that had eaten poisonous white snakeroot. She's buried here. His father married Sarah Bush Johnston, who encouraged Abe to read whatever books he could find. His schooling added up to less than a year.

The memorial, created in 1962, includes Nancy Lincoln's grave, a memorial building with carved panels of Lincoln's life, and a living history farm where rangers in period clothing work the fields as the Lincolns might have.""",
'trivia':[T("How old was Lincoln when his family moved to Indiana?",["2","7","14","21"],1,"They moved in 1816."),
T("How did Lincoln's mother die?",["Milk sickness","Smallpox","A fall","A fire"],0,"Cows had eaten white snakeroot."),
T("About how much formal schooling did Lincoln have?",["Less than a year","Four years","Eight years","College"],0,"His stepmother encouraged his reading.")],'refs':R('libo')}
