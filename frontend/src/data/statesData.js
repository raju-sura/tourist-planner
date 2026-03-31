// 19 Indian States — 59 Famous Places with manually managed images, detailed info, and non-zero fees.
import {
  TirupatiImage, VisakhapatnamImage, ArakuValleyImage,
  HyderabadImage, WarangalImage, RamojiFilmCityImage, CharminarImage, GolcondaFortImage,
  BangaloreImage, MysoreImage, CoorgImage,
  OotyImage, MaduraiImage, RameshwaramImage,
  MumbaiImage, LonavalaImage, MahabaleshwarImage,
  AgraImage, VaranasiImage, AyodhyaImage,
  ShimlaImage, ManaliImage, DharamshalaImage,
  RishikeshImage, HaridwarImage, NainitalImage,
  KolkataImage, DarjeelingImage, SundarbansImage,
  AmritsarImage, WagahBorderImage, ChandigarhImage,
  RannOfKutchImage, DwarkaImage, GirNationalParkImage,
  KhajurahoImage, PachmarhiImage,
  PuriImage, BhubaneswarImage, KonarkImage,
  MunnarImage, AlleppeyImage, KochiImage,
  BagaBeachImage, CalanguteBeachImage, PanajiImage,
  JaipurImage, UdaipurImage, JaisalmerImage,
  KazirangaImage, MajuliIslandImage, KamakhyaTempleImage,
  SrinagarImage, GulmargImage, PahalgamImage,
  ShillongImage, CherrapunjiImage, DawkiImage
} from './images';


