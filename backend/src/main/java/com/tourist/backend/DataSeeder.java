package com.tourist.backend;

import com.tourist.backend.models.Destination;
import com.tourist.backend.models.Place;
import com.tourist.backend.repositories.DestinationRepository;
import com.tourist.backend.repositories.PlaceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;
import java.util.HashMap;

@Component
public class DataSeeder implements CommandLineRunner {

    @Autowired private DestinationRepository destinationRepository;
    @Autowired private PlaceRepository placeRepository;
    @Autowired private com.tourist.backend.repositories.UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {

        // ── Seed all 24 Indian States (idempotent - skip if already exists) ──

        // 1. Andhra Pradesh
        seed("Andhra Pradesh", "Land of ancient temples, Deccan plateau and scenic coastlines.", new String[][]{
            {"Tirupati", "A major pilgrimage centre, home to the sacred Venkateswara Temple.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Tirumala_090615.jpg/1280px-Tirumala_090615.jpg"},
            {"Visakhapatnam", "Port city renowned for beaches and the famous Submarine Museum.", "50", "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/What_is_Shipyard.jpg/1280px-What_is_Shipyard.jpg"},
            {"Araku Valley", "A lush hill station surrounded by thick forests and coffee estates.", "20", "https://upload.wikimedia.org/wikipedia/commons/b/b0/Araku-valley.jpg"},
            {"Lepakshi", "Historic town famous for the Veerabhadra temple and hanging pillar.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0a/Front_side_of_Veerabhadra_Temple%2C_Lepakshi.jpg/1280px-Front_side_of_Veerabhadra_Temple%2C_Lepakshi.jpg"},
        });

        // 2. Telangana
        seed("Telangana", "Heart of the Deccan plateau, blending ancient history with modern IT.", new String[][]{
            {"Hyderabad", "City of Nawabs, known for Charminar, Golconda Fort and biryani.", "25", "https://upload.wikimedia.org/wikipedia/commons/8/88/Downtown_hyderabad_drone.png"},
            {"Warangal", "Famous for the historic Warangal Fort and Thousand Pillar Temple.", "15", "https://upload.wikimedia.org/wikipedia/commons/6/6e/WarangalMontage.jpg"},
            {"Ramoji Film City", "Largest integrated film city in the world — a must-visit attraction.", "1200", "https://upload.wikimedia.org/wikipedia/commons/d/d1/Ramoji_Film_City.jpg"},
            {"Nagarjuna Sagar", "Home to one of the world's largest masonry dams and Buddhist ruins.", "0", "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80"},
        });

        // 3. Karnataka
        seed("Karnataka", "A diverse state with high-tech hubs, ancient ruins and misty hill stations.", new String[][]{
            {"Bangalore", "The Silicon Valley of India, known for wonderful parks and nightlife.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5c/Bangalore_montage.jpg/1280px-Bangalore_montage.jpg"},
            {"Mysore", "Renowned for the grand Mysore Palace and the colourful Dasara festival.", "100", "https://upload.wikimedia.org/wikipedia/commons/5/56/Mysuru_Montage.jpg"},
            {"Coorg", "The Scotland of India — sprawling coffee plantations and lush peaks.", "30", "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80"},
            {"Hampi", "A UNESCO World Heritage Site featuring magnificent Vijayanagara ruins.", "40", "https://upload.wikimedia.org/wikipedia/commons/thumb/d/dd/Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg/1280px-Wide_angle_of_Galigopuram_of_Virupaksha_Temple%2C_Hampi_%2804%29_%28cropped%29.jpg"},
        });

        // 4. Tamil Nadu
        seed("Tamil Nadu", "Home to Dravidian-style Hindu temples, silk sarees and pristine coastline.", new String[][]{
            {"Ooty", "A picturesque resort town in the Nilgiris known for its tea gardens.", "50", "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Ooty_lake.jpg/1280px-Ooty_lake.jpg"},
            {"Madurai", "An ancient city centred around the magnificent Meenakshi Amman Temple.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f4/Meenakshi_Amman_West_Tower.jpg/1280px-Meenakshi_Amman_West_Tower.jpg"},
            {"Rameshwaram", "A holy island town with the Ramanathaswamy Temple and Pamban Bridge.", "0", "https://images.unsplash.com/photo-1524492412937-b28074a5d7da?auto=format&fit=crop&w=1000&q=80"},
            {"Kanyakumari", "The southernmost tip of India where three seas meet at sunrise.", "20", "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5b/Vivekananda_Rock_Memorial%2C_Kanyakumari.jpg/1280px-Vivekananda_Rock_Memorial%2C_Kanyakumari.jpg"},
        });

        // 5. Kerala
        seed("Kerala", "God's Own Country — tropical backwaters, Ayurveda and palm-fringed beaches.", new String[][]{
            {"Munnar", "Expansive tea plantations, misty peaks and the Beautiful Eravikulam Park.", "20", "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b9/Munnar_Overview.jpg/1280px-Munnar_Overview.jpg"},
            {"Alleppey", "World-famous for rustic houseboat cruises through serene backwaters.", "500", "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8a/Kerala_backwaters_boat.jpg/1280px-Kerala_backwaters_boat.jpg"},
            {"Kochi", "A vibrant coastal city with colonial architecture and Chinese fishing nets.", "0", "https://upload.wikimedia.org/wikipedia/commons/8/8f/Kochi_Skyline.jpg"},
            {"Wayanad", "A northern Kerala district rich in waterfalls, caves and wildlife.", "30", "https://upload.wikimedia.org/wikipedia/commons/thumb/7/73/Chembra_peak_trek.jpg/1280px-Chembra_peak_trek.jpg"},
        });

        // 6. Goa
        seed("Goa", "Pristine beaches, Portuguese heritage, and vibrant nightlife all in one.", new String[][]{
            {"Baga Beach", "Popular sandy shore known for water sports, shacks and party culture.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a8/Baga_Beach%2C_Calangute%2C_Goa.jpg/1280px-Baga_Beach%2C_Calangute%2C_Goa.jpg"},
            {"Calangute Beach", "The largest beach in North Goa packed with vendors and tourists.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/8/81/Sunset_at_Calangute.jpg/1280px-Sunset_at_Calangute.jpg"},
            {"Panaji", "Goa's charming capital city on the banks of the Mandovi River.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Panaji_City.JPG/1280px-Panaji_City.JPG"},
            {"Fort Aguada", "A well-preserved 17th-century Portuguese coastal fort.", "50", "https://upload.wikimedia.org/wikipedia/commons/a/ad/Fort_aguada.jpg"},
        });

        // 7. Rajasthan
        seed("Rajasthan", "The Land of Kings — majestic palaces, golden deserts and vibrant culture.", new String[][]{
            {"Jaipur", "The Pink City, famous for Hawa Mahal, Amber Fort and bazaars.", "50", "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1280px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg"},
            {"Udaipur", "The City of Lakes, beautifully set on the banks of Lake Pichola.", "30", "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Evening_view%2C_City_Palace%2C_Udaipur.jpg/1280px-Evening_view%2C_City_Palace%2C_Udaipur.jpg"},
            {"Jaisalmer", "The Golden City — desert safaris, sand dunes and a majestic sandstone fort.", "100", "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Jaisalmer_Fort.jpg/1280px-Jaisalmer_Fort.jpg"},
            {"Pushkar", "A sacred city known for the Brahma Temple and its annual Camel Fair.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Pushkar.jpg/1280px-Pushkar.jpg"},
        });

        // 8. Maharashtra
        seed("Maharashtra", "Vibrant state spanning Bollywood, sea cliffs, and ancient cave temples.", new String[][]{
            {"Mumbai", "The City of Dreams — India's financial and entertainment capital.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/%E0%A6%93%E0%A6%B0%E0%A6%B2%E0%A6%BF%E0%A6%B0_%E0%A6%97%E0%A6%97%E0%A6%A8%E0%A6%B0%E0%A7%88%E0%A6%96%E0%A6%BF%E0%A6%95_%E0%A6%A6%E0%A7%83%E0%A6%B6%E0%A7%8D%E0%A6%AF.jpg/1280px-%E0%A6%93%E0%A6%B0%E0%A6%B2%E0%A6%BF%E0%A6%B0_%E0%A6%97%E0%A6%97%E0%A6%A8%E0%A6%B0%E0%A7%88%E0%A6%96%E0%A6%BF%E0%A6%95_%E0%A6%A6%E0%A7%83%E0%A6%B6%E0%A7%8D%E0%A6%AF.jpg"},
            {"Lonavala", "A popular hill station with scenic valleys, waterfalls and forts.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Bhushi_dam_lonavla.jpg/1280px-Bhushi_dam_lonavla.jpg"},
            {"Mahabaleshwar", "A hill station known for strawberries and stunning viewpoints.", "20", "https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/MAHABALESWAR_LANDSCAPE.jpg/1280px-MAHABALESWAR_LANDSCAPE.jpg"},
            {"Ajanta Ellora", "Ancient rock-cut Buddhist and Hindu cave temples — UNESCO World Heritage.", "40", "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Ellora_cave_16_2009.jpg/1280px-Ellora_cave_16_2009.jpg"},
        });

        // 9. Uttar Pradesh
        seed("Uttar Pradesh", "Heartland of India. Birthplace of civilisations, epics and devotion.", new String[][]{
            {"Agra", "Home to the globally renowned Taj Mahal, a UNESCO World Heritage site.", "250", "https://upload.wikimedia.org/wikipedia/commons/thumb/6/68/Taj_Mahal%2C_Agra%2C_India.jpg/1280px-Taj_Mahal%2C_Agra%2C_India.jpg"},
            {"Varanasi", "One of the oldest living cities — the spiritual capital of India.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Varanasi%2C_India%2C_Ghats%2C_Cremation_ceremony_in_progress.jpg/1280px-Varanasi%2C_India%2C_Ghats%2C_Cremation_ceremony_in_progress.jpg"},
            {"Ayodhya", "The sacred birthplace of Lord Ram, home to the new Ram Mandir.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Ayodhya_Ram_Mandir_Inauguration_Day_Picture.jpg/1280px-Ayodhya_Ram_Mandir_Inauguration_Day_Picture.jpg"},
            {"Lucknow", "The City of Nawabs — famous for grand monuments and exquisite cuisine.", "50", "https://upload.wikimedia.org/wikipedia/commons/thumb/5/51/Harzratganj_Market%2C_Lucknow.jpg/1280px-Harzratganj_Market%2C_Lucknow.jpg"},
        });

        // 10. Himachal Pradesh
        seed("Himachal Pradesh", "Northern Himalayan state known for snow peaks, temples and apple orchards.", new String[][]{
            {"Shimla", "Former summer capital of British India, set amid deodar forests.", "20", "https://upload.wikimedia.org/wikipedia/commons/thumb/b/ba/Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg/1280px-Landscape_of_Shimla_%2C_Himachal_Pradesh.jpg"},
            {"Manali", "High-altitude resort town — perfect for trekking and snow adventures.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/Manali_himachal.jpg/1280px-Manali_himachal.jpg"},
            {"Dharamshala", "Home to the Dalai Lama and a thriving Tibetan monastery culture.", "30", "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Dharamshala_03_%28Cropped%29.jpg/1280px-Dharamshala_03_%28Cropped%29.jpg"},
            {"Spiti Valley", "A cold-desert mountain valley perched high in the Himalayas.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/2/25/Kibber_in_Spiti_valley.jpg/1280px-Kibber_in_Spiti_valley.jpg"},
        });

        // 11. Uttarakhand
        seed("Uttarakhand", "Devbhoomi — Land of the Gods, with holy rivers and Himalayan pilgrimages.", new String[][]{
            {"Rishikesh", "Yoga Capital of the World on the banks of the sacred River Ganga.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Trayambakeshwar_Temple_VK.jpg/1280px-Trayambakeshwar_Temple_VK.jpg"},
            {"Haridwar", "Ancient pilgrimage city where the Ganga descends to the plains.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Ganga_aarti_haridwar_01.jpg/1280px-Ganga_aarti_haridwar_01.jpg"},
            {"Nainital", "Popular hill station built around a pear-shaped emerald lake.", "150", "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Nainital_metro.jpg/1280px-Nainital_metro.jpg"},
            {"Kedarnath", "A sacred Himalayan shrine nestled near the Mandakini River.", "0", "https://upload.wikimedia.org/wikipedia/commons/1/1a/Kedarnath_View1.jpg"},
        });

        // 12. West Bengal
        seed("West Bengal", "Eastern state between the Himalayas and Bay of Bengal, known for arts.", new String[][]{
            {"Kolkata", "The Cultural Capital of India — Victoria Memorial, art and literature.", "30", "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Kolkata_maidan.jpg/1280px-Kolkata_maidan.jpg"},
            {"Darjeeling", "Toy train rides and panoramic Kanchenjunga views from tea gardens.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/DarjeelingTrainFruitshop_%282%29.jpg/1280px-DarjeelingTrainFruitshop_%282%29.jpg"},
            {"Sundarbans", "Largest mangrove forest in the world — home to the Bengal Tiger.", "200", "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6b/Save_the_sundarbans_20.jpg/1280px-Save_the_sundarbans_20.jpg"},
            {"Kalimpong", "An east Indian hill town known for Buddhist monasteries and orchids.", "20", "https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/View_of_Kalimpong%2C_India.jpg/1280px-View_of_Kalimpong%2C_India.jpg"},
        });

        // ── 12 NEW STATES ──────────────────────────────────────────────────────

        // 13. Punjab
        seed("Punjab", "The Land of Five Rivers — known for its Sikh heritage and vibrant culture.", new String[][]{
            {"Amritsar", "Home to the magnificent Golden Temple — the Sikh religion's holiest shrine.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ea/Golden_Temple_Amritsar_Gurudwara_%28cropped%29.jpg/1280px-Golden_Temple_Amritsar_Gurudwara_%28cropped%29.jpg"},
            {"Wagah Border", "Witness the famous flag-lowering ceremony at the India-Pakistan border.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/5/54/Wagah_Attari_joint_check_post.jpg/1280px-Wagah_Attari_joint_check_post.jpg"},
            {"Chandigarh", "A planned city designed by Le Corbusier with beautiful Rock Garden.", "20", "https://upload.wikimedia.org/wikipedia/commons/thumb/7/76/Open_Hand_monument%2C_Chandigarh.jpg/1280px-Open_Hand_monument%2C_Chandigarh.jpg"},
            {"Anandpur Sahib", "Sacred city of Sikhism where Guru Gobind Singh founded the Khalsa.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/9/95/1_Sri_Kesgarh_Takhat_Anandpur_Sahib_Khalsa_birthplace_Punjab_India.jpg/1280px-1_Sri_Kesgarh_Takhat_Anandpur_Sahib_Khalsa_birthplace_Punjab_India.jpg"},
        });

        // 14. Gujarat
        seed("Gujarat", "The Land of Gandhi — a diverse state of deserts, forests and heritage.", new String[][]{
            {"Rann of Kutch", "The world's largest salt desert that turns magical under moonlight.", "100", "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Rann_of_Kutch_-_White_Desert.jpg/1280px-Rann_of_Kutch_-_White_Desert.jpg"},
            {"Dwarka", "One of the four Hindu sacred Dhams, located on the Arabian Sea coast.", "0", "https://upload.wikimedia.org/wikipedia/commons/0/0c/Dwarakadheesh_Temple%2C_2014.jpg"},
            {"Gir National Park", "The last natural habitat of the magnificent Asiatic Lion.", "500", "https://upload.wikimedia.org/wikipedia/commons/9/90/Gir_lion-Gir_forest%2Cjunagadh%2Cgujarat%2Cindia.jpeg"},
            {"Somnath", "Ancient pilgrimage site and one of the twelve Jyotirlingas of Shiva.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/0/00/Somnath_temple_-_Gujarat.jpg/1280px-Somnath_temple_-_Gujarat.jpg"},
        });

        // 15. Madhya Pradesh
        seed("Madhya Pradesh", "Heart of India — rich in temples, tigers and tribal heritage.", new String[][]{
            {"Khajuraho", "UNESCO World Heritage Site known for medieval temples with intricate art.", "40", "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e7/1_Khajuraho.jpg/1280px-1_Khajuraho.jpg"},
            {"Jhansi", "Historic city of Queen Lakshmibai, the warrior queen of the 1857 revolt.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/Inside_the_Rani_Laxmibai%27s_Jhansi_Fort_in_Jhansi%2C_Uttar_Pradesh_04.jpg/1280px-Inside_the_Rani_Laxmibai%27s_Jhansi_Fort_in_Jhansi%2C_Uttar_Pradesh_04.jpg"},
            {"Pachmarhi", "MP's only hill station, surrounded by ancient caves and dense forests.", "100", "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Pachmarhi_valley_Madhya_Pradesh_INDIA.jpg/1280px-Pachmarhi_valley_Madhya_Pradesh_INDIA.jpg"},
            {"Bandhavgarh", "Famous national park with highest density of Royal Bengal Tigers.", "2000", "https://upload.wikimedia.org/wikipedia/commons/thumb/1/17/Royal_Bengal_Tiger_at_Ranthambhore.jpg/1280px-Royal_Bengal_Tiger_at_Ranthambhore.jpg"},
        });

        // 16. Odisha
        seed("Odisha", "Land of ancient temples, tribal art and pristine coastlines.", new String[][]{
            {"Puri", "Holy city on the Bay of Bengal with the famous Jagannath Temple.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Shri_Jagannatha_Temple.jpg/1280px-Shri_Jagannatha_Temple.jpg"},
            {"Bhubaneswar", "The Temple City of India with over 400 ancient Hindu temples.", "20", "https://upload.wikimedia.org/wikipedia/commons/a/ac/Bhubaneswar_skyline_121224.jpg"},
            {"Konark", "Magnificent Sun Temple built in the shape of a colossal chariot.", "40", "https://upload.wikimedia.org/wikipedia/commons/thumb/2/28/Konarka_Temple.jpg/1280px-Konarka_Temple.jpg"},
            {"Chilika Lake", "Asia's largest coastal lagoon — home to migratory flamingos and dolphins.", "50", "https://upload.wikimedia.org/wikipedia/commons/9/94/Birds_eyeview_of_Chilika_Lake.jpg"},
        });

        // 17. Assam
        seed("Assam", "Gateway to Northeast India — land of tea, rhinos and the mighty Brahmaputra.", new String[][]{
            {"Kaziranga", "UNESCO World Heritage Site home to two-thirds of the world's one-horned rhinos.", "650", "https://upload.wikimedia.org/wikipedia/commons/thumb/2/27/One_horned_rhinoceros_in_the_wild_at_Kaziranga.jpg/1280px-One_horned_rhinoceros_in_the_wild_at_Kaziranga.jpg"},
            {"Majuli Island", "World's largest river island in the Brahmaputra, a cultural gem.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Majuli_island.jpg/1280px-Majuli_island.jpg"},
            {"Kamakhya Temple", "One of the most revered Shakti Peethas, located atop Nilachal Hill.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/4/48/Kamakhya_Temple_-_DEV_8829.jpg/1280px-Kamakhya_Temple_-_DEV_8829.jpg"},
            {"Guwahati", "Largest city in Assam, gateway to Northeast India.", "0", "https://upload.wikimedia.org/wikipedia/commons/1/11/Guwahati_citysky.jpg"},
        });

        // 18. Sikkim
        seed("Sikkim", "A tiny Himalayan paradise with monasteries, glaciers and stunning views.", new String[][]{
            {"Gangtok", "The capital city with views of Kanchenjunga and vibrant monastery culture.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/M.G._Marg%2C_Gangtok_01.jpg/1280px-M.G._Marg%2C_Gangtok_01.jpg"},
            {"Tsomgo Lake", "A glacial lake at 12,400 ft altitude — a sacred site for locals.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Tsomgo_lake.jpg/1280px-Tsomgo_lake.jpg"},
            {"Pelling", "A hilltop town with the best ground-level view of Mount Kanchenjunga.", "0", "https://upload.wikimedia.org/wikipedia/commons/b/b3/Sunrise_over_Kangchenjunga.jpg"},
            {"Lachung", "A remote alpine village near the Tibetan border with stunning valleys.", "0", "https://upload.wikimedia.org/wikipedia/commons/6/63/Lachung1.jpg"},
        });

        // 19. Jammu & Kashmir
        seed("Jammu & Kashmir", "Paradise on Earth — a heaven of snow-capped peaks, Dal Lake and valleys.", new String[][]{
            {"Srinagar", "The summer capital — famous for houseboat stays on the beautiful Dal Lake.", "0", "https://upload.wikimedia.org/wikipedia/commons/e/e5/Shankaracharya_Temple_in_Srinagar%2C_India%2C_under_snow.jpg"},
            {"Gulmarg", "The Meadow of Flowers — one of India's best ski resorts in winter.", "700", "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a9/Ancient_Temple%2C_Gulmarg.jpg/1280px-Ancient_Temple%2C_Gulmarg.jpg"},
            {"Pahalgam", "A picturesque valley town known as the Valley of Shepherds.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a3/LiddarRiverJhelum.jpeg/1280px-LiddarRiverJhelum.jpeg"},
            {"Sonamarg", "Meadow of Gold — a stunning alpine meadow and gateway to Ladakh.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Sonmarg_rishav7336.jpg/1280px-Sonmarg_rishav7336.jpg"},
        });

        // 20. Ladakh
        seed("Ladakh", "The Land of High Passes — a cold desert wonderland at the roof of the world.", new String[][]{
            {"Leh Palace", "The ruined but majestic palace of the Namgyal dynasty overlooking Leh.", "25", "https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Leh_Palace_2011.jpg/1280px-Leh_Palace_2011.jpg"},
            {"Pangong Lake", "The famously brilliant blue lake sitting at 14,270 ft altitude.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Pangong_tso_lake.jpg/1280px-Pangong_tso_lake.jpg"},
            {"Nubra Valley", "A tri-armed valley known for double-humped Bactrian camels and dunes.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Camels_in_Nubra_valley_%286017%29.jpg/1280px-Camels_in_Nubra_valley_%286017%29.jpg"},
            {"Zanskar Valley", "One of the most remote and spectacularly scenic valleys in the world.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Padum_Zanskar_valley.jpg/1280px-Padum_Zanskar_valley.jpg"},
        });

        // 21. Meghalaya
        seed("Meghalaya", "The Abode of Clouds — home to living root bridges and the wettest place on Earth.", new String[][]{
            {"Shillong", "Scotland of the East — a charming hill station and capital city.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Elephant_Falls_II%2C_Shillong.jpg/1280px-Elephant_Falls_II%2C_Shillong.jpg"},
            {"Cherrapunji", "One of the wettest places on Earth, with spectacular waterfalls.", "0", "https://upload.wikimedia.org/wikipedia/commons/f/ff/Cherrapunji.jpg"},
            {"Dawki", "Crystal-clear Umngot River where boats appear to float on glass.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Umngot_river%2C_Dawki.jpg/1280px-Umngot_river%2C_Dawki.jpg"},
            {"Living Root Bridges", "Ancient bioengineered bridges built from twisted tree roots.", "20", "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f1/Root_Bridges_Meghalaya.jpg/1280px-Root_Bridges_Meghalaya.jpg"},
        });

        // 22. Andaman & Nicobar
        seed("Andaman & Nicobar", "Emerald islands in the Bay of Bengal with pristine beaches and coral reefs.", new String[][]{
            {"Havelock Island", "Famous for Radhanagar Beach — one of Asia's best beaches.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/6/63/Havelock%2C_Andaman_%26_Nicobar_Islands.JPG/1280px-Havelock%2C_Andaman_%26_Nicobar_Islands.JPG"},
            {"Neil Island", "A tranquil island with white-sand beaches and colourful coral reefs.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ee/Keshet_neal_island_india.jpg/1280px-Keshet_neal_island_india.jpg"},
            {"Cellular Jail", "Historic colonial prison — a National Memorial in Port Blair.", "30", "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Front_View_of_Cellular_Jail%2C_Port_Blair.JPG/1280px-Front_View_of_Cellular_Jail%2C_Port_Blair.JPG"},
            {"Baratang Island", "Home to rare limestone caves, mudvolcanoes and Jarawa Reserve.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/3/39/Andaman_Island_Aerial_View.jpg/1280px-Andaman_Island_Aerial_View.jpg"},
        });

        // 23. Bihar
        seed("Bihar", "The cradle of civilisation — birthplace of Buddhism and the Maurya Empire.", new String[][]{
            {"Bodh Gaya", "The most sacred Buddhist site — where the Buddha attained enlightenment.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/3/37/Mahabodhi_temple_at_Bodhgaya_in_Bihar_21.jpg/1280px-Mahabodhi_temple_at_Bodhgaya_in_Bihar_21.jpg"},
            {"Nalanda", "Ancient city that housed the world's greatest university from 5th-12th century.", "100", "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Nalanda_University_Ruins_%28Aerial_View%29.jpg/1280px-Nalanda_University_Ruins_%28Aerial_View%29.jpg"},
            {"Rajgir", "Ancient city surrounded by five hills, sacred to both Buddhists and Jains.", "40", "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7f/Shanti_Stupa_at_Rajgir_%28cropped%29.jpg/1280px-Shanti_Stupa_at_Rajgir_%28cropped%29.jpg"},
            {"Patna", "One of the oldest continuously inhabited cities in the world.", "0", "https://upload.wikimedia.org/wikipedia/commons/9/99/Patna_high_court1.jpg"},
        });

        // 24. Manipur
        seed("Manipur", "The Jewelled Land — a hidden gem of Northeast India with serene lakes and dance forms.", new String[][]{
            {"Imphal", "The capital city of Manipur with the famous Ima Keithel women's market.", "0", "https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Imphal_At_Dusk.jpg/1280px-Imphal_At_Dusk.jpg"},
            {"Loktak Lake", "Largest freshwater lake in Northeast India with unique floating islands.", "50", "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/The_Loktak_Lake.jpg/1280px-The_Loktak_Lake.jpg"},
            {"Keibul Lamjao", "World's only floating national park — home to the endangered Sangai deer.", "200", "https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Brow-antlered_deer%2C_Sangai_in_Keibul_Lamjao_National_Park.jpg/1280px-Brow-antlered_deer%2C_Sangai_in_Keibul_Lamjao_National_Park.jpg"},
            {"Kangla Fort", "Ancient seat of Manipuri kings with rich history and a beautiful moat.", "20", "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9e/Kangla_Fort.jpg/1280px-Kangla_Fort.jpg"},
        });

        // ── Default admin user ──────────────────────────────────────────────────
        if (userRepository.count() == 0) {
            com.tourist.backend.models.User admin = new com.tourist.backend.models.User();
            admin.setUsername("admin");
            admin.setEmail("admin@travelmap.com");
            // BCrypt of "password"
            admin.setPassword("$2a$10$DowzN2rXGvnt.x.R2Vq67.qEXVvXY4s2/3c5r0MhH.wXwS3aV9gJ6");
            admin.setRole(com.tourist.backend.models.Role.ADMIN);
            userRepository.save(admin);
            System.out.println("Default admin account created: admin / password");
        }

        updateFamousPlacesCoords();

        System.out.println("✅ DataSeeder completed.");
    }

