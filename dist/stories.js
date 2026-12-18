const statewide=new URLSearchParams(location.search).get("tour")!=="395";
const stories = [
  {
    "title": "Water that built a city",
    "place": "Los Angeles",
    "tag": "Engineering & history",
    "year": "1913",
    "lat": 34.0522,
    "lon": -118.2437,
    "source": "Los Angeles Department of Water and Power",
    "url": "https://www.ladwp.com/who-we-are/our-history/water-system-past-and-present",
    "short": "In 1913, the Los Angeles Aqueduct began delivering water from the Eastern Sierra to Los Angeles.",
    "text": "Before we leave Los Angeles, think back to the last time you turned on a faucet. Ever wonder how water makes it all the way here from the mountains? Today, we're following part of that journey in reverse. In nineteen thirteen, the Los Angeles Aqueduct began carrying water south from the Eastern Sierra. And the remarkable thing is, gravity did most of the work. That water helped Los Angeles grow. Up ahead, in the Owens Valley, we'll see what it meant for the people and the land it came from.",
    "qa": [
      [
        "When did the aqueduct open?",
        "The first aqueduct began delivering water to Los Angeles on November 5, 1913."
      ],
      [
        "How did the water move?",
        "The system was designed to transport water from the Eastern Sierra largely by gravity."
      ]
    ]
  },
  {
    "title": "Rocks with a story",
    "place": "Agua Dulce",
    "tag": "Indigenous heritage · film",
    "lat": 34.488,
    "lon": -118.319,
    "source": "Los Angeles County Parks",
    "url": "https://parks.lacounty.gov/vasquez-rocks-natural-area-and-nature-center/",
    "text": "As Los Angeles gives way to the foothills, the striking tilted stone of Vasquez Rocks offers a reminder that this landscape has a story far older than the freeway. The park encompasses the ancestral Tataviam village of Mapipinga. That living Indigenous heritage matters as much as the rock formations themselves. In more recent times, the distinctive silhouette of the cliffs has made the area a recognizable backdrop in movies and television. If you stop here, the interpretive center and trails offer a chance to learn about the cultural history and geology, rather than simply taking a photograph. Think of this as our first transition: from a metropolis shaped by infrastructure into a landscape shaped by people and time.",
    "short": "Vasquez Rocks in Agua Dulce is the ancestral Tataviam village of Mapipinga and a famous backdrop for film and television.",
    "qa": [
      [
        "What is the Indigenous history?",
        "Los Angeles County identifies the park as the ancestral Tataviam village of Mapipinga."
      ],
      [
        "Can we stop here?",
        "The county park has trails and an interpretive center. Check the official park page for access and hours."
      ]
    ],
    "stop": true
  },
  {
    "title": "The road of three flags",
    "place": "Mojave Desert",
    "tag": "Road history",
    "year": "1930s",
    "lat": 35.0528,
    "lon": -118.1734,
    "source": "Caltrans District 9 history",
    "url": "https://dot.ca.gov/caltrans-near-me/district-9/district-9-popular-links/district-9-100-year-anniversary",
    "short": "Highway 395 became known as the Three Flags Highway, reflecting its historical links to Mexico, the United States and Canada.",
    "text": "The desert road ahead is part of a long tradition of travel through the Eastern Sierra. Early trails became wagon roads and eventually modern highways. In the twentieth century, U.S. 395 became known as the Three Flags Highway, referring to its connections across Mexico, the United States and Canada. The route changed over the decades, but it remains a remarkable way to explore the landscapes and settlements of eastern California.",
    "qa": [
      [
        "Why was it called the Three Flags Highway?",
        "Its historic route was associated with links between Mexico, the United States and Canada."
      ],
      [
        "What came before the highway?",
        "Trails linking settlements and valleys were gradually widened into wagon roads and eventually highways."
      ]
    ],
    "source2": "San Bernardino County history",
    "url2": "https://main.sbcounty.gov/2026/08/13/san-bernardino-county-history-u-s-route-395/"
  },
  {
    "title": "A canyon written in stone",
    "place": "Red Rock Canyon State Park",
    "tag": "Geology",
    "lat": 35.365,
    "lon": -117.991,
    "source": "California State Parks · Geological Gems",
    "url": "https://www.parks.ca.gov/pages/734/files/GeoGem%20Note%2038%20Red%20Rock%20Canyon%20State%20Park.pdf",
    "text": "The colorful cliffs of Red Rock Canyon tell a story in layers. Long before anyone drove this highway, sediments and volcanic material accumulated in basins here. Later fault movement lifted those layers and exposed them to weathering. Wind and water helped sculpt the ridges, gullies and other shapes visible today. This area is a meeting point for several geological regions: the Mojave Desert, the southern Sierra Nevada, and the Basin and Range province. A fault called the Garlock runs nearby. Think about that the next time the desert seems empty. These landscapes are the visible result of immense forces, active over millions of years, and the colors are a reminder that the Earth itself is a historical record.",
    "short": "Red Rock Canyon's colorful cliffs reveal sedimentary and volcanic layers lifted by fault movement and carved by erosion.",
    "qa": [
      [
        "Why are the rocks layered?",
        "Sediment and volcanic material accumulated in basins, then fault movement uplifted the layers and erosion exposed them."
      ],
      [
        "What geological regions meet here?",
        "The area is near the southern Sierra Nevada, the Mojave Desert and the Basin and Range province."
      ]
    ],
    "stop": true
  },
  {
    "title": "The old stage and freight road",
    "place": "Indian Wells",
    "tag": "Mining routes",
    "lat": 35.663,
    "lon": -117.872,
    "source": "California Office of Historic Preservation",
    "url": "https://demo2.parks.ca.gov/ListedResources/Detail/457",
    "text": "Water determined the path of travel through the desert. At Indian Wells, a natural waterhole served travelers crossing a dry and demanding landscape. California's historic landmark record describes how parties reached this water in 1849 after days of travel and how, in the 1860s, the site was used as a stage and freight stop for traffic between Los Angeles and mining districts including Coso and Cerro Gordo. Before the modern highway, crossing this region meant linking scattered sources of water, settlements and roads. The wagons carried goods and people from place to place, creating economic ties between the remote mines and the growing cities farther south. The modern route is a successor to those older patterns of movement.",
    "short": "Indian Wells was an important desert water stop and, by the 1860s, served stage and freight traffic between Los Angeles and regional mines.",
    "qa": [
      [
        "Why did travelers stop here?",
        "The landmark record identifies a waterhole and later a stage and freight station."
      ],
      [
        "Which mines did it serve?",
        "The Coso and Cerro Gordo mining areas were connected to Los Angeles by traffic through this station."
      ]
    ],
    "stop": false
  },
  {
    "title": "When lava met a river",
    "place": "Fossil Falls",
    "tag": "Volcanic geology",
    "lat": 35.9711469,
    "lon": -117.9091144,
    "source": "Bureau of Land Management",
    "url": "https://www.blm.gov/visit/fossil-falls-campground",
    "text": "The dark rock at Fossil Falls is a striking change from the pale desert surrounding it. The Bureau of Land Management describes the site as the polished remnant of a lava flow dating back about twenty thousand years. Water shaped the stone into smooth channels and hollows. It is a dramatic contrast to the dry landscape of today. Places like this remind us that what we call the desert has not always looked the same. Over long stretches of time, climate, rivers and volcanic activity reshaped the region. A short trail leads into the volcanic landscape, where visitors can observe those surfaces at close range. Keep in mind that conditions can be remote and harsh, so check the official visitor information before visiting.",
    "short": "At Fossil Falls, a roughly 20,000-year-old lava flow was sculpted into smooth rock surfaces.",
    "qa": [
      [
        "Is Fossil Falls an active waterfall?",
        "The attraction is a volcanic rock landscape shaped by ancient water, not a dependable modern waterfall."
      ],
      [
        "How old is the lava flow?",
        "The Bureau of Land Management describes it as about 20,000 years old."
      ]
    ],
    "stop": true
  },
  {
    "title": "A lake transformed",
    "place": "Owens Lake",
    "tag": "Water history",
    "lat": 36.36,
    "lon": -117.96,
    "source": "City of Los Angeles · Conservation Element",
    "url": "https://planning.lacity.gov/odocument/28af7e21-ffdd-4f26-84e6-dfa967b2a1ee/ConservationElement.pdf#page=52",
    "text": "As we enter the southern Owens Valley, imagine a great body of water in the open basin. Owens Lake once received the river flowing through this valley. Local irrigation and drought had already affected its size, but the Los Angeles Aqueduct, completed in 1913, accelerated the loss of inflow. By the late nineteen twenties, much of the lake had become a dry bed. Exposed minerals and salt left behind by the receding water contributed to windblown dust. This story links the growth of Los Angeles to major changes in the landscape and communities of the Eastern Sierra. The aqueduct is an engineering milestone, yet its legacy is inseparable from the struggle over who controls water. Look at the basin and remember that a dry lakebed can be a landscape of human history as well as natural history.",
    "short": "Water diversion into the LA Aqueduct accelerated the drying of Owens Lake, transforming the basin and creating dust problems.",
    "qa": [
      [
        "Why did the lake dry?",
        "The city planning record describes drought and local diversion before the aqueduct, which then diverted much of the remaining river inflow."
      ],
      [
        "What environmental problem followed?",
        "Exposed salty sediment created dust that winds could carry into the air."
      ]
    ],
    "stop": false
  },
  {
    "title": "Silver from the mountains",
    "place": "Cerro Gordo · Inyo Mountains",
    "tag": "Mining & ghost towns",
    "lat": 36.432,
    "lon": -117.978,
    "source": "California Office of Historic Preservation · Cottonwood Charcoal Kilns",
    "url": "https://demo2.parks.ca.gov/ListedResources/Detail/537",
    "text": "High above the eastern side of Owens Lake lies Cerro Gordo, a mining town established in 1865 after silver was discovered in the Inyo Mountains. Its remoteness was a challenge: ores had to be moved, while fuel and other supplies had to reach the mines. Historic charcoal kilns near Cottonwood Creek help explain how the system worked. Timber was processed, charcoal was hauled to a wharf, carried across Owens Lake by steamboat, and then taken by wagon to the Cerro Gordo mine. The mining town connected this otherwise remote mountain landscape to southern California's wider economy. Cerro Gordo is a separate detour, not on the main highway. Its ongoing preservation makes it an intriguing destination, but visitors should verify access and road conditions directly before attempting the mountain journey.",
    "short": "Cerro Gordo, founded in 1865, was linked to a network of charcoal kilns, steamboat transport and wagon roads across Owens Lake.",
    "qa": [
      [
        "What was mined at Cerro Gordo?",
        "The town's preservation organization describes discoveries of silver, lead and zinc. The Cottonwood landmark documents fuel transport to the mine."
      ],
      [
        "Can I visit the ghost town?",
        "It is a separate mountain detour. Consult the site's current visitor information and confirm access and safe road conditions before going: cerrogordomines.com."
      ]
    ],
    "stop": true,
    "source2": "Cerro Gordo preservation project",
    "url2": "https://cerrogordomines.com/pages/about"
  },
  {
    "title": "A landscape made for the movies",
    "place": "Lone Pine · Alabama Hills",
    "tag": "Geology & film",
    "year": "Ancient geology",
    "lat": 36.6061,
    "lon": -118.0629,
    "source": "Bureau of Land Management",
    "url": "https://www.blm.gov/documents/california/public-room/brochure/alabama-hills-recreation-area-map-and-guide",
    "short": "The Alabama Hills pair rounded rock formations with the jagged Sierra Nevada skyline and have become a well-known filming landscape.",
    "text": "Look toward the Sierra Nevada west of Lone Pine. The Alabama Hills are distinct for their weathered rounded rock formations, contrasted with the sharp mountain peaks rising behind them. These landscapes share a geologic history, and the hills have long attracted filmmakers. Today, visitors can explore film locations and natural rock arches. If you are a passenger, or when safely parked, consider looking at the Bureau of Land Management's recreation guide.",
    "qa": [
      [
        "What are the Alabama Hills known for?",
        "Their rounded rock formations, dramatic mountain backdrop, natural arches and filming locations."
      ],
      [
        "Can I visit them?",
        "The Bureau of Land Management provides visitor information and a recreation area guide. Check conditions before visiting."
      ]
    ]
  },
  {
    "title": "Remembering Manzanar",
    "place": "Manzanar National Historic Site",
    "tag": "American history",
    "year": "1942–1945",
    "lat": 36.7284,
    "lon": -118.1478,
    "source": "National Park Service",
    "url": "https://www.nps.gov/articles/000/home-yamada-basket.htm",
    "short": "During World War II, the U.S. government forcibly confined over 10,000 Japanese Americans at Manzanar.",
    "text": "The landscape near Manzanar holds a painful chapter of American history. During World War Two, the United States government forcibly removed Japanese Americans from their homes and incarcerated more than ten thousand people at Manzanar between 1942 and 1945. Families tried to preserve community and daily life amid confinement and loss. Today the national historic site preserves that history. It is a place for reflection, remembrance and learning.",
    "qa": [
      [
        "What happened at Manzanar?",
        "The U.S. government forcibly removed and confined Japanese Americans there during World War II."
      ],
      [
        "Why is the site preserved?",
        "It records the history of forced incarceration and helps visitors reflect on civil rights, community and the experiences of those who lived there."
      ]
    ]
  },
  {
    "title": "Orchards that survived",
    "place": "Manzanar",
    "tag": "Community & continuity",
    "lat": 36.75,
    "lon": -118.15,
    "source": "National Park Service · The Orchards at Manzanar",
    "url": "https://www.nps.gov/articles/000/manzanar-orchards-continuity-care-community.htm",
    "text": "Manzanar means apple orchard, and the agricultural story here predates the wartime incarceration site. Indigenous Paiute communities had long managed water in the valley. In the early twentieth century, an agricultural settlement planted orchards, and the fruit trees thrived under irrigation. Many residents relocated when Los Angeles acquired land and water rights, but some trees remained. During World War Two, incarcerated Japanese Americans cared for these orchards, harvesting fruit to provide food inside the camp. After the war the site was abandoned for decades, yet some of the trees survived. The National Park Service now works to preserve this landscape. Those trees connect many distinct periods of history: Indigenous land stewardship, agricultural settlement, the injustice of imprisonment, and the effort to remember what happened.",
    "short": "Manzanar's historic orchards connect Paiute irrigation, early farming, Japanese American incarceration and preservation today.",
    "qa": [
      [
        "What does Manzanar mean?",
        "Its name derives from the Spanish word for an apple orchard."
      ],
      [
        "Who cared for the trees during the war?",
        "Incarcerated Japanese American horticulturalists and crews tended and harvested the orchards."
      ]
    ],
    "stop": false
  },
  {
    "title": "Listening to the universe",
    "place": "Big Pine · Owens Valley",
    "tag": "Science & technology",
    "lat": 37.164,
    "lon": -118.289,
    "source": "California Institute of Technology · OVRO history",
    "url": "https://www.ovro.caltech.edu/history",
    "text": "The Owens Valley is not only associated with mining, water and agriculture. Near Big Pine, the California Institute of Technology developed an observatory to study the universe through radio waves. A prototype radio telescope was brought to the valley in 1958. Later instruments combined signals from multiple antennas to study astronomical sources with greater precision. Unlike a conventional optical telescope, radio astronomy listens to wavelengths that human eyes cannot see. The quiet landscape forms a dramatic setting for scientific work investigating stars, galaxies and the formation of planetary systems. The observatory is a private research facility, so this is a story about the region rather than an invitation to enter the site. It's a striking reminder that the Eastern Sierra's history continues into modern science.",
    "short": "Caltech's Owens Valley Radio Observatory began work in the late 1950s, using radio telescopes to investigate the universe.",
    "qa": [
      [
        "What does a radio telescope observe?",
        "It detects radio-frequency signals from astronomical sources that human eyes cannot see."
      ],
      [
        "Is the observatory public?",
        "Caltech describes it as a private research facility; consult its official website for any public opportunities."
      ]
    ],
    "stop": false
  },
  {
    "title": "The valley before the highway",
    "place": "Bishop · Owens Valley",
    "tag": "Indigenous history",
    "year": "Thousands of years",
    "lat": 37.3635,
    "lon": -118.3951,
    "source": "National Park Service — Owens Valley Paiute",
    "url": "https://www.nps.gov/manz/learn/historyculture/owens-valley-paiute.htm",
    "short": "The Owens Valley Paiute developed irrigation systems and lived along waterways long before settler agriculture and modern highways.",
    "text": "As we approach Bishop, consider the history that predates the highway by thousands of years. The Owens Valley Paiute used the valley's waterways, developed irrigation to support native plant foods, hunted, gathered and traded with other communities. In the nineteenth century, colonization and conflict brought forced displacement. Many Paiute returned to the valley. The region's Indigenous history is not simply a story of the past; it is part of the living cultural heritage of this landscape.",
    "qa": [
      [
        "How did the Paiute use water?",
        "They created irrigation systems to support native plants and lived in communities along waterways."
      ],
      [
        "Did the Paiute return after removal?",
        "The National Park Service describes how many Paiute returned to the Owens Valley following forced removal in the nineteenth century."
      ]
    ]
  },
  {
    "title": "The last train to Laws",
    "place": "Bishop · Optional museum stop",
    "tag": "Railroad heritage",
    "lat": 37.4005,
    "lon": -118.346,
    "source": "Laws Railroad Museum and Historical Site",
    "url": "https://lawsmuseum.org/welcome-museum",
    "text": "Our journey ends near Bishop, but a few miles northeast of town you can discover the old railroad community of Laws. The Carson and Colorado narrow gauge railway connected settlements in Nevada and the Owens Valley, with the first train reaching the depot in 1883. The railroad carried passengers and freight, supporting ranching, mining and distant communities. By 1960 the last train had arrived. Instead of losing everything, local residents worked to preserve the station, railroad equipment and other pieces of valley history. The museum opened in 1966. It offers a way to understand how travel and commerce worked before highways carried most goods and people. This is an optional stop beyond the destination rather than a requirement to finish the road trip.",
    "short": "The old Laws depot received its first train in 1883. Today a museum preserves the area's railroad history.",
    "qa": [
      [
        "When did the railroad arrive at Laws?",
        "The museum records the first train arriving in April 1883."
      ],
      [
        "Where can I see the historic train?",
        "The Laws Railroad Museum is northeast of Bishop. Check the museum website for visit information."
      ]
    ],
    "stop": true
  }
];
