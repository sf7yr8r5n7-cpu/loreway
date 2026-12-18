N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['isro']={'story':"""Isle Royale is a wild island in Lake Superior, reached only by boat or floatplane and closed in winter. It's one of the least visited national parks in the lower 48, but it has more return visitors than most.

Thousands of years ago, people paddled here to mine pure copper from the rock, pounding it out with stone hammers. Much later, moose arrived, probably around 1900, swimming or crossing on ice. Wolves crossed an ice bridge from Canada around 1949. Since 1958 scientists have studied the two species here in the longest-running study of predators and prey in the world.

By 2018, inbreeding had left just two wolves, and moose numbers exploded. The Park Service brought in new wolves from Minnesota, Michigan and Canada in 2018 and 2019, and the wolf population has rebounded. Isle Royale became a national park in 1940.""",
'trivia':[T("Which two animals are studied together on Isle Royale?",["Bears and deer","Wolves and moose","Foxes and rabbits","Lynx and hares"],1,"It's the longest predator-prey study."),
T("How did wolves first reach the island?",["By boat","On an ice bridge","They were released","Swimming in summer"],1,"Around 1949, from Canada."),
T("What did ancient people mine on Isle Royale?",["Gold","Copper","Iron","Salt"],1,"They used stone hammers.")],'refs':R('isro')}
L['kewe']={'story':"""On Michigan's Keweenaw Peninsula, copper lies in the rock in pure form. Native people mined it as long as 7,000 years ago and traded it across the continent. In the 1840s, a copper rush began, and for decades the Keweenaw produced much of America's copper, helping wire the country for electricity and telephones.

Immigrants from Cornwall, Finland, Italy, Croatia and many other places worked deep underground. The Calumet and Hecla Mining Company ran its town like a family, with schools, libraries and churches, but conditions in the mines were dangerous. In 1913, miners went on strike. On Christmas Eve, at a party for strikers' families at the Italian Hall in Calumet, someone falsely shouted "fire." In the stampede down the stairs, 73 people died, most of them children.

Keweenaw National Historical Park was created in 1992 and works with partner sites like the Quincy Mine, with its giant steam hoist, to tell the story of copper country.""",
'trivia':[T("What metal was mined on the Keweenaw?",["Gold","Copper","Iron","Silver"],1,"It's found in pure form."),
T("What happened at Italian Hall on Christmas Eve 1913?",["A fire","A false fire alarm caused a deadly stampede","A mine collapse","A celebration"],1,"73 people died, mostly children."),
T("How long ago did Native people mine copper here?",["70 years","700 years","7,000 years","70,000 years"],2,"They traded it widely.")],'refs':R('kewe')}
L['noco']={'story':"""The North Country National Scenic Trail is the longest national scenic trail in the country, about 4,800 miles. It runs from Vermont, where it meets the Appalachian Trail, across New York, Pennsylvania, Ohio, Michigan, Wisconsin and Minnesota to Lake Sakakawea in North Dakota.

Designated in 1980, it's still being built, with volunteers carving new sections each year and road walks filling the gaps. It passes through the Adirondacks, along the shores of the Great Lakes, through the forests of Michigan's Upper Peninsula and the lake country of northern Minnesota, and onto the northern prairies.

Only a handful of people have hiked the whole thing in one season, but millions live within a short drive of it.""",
'trivia':[T("How long is the North Country Trail?",["About 480 miles","About 4,800 miles","About 2,200 miles","About 10,000 miles"],1,"It's the longest national scenic trail."),
T("Where does it meet the Appalachian Trail?",["Maine","Vermont","Georgia","Virginia"],1,"Its eastern end is in Vermont."),
T("In which state does it end in the west?",["Montana","North Dakota","Minnesota","Washington"],1,"At Lake Sakakawea.")],'refs':R('noco')}
L['piro']={'story':"""Along Lake Superior's shore in Michigan's Upper Peninsula, sandstone cliffs rise up to about 200 feet, streaked with red, orange, blue-green and black. The colors come from minerals in water seeping down the rock: iron makes red and orange, copper makes blue and green, manganese makes black. In 1966, Pictured Rocks became the first national lakeshore in the country.

The Ojibwe lived along this shore for centuries, and Henry Wadsworth Longfellow set parts of his poem The Song of Hiawatha near here, by "the shining Big-Sea-Water." Lake Superior's storms wrecked many ships along this coast, and the Au Sable Light Station, built in 1874, warned sailors away from a dangerous reef.

The best way to see the cliffs is from the water, by boat tour or kayak. On land, trails lead to Miners Castle, waterfalls and the Grand Sable Dunes.""",
'trivia':[T("What makes the cliffs colorful?",["Paint","Minerals in seeping water","Algae only","Sunsets"],1,"Iron, copper and manganese."),
T("What 'first' is Pictured Rocks?",["First national lakeshore","First national park","First seashore","First wilderness"],0,"It was created in 1966."),
T("Which poem was set near this shore?",["The Raven","The Song of Hiawatha","Evangeline","Paul Revere's Ride"],1,"Longfellow wrote it in 1855.")],'refs':R('piro')}
L['rira']={'story':"""In January 1813, during the War of 1812, American troops, many of them Kentucky militia, marched north to retake Frenchtown, on the River Raisin in what's now Monroe, Michigan, from the British. They won a skirmish on January 18. But on January 22, British troops and their Native allies, part of the confederacy led by Tecumseh, attacked at dawn and crushed them. Hundreds of Americans were killed or captured.

The next day, some of the wounded American prisoners left behind were killed by Native warriors. News of the massacre spread fast, and "Remember the Raisin!" became a rallying cry. Later that year Americans won the Battle of the Thames, where Tecumseh was killed.

River Raisin National Battlefield Park was created in 2010. It's the only national battlefield park dedicated to the War of 1812, and it tells the stories of Americans, British, Canadians and Native nations.""",
'trivia':[T("What was the American rallying cry after 1813?",["Remember the Alamo!","Remember the Raisin!","Don't Tread on Me","Remember the Maine!"],1,"After the massacre of prisoners."),
T("Which war was fought at River Raisin?",["Revolutionary War","War of 1812","Civil War","Mexican-American War"],1,"In January 1813."),
T("Which Native leader's confederacy fought here?",["Tecumseh","Pontiac","Sitting Bull","Black Hawk"],0,"He was killed later in 1813.")],'refs':R('rira')}
L['slbe']={'story':"""An Anishinaabe legend tells of a mother bear and her two cubs who swam across Lake Michigan from Wisconsin to escape a forest fire. The mother reached the shore and lay down to wait, but the cubs drowned. The Great Spirit made the cubs into the North and South Manitou Islands, and the mother became the Sleeping Bear Dune, still watching over them.

The dunes sit on top of glacial bluffs that rise as high as 450 feet above the lake. At the Dune Climb, visitors scramble up sand and look out toward the islands. The Pierce Stocking Scenic Drive and old Glen Haven village show more of the shore, where a life-saving station once rescued sailors.

Sleeping Bear Dunes National Lakeshore was created in 1970. In 2011, viewers of Good Morning America voted it the Most Beautiful Place in America.""",
'trivia':[T("In the legend, what are the Manitou Islands?",["Two bear cubs","Two canoes","A mother's tears","Fallen stars"],0,"The mother bear waits on shore."),
T("How high do the bluffs rise above Lake Michigan?",["About 45 feet","About 450 feet","About 4,500 feet","About 100 feet"],1,"The dunes sit on glacial bluffs."),
T("What title did the lakeshore win in 2011?",["Best Beach in the World","Most Beautiful Place in America","Top Park","Best Dunes"],1,"Good Morning America viewers voted.")],'refs':R('slbe')}
L['grpo']={'story':"""Just below the Canadian border on Lake Superior, the Pigeon River drops over waterfalls and rapids too dangerous for canoes. To get around them, travelers carried their canoes and cargo over an 8.5-mile trail, the Grand Portage, a route the Ojibwe had used for generations.

In the 1780s, the fur-trading North West Company built a great depot here. Each July, voyageurs paddled big canoes from Montreal loaded with trade goods, while others came from the far northwest with furs. They met here for a summer rendezvous of trading, feasting and dancing before heading back. The company moved to Canada around 1803.

Grand Portage National Monument, created in 1958, is inside the Grand Portage Indian Reservation and is run in partnership with the Grand Portage Band of Lake Superior Chippewa. You can tour the rebuilt Great Hall and kitchen and hike the old portage trail.""",
'trivia':[T("How long is the Grand Portage trail?",["About 8.5 miles","About 85 miles","About 1 mile","About 850 miles"],0,"It bypasses the Pigeon River falls."),
T("Which company built the depot?",["Hudson's Bay Company","North West Company","American Fur Company","East India Company"],1,"In the 1780s."),
T("What happened each July?",["A fishing contest","A summer rendezvous","A battle","A treaty signing"],1,"Voyageurs traded and celebrated.")],'refs':R('grpo')}
L['miss']={'story':"""The Mississippi National River and Recreation Area, created in 1988, follows 72 miles of the river through Minneapolis and St. Paul. It's one of the few places where you can see a big river's wild side in the middle of a big city.

At St. Anthony Falls, the only major waterfall on the Mississippi, mills ground wheat into flour, and by the 1880s Minneapolis was the flour-milling capital of the world; companies like Pillsbury and Washburn-Crosby, later General Mills, began here. The Stone Arch Bridge, built in 1883 for railroads, now carries walkers and bikers.

Where the Minnesota River meets the Mississippi is Bdote, a sacred place in Dakota tradition, a place of creation. Nearby, after the U.S.–Dakota War of 1862, about 1,600 Dakota people, mostly women and children, were held over the winter in a camp below Fort Snelling, where many died.""",
'trivia':[T("What is special about St. Anthony Falls?",["It's the only major waterfall on the Mississippi","It's the tallest waterfall in the U.S.","It's frozen year-round","It's man-made"],0,"Mills there made Minneapolis a flour capital."),
T("What is Bdote?",["A bridge","A sacred Dakota place where two rivers meet","A mill","A fort"],1,"It's where the Minnesota River joins the Mississippi."),
T("Which company began in Minneapolis flour mills?",["Kellogg's","General Mills","Nabisco","Quaker Oats"],1,"Formerly Washburn-Crosby.")],'refs':R('miss')}
L['pipe']={'story':"""In southwestern Minnesota, a layer of soft red stone lies beneath hard quartzite. For about 3,000 years, Native people have come here to quarry it by hand and carve it into sacred pipes used in prayer. The stone is called pipestone, or catlinite, after the painter George Catlin, who visited in 1836 and wrote about the quarries.

Many nations consider the quarries sacred, a place where enemies laid down their weapons to dig in peace. Dakota tradition holds that the red stone is the flesh and blood of the people's ancestors.

Pipestone National Monument was created in 1937. Today only enrolled members of federally recognized tribes may quarry, by permit and still using hand tools, breaking through several feet of hard rock to reach the thin pipestone layer. Visitors can watch carvers at work and walk a trail past Winnewissa Falls.""",
'trivia':[T("What is pipestone used for?",["Building houses","Carving sacred pipes","Making paint","Roads"],1,"It's quarried by hand."),
T("Who can quarry pipestone today?",["Anyone","Enrolled tribal members with a permit","Park rangers","Mining companies"],1,"They still use hand tools."),
T("Which painter's name is given to the stone?",["George Catlin","Thomas Moran","Albert Bierstadt","Frederic Remington"],0,"It's called catlinite.")],'refs':R('pipe')}
L['voya']={'story':"""Voyageurs National Park, created in 1975 on Minnesota's border with Canada, is nearly 40 percent water: four big lakes, Rainy, Kabetogama, Namakan and Sand Point, and hundreds of islands. Most of it can only be explored by boat in summer, or by snowmobile, skis and ice roads in winter.

It's named for the voyageurs, French-Canadian canoe men who carried furs and trade goods across these waters in the 1700s and early 1800s. They paddled huge birchbark canoes for up to 16 hours a day, carried two 90-pound packs over portages, and sang songs to keep their rhythm. The Ojibwe and earlier peoples had traveled these lakes for thousands of years.

Later came logging, gold mining and commercial fishing. The Kettle Falls Hotel, built around 1913, still welcomes boaters. On clear nights, Voyageurs is a great place to see the northern lights.""",
'trivia':[T("Who were the voyageurs?",["Lumberjacks","French-Canadian canoe men in the fur trade","Gold miners","Soldiers"],1,"They paddled huge birchbark canoes."),
T("About how much of the park is water?",["About 4 percent","About 40 percent","About 90 percent","None"],1,"Four big lakes and many islands."),
T("What sky show can you often see here?",["Northern lights","Meteor storms only","Rainbows","Solar eclipses"],0,"Dark skies make it possible.")],'refs':R('voya')}
L['buov']={'story':"""In 1858, the Butterfield Overland Mail began carrying mail and passengers twice a week between St. Louis and Memphis in the east and San Francisco in the west. The route curved far south, through Arkansas, Oklahoma, Texas, New Mexico and Arizona, to avoid winter snow, covering about 2,800 miles. The goal was to make the trip in 25 days, and coaches usually did.

Stagecoaches ran day and night, stopping only at stations every 20 miles or so to change horses and grab a quick meal. Passengers paid $200 for the full ride. Some stations, like those at Apache Pass in Arizona, became important places of contact with Native nations.

When the Civil War began in 1861, the southern route was abandoned. The Butterfield Overland National Historic Trail was created in 2023.""",
'trivia':[T("About how long did the Butterfield trip take?",["About 25 days","About 5 days","About 3 months","About a year"],0,"Coaches ran day and night."),
T("Why did the route curve so far south?",["To avoid winter snow","For gold","To follow rivers","For safety from bandits"],0,"It was called the oxbow route."),
T("What ended the southern route in 1861?",["The railroad","The Civil War","A flood","Bankruptcy only"],1,"The route was abandoned.")],'refs':R('buov')}
L['jeff']={'story':"""Gateway Arch National Park, on the St. Louis riverfront, honors the city's role as the gateway to the West. Its centerpiece, the Gateway Arch, was designed by architect Eero Saarinen and finished on October 28, 1965. At 630 feet tall and 630 feet wide, it's the tallest monument in the United States. A small tram carries visitors inside the legs to the top.

The park also includes the Old Courthouse. Here, in 1847, Dred Scott and Harriet Scott, an enslaved couple, sued for their freedom. They won at first, but the case went all the way to the U.S. Supreme Court, which ruled in 1857 that Black people could not be citizens. The ruling helped push the country toward civil war. The Scotts were freed by a new owner later that year.

The park was called Jefferson National Expansion Memorial until 2018, when it became Gateway Arch National Park.""",
'trivia':[T("How tall is the Gateway Arch?",["330 feet","630 feet","930 feet","1,230 feet"],1,"It's as wide as it is tall."),
T("Who sued for freedom at the Old Courthouse?",["Dred and Harriet Scott","Frederick Douglass","Harriet Tubman","Solomon Northup"],0,"Their case reached the Supreme Court."),
T("Who designed the Arch?",["Frank Lloyd Wright","Eero Saarinen","I.M. Pei","Maya Lin"],1,"It was finished in 1965.")],'refs':R('jeff')}
L['gwca']={'story':"""George Washington Carver was born into slavery around 1864 on Moses and Susan Carver's farm near Diamond, Missouri. As a baby he and his mother were kidnapped by raiders; George was found and returned, but his mother was never seen again. After slavery ended, the Carvers raised George and his brother.

He was a curious child who loved plants, so much that neighbors called him the plant doctor. Since local schools wouldn't admit Black children, he left home at about 11 to find an education. He went on to study botany and became a famous scientist and teacher at Tuskegee Institute, helping Southern farmers restore their soil.

In 1943, the year Carver died, Congress made his birthplace the first national monument honoring an African American, and the first honoring someone other than a president. The Carver Trail winds through the woods and prairie where he explored as a boy.""",
'trivia':[T("What did neighbors call young Carver?",["The plant doctor","The professor","Little George","The farmer"],0,"He loved plants."),
T("What 'first' is this monument?",["First national monument honoring an African American","First national park","First memorial in Missouri","First farm park"],0,"It was created in 1943."),
T("Where did Carver later teach?",["Harvard","Tuskegee Institute","Howard","Oberlin"],1,"He helped farmers restore their soil.")],'refs':R('gwca')}
L['hstr']={'story':"""Harry S. Truman married Bess Wallace in 1919 and moved into her family's big white Victorian house at 219 North Delaware Street in Independence, Missouri. He lived there for the rest of his life, until his death in 1972. When he was president, it was called the Summer White House.

Truman, a former farmer, World War I artillery captain and failed haberdasher, became president when Franklin Roosevelt died in April 1945. He made the decision to use atomic bombs against Japan, launched the Marshall Plan to rebuild Europe, and in 1948 ordered the desegregation of the armed forces.

After his presidency, Harry and Bess came home without Secret Service protection or a pension. The house still looks as they left it, with his hat and coat on the hall rack. The site also includes the Truman farm in Grandview.""",
'trivia':[T("Whose family house did the Trumans live in?",["Bess Wallace's","Truman's parents'","A rented house","The governor's mansion"],0,"They lived there from 1919."),
T("Which military order did Truman sign in 1948?",["The draft","Desegregation of the armed forces","Creating the Air Force only","Ending WWII"],1,"Executive Order 9981."),
T("What was the house called during his presidency?",["Summer White House","Western White House","Little White House","Missouri Mansion"],0,"It's in Independence.")],'refs':R('hstr')}
L['ozar']={'story':"""In 1964, Ozark National Scenic Riverways became the first national park area created to protect a river system. It protects about 134 miles of the Current and Jacks Fork rivers in southern Missouri, clear spring-fed streams perfect for floating by canoe, kayak or tube.

The Ozarks sit on limestone riddled with caves and springs. Big Spring, one of the largest springs in the country, pours out hundreds of millions of gallons a day. There are more than 300 known caves in the park, including Round Spring Cave, which you can tour by lantern.

People settled these hollows in the 1800s, building mills to grind grain. The bright red Alley Mill, built in 1894, is one of the most photographed places in Missouri. Herds of wild horses also roam parts of the park.""",
'trivia':[T("What 'first' does Ozark National Scenic Riverways hold?",["First national park area to protect a river system","First cave park","First national forest","First state park"],0,"It was created in 1964."),
T("What color is Alley Mill?",["Red","White","Blue","Green"],0,"It was built in 1894."),
T("What kind of rock makes the caves and springs?",["Granite","Limestone","Basalt","Sandstone"],1,"Water dissolves it.")],'refs':R('ozar')}
L['stge']={'story':"""Around 1750, French colonists founded Ste. Geneviève on the west bank of the Mississippi River, making it the first permanent European settlement in what's now Missouri. They farmed rich river-bottom fields and mined lead nearby. After a terrible flood in 1785, the "Year of the Great Waters," the town moved to higher ground.

Ste. Geneviève has one of the largest collections of French colonial buildings in North America. Some houses are built with vertical logs set either in the ground or on a stone sill, called poteaux-en-terre and poteaux-sur-sol, a style that almost vanished elsewhere. The Bolduc House is one of the best examples.

The town was a mix of French, enslaved African and Native people, and later German immigrants. Ste. Geneviève National Historical Park was authorized in 2018.""",
'trivia':[T("Who founded Ste. Geneviève?",["Spanish soldiers","French colonists","English settlers","German farmers"],1,"Around 1750."),
T("What made the town move to higher ground?",["A fire","A flood in 1785","An earthquake","A war"],1,"It was called the Year of the Great Waters."),
T("What's unusual about some of its houses?",["They're built of vertical logs","They're underground","They float","They're made of glass"],0,"An old French colonial style.")],'refs':R('stge')}
L['ulsg']={'story':"""In 1844, a young Army lieutenant named Ulysses S. Grant visited White Haven, the St. Louis farm of his West Point roommate's family, the Dents. There he met and fell in love with Julia Dent. They married in 1848.

After leaving the Army in 1854, Grant tried to make a living farming here. He built a log cabin nearby that he called Hardscrabble. Julia's father enslaved about 30 people at White Haven, and Grant worked beside some of them in the fields. In 1859, Grant freed William Jones, a man he had acquired, though he could have sold him for money he badly needed.

Within a few years Grant would command the Union armies and later become the 18th president. White Haven, with its green house, became a national historic site in 1989.""",
'trivia':[T("Who did Grant meet at White Haven?",["Julia Dent","Mary Todd","Martha Custis","Dolley Payne"],0,"They married in 1848."),
T("What did Grant call his log cabin?",["Hardscrabble","Log Haven","Grant's Rest","Little House"],0,"He built it himself."),
T("What color is the White Haven house?",["White","Green","Red","Blue"],1,"Despite its name.")],'refs':R('ulsg')}
L['wicr']={'story':"""On August 10, 1861, early in the Civil War, Union forces under General Nathaniel Lyon attacked a larger Confederate and Missouri State Guard army camped along Wilson's Creek near Springfield, Missouri. It was the first major battle west of the Mississippi.

The hardest fighting was on a hill soon called Bloody Hill. Lyon was shot and killed while leading his men, the first Union general to die in the war. The outnumbered Union troops retreated. The Confederates won, but they couldn't follow up, and Missouri stayed largely in Union hands.

Wilson's Creek National Battlefield preserves the land much as it was, including the Ray House, which served as a field hospital, where Lyon's body was brought.""",
'trivia':[T("Who was the first Union general killed in the war?",["Nathaniel Lyon","John Reynolds","Stonewall Jackson","James McPherson"],0,"He died at Wilson's Creek."),
T("What was the hill where the fiercest fighting took place called?",["Bloody Hill","Death Ridge","Cemetery Hill","Little Round Top"],0,"Lyon was killed there."),
T("Which side won at Wilson's Creek?",["Union","Confederates and Missouri State Guard","Neither","Native forces"],1,"But Missouri stayed in Union hands.")],'refs':R('wicr')}