    private void updateFamousPlacesCoords() {
        List<Place> allPlaces = placeRepository.findAll();

        Map<String, Object[]> updates = new HashMap<>();
        // Current Name -> New Name, Lat, Lng
        updates.put("Agra", new Object[]{"Taj Mahal", 27.1751, 78.0421});
        updates.put("Hyderabad", new Object[]{"Charminar", 17.3616, 78.4747});
        updates.put("Mumbai", new Object[]{"Gateway of India", 18.9220, 72.8347});
        updates.put("Mysore", new Object[]{"Mysore Palace", 12.3051, 76.6551});
        updates.put("Amritsar", new Object[]{"Golden Temple", 31.6200, 74.8765});
        updates.put("Jaipur", new Object[]{"Hawa Mahal", 26.9239, 75.8267});
        updates.put("Alleppey", new Object[]{"Kerala Backwaters", 9.4981, 76.3388});

        for (Place p : allPlaces) {
            if (updates.containsKey(p.getName())) {
                Object[] data = updates.get(p.getName());
                p.setName((String) data[0]);
                p.setLatitude((Double) data[1]);
                p.setLongitude((Double) data[2]);
                placeRepository.save(p);
            } else if (p.getLatitude() == null) {
                // If we also want other places to show up somewhere roughly in India:
                // We'll leave them with generic coordinates or keep them null if we only want these 7.
                // Let's actually give them generic coordinates near the center of India so they don't crash, 
                // or just leave them null and handle nulls in the frontend mapping loop.
                // We will leave them null to strictly highlight the famous locations or others if requested.
            }
        }
        
        // As a fallback for idempotency when names are already transformed:
        Map<String, Object[]> directCoordsMap = new HashMap<>();
        directCoordsMap.put("Taj Mahal", new Object[]{27.1751, 78.0421});
        directCoordsMap.put("Charminar", new Object[]{17.3616, 78.4747});
        directCoordsMap.put("Gateway of India", new Object[]{18.9220, 72.8347});
        directCoordsMap.put("Mysore Palace", new Object[]{12.3051, 76.6551});
        directCoordsMap.put("Golden Temple", new Object[]{31.6200, 74.8765});
        directCoordsMap.put("Hawa Mahal", new Object[]{26.9239, 75.8267});
        directCoordsMap.put("Kerala Backwaters", new Object[]{9.4981, 76.3388});
        
        for (Place p : allPlaces) {
             if (directCoordsMap.containsKey(p.getName()) && p.getLatitude() == null) {
                 Object[] data = directCoordsMap.get(p.getName());
                 p.setLatitude((Double) data[0]);
                 p.setLongitude((Double) data[1]);
                 placeRepository.save(p);
             }
        }
    }

