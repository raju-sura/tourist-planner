import INDIAN_STATES from './statesData';

const SPECIAL_HOTELS = {
  "Tirupati": [
    { name: 'Marasa Sarovar Premiere', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Fortune Select Grand Ridge', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Pai Viceroy Hotel', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Visakhapatnam": [
    { name: 'Novotel Visakhapatnam Varun Beach', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'The Gateway Hotel Beach Road', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Dolphin Hotel', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Araku Valley": [
    { name: 'Haritha Valley Resort', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Krishna Tara Comforts', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Casa Holiday Resorts', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Hyderabad": [
    { name: 'Taj Falaknuma Palace', rating: '★★★★★', price: '₹15,000', type: 'Heritage Luxury' },
    { name: 'ITC Kohenur', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Trident Hyderabad', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Warangal": [
    { name: 'Hotel Ashoka Warangal', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hotel Ratna', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'City Grand Hotel', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Ramoji Film City": [
    { name: 'Sitara Luxury Hotel', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Tara Comfort Hotel', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Vismaya', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Charminar": [
    { name: 'Hotel Shadab', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hotel Nayab', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'New Hotel Rajdhani', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Golconda Fort": [
    { name: 'The Golkonda Hotel', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Fortune Park Vallabha', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Deccan Serai', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Bangalore": [
    { name: 'The Leela Palace', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'ITC Gardenia', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Taj West End', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Mysore": [
    { name: 'Radisson Blu Plaza Hotel', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Royal Orchid Metropole', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Sandesh The Prince', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Coorg": [
    { name: 'Evolve Back Coorg', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'The Tamara Coorg', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Club Mahindra Madikeri', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Ooty": [
    { name: 'Savoy IHCL Ooty', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Sterling Ooty Elk Hill', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Fortune Resort Sullivan Court', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Madurai": [
    { name: 'Heritage Madurai', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'The Gateway Hotel Pasumalai', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Saratha Rajans', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Rameshwaram": [
    { name: 'Hyatt Place Rameswaram', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hotel Ashoka', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Daiwik Hotels', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Mumbai": [
    { name: 'The Taj Mahal Palace', rating: '★★★★★', price: '₹18,000', type: 'Iconic Luxury' },
    { name: 'The Oberoi Mumbai', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Trident Nariman Point', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Lonavala": [
    { name: 'Fariyas Resort', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Della Resorts', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'The Dukes Retreat', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Mahabaleshwar": [
    { name: 'Le Méridien Mahabaleshwar', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Evershine Resort', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Brightland Resort', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Agra": [
    { name: 'The Oberoi Amarvilas', rating: '★★★★★', price: '₹25,000', type: 'Taj Mahal View' },
    { name: 'ITC Mughal', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Clarks Shiraz', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Varanasi": [
    { name: 'Taj Ganges', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'BrijRama Palace', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Surya', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Ayodhya": [
    { name: 'The Ramayana Hotel', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hotel Krishna Palace', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Shane Avadh Hotel', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Shimla": [
    { name: 'The Oberoi Cecil', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Radisson Hotel Shimla', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Clarkes Hotel', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Manali": [
    { name: 'The Himalayan', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Span Resort & Spa', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Snow Valley Resorts', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Dharamshala": [
    { name: 'Fortune Park Moksha', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Norbu House', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Inclover', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Rishikesh": [
    { name: 'Aloha on the Ganges', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Ganga Kinare', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'EllBee Ganga View', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Haridwar": [
    { name: 'Radisson Blu Haridwar', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hotel Alpana', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Ganga Lahari', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Nainital": [
    { name: 'The Naini Retreat', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Shervani Hilltop', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Himalaya', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Kolkata": [
    { name: 'The Oberoi Grand', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'ITC Royal Bengal', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Taj Bengal', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Darjeeling": [
    { name: 'Mayfair Darjeeling', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Windamere Hotel', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Cedar Inn', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Sundarbans": [
    { name: 'Sunderban Tiger Camp', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Royal Sundarban Resort', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Sundarban Gateway Resort', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Amritsar": [
    { name: 'Taj Swarna', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hyatt Regency Amritsar', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Ramada Amritsar', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Wagah Border": [
    { name: 'Hotel Blue Moon', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hotel HK Clarks Inn', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Aura Grand', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Chandigarh": [
    { name: 'Taj Chandigarh', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'JW Marriott Chandigarh', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hyatt Regency Chandigarh', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Rann of Kutch": [
    { name: 'Rann Utsav Tent City', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Regenta Resort Bhuj', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Gateway to Rann Resort', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Dwarka": [
    { name: 'The Fern Sattva Resort', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hotel Dwarkadhish Lords', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Goverdhan Greens Resort', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Gir National Park": [
    { name: 'The Fern Gir Forest Resort', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Gir Serai IHCL', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Asiatic Lion Lodge', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Khajuraho": [
    { name: 'The Lalit Temple View', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Ramada Khajuraho', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Chandela', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Pachmarhi": [
    { name: 'WelcomHeritage Golf View', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hotel Pandav', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Rock End Manor', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Puri": [
    { name: 'Mayfair Waves', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Toshali Sands', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Sterling Puri', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Bhubaneswar": [
    { name: 'Mayfair Lagoon', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Trident Bhubaneswar', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'The Crown Hotel', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Konark": [
    { name: 'Lotus Eco Resort', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hotel Sun Temple', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Konark Retreat', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Munnar": [
    { name: 'Fragrant Nature Munnar', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Parakkat Nature Hotel', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Tea County Resort', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Alleppey": [
    { name: 'Punnamada Resort', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Lake Palace Resort', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Houseboat Stay', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Kochi": [
    { name: 'Taj Malabar Resort', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Brunton Boatyard', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Le Meridien Kochi', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Baga Beach": [
    { name: 'Acron Waterfront Resort', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Colonia Santa Maria', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Resort Rio', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Calangute Beach": [
    { name: 'Hard Rock Hotel Goa', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Novotel Goa Resort', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Neelams The Grand', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Panaji": [
    { name: 'Goa Marriott Resort', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Vivanta Goa Panaji', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Fidalgo', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Jaipur": [
    { name: 'Rambagh Palace', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'ITC Rajputana', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Trident Jaipur', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Udaipur": [
    { name: 'Taj Lake Palace', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'The Oberoi Udaivilas', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Trident Udaipur', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Jaisalmer": [
    { name: 'Suryagarh Jaisalmer', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Jaisalmer Marriott Resort', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Rang Mahal', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Kaziranga": [
    { name: 'Diphlu River Lodge', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Iora The Retreat', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Wild Grass Lodge', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Majuli Island": [
    { name: 'La Maison de Ananda', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Yggdrasill Bamboo Cottage', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Okegiga Homes', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Kamakhya Temple": [
    { name: 'Radisson Blu Guwahati', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Vivanta Guwahati', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Hotel Prag Continental', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Srinagar": [
    { name: 'The Lalit Grand Palace', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Vivanta Dal View', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Houseboat New Jacquline', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Gulmarg": [
    { name: 'The Khyber Himalayan Resort', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hotel Heevan Retreat', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Pine Palace Resort', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Pahalgam": [
    { name: 'WelcomHotel Pine N Peak', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hotel Hilltop', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Pahalgam Hotel', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Shillong": [
    { name: 'Ri Kynjai Resort', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Hotel Polo Towers', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'The Heritage Club', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Cherrapunji": [
    { name: 'Polo Orchid Resort', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Cherrapunjee Holiday Resort', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Jiva Resort', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ],
  "Dawki": [
    { name: 'Dawki Riverside Camp', rating: '★★★★★', price: '₹12,500', type: 'Luxury Stay' },
    { name: 'Shnongpdeng Camp', rating: '★★★★★', price: '₹8,500', type: 'Premium Stay' },
    { name: 'Adventure Camp Dawki', rating: '★★★★☆', price: '₹4,500', type: 'Comfort Stay' }
  ]
};

export const getRecommendedHotels = (itineraryDescriptions = []) => {
    let identifiedPlaceName = "";

    const allText = itineraryDescriptions.join(" ").toLowerCase();
    
    for (const state of INDIAN_STATES) {
        for (const place of state.places) {
            if (allText.includes(place.name.toLowerCase())) {
                identifiedPlaceName = place.name;
                break;
            }
        }
        if (identifiedPlaceName) break;
    }

    if (!identifiedPlaceName) {
        return [
            { name: 'Taj Gateway Resort', rating: '★★★★★', price: '₹6,500', type: 'Luxury Stay' },
            { name: 'Novotel City Centre', rating: '★★★★☆', price: '₹4,000', type: 'Premium Comfort' },
            { name: 'Lemon Tree Premier', rating: '★★★★☆', price: '₹2,500', type: 'Value Stay' }
        ];
    }

    if (SPECIAL_HOTELS[identifiedPlaceName]) {
        return SPECIAL_HOTELS[identifiedPlaceName];
    }

    // Dynamic generation based on specific place name
    const placeShort = identifiedPlaceName.split(" ")[0]; // e.g. Araku Valley -> Araku
    
    return [
        { name: `Taj Grand ${placeShort}`, rating: '★★★★★', price: '₹7,500', type: 'Luxury Stay' },
        { name: `Novotel ${placeShort} Centre`, rating: '★★★★☆', price: '₹4,500', type: 'Premium Comfort' },
        { name: `Lemon Tree ${placeShort}`, rating: '★★★★☆', price: '₹3,000', type: 'Value Stay' }
    ];
};
