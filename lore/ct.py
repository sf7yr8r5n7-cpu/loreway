N="https://www.nps.gov/"
def T(q,o,a,w): return [q,o,a,w]
def R(code,extra=()): return [["NPS · "+code.upper()+" home",N+code+"/index.htm"],["NPS · History & culture",N+code+"/learn/historyculture/index.htm"],*extra]
L={}
L['appa']={'story':"""In 1921, a forester and planner named Benton MacKaye proposed a long footpath along the Appalachian Mountains, a place where city people could escape into the woods. Volunteers took up the idea, led by Myron Avery, and the trail was finished in 1937. It runs about 2,200 miles through 14 states, from Springer Mountain in Georgia to Katahdin in Maine.

In 1948, Earl Shaffer, a World War II veteran, became the first person to report hiking the whole trail in one season, saying he wanted to walk the war out of his system. In 1955, Emma Gatewood, a 67-year-old grandmother known as Grandma Gatewood, became the first woman to hike it alone, in canvas sneakers with a homemade sack over her shoulder.

In 1968 the Appalachian Trail became one of the country's first national scenic trails. It's still kept up largely by volunteers. Each year thousands try to hike the whole thing; only about one in four finish.""",
'trivia':[T("Who first proposed the Appalachian Trail in 1921?",["Benton MacKaye","John Muir","Myron Avery","Earl Shaffer"],0,"He imagined it as a retreat from the cities."),
T("Where does the trail end in the north?",["Mount Washington","Katahdin","Mount Mansfield","Bear Mountain"],1,"Its southern end is Springer Mountain, Georgia."),
T("Who was the first woman to hike it alone?",["Emma Gatewood","Annie Oakley","Amelia Earhart","Rachel Carson"],0,"She did it at 67 in 1955.")],'refs':R('appa')}
L['colt']={'story':"""Samuel Colt didn't invent the revolver, but he made it famous. He patented his design in 1836, and in the 1850s he built a huge factory, the Colt Armory, on the Connecticut River in Hartford, along with a village for his workers called Coltsville. On top of the armory he put a blue, star-spangled onion dome crowned by a rearing colt, still a Hartford landmark.

Colt's factory was a leader in using machines to make interchangeable parts, so pieces from one gun would fit another. That system of manufacturing spread to sewing machines, bicycles and typewriters, and helped make Hartford an industrial powerhouse.

Colt died in 1862, and his widow, Elizabeth Colt, ran the company for decades, becoming one of the most powerful businesswomen of her day. Coltsville became a national historical park, authorized in 2014.""",
'trivia':[T("What sits on top of the Colt Armory?",["A gold eagle","A blue onion dome with a colt","A clock tower","A flag"],1,"It's a Hartford landmark."),
T("What manufacturing method did Colt help spread?",["Hand forging","Interchangeable parts","3D printing","Steam hammers only"],1,"Parts from one gun fit another."),
T("Who ran the company after Samuel Colt died?",["His brother","Elizabeth Colt","A board of bankers","Eli Whitney"],1,"She led it for decades.")],'refs':R('colt')}
L['wefa']={'story':"""In 1882, the painter J. Alden Weir got a farm in Branchville, Connecticut, by trading a painting plus $10 for it. He spent summers here for nearly 40 years, painting the fields, stone walls and woods, and it became a gathering place for American Impressionists. Childe Hassam, John Twachtman and Albert Pinkham Ryder all came to paint.

Later the farm belonged to sculptor Mahonri Young, who married Weir's daughter, and then to painters Doris and Sperry Andrews, who worked to keep it from being developed.

Weir Farm is the only national park dedicated to American painting. It became a national historic site in 1990. Visitors can tour Weir's studio and are encouraged to paint on the grounds themselves, and the park even lends out art supplies.""",
'trivia':[T("How did Weir get the farm?",["Inherited it","Traded a painting and $10","Won it in a bet","Bought it for $10,000"],1,"It was 1882."),
T("What art movement is Weir Farm tied to?",["Cubism","American Impressionism","Pop Art","Surrealism"],1,"Many Impressionists painted here."),
T("What can visitors borrow at Weir Farm?",["Fishing rods","Art supplies","Bikes","Telescopes"],1,"Visitors are invited to paint.")],'refs':R('wefa')}