    /** Seeds a destination only if it doesn't already exist (by name). */
    private void seed(String stateName, String description, String[][] places) {
        Destination dest;
        if (destinationRepository.findByName(stateName).isPresent()) {
            dest = destinationRepository.findByName(stateName).get();
        } else {
            dest = createDestination(stateName, description, "India");
        }
        for (String[] p : places) {
            String imageUrl = p.length > 3 ? p[3] : "";
            java.util.Optional<Place> opt = placeRepository.findByName(p[0]);
            if (opt.isPresent()) {
                Place existing = opt.get();
                if (!imageUrl.equals(existing.getImageUrl())) {
                    existing.setImageUrl(imageUrl);
                    placeRepository.save(existing);
                }
            } else {
                createPlace(p[0], p[1], Double.parseDouble(p[2]), dest, imageUrl);
            }
        }
        System.out.println("✅ Seeded/Updated: " + stateName + " (" + places.length + " places)");
    }

    private Destination createDestination(String name, String description, String country) {
        Destination d = new Destination();
        d.setName(name);
        d.setDescription(description);
        d.setCountry(country);
        return destinationRepository.save(d);
    }

    private void createPlace(String name, String description, Double entryFee, Destination destination, String imageUrl) {
        Place p = new Place();
        p.setName(name);
        p.setDescription(description);
        p.setEntryFee(entryFee);
        p.setImageUrl(imageUrl);
        p.setDestination(destination);
        placeRepository.save(p);
    }
}
