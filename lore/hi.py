N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['wapa']={'story':"""Hours after attacking Pearl Harbor, Japanese planes bombed Guam, a U.S. territory in the western Pacific. On December 10, 1941, Japanese forces invaded and took the island. For two and a half years, the Chamorro people of Guam lived under a harsh occupation, with forced labor, forced marches into camps, and massacres near the war's end.

On July 21, 1944, U.S. Marines and Army troops landed on the beaches at Asan and Agat. After weeks of hard fighting, the island was retaken. July 21 is still celebrated on Guam as Liberation Day. Guam then became a huge base for the bombing of Japan.

War in the Pacific National Historical Park, created in 1978, protects the landing beaches, gun emplacements and battle sites, and honors everyone who took part. One Japanese soldier, Shoichi Yokoi, hid in Guam's jungle until 1972, not knowing, or believing, the war was over.""",
'trivia':[T("When did Japan invade Guam?",["December 10, 1941","June 6, 1944","August 1945","1898"],0,"Days after Pearl Harbor."),
T("What is Guam's Liberation Day?",["July 4","July 21","December 7","August 15"],1,"U.S. troops landed July 21, 1944."),
T("Who hid in the jungle until 1972?",["Shoichi Yokoi","Hiroo Onoda","Douglas MacArthur","A Chamorro chief"],0,"He didn't believe the war had ended.")],'refs':R('wapa')}
L['alka']={'story':"""Ala Kahakai means "trail by the sea" in Hawaiian. This national historic trail, designated in 2000, follows about 175 miles of the western and southern coast of Hawaiʻi Island, from ʻUpolu Point in the north to the edge of Hawaiʻi Volcanoes National Park.

For centuries, Native Hawaiians traveled the coast on foot, linking hundreds of fishing villages, temples (heiau), fishponds and royal centers. In places the old path is paved with smooth stepping stones laid across rough lava. Along it are petroglyphs carved into the rock, and places linked to Kamehameha the Great.

The trail is managed with Hawaiian communities, who help protect its cultural sites. Parts can be walked today, through three national parks and many local lands.""",
'trivia':[T("What does Ala Kahakai mean?",["Trail by the sea","Mountain path","Road of kings","Lava trail"],0,"It follows the coast."),
T("About how long is the trail?",["17 miles","175 miles","1,750 miles","50 miles"],1,"It follows Hawaiʻi Island's west and south coasts."),
T("What are heiau?",["Fishponds","Temples","Canoes","Villages"],1,"Many stand along the trail.")],'refs':R('alka')}
L['hale']={'story':"""Haleakalā means "house of the sun." In Hawaiian tradition, the demigod Maui climbed this mountain and lassoed the sun to slow it down, so his mother's kapa cloth would have time to dry. The volcano's summit is 10,023 feet high, and seeing the sunrise from it is so popular that visitors need a reservation.

At the top lies a vast summit valley of cinder cones and colored ash, often called a crater though it was carved mainly by erosion. It's home to the ʻāhinahina, or Haleakalā silversword, a spiky silver plant that grows nowhere else on Earth. It may live for decades, bloom once with a tall flower stalk, and die. The nēnē, Hawaii's state bird, lives here too.

Haleakalā was part of Hawaii National Park from 1916 and became its own national park in 1961. Its Kīpahulu district reaches down to the ocean, with waterfalls and pools in a rainforest.""",
'trivia':[T("What does Haleakalā mean?",["House of the sun","Fire mountain","Sky island","Big crater"],0,"Maui lassoed the sun here."),
T("How often does a silversword bloom?",["Every year","Once in its life","Every 10 years","Never"],1,"It blooms once, then dies."),
T("What is Hawaii's state bird, found at Haleakalā?",["Nēnē","Albatross","Pueo","ʻIʻiwi"],0,"It's a native goose.")],'refs':R('hale')}
L['havo']={'story':"""Hawaiʻi Volcanoes National Park holds two of the world's most active volcanoes: Kīlauea and Mauna Loa. Mauna Loa, by volume the largest active volcano on Earth, last erupted in 2022. In Hawaiian tradition, Kīlauea's summit crater, Halemaʻumaʻu, is the home of Pele, goddess of volcanoes, and people still leave offerings for her.

In 1912 geologist Thomas Jaggar set up the Hawaiian Volcano Observatory on Kīlauea's rim, and he helped campaign for the park, created in 1916. In 2018, Kīlauea erupted on its lower slopes, destroying about 700 homes, while its summit collapsed hundreds of feet in a series of earthquakes. Since 2020, lava lakes and fountains have returned to Halemaʻumaʻu.

The park runs from sea level to Mauna Loa's 13,679-foot summit, with lava tubes, steam vents, rainforest and new black land being added to the island.""",
'trivia':[T("Who is Pele?",["A king","The goddess of volcanoes","A navigator","A surfer"],1,"Halemaʻumaʻu is her home in tradition."),
T("Which is the largest active volcano on Earth?",["Kīlauea","Mauna Loa","Mauna Kea","Haleakalā"],1,"It last erupted in 2022."),
T("Who founded the Hawaiian Volcano Observatory?",["Thomas Jaggar","John Muir","Robert Griggs","Mark Twain"],0,"He set it up in 1912.")],'refs':R('havo')}
L['hono']={'story':"""After Pearl Harbor, the U.S. government arrested and held some people of Japanese ancestry in Hawaii, mostly community leaders like priests, teachers and businessmen. Unlike on the mainland, Hawaii's large Japanese American population wasn't removed as a whole, partly because they were too important to the islands' economy.

Honouliuli, which opened in March 1943 in a hidden gulch on Oʻahu, was the largest camp in Hawaii. It held about 400 civilian internees, including Japanese Americans and some people of German and Italian descent, and as many as 4,000 prisoners of war. Internees called it Jigoku-dani, Hell Valley, for its heat and isolation.

After the war, the camp was forgotten and overgrown. Researchers rediscovered it in 2002. President Obama made it a national monument in 2015, and it became a national historic site in 2019. The park is not yet fully open to visitors.""",
'trivia':[T("What did internees call Honouliuli?",["Paradise","Jigoku-dani, Hell Valley","Camp Aloha","The Gulch"],1,"For its heat and isolation."),
T("When was the camp rediscovered?",["1950","1975","2002","2020"],2,"It had become overgrown."),
T("Why weren't all Japanese Americans in Hawaii removed?",["They were key to the islands' economy","They all left","They were in the army","None lived there"],0,"Leaders were targeted instead.")],'refs':R('hono')}
L['kala']={'story':"""Starting in 1866, the Kingdom of Hawaii sent people with Hansen's disease, then called leprosy, to Kalaupapa, a flat peninsula on Molokaʻi cut off by some of the world's tallest sea cliffs. There was no cure, and families were torn apart. Over the next century, about 8,000 people were exiled here, most of them Native Hawaiians.

In 1873, a Belgian priest, Father Damien, arrived to serve them. He built homes, churches and coffins, and eventually caught the disease himself, dying in 1889. Mother Marianne Cope, a nun from New York, came in 1888 and cared for patients for 30 years. Both have been named saints.

A cure came in the 1940s, and the isolation law ended in 1969, but some residents chose to stay in their home. Kalaupapa became a national historical park in 1980. Visits are restricted to protect the privacy of the few remaining residents.""",
'trivia':[T("Why were people sent to Kalaupapa?",["Crime","Hansen's disease","War","Debt"],1,"There was no cure at the time."),
T("Which priest served at Kalaupapa from 1873?",["Father Damien","Father Serra","Father Kino","Father Flanagan"],0,"He's now a saint."),
T("When did the isolation law end?",["1889","1946","1969","2000"],2,"Some residents chose to stay.")],'refs':R('kala')}
L['kaho']={'story':"""On the Kona coast of Hawaiʻi Island, Native Hawaiians built clever fishponds to raise fish for food. At Kaloko-Honokōhau, Kaloko pond is closed off from the sea by a massive rock wall, with gates (mākāhā) that let small fish swim in but kept them from leaving once they grew. ʻAiʻōpio is a fish trap that uses the tide.

The park, created in 1978, protects these ponds, along with house sites, temples, petroglyphs and a stretch of the Ala Kahakai coastal trail. Hawaiian practitioners still help maintain the fishpond walls using traditional methods.

Green sea turtles, honu, often rest on the beach, and visitors must keep their distance. Endangered Hawaiian stilts and coots wade in the ponds.""",
'trivia':[T("What did the fishpond gates let in?",["Big sharks","Small fish","Boats","Turtles"],1,"The fish grew too big to leave."),
T("What's the Hawaiian word for green sea turtle?",["Honu","Nēnē","Manō","Pueo"],0,"They often rest on the beach."),
T("Which coastal trail passes through?",["Ala Kahakai","Appalachian","Kalalau","Pacific Crest"],0,"It means trail by the sea.")],'refs':R('kaho')}
L['valr']={'story':"""Early on the morning of December 7, 1941, Japanese planes attacked the U.S. Pacific Fleet at Pearl Harbor on Oʻahu. In less than two hours, more than 2,400 Americans were killed and many ships were sunk or damaged. The next day, President Roosevelt called it "a date which will live in infamy," and the United States entered World War II.

The battleship USS Arizona exploded and sank, killing 1,177 of its crew, nearly half of all those who died that day. Most are still inside the ship. The white USS Arizona Memorial, opened in 1962, spans the sunken hull without touching it. A little oil still seeps from the wreck, and some call the drops the black tears of the Arizona.

Pearl Harbor National Memorial, named in 2019, also includes the USS Utah and USS Oklahoma memorials. Visitors take a Navy boat to the Arizona Memorial.""",
'trivia':[T("How many USS Arizona crew members died?",["117","1,177","2,403","11,777"],1,"Nearly half of the day's deaths."),
T("What do some call the oil seeping from the Arizona?",["The black tears","Sailor's oil","The ghost line","Harbor ink"],0,"It still rises from the wreck."),
T("How do visitors reach the Arizona Memorial?",["By bridge","By Navy boat","By swimming","By car"],1,"It spans the sunken hull.")],'refs':R('valr')}
L['puho']={'story':"""In old Hawaii, life was governed by kapu, sacred laws. Breaking one, even by letting your shadow fall on a chief, could mean death. But there was a way out: if a kapu-breaker could reach a puʻuhonua, a place of refuge, before being caught, a priest would absolve them and they could go home safely. Defeated warriors and people fleeing war could find safety there too.

Puʻuhonua o Hōnaunau, on the Kona coast, is one of the best preserved. A great stone wall, about 1,000 feet long and about 10 feet high, built without mortar around 1550, separates it from the royal grounds. Next to it stands Hale o Keawe, a temple that held the bones of chiefs, believed to give the place its power, or mana. Carved wooden figures called kiʻi guard it.

The kapu system was overturned in 1819. The site became a national historical park in 1961, and Hawaiian practitioners still carve kiʻi and build traditional structures here.""",
'trivia':[T("What was a puʻuhonua?",["A temple for kings","A place of refuge","A fishpond","A battlefield"],1,"Kapu-breakers could be absolved there."),
T("What is kapu?",["A canoe","Sacred law","A food","A dance"],1,"It was overturned in 1819."),
T("What are the carved wooden figures called?",["Kiʻi","Tiki only","Moai","Totem"],0,"They guard Hale o Keawe.")],'refs':R('puho')}
L['puhe']={'story':"""Kamehameha, a chief from Hawaiʻi Island, was told by a prophet that if he built a great temple to his family war god, Kūkāʻilimoku, on a hill called Puʻukoholā, he would rule all the islands. In 1790 and 1791, thousands of people, by tradition, formed a human chain as long as 20 miles, passing stones hand to hand from the valleys to build it without mortar.

When the heiau was finished in 1791, Kamehameha invited his rival and cousin, Keōua Kūahuʻula, to its dedication. As Keōua stepped ashore, he was killed, and he became the temple's first sacrifice. That left Kamehameha as sole ruler of Hawaiʻi Island. By 1810 he had united all the Hawaiian Islands into one kingdom.

The site became a national historic site in 1972. Below the heiau, in the bay, lies a submerged temple dedicated to sharks, and blacktip reef sharks still often swim there.""",
'trivia':[T("Who built Puʻukoholā Heiau?",["Kamehameha","Liliʻuokalani","Captain Cook","Keōua"],0,"A prophet foretold his rule."),
T("How were the stones moved?",["By cart","By a human chain","By canoe only","By crane"],1,"The chain stretched about 20 miles."),
T("By what year had Kamehameha united the islands?",["1791","1810","1898","1959"],1,"He became king of all Hawaii.")],'refs':R('puhe')}