export const INDIAN_STATES = [
  {
    name: "Andhra Pradesh",
    emoji: "🏛️",
    description: "Land of ancient temples, Deccan plateau and scenic coastlines.",
    places: [
      {
        name: "Tirupati",
        description: "Major pilgrimage centre, home to the sacred Venkateswara Temple on Tirumala hills.",
        longDescription: "Tirupati is world-famous for the Sri Venkateswara Temple, often referred to as the 'Vatican of the East'. It is one of the richest and most visited religious sites globally, situated atop the Tirumala hills. The temple's architecture follows the Dravidian style, and the deity is believed to be a 'Swayambhu' (self-manifested). Millions of devotees visit every year to seek the blessings of Lord Venkateswara.",
        entryFee: 300,
        image: TirupatiImage
      },
      {
        name: "Visakhapatnam",
        description: "Port city renowned for stretching beaches, submarine museum and lush Araku hills.",
        longDescription: "Visakhapatnam, also known as Vizag, is the largest city in Andhra Pradesh. It is a major port and serves as the headquarters of the Eastern Naval Command. Tourists love the RK Beach and the unique Kursura Submarine Museum, which is actually a decommissioned submarine on the beach. The city is surrounded by hills and offers spectacular views of the Bay of Bengal.",
        entryFee: 1500,
        image: VisakhapatnamImage
      },
      {
        name: "Araku Valley",
        description: "A lush hill station covered in coffee estates, waterfalls and tribal culture.",
        longDescription: "Araku Valley is a hidden gem in the Eastern Ghats. It's famous for its coffee plantations, aromatic peppers, and pleasant climate. The Borra Caves nearby are one of the largest cave systems in India, featuring stunning limestone structures. The tribal museum offers a glimpse into the lifestyle and traditions of the local indigenous communities.",
        entryFee: 2000,
        image: ArakuValleyImage
      },
    ]
  },
  {
    name: "Telangana",
    emoji: "🌆",
    description: "Heart of the Deccan plateau, blending ancient history with modern tech.",
    places: [
      {
        name: "Hyderabad",
        description: "City of Nawabs — Charminar, Golconda Fort, biryani and pearls await.",
        longDescription: "Hyderabad is a city where history meets high-tech. The iconic Charminar stands as a testament to the city's rich Qutb Shahi era. Visitors can explore the massive Golconda Fort, known for its incredible acoustics and diamond trade history. The Salar Jung Museum houses one of the largest private collections of art and antiques in the world. And don't forget to try the legendary Hyderabadi Biryani!",
        entryFee: 500,
        image: HyderabadImage
      },
      {
        name: "Warangal",
        description: "Famous for the ancient Warangal Fort and stunning Thousand Pillar Temple.",
        longDescription: "Warangal was once the capital of the Kakatiya dynasty. The Thousand Pillar Temple is a grand structure featuring detailed stone carvings. The Warangal Fort, with its massive stone gateways called 'Keerthi Thoranams', showcases the architectural brilliance of the 13th century. Nearby, the Bhadrakali Temple on a hilltop provides a peaceful retreat with scenic views of the surrounding lake.",
        entryFee: 400,
        image: WarangalImage
      },
      {
        name: "Ramoji Film City",
        description: "Largest integrated film city in the world — entertainment, sets and studios.",
        longDescription: "Ramoji Film City is a Guinness World Record holder as the largest film studio complex in the world. Spread over 1600 acres, it offers themed sets, lush gardens, amusement parks, and live shows. It's a favorite destination for both movie buffs and families, providing a behind-the-scenes look at the magic of Indian cinema.",
        entryFee: 1250,
        image: RamojiFilmCityImage
      },
      {
        name: "Charminar",
        description: "The iconic 16th-century mosque with four grand arches, the pulse of Hyderabad's Old City.",
        longDescription: "Built in 1591 by Muhammad Quli Qutb Shah, Charminar is the global icon of Hyderabad. The structure was built to commemorate the end of a plague. It stands at the intersection of historical trade routes and is surrounded by the bustling Laad Bazaar, famous for pearls and bangles. Its four minarets offer a vantage point over the heritage heart of the city.",
        entryFee: 50,
        image: CharminarImage
      },
      {
        name: "Golconda Fort",
        description: "A majestic medieval diamond capital with incredible acoustics and high-walled citadels.",
        longDescription: "Golconda Fort was once the capital of the Qutb Shahi dynasty and the center of the world's diamond trade. It is famous for its ingenious acoustics — a handclap at the entrance can be heard at the 'Bala Hissar', the highest point. The evening sound and light show narrates the epic history of the fort's rise and fall.",
        entryFee: 700,
        image: GolcondaFortImage
      },
    ]
  },
  {
    name: "Karnataka",
    emoji: "🏰",
    description: "A diverse state with high-tech hubs, ancient ruins and misty hill stations.",
    places: [
      {
        name: "Bangalore",
        description: "The Silicon Valley of India — vibrant parks, technology and nightlife.",
        longDescription: "Bangalore (Bengaluru) is known for its pleasant weather and green spaces. Lalbagh Botanical Garden and Cubbon Park are the lungs of the city. The Bangalore Palace, inspired by Windsor Castle, is a stunning example of Tudor-style architecture. Today, it is a bustling IT hub with a cosmopolitan culture and a legendary pub scene.",
        entryFee: 2500,
        image: BangaloreImage
      },
      {
        name: "Mysore",
        description: "City of palaces — the grand Mysore Palace lit up during Dasara is unforgettable.",
        longDescription: "Mysore (Mysuru) is the cultural capital of Karnataka. The magnificent Mysore Palace, residence of the Wadiyar dynasty, is one of the most visited monuments in India. The city is also famous for its silk sarees, sandalwood products, and the grand 10-day Dasara festival. A trip to the Chamundi Hills offers a panoramic view of the entire city.",
        entryFee: 3000,
        image: MysoreImage
      },
      {
        name: "Coorg",
        description: "The Scotland of India — sprawling coffee plantations and misty Himalayan peaks.",
        longDescription: "Coorg (Kodagu) is a hill station paradise known for its sprawling coffee estates and spice gardens. The Abbey Falls and Iruppu Falls are spectacular, especially during the monsoon. Talakaveri, the source of the Kaveri River, is a sacred pilgrimage site. Coorg also offers great trekking trails and an opportunity to experience the unique Kodava culture.",
        entryFee: 1000,
        image: CoorgImage
      },
    ]
  },
  {
    name: "Tamil Nadu",
    emoji: "🛕",
    description: "Home to Dravidian-style Hindu temples, silk sarees and pristine coastline.",
    places: [
      {
        name: "Ooty",
        description: "A picturesque resort town in the Nilgiris — toy trains, tea and mist.",
        longDescription: "Ooty (Udhagamandalam) is the 'Queen of Hill Stations'. The Nilgiri Mountain Railway, a UNESCO World Heritage site, provides a scenic ride through the mountains. Highlights include the lush Ooty Botanical Garden, the scenic Pykara Lake, and tea factories where you can see how the world-famous Nilgiri tea is processed.",
        entryFee: 4000,
        image: OotyImage
      },
      {
        name: "Madurai",
        description: "Ancient city centred around the breathtaking Meenakshi Amman Temple.",
        longDescription: "Madurai is one of the continuously inhabited cities in the world. The Meenakshi Amman Temple is a masterpiece of Dravidian architecture with its colorful gopurams (gateway towers). The temple complex is a city in itself, filled with shrines, sculptures, and a sacred pond. Madurai is also known for its vibrant flower market and delicious temple-style food.",
        entryFee: 400,
        image: MaduraiImage
      },
      {
        name: "Rameshwaram",
        description: "Holy island connected by the iconic Pamban Bridge — Ramanathaswamy Temple.",
        longDescription: "Rameshwaram is a significant pilgrimage site for Hindus. The Ramanathaswamy Temple is famous for its long corridors and sculpted pillars. Crossing the Pamban Bridge, India's first sea bridge, is an experience in itself. Dhanushkodi, at the tip of the island, is a ghost town that offers a unique at-the-edge-of-the-world feeling with the Bay of Bengal meeting the Indian Ocean.",
        entryFee: 350,
        image: RameshwaramImage
      },
    ]
  },
  {
    name: "Maharashtra",
    emoji: "🌊",
    description: "Vibrant state spanning Bollywood, sea cliffs and ancient cave temples.",
    places: [
      {
        name: "Mumbai",
        description: "The City of Dreams — Gateway of India, Marine Drive and Bollywood culture.",
        longDescription: "Mumbai is a sprawling metropolis and the financial capital of India. The Gateway of India, overlooking the Arabian Sea, is its most iconic landmark. Visitors can take a stroll along Marine Drive (the Queen's Necklace), explore the historic Chhatrapati Shivaji Terminus, or take a ferry to the Elephanta Caves. Mumbai is also the heart of the Indian film industry, Bollywood.",
        entryFee: 5000,
        image: MumbaiImage
      },
      {
        name: "Lonavala",
        description: "A popular hill station near Mumbai with scenic waterfalls and ancient forts.",
        longDescription: "Lonavala is a favorite getaway for Mumbaikars, especially during the monsoon season. It's famous for its 'Chikki' (a sweet snack) and scenic spots like Tiger's Leap and Bhushi Dam. The Carla and Bhaja Caves are ancient Buddhist rock-cut shrines nearby. Lohagad and Visapur Forts offer great trekking opportunities with sweeping views of the Sahyadri mountains.",
        entryFee: 4000,
        image: LonavalaImage
      },
      {
        name: "Mahabaleshwar",
        description: "A lush hill station famous for strawberries, lakes and stunning viewpoints.",
        longDescription: "Mahabaleshwar was once the summer capital of the Bombay Presidency. It's famous for its strawberry farms, where you can pick fresh berries and enjoy strawberry with cream. The Venna Lake offers boat rides, while points like Arthur's Seat and Wilson Point provide majestic views of the Krishna River valley and the surrounding forest.",
        entryFee: 3000,
        image: MahabaleshwarImage
      },
    ]
  },
  {
    name: "Uttar Pradesh",
    emoji: "🕌",
    description: "Heartland of India — birthplace of civilisations, epics and devotion.",
    places: [
      {
        name: "Agra",
        description: "Home to the Taj Mahal — the greatest monument of love, a UNESCO site.",
        longDescription: "Agra is globally famous as the home of the Taj Mahal, the white marble mausoleum built by Shah Jahan in memory of his beloved wife Mumtaz Mahal. The Agra Fort, another UNESCO site, is a massive red sandstone fortress with beautiful palaces inside. Fatehpur Sikri, the short-lived Mughal capital nearby, is a masterclass in Mughal architecture.",
        entryFee: 2500,
        image: AgraImage
      },
      {
        name: "Varanasi",
        description: "One of the world's oldest living cities — the spiritual capital of Hinduism.",
        longDescription: "Varanasi (Kashi) is a city as old as time itself. Situated on the banks of the sacred Ganges, it is a center of spirituality and learning. The evening Ganga Aarti at Dashashwamedh Ghat is a mesmerizing spectacle of light and devotion. Exploring the narrow labyrinthine lanes and visiting the Kashi Vishwanath Temple provides a deep insight into Indian culture and traditions.",
        entryFee: 5000,
        image: VaranasiImage
      },
      {
        name: "Ayodhya",
        description: "Sacred birthplace of Lord Ram, now home to the magnificent new Ram Mandir.",
        longDescription: "Ayodhya is one of the seven most sacred cities in Hinduism. It is the birthplace of Lord Rama and the setting of the epic Ramayana. The newly inaugurated Ram Janmabhoomi Mandir is a grand architectural feat. Visitors can also explore the Hanuman Garhi temple and take a peaceful walk along the banks of the Sarayu River.",
        entryFee: 3000,
        image: AyodhyaImage
      },
    ]
  },
  {
    name: "Himachal Pradesh",
    emoji: "🏔️",
    description: "Northern Himalayan state known for snow peaks, temples and apple orchards.",
    places: [
      {
        name: "Shimla",
        description: "Former summer capital of British India — Mall Road, Kali Bari and snowy peaks.",
        longDescription: "Shimla is a classic Himalayan hill station. The Mall Road, Ridge, and Jakhu Temple are popular landmarks. The Viceregal Lodge (Indian Institute of Advanced Study) showcases colonial-era architecture. Shimla serves as a gateway to exploring the higher reaches of the Himalayas and offers opportunities for ice skating and skiing in the winter.",
        entryFee: 7000,
        image: ShimlaImage
      },
      {
        name: "Manali",
        description: "High-altitude Himalayan resort — trekking to Rohtang Pass and rafting in Beas.",
        longDescription: "Manali is a paradise for adventurers and nature lovers. Situated in the Kullu Valley, it's the starting point for the scenic Leh-Manali Highway. Solang Valley and Rohtang Pass offer snow activities year-round. The Hadimba Devi Temple, set amidst a cedar forest, is a peaceful and unique wooden temple.",
        entryFee: 15000,
        image: ManaliImage
      },
      {
        name: "Dharamshala",
        description: "Home to the Dalai Lama — a thriving Buddhist monastery culture and Himalayan trails.",
        longDescription: "Dharamshala, particularly the suburb of McLeod Ganj, is the residence of His Holiness the Dalai Lama. It is a major center for Buddhist studies and Tibetan culture. The Tsuglagkhang Complex houses a beautiful monastery and a museum. Dharamshala is also the base for treks to the breathtaking Triund Hill.",
        entryFee: 3000,
        image: DharamshalaImage
      },
    ]
  },
  {
    name: "Uttarakhand",
    emoji: "🙏",
    description: "Devbhoomi — Land of the Gods, with holy rivers and Himalayan pilgrimages.",
    places: [
      {
        name: "Rishikesh",
        description: "Yoga Capital of the World — adventure sports, ashrams and the peaceful Ganga.",
        longDescription: "Rishikesh is where the Ganges descends from the Himalayas. It's famous for as the 'Yoga Capital of the World' with numerous ashrams offering meditation and yoga retreats. For thrill-seekers, it offers world-class river rafting and bungee jumping. The iconic Laxman Jhula and the Parmarth Niketan Ganga Aarti are must-experiences.",
        entryFee: 3000,
        image: RishikeshImage
      },
      {
        name: "Haridwar",
        description: "Gateway to the Gods — Har Ki Pauri Ghat and the mesmerising Ganga Aarti.",
        longDescription: "Haridwar is one of the seven holiest places for Hindus. It's the point where the Ganges leaves the mountains and enters the plains. Har Ki Pauri is the most sacred ghat, where thousands gather every evening for the beautiful Ganga Aarti ceremony. It is also one of the four venues for the massive Kumbh Mela festival.",
        entryFee: 4500,
        image: HaridwarImage
      },
      {
        name: "Nainital",
        description: "Charming hill station built around the sparkling Naini Lake in the Kumaon.",
        longDescription: "Nainital is a popular resort town in the Kumaon region. The pear-shaped Naini Lake is the center of attraction, offering boat rides and a scenic promenade. A hike or cable car ride to Naina Peak or Snow View Point provides spectacular views of the Himalayas. The Naina Devi Temple and the high-altitude zoo are other major attractions.",
        entryFee: 5000,
        image: NainitalImage
      },
    ]
  },
  {
    name: "West Bengal",
    emoji: "🎭",
    description: "Eastern state between the Himalayas and Bay of Bengal, known for arts.",
    places: [
      {
        name: "Kolkata",
        description: "India's cultural capital — Victoria Memorial, Howrah Bridge and Durga Puja.",
        longDescription: "Kolkata, the 'City of Joy', is the cultural intellectual hub of India. The Victoria Memorial is a grand marble building standing as a relic of the British Raj. The Howrah Bridge is an engineering marvel and a symbol of the city. Kolkata is famous for its sweets (especially Roshogolla), its iconic yellow taxis, and the grandest celebration of Durga Puja.",
        entryFee: 5000,
        image: KolkataImage
      },
      {
        name: "Darjeeling",
        description: "Toy train rides and panoramic views of Mount Kanchenjunga over tea gardens.",
        longDescription: "Darjeeling is famous for its world-class tea and the Darjeeling Himalayan Railway (Toy Train), a UNESCO site. Watching the sunrise over Mount Kanchenjunga from Tiger Hill is a bucket-list experience. The town is filled with colonial charm, beautiful tea gardens, and the Padmaja Naidu Himalayan Zoological Park, known for its red pandas.",
        entryFee: 6000,
        image: DarjeelingImage
      },
      {
        name: "Sundarbans",
        description: "Largest mangrove delta in the world — home to the majestic Royal Bengal Tiger.",
        longDescription: "The Sundarbans is a UNESCO site and the largest mangrove forest in the world. It is the natural habitat of the elusive Royal Bengal Tiger. Exploring the delta by boat through dense mangrove thickets and narrow channels is a thrilling experience. It's also home to crocodiles, spotted deer, and numerous bird species.",
        entryFee: 2000,
        image: SundarbansImage
      },
    ]
  },
  {
    name: "Punjab",
    emoji: "🌾",
    description: "The Land of Five Rivers — Sikh heritage, bhangra and abundant harvests.",
    places: [
      {
        name: "Amritsar",
        description: "Home to the Golden Temple — the most sacred Sikh shrine reflecting in a holy sarovar.",
        longDescription: "Amritsar is the spiritual heart of Sikhism. The Harmandir Sahib (Golden Temple), with its gold-plated dome and the surrounding sacred pool, is a place of incredible peace and equality. The community kitchen (Langar) serves free meals to thousands every day. History buffs can visit Jallianwala Bagh to learn about a pivotal moment in India's independence struggle.",
        entryFee: 5000,
        image: AmritsarImage
      },
      {
        name: "Wagah Border",
        description: "The electric flag-lowering ceremony at sunset on the India-Pakistan border.",
        longDescription: "Wagah Border is the only road border crossing between India and Pakistan. Every evening, the Beating Retreat ceremony takes place, featuring high-step dancing and flag-lowering by guards from both nations. The atmosphere is electric with patriotic ferver, making it a unique and powerful experience.",
        entryFee: 3000,
        image: WagahBorderImage
      },
      {
        name: "Chandigarh",
        description: "A planned city designed by Le Corbusier — Rock Garden, Rose Garden and clean boulevards.",
        longDescription: "Chandigarh is a modern, planned city known for its architecture and urban design. The Rock Garden, created by Nek Chand using recycled materials, is a fascinating sculptural park. The Rose Garden is one of the largest in Asia. Sukhna Lake is a popular spot for boating and evening walks, surrounded by lush green parks.",
        entryFee: 4000,
        image: ChandigarhImage
      },
    ]
  },
  {
    name: "Gujarat",
    emoji: "🦁",
    description: "The Land of Gandhi — a diverse state of deserts, lions and heritage.",
    places: [
      {
        name: "Rann of Kutch",
        description: "The world's largest white salt desert transforms into a moonlit wonder at night.",
        longDescription: "The Great Rann of Kutch is a massive salt marsh in the Thar Desert. During the Rann Utsav festival (November to February), it becomes a cultural hub with folk music, traditional crafts, and tent cities. Watching the white desert glow under the full moon is a magical experience that attracts visitors from all over the world.",
        entryFee: 1000,
        image: RannOfKutchImage
      },
      {
        name: "Dwarka",
        description: "One of the four Hindu sacred Dhams on the western tip of the Arabian Sea.",
        longDescription: "Dwarka is an ancient city and one of the 'Char Dham' pilgrimage sites. The Dwarkadhish Temple, dedicated to Lord Krishna, is a grand structure with religious and historical significance. The city is rich in legends and mythology, once serving as the kingdom of Lord Krishna. A boat ride to Bet Dwarka is another experience to cherish.",
        entryFee: 3000,
        image: DwarkaImage
      },
      {
        name: "Gir National Park",
        description: "The last natural habitat of the Asiatic Lion — thrilling jungle safaris.",
        longDescription: "Gir National Park is the only place in the world where you can see Asiatic Lions in the wild. Spread over 1,412 sq km, it's a diverse forest ecosystem that also houses leopards, antelopes, and hundreds of bird species. The safari experience offers a rare opportunity to connect with wilderness and witness conservation success.",
        entryFee: 900,
        image: GirNationalParkImage
      },
    ]
  },
  {
    name: "Madhya Pradesh",
    emoji: "🐯",
    description: "Heart of India — rich in temples, tigers and tribal heritage.",
    places: [
      {
        name: "Khajuraho",
        description: "UNESCO World Heritage — medieval temples adorned with exquisite erotic sculptures.",
        longDescription: "The temples of Khajuraho are world-renowned for their stunning rock-cut sculptures. Built between 950 and 1050 CE by the Chandela dynasty, these temples celebrate life, love, and spirituality. The intricate carvings of musicians, dancers, animals, and mythological figures are a testament to the artistic heights of ancient India.",
        entryFee: 4000,
        image: KhajurahoImage
      },
      {
        name: "Pachmarhi",
        description: "MP's only hill station — ancient Pandava caves, waterfalls and dense Satpura forests.",
        longDescription: "Pachmarhi, the 'Queen of Satpura', is a serene hill station at 1,100 meters. Key attractions include the five ancient rock-cut Pandava Caves, numerous waterfalls like Bee Falls and Duchess Falls, and the high point of Dhoopgarh, which offers spectacular sunset views over the Satpura range.",
        entryFee: 1000,
        image: PachmarhiImage
      },
    ]
  },
  {
    name: "Odisha",
    emoji: "☀️",
    description: "Land of ancient temples, tribal art and pristine coastlines.",
    places: [
      {
        name: "Puri",
        description: "Holy city on the Bay of Bengal with the Jagannath Temple and Puri Beach.",
        longDescription: "Puri is one of the four most sacred Hindu kshetras. The Jagannath Temple, famous for its annual Rath Yatra festival, is the heart of the city. The beach is a popular spot with pilgrims and tourists alike. Nearby, the artisanal village of Raghurajpur is famous for its Pattachitra paintings.",
        entryFee: 7000,
        image: PuriImage
      },
      {
        name: "Bhubaneswar",
        description: "The Temple City of India with over 400 ancient Hindu temples.",
        longDescription: "Bhubaneswar, the capital of Odisha, is an ancient city mentioned in historical texts as a major center for Shaivism. Landmarks include the massive Lingaraj Temple and the rock-cut Khandagiri and Udayagiri Caves. The city perfectly blends ancient heritage with a growing modern urban culture.",
        entryFee: 3000,
        image: BhubaneswarImage
      },
      {
        name: "Konark",
        description: "The magnificent Sun Temple — a colossal stone chariot, UNESCO World Heritage.",
        longDescription: "The Konark Sun Temple is a 13th-century masterpiece of Kalinga architecture. Built in the shape of a massive chariot with twelve pairs of wheels, it is dedicated to the Sun God. The temple's intricate stone carvings of dancers, musicians, and animals are exceptionally detailed and expressive.",
        entryFee: 4000,
        image: KonarkImage
      },
    ]
  },
  {
    name: "Kerala",
    emoji: "🌴",
    description: "God's Own Country — tropical backwaters, Ayurveda and palm-fringed beaches.",
    places: [
      {
        name: "Munnar",
        description: "Expansive tea plantations, misty peaks and the beautiful Eravikulam National Park.",
        longDescription: "Munnar is a breathtaking hill station in the Western Ghats. At an altitude of 1,600 meters, the town is surrounded by rolling hills blanketed in bright green tea estates. Eravikulam National Park nearby is home to the endangered Nilgiri Tahr. The Anamudi peak, South India's highest peak, is also accessible from here.",
        entryFee: 1500,
        image: MunnarImage
      },
      {
        name: "Alleppey",
        description: "The Venice of the East — rustic houseboat cruises through serene Kerala backwaters.",
        longDescription: "Alleppey (Alappuzha) is celebrated for its intricate network of backwater canals, lakes, and lagoons. A houseboat cruise through the backwaters, watching rice paddies, coconut groves, and village life drift by, is quintessentially Kerala. The annual Nehru Trophy Boat Race on Punnamada Lake is one of the biggest sporting events in Kerala.",
        entryFee: 2500,
        image: AlleppeyImage
      },
      {
        name: "Kochi",
        description: "A vibrant coastal city with colonial architecture and iconic Chinese fishing nets.",
        longDescription: "Kochi (Cochin) is a city where ancient meets modern. Fort Kochi's colonial-era streets are lined with Dutch, Portuguese, and British architecture. The iconic Chinese fishing nets silhouetted against the sunset make for an unforgettable sight. The Jew Town with its spice markets and the Kerala Kathakali Centre are cultural highlights not to be missed.",
        entryFee: 5000,
        image: KochiImage
      },
    ]
  },
  {
    name: "Goa",
    emoji: "🏖️",
    description: "Pristine beaches, Portuguese heritage, and vibrant nightlife all in one.",
    places: [
      {
        name: "Baga Beach",
        description: "Popular sandy shore known for water sports, beach shacks and lively party culture.",
        longDescription: "Baga Beach is one of Goa's most famous and lively beaches. It's a favourite for water sports enthusiasts who enjoy parasailing, jet skiing, and banana boat rides. As the sun sets, the beach shacks come alive with music, seafood, and cocktails. The famous Tito's Lane nearby is the heart of Goa's legendary nightlife.",
        entryFee: 2500,
        image: BagaBeachImage
      },
      {
        name: "Calangute Beach",
        description: "The Queen of Beaches — largest and most popular beach in North Goa.",
        longDescription: "Calangute is North Goa's largest and busiest beach. Once a fishing village, it has transformed into a vibrant tourist hub with rows of restaurants, souvenir shops, and beach shacks. Despite the crowds, the golden sandy stretch and azure waters are beautiful. Nearby Candolim offers a slightly quieter alternative.",
        entryFee: 4500,
        image: CalanguteBeachImage
      },
      {
        name: "Panaji",
        description: "Goa's charming Latin Quarter capital city on the banks of the Mandovi River.",
        longDescription: "Panaji (Panjim) is Goa's compact and charming capital. The Fontainhas neighbourhood is a UNESCO-listed heritage zone with brightly coloured Portuguese-era houses and cobblestone lanes. The Church of Our Lady of the Immaculate Conception is a stunning baroque structure. The Mandovi River promenade offers a peaceful sunset walk.",
        entryFee: 2600,
        image: PanajiImage
      },
    ]
  },
  {
    name: "Rajasthan",
    emoji: "🏜️",
    description: "The Land of Kings — majestic palaces, golden deserts and vibrant culture.",
    places: [
      {
        name: "Jaipur",
        description: "The Pink City — Hawa Mahal, Amber Fort and bustling bazaars of Rajputana splendour.",
        longDescription: "Jaipur, the Pink City, is the capital of Rajasthan and a jewel in India's crown. The magnificent Amber Fort sits atop a hill, accessible by elephant. The majestic Hawa Mahal (Palace of Winds) is one of India's most photographed facades. Jantar Mantar, a UNESCO site, is the world's largest stone sundial. The City Palace is a grand complex still partially inhabited by the royal family.",
        entryFee: 8000,
        image: JaipurImage
      },
      {
        name: "Udaipur",
        description: "The City of Lakes — romantic Lake Pichola, City Palace and white marble temples.",
        longDescription: "Udaipur is considered one of the most romantic cities in the world. The shimmering Lake Pichola is dotted with islands, including the famous Lake Palace Hotel that appears to float on water. The grand City Palace, built over 400 years by successive Maharanas, overlooks the lake. Jagdish Temple is a beautiful 17th-century Hindu temple dedicated to Lord Vishnu.",
        entryFee: 1000,
        image: UdaipurImage
      },
      {
        name: "Jaisalmer",
        description: "The Golden City — a sandstone fort rising from the Thar Desert, camel safaris and dunes.",
        longDescription: "Jaisalmer is a fairy-tale city rising out of the Thar Desert. The Jaisalmer Fort, a UNESCO World Heritage site, is one of the world's few living forts — thousands of people still live within its walls. Sam Sand Dunes offer thrilling camel safaris and cultural evenings with Rajasthani folk music under the stars. Patwon Ki Haveli is an exquisite cluster of five mansions.",
        entryFee: 3000,
        image: JaisalmerImage
      },
    ]
  },
  {
    name: "Assam",
    emoji: "🦏",
    description: "Gateway to Northeast India — land of tea, rhinos and the mighty Brahmaputra.",
    places: [
      {
        name: "Kaziranga",
        description: "UNESCO World Heritage Site — home to two-thirds of the world's one-horned rhinos.",
        longDescription: "Kaziranga National Park is an ecological wonder and one of India's greatest conservation success stories. It is home to the world's largest population of the endangered one-horned rhinoceros, along with tigers, elephants, and wild water buffaloes. Jeep and elephant safaris take visitors through tall elephant grass and dense forests, offering thrilling wildlife encounters.",
        entryFee: 6500,
        image: KazirangaImage
      },
      {
        name: "Majuli Island",
        description: "The world's largest inhabited river island in the Brahmaputra — a cultural haven.",
        longDescription: "Majuli is the world's largest river island and was recently declared a district of Assam. It is a centre of neo-Vaishnavite culture, with numerous Satras (monasteries) preserving unique traditions of drama, dance, and craft. The island is accessible by ferry and offers a serene, unhurried lifestyle amidst a stunning natural landscape of rivers and wetlands.",
        entryFee: 5000,
        image: MajuliIslandImage
      },
      {
        name: "Kamakhya Temple",
        description: "One of India's most powerful Shakti Peethas atop the Nilachal Hill in Guwahati.",
        longDescription: "The Kamakhya Temple is one of the 51 Shakti Peethas and one of the oldest temples in India. Dedicated to the goddess Kamakhya, it is a major center of tantric worship. The Ambubachi Mela festival held here annually is one of India's largest religious gatherings. The hilltop location offers panoramic views of the Brahmaputra River below.",
        entryFee: 1000,
        image: KamakhyaTempleImage
      },
    ]
  },
  {
    name: "Jammu & Kashmir",
    emoji: "❄️",
    description: "Paradise on Earth — snow-capped peaks, Dal Lake and the valleys of heaven.",
    places: [
      {
        name: "Srinagar",
        description: "The summer capital — houseboat stays on Dal Lake, Mughal gardens and Shankaracharya.",
        longDescription: "Srinagar, set on the banks of the Jhelum River and the vast Dal Lake, is Kashmir's crown jewel. A shikara (wooden boat) ride on the Dal Lake is quintessentially Kashmiri. Staying in a traditional wooden houseboat is a unique experience. The Mughal Gardens — Shalimar Bagh and Nishat Bagh — are masterpieces of formal garden design. Shankaracharya Temple atop a hill provides sweeping views of the valley.",
        entryFee: 5000,
        image: SrinagarImage
      },
      {
        name: "Gulmarg",
        description: "The Meadow of Flowers — India's premier ski destination with Asia's highest cable car.",
        longDescription: "Gulmarg sits at 2,650 meters in a meadow shaped like a giant bowl surrounded by pine forests and snow-capped peaks. In winter, it transforms into a world-class ski destination. The Gulmarg Gondola (cable car) is one of the highest in the world, offering a spectacular ride up to Apharwat Peak at 3,980 meters, where you can see across the Karakoram to Central Asia.",
        entryFee: 7000,
        image: GulmargImage
      },
      {
        name: "Pahalgam",
        description: "The Valley of Shepherds — pine forests, trout rivers and the Amarnath Yatra base.",
        longDescription: "Pahalgam is a beautiful resort town in the Lidder Valley. The Lidder River flowing through it is famous for trout fishing. It is also the base camp for the annual Amarnath Yatra pilgrimage. The Betaab Valley (named after a Bollywood film shot there) and Aru Valley are stunning day trip destinations offering meadows, glaciers, and horse rides.",
        entryFee: 5000,
        image: PahalgamImage
      },
    ]
  },
  {
    name: "Meghalaya",
    emoji: "🌧️",
    description: "The Abode of Clouds — living root bridges, crystal rivers, and the wettest place on Earth.",
    places: [
      {
        name: "Shillong",
        description: "The Scotland of the East — a charming hill station with waterfalls and colonial charm.",
        longDescription: "Shillong is the capital of Meghalaya and a vibrant hill station. Elephant Falls, a three-tiered waterfall, is a major attraction. Ward's Lake in the heart of the city is a serene garden spot. Shillong is known for its love of music — live bands play in cafe-bars every night, making it unique among Indian cities. The Police Bazaar is the bustling commercial heart.",
        entryFee: 3000,
        image: ShillongImage
      },
      {
        name: "Cherrapunji",
        description: "One of the wettest places on Earth with spectacular waterfalls and limestone caves.",
        longDescription: "Cherrapunji (Sohra) held the record for the highest annual rainfall for many years. The Nohkalikai Falls here is India's tallest plunge waterfall, plunging 340 meters into a pool of bright green water. The Seven Sisters Falls and the Mawsmai Cave are other must-see attractions. On clear days, the views from the clifftops across Bangladesh are breathtaking.",
        entryFee: 4500,
        image: CherrapunjiImage
      },
      {
        name: "Dawki",
        description: "Crystal-clear Umngot River where boats appear to float on glass — surreal beauty.",
        longDescription: "Dawki is a small town on the Meghalaya-Bangladesh border, made famous for its hyper-clear Umngot River. The transparency of the water is so profound that boats appear to float mid-air. It is a popular spot for boating and kayaking. The nearby Shnongpdeng is a camping and adventure-sports hub with cliff jumping, snorkelling, and zip-lining.",
        entryFee: 5000,
        image: DawkiImage
      },
    ]
  },
];

// Utility: get all places flat
export const getAllPlaces = () =>
  INDIAN_STATES.flatMap((s, si) =>
    s.places.map((p, pi) => ({
      id: `static-${si}-${pi}`,
      name: p.name,
      description: p.description,
      longDescription: p.longDescription,
      entryFee: p.entryFee,
      stateName: s.name,
      image: p.image
    }))
  );

export default INDIAN_STATES;
