// ===========================
// YATRASAHAYAK — COMPREHENSIVE INDIA TRAVEL DATA
// 20+ Major Indian Cities
// ===========================

import { CityData, HotelOption, RestaurantRecommendation, TouristAttraction, AdventureActivity } from '@/types';

// ===========================
// TRANSPORT MATRIX (INR per person)
// ===========================
export interface TransportRoute {
  from: string;
  to: string;
  flight?: { fare: number; duration: number; operator: string };
  train?: { fare: number; duration: number; operator: string; classes: string[] };
  bus?: { fare: number; duration: number; operator: string };
}

export const TRANSPORT_ROUTES: TransportRoute[] = [
  {
    from: 'Delhi', to: 'Jaipur',
    flight: { fare: 4200, duration: 1, operator: 'IndiGo / Air India' },
    train: { fare: 850, duration: 5, operator: 'Rajdhani / Shatabdi', classes: ['CC', '3AC', '2AC', '1AC'] },
    bus: { fare: 450, duration: 5.5, operator: 'RSRTC / Private Volvo' }
  },
  {
    from: 'Delhi', to: 'Agra',
    flight: { fare: 3800, duration: 0.75, operator: 'IndiGo' },
    train: { fare: 650, duration: 2, operator: 'Gatimaan Express / Taj Express', classes: ['CC', '2AC', '1AC'] },
    bus: { fare: 350, duration: 3.5, operator: 'UP Roadways / Private' }
  },
  {
    from: 'Delhi', to: 'Manali',
    train: { fare: 900, duration: 14, operator: 'Kalka Mail + HRTC', classes: ['Sleeper', '3AC', '2AC'] },
    bus: { fare: 1200, duration: 14, operator: 'HRTC Volvo / Private' }
  },
  {
    from: 'Delhi', to: 'Shimla',
    train: { fare: 750, duration: 7, operator: 'Shatabdi Express + Toy Train', classes: ['CC', '2AC'] },
    bus: { fare: 600, duration: 8, operator: 'HPTDC / Private Volvo' }
  },
  {
    from: 'Delhi', to: 'Amritsar',
    flight: { fare: 3500, duration: 1.25, operator: 'Air India / IndiGo' },
    train: { fare: 950, duration: 6, operator: 'Swarna Shatabdi / Paschim Express', classes: ['CC', '3AC', '2AC', '1AC'] },
    bus: { fare: 700, duration: 8, operator: 'PRTC / Private Volvo' }
  },
  {
    from: 'Delhi', to: 'Mumbai',
    flight: { fare: 5500, duration: 2.25, operator: 'IndiGo / Air India / SpiceJet' },
    train: { fare: 1800, duration: 16, operator: 'Rajdhani Express', classes: ['3AC', '2AC', '1AC'] },
    bus: { fare: 1400, duration: 24, operator: 'Private Luxury Sleeper' }
  },
  {
    from: 'Delhi', to: 'Varanasi',
    flight: { fare: 4200, duration: 1.5, operator: 'Air India / IndiGo' },
    train: { fare: 1200, duration: 10, operator: 'Rajdhani / Kashi Express', classes: ['Sleeper', '3AC', '2AC', '1AC'] },
    bus: { fare: 900, duration: 12, operator: 'UP Roadways / Private' }
  },
  {
    from: 'Delhi', to: 'Goa',
    flight: { fare: 6500, duration: 2.5, operator: 'IndiGo / Air India / GoAir' },
    train: { fare: 2200, duration: 36, operator: 'Rajdhani Express', classes: ['3AC', '2AC', '1AC'] }
  },
  {
    from: 'Delhi', to: 'Rishikesh',
    train: { fare: 650, duration: 5.5, operator: 'Dehradun Express', classes: ['Sleeper', '3AC', '2AC'] },
    bus: { fare: 500, duration: 6, operator: 'UPSRTC / Private Volvo' }
  },
  {
    from: 'Mumbai', to: 'Goa',
    flight: { fare: 4200, duration: 1, operator: 'IndiGo / Air India / SpiceJet' },
    train: { fare: 900, duration: 9, operator: 'Konkan Kanya / Mandovi Express', classes: ['Sleeper', '3AC', '2AC', '1AC'] },
    bus: { fare: 600, duration: 10, operator: 'Kadamba / Paulo Travels' }
  },
  {
    from: 'Mumbai', to: 'Jaipur',
    flight: { fare: 5500, duration: 1.75, operator: 'IndiGo / Air India' },
    train: { fare: 1600, duration: 18, operator: 'Mumbai-Jaipur Express', classes: ['Sleeper', '3AC', '2AC', '1AC'] },
    bus: { fare: 1200, duration: 20, operator: 'Private Luxury Sleeper' }
  },
  {
    from: 'Mumbai', to: 'Bangalore',
    flight: { fare: 4800, duration: 1.5, operator: 'IndiGo / Air India / SpiceJet' },
    train: { fare: 1500, duration: 24, operator: 'Udyan Express / Rajdhani', classes: ['Sleeper', '3AC', '2AC', '1AC'] },
    bus: { fare: 1000, duration: 17, operator: 'KSRTC / Private Volvo' }
  },
  {
    from: 'Jaipur', to: 'Udaipur',
    train: { fare: 500, duration: 7, operator: 'Mewar Express', classes: ['Sleeper', '3AC', '2AC'] },
    bus: { fare: 350, duration: 6, operator: 'RSRTC / Private Volvo' }
  },
  {
    from: 'Jaipur', to: 'Jodhpur',
    train: { fare: 450, duration: 5, operator: 'Jodhpur Express', classes: ['Sleeper', '3AC'] },
    bus: { fare: 350, duration: 5, operator: 'RSRTC / Private' }
  },
  {
    from: 'Bangalore', to: 'Mysore',
    train: { fare: 250, duration: 2.5, operator: 'Shatabdi Express', classes: ['CC', '2AC'] },
    bus: { fare: 200, duration: 3, operator: 'KSRTC' }
  },
  {
    from: 'Bangalore', to: 'Coorg',
    bus: { fare: 400, duration: 5, operator: 'KSRTC / Private Volvo' }
  },
  {
    from: 'Chennai', to: 'Ooty',
    train: { fare: 350, duration: 7, operator: 'Nilgiri Express + Toy Train', classes: ['Sleeper', '2AC'] },
    bus: { fare: 300, duration: 8, operator: 'TNSTC / Private' }
  },
  {
    from: 'Kolkata', to: 'Darjeeling',
    train: { fare: 650, duration: 8, operator: 'Darjeeling Mail + Toy Train', classes: ['Sleeper', '3AC', '2AC'] },
    bus: { fare: 500, duration: 10, operator: 'NBSTC / Private' }
  },
  {
    from: 'Delhi', to: 'Leh',
    flight: { fare: 9500, duration: 1.5, operator: 'Air India / IndiGo / Vistara' },
    bus: { fare: 2500, duration: 30, operator: 'HRTC / Private SUV' }
  },
  {
    from: 'Jaipur', to: 'Agra',
    train: { fare: 500, duration: 4, operator: 'Jaipur-Agra Express', classes: ['Sleeper', '3AC'] },
    bus: { fare: 350, duration: 4.5, operator: 'RSRTC / Private' }
  }
];

// Helper to get routes for city pair
export function getTransportRoutes(from: string, to: string): TransportRoute | undefined {
  return TRANSPORT_ROUTES.find(
    r => (r.from === from && r.to === to) || (r.from === to && r.to === from)
  );
}

// ===========================
// CITY DATA
// ===========================

export const CITIES_DATA: CityData[] = [
  // ===========================
  // JAIPUR
  // ===========================
  {
    id: 'jaipur',
    name: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    description: 'The Pink City, capital of Rajasthan, known for its stunning forts, palaces, and vibrant bazaars.',
    tagline: 'Where royalty meets tradition',
    bestMonths: ['October', 'November', 'February', 'March'],
    peakMonths: ['December', 'January'],
    famousFor: ['Hawa Mahal', 'Amber Fort', 'Dal Baati Churma', 'Blue Pottery', 'Gem Trading'],
    localTips: [
      'Hire a local guide at Amber Fort for the best stories',
      'Shop in Johari Bazaar for authentic gems and jewelry',
      'Visit Hawa Mahal early morning to avoid crowds',
      'Try the famous lassi at Lassiwala near MI Road'
    ],
    avgDailyFoodCostINR: { budget: 400, standard: 800, luxury: 2000 },
    weatherInfo: {
      'January': { temp: '7-22°C', condition: 'Cool & Pleasant', crowd: 'High' },
      'February': { temp: '10-25°C', condition: 'Pleasant', crowd: 'High' },
      'March': { temp: '15-30°C', condition: 'Warm & Sunny', crowd: 'Medium' },
      'April': { temp: '22-38°C', condition: 'Hot', crowd: 'Low' },
      'May': { temp: '26-44°C', condition: 'Very Hot', crowd: 'Low' },
      'June': { temp: '27-42°C', condition: 'Hot & Dry', crowd: 'Low' },
      'July': { temp: '23-35°C', condition: 'Monsoon Begins', crowd: 'Low' },
      'August': { temp: '22-34°C', condition: 'Monsoon', crowd: 'Low' },
      'September': { temp: '22-34°C', condition: 'Post Monsoon', crowd: 'Medium' },
      'October': { temp: '15-30°C', condition: 'Perfect Weather', crowd: 'High' },
      'November': { temp: '10-25°C', condition: 'Cool & Clear', crowd: 'High' },
      'December': { temp: '7-22°C', condition: 'Cool & Pleasant', crowd: 'High' }
    },
    hotels: [
      {
        id: 'jpr-h1',
        name: 'Zostel Jaipur',
        rating: 4.0,
        pricePerNightINR: 500,
        pricePerNightUSD: 6,
        tier: 'budget',
        amenities: ['WiFi', 'Common Kitchen', 'Lockers', 'Tours'],
        distanceFromCenter: '1.8 km from MI Road',
        distanceFromAttraction: '3 km from Hawa Mahal',
        imageUrl: '',
        address: 'Near Badi Chaupar, Old City',
        reviewCount: 2340,
        highlights: ['Vibrant hostel community', 'Rooftop chill zone', 'Local tours available']
      },
      {
        id: 'jpr-h2',
        name: 'Hotel Pearl Palace',
        rating: 4.2,
        pricePerNightINR: 1800,
        pricePerNightUSD: 22,
        tier: 'budget',
        amenities: ['WiFi', 'Rooftop Restaurant', 'AC', 'Travel Desk'],
        distanceFromCenter: '0.5 km from MI Road',
        distanceFromAttraction: '1.5 km from Hawa Mahal',
        imageUrl: '',
        address: 'Hathroi Fort Area, Jaipur',
        reviewCount: 4560,
        highlights: ['Award-winning budget hotel', 'Rooftop café with city views', 'Excellent value']
      },
      {
        id: 'jpr-h3',
        name: 'Umaid Mahal Heritage Hotel',
        rating: 4.4,
        pricePerNightINR: 3500,
        pricePerNightUSD: 42,
        tier: 'standard',
        amenities: ['WiFi', 'Pool', 'Restaurant', 'Spa', 'Heritage Architecture'],
        distanceFromCenter: '2 km from MI Road',
        distanceFromAttraction: '4 km from Amber Fort',
        imageUrl: '',
        address: 'Civil Lines, Jaipur',
        reviewCount: 1890,
        highlights: ['Heritage property', 'Indoor pool', 'Authentic Rajasthani décor']
      },
      {
        id: 'jpr-h4',
        name: 'Trident Jaipur',
        rating: 4.6,
        pricePerNightINR: 7500,
        pricePerNightUSD: 90,
        tier: 'luxury',
        amenities: ['Pool', 'Spa', 'Multiple Restaurants', 'Gym', 'Business Center', 'Bar'],
        distanceFromCenter: '4 km from MI Road',
        distanceFromAttraction: '1 km from Amer Road',
        imageUrl: '',
        address: 'Amer Road, Jaipur',
        reviewCount: 3210,
        highlights: ['5-star property', 'Stunning pool', 'Rajasthani cultural shows']
      },
      {
        id: 'jpr-h5',
        name: 'Rambagh Palace',
        rating: 4.9,
        pricePerNightINR: 45000,
        pricePerNightUSD: 540,
        tier: 'luxury',
        amenities: ['Multiple Pools', 'Spa', 'Fine Dining', 'Tennis', 'Polo', 'Helipad', 'Concierge'],
        distanceFromCenter: '5 km from MI Road',
        distanceFromAttraction: '8 km from Amber Fort',
        imageUrl: '',
        address: 'Bhawani Singh Road, Jaipur',
        reviewCount: 5670,
        highlights: ['Former Royal Palace', 'Michelin-starred dining', 'Polo grounds']
      }
    ],
    restaurants: [
      {
        id: 'jpr-r1',
        name: 'Lassiwala',
        rating: 4.7,
        cuisineType: 'North Indian',
        avgMealCostPerPersonINR: 80,
        avgMealCostPerPersonUSD: 1,
        famousDishes: [
          { name: 'Signature Lassi', description: 'Thick, creamy clay-pot lassi, sweet or salted', priceINR: 80 },
          { name: 'Mango Lassi', description: 'Seasonal fresh mango lassi', priceINR: 100 }
        ],
        address: 'MI Road, near Niro\'s Restaurant, Jaipur',
        openingHours: '7:00 AM – 5:00 PM (Closed Tuesdays)',
        mapsUrl: 'https://maps.google.com/?q=Lassiwala+Jaipur',
        mustTry: ['Signature Lassi'],
        tier: 'budget'
      },
      {
        id: 'jpr-r2',
        name: 'Chokhi Dhani Village',
        rating: 4.5,
        cuisineType: 'Rajasthani Thali',
        avgMealCostPerPersonINR: 1200,
        avgMealCostPerPersonUSD: 14,
        famousDishes: [
          { name: 'Dal Baati Churma', description: 'Baked wheat balls with lentil curry and sweet churma', priceINR: 350 },
          { name: 'Rajasthani Thali', description: 'Complete unlimited traditional meal with 20+ items', priceINR: 1200 },
          { name: 'Ker Sangri', description: 'Desert beans and berries dry curry', priceINR: 200 }
        ],
        address: '12 Miles, Tonk Road, Jaipur',
        openingHours: '5:00 PM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Chokhi+Dhani+Jaipur',
        mustTry: ['Dal Baati Churma', 'Rajasthani Thali'],
        tier: 'standard'
      },
      {
        id: 'jpr-r3',
        name: 'Suvarna Mahal',
        rating: 4.8,
        cuisineType: 'Royal Rajasthani / Continental',
        avgMealCostPerPersonINR: 4500,
        avgMealCostPerPersonUSD: 54,
        famousDishes: [
          { name: 'Laal Maas', description: 'Fiery Rajasthani mutton curry with mathania chillies', priceINR: 1200 },
          { name: 'Mawa Kachori', description: 'Sweet stuffed pastry dessert', priceINR: 350 }
        ],
        address: 'Rambagh Palace, Bhawani Singh Road',
        openingHours: '7:00 PM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Suvarna+Mahal+Jaipur',
        mustTry: ['Laal Maas'],
        tier: 'luxury'
      },
      {
        id: 'jpr-r4',
        name: 'Peacock Rooftop Restaurant',
        rating: 4.3,
        cuisineType: 'North Indian / Chinese',
        avgMealCostPerPersonINR: 600,
        avgMealCostPerPersonUSD: 7,
        famousDishes: [
          { name: 'Rajasthani Thali', description: 'Standard thali with dal makhani, sabzi, roti', priceINR: 350 },
          { name: 'Kesar Rabdi', description: 'Saffron milk dessert', priceINR: 150 }
        ],
        address: 'Hotel Pearl Palace, Jaipur',
        openingHours: '8:00 AM – 10:30 PM',
        mapsUrl: 'https://maps.google.com/?q=Peacock+Rooftop+Jaipur',
        mustTry: ['Rajasthani Thali'],
        tier: 'budget'
      },
      {
        id: 'jpr-r5',
        name: 'Rawat Misthan Bhandar',
        rating: 4.6,
        cuisineType: 'Rajasthani Sweets & Snacks',
        avgMealCostPerPersonINR: 200,
        avgMealCostPerPersonUSD: 2,
        famousDishes: [
          { name: 'Pyaaz Kachori', description: 'Crispy pastry filled with spiced onion masala', priceINR: 40 },
          { name: 'Ghevar', description: 'Honeycomb sweet with rabdi — iconic Rajasthani dessert', priceINR: 150 },
          { name: 'Mawa Kachori', description: 'Sweet stuffed fried pastry', priceINR: 60 }
        ],
        address: 'Station Road, Sindhi Camp, Jaipur',
        openingHours: '7:00 AM – 10:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Rawat+Misthan+Bhandar+Jaipur',
        mustTry: ['Pyaaz Kachori', 'Ghevar'],
        tier: 'budget'
      }
    ],
    attractions: [
      {
        id: 'jpr-a1',
        name: 'Amber Fort (Amer Fort)',
        description: 'Magnificent hilltop fort palace overlooking Maota Lake, with mirror palace and elephant rides.',
        entryFeeINR: 200,
        entryFeeUSD: 2,
        visitingHours: '8:00 AM – 5:30 PM',
        estimatedVisitDuration: '3-4 hours',
        distanceFromCityCenter: '11 km from City Center',
        bestTimeToVisit: 'Morning (8-11 AM)',
        category: ['historical'],
        mustVisit: true,
        tips: ['Book elephant ride in advance', 'Visit during light show in evening', 'Hire guide for ₹300']
      },
      {
        id: 'jpr-a2',
        name: 'Hawa Mahal',
        description: 'Iconic five-storey palace of winds with 953 small windows, built for royal women to observe streets.',
        entryFeeINR: 50,
        entryFeeUSD: 1,
        visitingHours: '9:00 AM – 4:30 PM',
        estimatedVisitDuration: '1-2 hours',
        distanceFromCityCenter: '1 km from City Center',
        bestTimeToVisit: 'Early morning for golden hour photos',
        category: ['historical'],
        mustVisit: true,
        tips: ['Best photos from the café across the street', 'Combine with City Palace visit']
      },
      {
        id: 'jpr-a3',
        name: 'City Palace',
        description: 'Royal palace complex housing museums, courtyards, and living quarters of the Jaipur royal family.',
        entryFeeINR: 200,
        entryFeeUSD: 2,
        visitingHours: '9:30 AM – 5:00 PM',
        estimatedVisitDuration: '2-3 hours',
        distanceFromCityCenter: '1.5 km from MI Road',
        bestTimeToVisit: 'Morning',
        category: ['historical'],
        mustVisit: true,
        tips: ['Museum entry is separate', 'Photography fee applies inside']
      },
      {
        id: 'jpr-a4',
        name: 'Jantar Mantar Observatory',
        description: 'UNESCO World Heritage Site — 19 astronomical instruments built by Maharaja Jai Singh II.',
        entryFeeINR: 200,
        entryFeeUSD: 2,
        visitingHours: '9:00 AM – 4:30 PM',
        estimatedVisitDuration: '1-1.5 hours',
        distanceFromCityCenter: '1.5 km from MI Road',
        bestTimeToVisit: 'Morning',
        category: ['historical'],
        mustVisit: false,
        tips: ['Get audio guide for ₹100', 'Combine with City Palace']
      },
      {
        id: 'jpr-a5',
        name: 'Nahargarh Fort',
        description: 'Hilltop fort offering panoramic city views, especially stunning at sunset.',
        entryFeeINR: 50,
        entryFeeUSD: 1,
        visitingHours: '10:00 AM – 5:30 PM',
        estimatedVisitDuration: '2-3 hours',
        distanceFromCityCenter: '6 km',
        bestTimeToVisit: 'Sunset (4-6 PM)',
        category: ['historical', 'nature'],
        mustVisit: false,
        tips: ['The rooftop café has amazing views', 'Visit at sunset for best experience']
      }
    ],
    activities: [
      {
        id: 'jpr-act1',
        name: 'Hot Air Balloon Ride',
        description: 'Sunrise hot air balloon ride over the Pink City with stunning aerial views of forts and palaces.',
        costPerPersonINR: 8500,
        costPerPersonUSD: 102,
        durationHours: 1.5,
        difficulty: 'Easy',
        bestSeason: 'Winter',
        interests: ['adventure', 'nature'],
        location: 'Jaipur outskirts',
        operator: 'Sky Waltz Balloon Safari',
        ageLimit: '5+ years',
        included: ['Hotel pickup', 'Champagne breakfast', 'Certificate']
      },
      {
        id: 'jpr-act2',
        name: 'Elephant Village Experience',
        description: 'Spend a morning with rescued elephants — bathe, feed, and interact ethically.',
        costPerPersonINR: 3500,
        costPerPersonUSD: 42,
        durationHours: 3,
        difficulty: 'Easy',
        bestSeason: 'Winter',
        interests: ['nature', 'family'],
        location: 'Hathi Gaon, Jaipur',
        included: ['Elephant interaction', 'Morning meal', 'Photo session']
      },
      {
        id: 'jpr-act3',
        name: 'Rajasthani Cooking Class',
        description: 'Learn to cook authentic Dal Baati Churma, Laal Maas, and Ghevar with a local family.',
        costPerPersonINR: 2000,
        costPerPersonUSD: 24,
        durationHours: 3,
        difficulty: 'Easy',
        bestSeason: 'All Year',
        interests: ['food', 'family'],
        location: 'Old City, Jaipur',
        included: ['All ingredients', 'Recipe book', 'Lunch']
      }
    ]
  },

  // ===========================
  // MUMBAI
  // ===========================
  {
    id: 'mumbai',
    name: 'Mumbai',
    state: 'Maharashtra',
    country: 'India',
    description: 'The City of Dreams — India\'s financial capital with Bollywood glamour, colonial architecture, street food, and a vibrant nightlife.',
    tagline: 'Where dreams become reality',
    bestMonths: ['November', 'December', 'January', 'February', 'March'],
    peakMonths: ['December', 'January'],
    famousFor: ['Vada Pav', 'Marine Drive', 'Bollywood', 'Gateway of India', 'Dabbawalas'],
    localTips: [
      'Use local trains for fast intercity travel (buy tourist pass)',
      'Eat Vada Pav at Anand Stall near Churchgate for the authentic experience',
      'Visit Marine Drive at night for the "Queen\'s Necklace" view',
      'Auto-rickshaws only go in suburbs, take cabs/Metro in South Mumbai'
    ],
    avgDailyFoodCostINR: { budget: 500, standard: 1200, luxury: 3500 },
    weatherInfo: {
      'January': { temp: '17-31°C', condition: 'Pleasant & Clear', crowd: 'High' },
      'February': { temp: '19-32°C', condition: 'Pleasant', crowd: 'Medium' },
      'March': { temp: '22-35°C', condition: 'Warm', crowd: 'Medium' },
      'April': { temp: '25-38°C', condition: 'Hot & Humid', crowd: 'Low' },
      'May': { temp: '27-38°C', condition: 'Hot & Humid', crowd: 'Low' },
      'June': { temp: '27-32°C', condition: 'Heavy Monsoon', crowd: 'Low' },
      'July': { temp: '26-30°C', condition: 'Peak Monsoon', crowd: 'Low' },
      'August': { temp: '26-30°C', condition: 'Monsoon', crowd: 'Low' },
      'September': { temp: '26-32°C', condition: 'Post Monsoon', crowd: 'Medium' },
      'October': { temp: '24-35°C', condition: 'Post Monsoon', crowd: 'Medium' },
      'November': { temp: '20-33°C', condition: 'Pleasant', crowd: 'High' },
      'December': { temp: '17-31°C', condition: 'Cool & Clear', crowd: 'High' }
    },
    hotels: [
      {
        id: 'mum-h1',
        name: 'Zostel Mumbai (Colaba)',
        rating: 4.1,
        pricePerNightINR: 700,
        pricePerNightUSD: 8,
        tier: 'budget',
        amenities: ['WiFi', 'Common Area', 'Locker', 'Café'],
        distanceFromCenter: '0.5 km from Gateway of India',
        distanceFromAttraction: '5 min walk to Gateway of India',
        imageUrl: '',
        address: 'Colaba, South Mumbai',
        reviewCount: 3200,
        highlights: ['Prime Colaba location', 'Close to tourist spots', 'Vibrant hostel']
      },
      {
        id: 'mum-h2',
        name: 'Abode Bombay Boutique Hotel',
        rating: 4.4,
        pricePerNightINR: 4500,
        pricePerNightUSD: 54,
        tier: 'standard',
        amenities: ['WiFi', 'Restaurant', 'Bar', 'Terrace', 'AC'],
        distanceFromCenter: '1 km from Churchgate',
        distanceFromAttraction: '2 km from Gateway of India',
        imageUrl: '',
        address: 'Marine Lines, South Mumbai',
        reviewCount: 1800,
        highlights: ['Heritage building', 'Art deco rooms', 'Excellent service']
      },
      {
        id: 'mum-h3',
        name: 'The Gordon House Hotel',
        rating: 4.3,
        pricePerNightINR: 6500,
        pricePerNightUSD: 78,
        tier: 'standard',
        amenities: ['WiFi', 'Restaurant', 'Bar', 'Gym', 'AC'],
        distanceFromCenter: '0.3 km from Colaba Causeway',
        distanceFromAttraction: '0.5 km from Gateway of India',
        imageUrl: '',
        address: 'Battery Street, Colaba, Mumbai',
        reviewCount: 2400,
        highlights: ['Excellent Colaba location', 'Trendy interiors', 'Rooftop bar']
      },
      {
        id: 'mum-h4',
        name: 'ITC Maratha',
        rating: 4.7,
        pricePerNightINR: 18000,
        pricePerNightUSD: 216,
        tier: 'luxury',
        amenities: ['Multiple Pools', 'Spa', '5 Restaurants', 'Gym', 'Tennis', 'Business Center'],
        distanceFromCenter: '3 km from Airport',
        distanceFromAttraction: '8 km from Gateway of India',
        imageUrl: '',
        address: 'Sahar Airport Road, Andheri East',
        reviewCount: 4500,
        highlights: ['5-star luxury', 'Award-winning Dum Pukht restaurant', 'Massive spa']
      },
      {
        id: 'mum-h5',
        name: 'The Taj Mahal Palace',
        rating: 4.9,
        pricePerNightINR: 35000,
        pricePerNightUSD: 420,
        tier: 'luxury',
        amenities: ['Pool', 'Spa', '7 Restaurants', 'Luxury Shopping', 'Heritage Tours', 'Butler Service'],
        distanceFromCenter: '0.1 km from Gateway of India',
        distanceFromAttraction: 'Directly facing Gateway of India',
        imageUrl: '',
        address: 'Apollo Bunder, Colaba, Mumbai',
        reviewCount: 8900,
        highlights: ['Icon of Mumbai', 'Legendary heritage hotel', 'Wasabi & Masala Kraft restaurants']
      }
    ],
    restaurants: [
      {
        id: 'mum-r1',
        name: 'Anand Stall (Vada Pav Wala)',
        rating: 4.8,
        cuisineType: 'Street Food / Mumbai Snacks',
        avgMealCostPerPersonINR: 50,
        avgMealCostPerPersonUSD: 1,
        famousDishes: [
          { name: 'Vada Pav', description: 'Mumbai\'s burger — spiced potato fritter in soft bun with chutneys', priceINR: 20 },
          { name: 'Misal Pav', description: 'Spicy sprouted moth beans curry with pav bread', priceINR: 60 }
        ],
        address: 'Near Churchgate Station, Mumbai',
        openingHours: '8:00 AM – 9:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Anand+Stall+Churchgate+Mumbai',
        mustTry: ['Vada Pav'],
        tier: 'budget'
      },
      {
        id: 'mum-r2',
        name: 'Bademiya',
        rating: 4.4,
        cuisineType: 'Mughlai / Kebabs',
        avgMealCostPerPersonINR: 400,
        avgMealCostPerPersonUSD: 5,
        famousDishes: [
          { name: 'Seekh Kebab Roll', description: 'Juicy minced meat kebab wrapped in paratha with onion chutney', priceINR: 150 },
          { name: 'Bombay Biryani', description: 'Mumbai-style aromatic rice with fried potato and meat', priceINR: 300 }
        ],
        address: 'Tulloch Road, Behind Taj Hotel, Colaba',
        openingHours: '6:30 PM – 4:00 AM',
        mapsUrl: 'https://maps.google.com/?q=Bademiya+Colaba+Mumbai',
        mustTry: ['Seekh Kebab Roll'],
        tier: 'budget'
      },
      {
        id: 'mum-r3',
        name: 'Café Mondegar',
        rating: 4.3,
        cuisineType: 'Continental / Mumbai Café',
        avgMealCostPerPersonINR: 600,
        avgMealCostPerPersonUSD: 7,
        famousDishes: [
          { name: 'Chicken Peri Peri', description: 'Classic Portuguese-inspired grilled chicken', priceINR: 350 },
          { name: 'Club Sandwich', description: 'Mumbai café staple with cold cuts and veggies', priceINR: 280 }
        ],
        address: 'Colaba Causeway, Mumbai',
        openingHours: '8:00 AM – Midnight',
        mapsUrl: 'https://maps.google.com/?q=Cafe+Mondegar+Colaba',
        mustTry: ['Chicken Peri Peri'],
        tier: 'standard'
      },
      {
        id: 'mum-r4',
        name: 'Mahesh Lunch Home',
        rating: 4.5,
        cuisineType: 'Coastal / Seafood',
        avgMealCostPerPersonINR: 1200,
        avgMealCostPerPersonUSD: 14,
        famousDishes: [
          { name: 'Butter Garlic Crab', description: 'Fresh Mumbai crab in butter garlic sauce — legendary dish', priceINR: 900 },
          { name: 'Prawn Koliwada', description: 'Crispy fried prawns in spicy batter', priceINR: 450 }
        ],
        address: 'Fort, CST Road, Mumbai',
        openingHours: '11:30 AM – 3:30 PM, 6:30 PM – 11:30 PM',
        mapsUrl: 'https://maps.google.com/?q=Mahesh+Lunch+Home+Mumbai',
        mustTry: ['Butter Garlic Crab'],
        tier: 'standard'
      },
      {
        id: 'mum-r5',
        name: 'Wasabi by Morimoto',
        rating: 4.7,
        cuisineType: 'Japanese / Modern Asian',
        avgMealCostPerPersonINR: 5000,
        avgMealCostPerPersonUSD: 60,
        famousDishes: [
          { name: 'Omakase Set', description: 'Chef\'s choice premium Japanese multi-course', priceINR: 8000 },
          { name: 'Toro Sashimi', description: 'Premium blue-fin tuna, flown fresh', priceINR: 1500 }
        ],
        address: 'Taj Mahal Palace Hotel, Colaba',
        openingHours: '12:30 PM – 2:30 PM, 7:30 PM – 11:30 PM',
        mapsUrl: 'https://maps.google.com/?q=Wasabi+Taj+Mahal+Palace+Mumbai',
        mustTry: ['Omakase Set'],
        tier: 'luxury'
      }
    ],
    attractions: [
      {
        id: 'mum-a1',
        name: 'Gateway of India',
        description: 'Iconic 26m basalt arch built in 1924, overlooking the Arabian Sea. Mumbai\'s most recognizable landmark.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '24 hours',
        estimatedVisitDuration: '1 hour',
        distanceFromCityCenter: '0 km (South Mumbai)',
        bestTimeToVisit: 'Early morning or sunset',
        category: ['historical'],
        mustVisit: true,
        tips: ['Take Elephanta Cave ferry from here', 'Best photos at sunrise', 'Watch for hawkers']
      },
      {
        id: 'mum-a2',
        name: 'Marine Drive',
        description: 'The "Queen\'s Necklace" — 3.6 km seafront promenade along the Arabian Sea, magical at night.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '24 hours',
        estimatedVisitDuration: '1.5 hours',
        distanceFromCityCenter: '2 km',
        bestTimeToVisit: 'Evening / Night',
        category: ['nature'],
        mustVisit: true,
        tips: ['Walk the full promenade', 'Grab bhel puri from street stalls', 'Watch sunset from here']
      },
      {
        id: 'mum-a3',
        name: 'Elephanta Caves',
        description: 'UNESCO World Heritage rock-cut cave temples dedicated to Lord Shiva, on Elephanta Island.',
        entryFeeINR: 600,
        entryFeeUSD: 7,
        visitingHours: '9:00 AM – 5:30 PM (Closed Mondays)',
        estimatedVisitDuration: '4-5 hours (including ferry)',
        distanceFromCityCenter: '10 km by ferry from Gateway',
        bestTimeToVisit: 'Morning (9-11 AM)',
        category: ['historical', 'religious'],
        mustVisit: true,
        tips: ['Ferry departs Gateway of India', 'Hire guide on island', 'Carry water & snacks']
      },
      {
        id: 'mum-a4',
        name: 'Dharavi (Slum Tour)',
        description: 'Eye-opening community tour of one of Asia\'s largest informal settlements — see its industries, art, and resilience.',
        entryFeeINR: 500,
        entryFeeUSD: 6,
        visitingHours: '9:00 AM – 5:00 PM',
        estimatedVisitDuration: '2-3 hours',
        distanceFromCityCenter: '8 km from South Mumbai',
        bestTimeToVisit: 'Morning on weekdays',
        category: ['historical'],
        mustVisit: false,
        tips: ['Book with Reality Tours for responsible tourism', 'No photos of residents', 'All profits help community']
      },
      {
        id: 'mum-a5',
        name: 'Chhatrapati Shivaji Maharaj Terminus (CST)',
        description: 'UNESCO World Heritage Victorian-era railway station, a masterpiece of Victorian Gothic architecture.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '24 hours',
        estimatedVisitDuration: '1 hour',
        distanceFromCityCenter: '2 km',
        bestTimeToVisit: 'Anytime (less crowded in mornings)',
        category: ['historical'],
        mustVisit: false,
        tips: ['Best viewed from outside for photos', 'Working station — be cautious of crowds during rush hours']
      }
    ],
    activities: [
      {
        id: 'mum-act1',
        name: 'Mumbai Street Food Walk',
        description: 'Guided 3-hour walk through Mumbai\'s legendary street food haunts — Vada Pav, Pav Bhaji, Kebabs and more.',
        costPerPersonINR: 1500,
        costPerPersonUSD: 18,
        durationHours: 3,
        difficulty: 'Easy',
        bestSeason: 'Winter',
        interests: ['food', 'family'],
        location: 'Colaba & Fort Area, Mumbai',
        included: ['8-10 food tastings', 'Guide', 'Water bottle']
      },
      {
        id: 'mum-act2',
        name: 'Bollywood Studio Tour',
        description: 'Behind-the-scenes tour of Film City — see live sets, costumes, and movie magic.',
        costPerPersonINR: 1000,
        costPerPersonUSD: 12,
        durationHours: 3,
        difficulty: 'Easy',
        bestSeason: 'All Year',
        interests: ['family', 'nightlife'],
        location: 'Film City, Goregaon, Mumbai',
        included: ['Studio access', 'Guide', 'Photo opportunity']
      }
    ]
  },

  // ===========================
  // GOA
  // ===========================
  {
    id: 'goa',
    name: 'Goa',
    state: 'Goa',
    country: 'India',
    description: 'India\'s beach paradise — perfect white sand beaches, water sports, Portuguese heritage, seafood, and legendary nightlife.',
    tagline: 'Sun, sand, and serenity',
    bestMonths: ['November', 'December', 'January', 'February', 'March'],
    peakMonths: ['December', 'January'],
    famousFor: ['Beaches', 'Seafood', 'Water Sports', 'Churches', 'Nightlife', 'Feni'],
    localTips: [
      'Rent a scooter for ₹300-400/day — best way to explore',
      'Visit Anjuna Flea Market on Wednesdays',
      'Try feni (cashew alcohol) responsibly — local specialty',
      'Go to Baga Beach for water sports, Palolem for peace'
    ],
    avgDailyFoodCostINR: { budget: 600, standard: 1500, luxury: 4000 },
    weatherInfo: {
      'January': { temp: '20-33°C', condition: 'Perfect Beach Weather', crowd: 'High' },
      'February': { temp: '21-33°C', condition: 'Perfect', crowd: 'High' },
      'March': { temp: '23-35°C', condition: 'Warm & Pleasant', crowd: 'Medium' },
      'April': { temp: '26-38°C', condition: 'Hot', crowd: 'Low' },
      'May': { temp: '27-38°C', condition: 'Hot & Pre-Monsoon', crowd: 'Low' },
      'June': { temp: '26-32°C', condition: 'Monsoon — Most Shacks Closed', crowd: 'Low' },
      'July': { temp: '25-30°C', condition: 'Heavy Monsoon', crowd: 'Low' },
      'August': { temp: '25-30°C', condition: 'Monsoon', crowd: 'Low' },
      'September': { temp: '25-31°C', condition: 'End of Monsoon', crowd: 'Low' },
      'October': { temp: '25-34°C', condition: 'Opening Season', crowd: 'Medium' },
      'November': { temp: '22-33°C', condition: 'Season Begins', crowd: 'High' },
      'December': { temp: '20-33°C', condition: 'Peak Season', crowd: 'High' }
    },
    hotels: [
      {
        id: 'goa-h1',
        name: 'Jungle Party Hostel',
        rating: 4.2,
        pricePerNightINR: 600,
        pricePerNightUSD: 7,
        tier: 'budget',
        amenities: ['WiFi', 'Pool', 'Bar', 'Events', 'Lockers'],
        distanceFromCenter: '0.5 km from Baga Beach',
        distanceFromAttraction: '2 min walk to beach',
        imageUrl: '',
        address: 'Calangute-Baga Road, North Goa',
        reviewCount: 2800,
        highlights: ['Pool parties', 'Social atmosphere', 'Beach proximity']
      },
      {
        id: 'goa-h2',
        name: 'Casa Baga Resort',
        rating: 4.3,
        pricePerNightINR: 3500,
        pricePerNightUSD: 42,
        tier: 'standard',
        amenities: ['Pool', 'WiFi', 'Restaurant', 'Bar', 'AC'],
        distanceFromCenter: '0.2 km from Baga Beach',
        distanceFromAttraction: '3 min walk to beach',
        imageUrl: '',
        address: 'Baga Beach Road, North Goa',
        reviewCount: 1950,
        highlights: ['Beach proximity', 'Good pool', 'Complimentary breakfast available']
      },
      {
        id: 'goa-h3',
        name: 'The Postcard Cuelim',
        rating: 4.6,
        pricePerNightINR: 15000,
        pricePerNightUSD: 180,
        tier: 'luxury',
        amenities: ['Private Pool Villas', 'Spa', 'Restaurant', 'Bar', 'Rice Paddy Views'],
        distanceFromCenter: '10 km from Calangute',
        distanceFromAttraction: '15 km from Palolem Beach',
        imageUrl: '',
        address: 'Cuelim Village, South Goa',
        reviewCount: 1200,
        highlights: ['Private pool rooms', 'Paddy field setting', 'Award-winning resort']
      },
      {
        id: 'goa-h4',
        name: 'Taj Exotica Goa',
        rating: 4.8,
        pricePerNightINR: 28000,
        pricePerNightUSD: 336,
        tier: 'luxury',
        amenities: ['3 Pools', 'Spa', '6 Restaurants', 'Private Beach', 'Watersports', 'Tennis'],
        distanceFromCenter: '12 km from Panaji',
        distanceFromAttraction: 'Private beach access',
        imageUrl: '',
        address: 'Calwaddo, Benaulim, South Goa',
        reviewCount: 5600,
        highlights: ['Largest pool in Goa', 'Private beach', 'Jiva Spa']
      },
      {
        id: 'goa-h5',
        name: 'Purple Nest Hostel Panaji',
        rating: 4.1,
        pricePerNightINR: 550,
        pricePerNightUSD: 7,
        tier: 'budget',
        amenities: ['WiFi', 'Common Area', 'Kitchen', 'Bike Rental'],
        distanceFromCenter: '0.5 km from Panaji Center',
        distanceFromAttraction: '5 km from Beaches',
        imageUrl: '',
        address: 'Panaji, North Goa',
        reviewCount: 1600,
        highlights: ['Great for solo travelers', 'Central location', 'Helpful staff']
      }
    ],
    restaurants: [
      {
        id: 'goa-r1',
        name: 'Vinayak Family Restaurant',
        rating: 4.5,
        cuisineType: 'Goan Seafood',
        avgMealCostPerPersonINR: 600,
        avgMealCostPerPersonUSD: 7,
        famousDishes: [
          { name: 'Fish Curry Rice', description: 'Classic Goan coconut fish curry with steamed rice — the soul of Goa', priceINR: 250 },
          { name: 'Prawn Recheado', description: 'Stuffed prawns with spicy Goan recheado masala', priceINR: 450 },
          { name: 'Crab Xacuti', description: 'Crab in rich roasted coconut and spice gravy', priceINR: 600 }
        ],
        address: 'Holiday Street, Mapusa, North Goa',
        openingHours: '11:00 AM – 4:00 PM, 7:00 PM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Vinayak+Restaurant+Mapusa+Goa',
        mustTry: ['Fish Curry Rice', 'Prawn Recheado'],
        tier: 'budget'
      },
      {
        id: 'goa-r2',
        name: 'Curlies Beach Shack',
        rating: 4.3,
        cuisineType: 'Beach Shack / Continental / Goan',
        avgMealCostPerPersonINR: 900,
        avgMealCostPerPersonUSD: 11,
        famousDishes: [
          { name: 'Seafood Platter', description: 'Fresh catch of the day — lobster, prawns, fish grilled or fried', priceINR: 1500 },
          { name: 'Sol Kadhi', description: 'Kokum and coconut milk digestive drink', priceINR: 80 }
        ],
        address: 'Anjuna Beach, North Goa',
        openingHours: '9:00 AM – 11:00 PM (Season only Oct-May)',
        mapsUrl: 'https://maps.google.com/?q=Curlies+Anjuna+Beach+Goa',
        mustTry: ['Seafood Platter'],
        tier: 'standard'
      },
      {
        id: 'goa-r3',
        name: 'Gunpowder',
        rating: 4.6,
        cuisineType: 'South Indian / Kerala / Goan',
        avgMealCostPerPersonINR: 800,
        avgMealCostPerPersonUSD: 10,
        famousDishes: [
          { name: 'Malabar Prawn Curry', description: 'Coastal Kerala-style prawn in coconut curry', priceINR: 600 },
          { name: 'Appam with Stew', description: 'Lacy rice pancakes with coconut vegetable stew', priceINR: 300 }
        ],
        address: 'Assagao, North Goa',
        openingHours: '12:30 PM – 4:00 PM, 7:30 PM – 11:30 PM',
        mapsUrl: 'https://maps.google.com/?q=Gunpowder+Assagao+Goa',
        mustTry: ['Malabar Prawn Curry'],
        tier: 'standard'
      },
      {
        id: 'goa-r4',
        name: 'Martin\'s Corner',
        rating: 4.4,
        cuisineType: 'Goan / Seafood',
        avgMealCostPerPersonINR: 1200,
        avgMealCostPerPersonUSD: 14,
        famousDishes: [
          { name: 'Chicken Cafreal', description: 'Goan green herb-marinated grilled chicken — must-try', priceINR: 600 },
          { name: 'Beef Steak', description: 'Goan-style beef steak with local spices', priceINR: 800 }
        ],
        address: 'Betalbatim, South Goa',
        openingHours: '11:00 AM – 3:30 PM, 6:30 PM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Martins+Corner+Goa',
        mustTry: ['Chicken Cafreal'],
        tier: 'standard'
      },
      {
        id: 'goa-r5',
        name: 'Cavatina',
        rating: 4.7,
        cuisineType: 'Mediterranean / Fine Dining',
        avgMealCostPerPersonINR: 3500,
        avgMealCostPerPersonUSD: 42,
        famousDishes: [
          { name: 'Lobster Thermidor', description: 'Freshly caught Goan lobster in classic cream sauce', priceINR: 2500 },
          { name: 'Bebinca', description: 'Traditional 16-layer Goan coconut dessert', priceINR: 350 }
        ],
        address: 'Taj Exotica, Benaulim, South Goa',
        openingHours: '7:00 PM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Cavatina+Taj+Exotica+Goa',
        mustTry: ['Lobster Thermidor', 'Bebinca'],
        tier: 'luxury'
      }
    ],
    attractions: [
      {
        id: 'goa-a1',
        name: 'Baga Beach',
        description: 'Goa\'s most popular and vibrant beach — water sports, beach shacks, nightlife, and water activities.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '24 hours',
        estimatedVisitDuration: '3-5 hours',
        distanceFromCityCenter: '16 km from Panaji',
        bestTimeToVisit: 'Morning for sports, evening for vibe',
        category: ['nature', 'adventure', 'nightlife'],
        mustVisit: true,
        tips: ['Water sports available 9 AM – 5 PM', 'Bargain for water sports prices', 'Try beachside shacks for lunch']
      },
      {
        id: 'goa-a2',
        name: 'Basilica of Bom Jesus',
        description: 'UNESCO World Heritage 400+ year old Baroque church housing the remains of St. Francis Xavier.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '9:00 AM – 6:00 PM',
        estimatedVisitDuration: '1-1.5 hours',
        distanceFromCityCenter: '9 km from Panaji (Old Goa)',
        bestTimeToVisit: 'Morning',
        category: ['historical', 'religious'],
        mustVisit: true,
        tips: ['Combine with Se Cathedral nearby', 'Photography allowed inside', 'Dress modestly']
      },
      {
        id: 'goa-a3',
        name: 'Dudhsagar Waterfalls',
        description: 'One of India\'s tallest waterfalls (310m) — spectacular milk-white cascades deep in the Bhagwan Mahavir Wildlife Sanctuary.',
        entryFeeINR: 400,
        entryFeeUSD: 5,
        visitingHours: '6:00 AM – 5:00 PM (Monsoon closed)',
        estimatedVisitDuration: '5-6 hours (full day trip)',
        distanceFromCityCenter: '60 km from Panaji',
        bestTimeToVisit: 'October to March',
        category: ['nature', 'adventure'],
        mustVisit: true,
        tips: ['Book jeep safari in advance', 'Carry waterproof bags', 'Best after monsoon (Oct-Nov)']
      },
      {
        id: 'goa-a4',
        name: 'Anjuna Flea Market',
        description: 'Famous Wednesday flea market with handicrafts, clothes, spices, jewelry, and antiques.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: 'Wednesdays 8:00 AM – Sunset',
        estimatedVisitDuration: '2-3 hours',
        distanceFromCityCenter: '21 km from Panaji',
        bestTimeToVisit: 'Morning for better selection',
        category: ['shopping'],
        mustVisit: false,
        tips: ['Bargain hard — first price is always inflated', 'Try local snacks', 'Cash preferred']
      },
      {
        id: 'goa-a5',
        name: 'Palolem Beach',
        description: 'Goa\'s most beautiful crescent-shaped beach — calm, scenic, perfect for swimming and kayaking.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '24 hours',
        estimatedVisitDuration: '3-4 hours',
        distanceFromCityCenter: '38 km from Margao',
        bestTimeToVisit: 'Morning for calm waters',
        category: ['nature'],
        mustVisit: true,
        tips: ['Kayak rent ₹300/hr', 'Silent disco nights every week', 'Best beach for families']
      }
    ],
    activities: [
      {
        id: 'goa-act1',
        name: 'Scuba Diving',
        description: 'Explore Goa\'s coral reefs, shipwrecks, and tropical marine life with PADI-certified instructors.',
        costPerPersonINR: 4500,
        costPerPersonUSD: 54,
        durationHours: 4,
        difficulty: 'Moderate',
        bestSeason: 'Winter',
        interests: ['adventure', 'nature'],
        location: 'Grande Island, Goa',
        operator: 'Barracuda Diving / Goa Diving',
        ageLimit: '10+ years',
        included: ['Equipment', 'Instructor', 'Theory session', 'Boat ride']
      },
      {
        id: 'goa-act2',
        name: 'Parasailing',
        description: 'Soar above Baga Beach with stunning aerial views of the Arabian Sea and coastline.',
        costPerPersonINR: 1500,
        costPerPersonUSD: 18,
        durationHours: 0.5,
        difficulty: 'Easy',
        bestSeason: 'Winter',
        interests: ['adventure'],
        location: 'Baga Beach, North Goa',
        ageLimit: '5+ years',
        included: ['Life jacket', 'Harness', 'Speedboat ride']
      },
      {
        id: 'goa-act3',
        name: 'Dolphin Watching Cruise',
        description: 'Morning boat cruise to spot Goa\'s playful spinner dolphins in their natural habitat.',
        costPerPersonINR: 500,
        costPerPersonUSD: 6,
        durationHours: 2,
        difficulty: 'Easy',
        bestSeason: 'Winter',
        interests: ['nature', 'family'],
        location: 'Various beaches, Goa',
        included: ['Boat ride', 'Life jacket', 'Guide']
      }
    ]
  },

  // ===========================
  // DELHI
  // ===========================
  {
    id: 'delhi',
    name: 'Delhi',
    state: 'Delhi',
    country: 'India',
    description: 'India\'s capital — a thriving metropolis blending Mughal splendour, colonial architecture, incredible street food, and modern energy.',
    tagline: 'Where every lane tells a story',
    bestMonths: ['October', 'November', 'February', 'March'],
    peakMonths: ['December', 'January'],
    famousFor: ['Red Fort', 'India Gate', 'Chandni Chowk', 'Chaat', 'Mughal Heritage'],
    localTips: [
      'Delhi Metro is the best and cheapest way to travel',
      'Avoid Old Delhi during afternoon peak heat in summer',
      'Negotiate auto-rickshaw fares before boarding',
      'Try Paranthe Wali Gali in Chandni Chowk for amazing stuffed parathas'
    ],
    avgDailyFoodCostINR: { budget: 400, standard: 900, luxury: 2500 },
    weatherInfo: {
      'January': { temp: '5-21°C', condition: 'Cold & Foggy', crowd: 'High' },
      'February': { temp: '8-24°C', condition: 'Pleasant', crowd: 'High' },
      'March': { temp: '14-29°C', condition: 'Warm & Nice', crowd: 'Medium' },
      'April': { temp: '20-37°C', condition: 'Hot', crowd: 'Low' },
      'May': { temp: '25-43°C', condition: 'Very Hot', crowd: 'Low' },
      'June': { temp: '27-43°C', condition: 'Extremely Hot', crowd: 'Low' },
      'July': { temp: '25-37°C', condition: 'Monsoon', crowd: 'Low' },
      'August': { temp: '24-36°C', condition: 'Monsoon', crowd: 'Low' },
      'September': { temp: '22-35°C', condition: 'Post Monsoon', crowd: 'Medium' },
      'October': { temp: '15-33°C', condition: 'Perfect Weather', crowd: 'High' },
      'November': { temp: '8-28°C', condition: 'Cool & Crisp', crowd: 'High' },
      'December': { temp: '5-22°C', condition: 'Cold & Clear', crowd: 'High' }
    },
    hotels: [
      {
        id: 'del-h1',
        name: 'Moustache Hostel Delhi',
        rating: 4.3,
        pricePerNightINR: 600,
        pricePerNightUSD: 7,
        tier: 'budget',
        amenities: ['WiFi', 'Common Room', 'Café', 'Tours', 'Lockers'],
        distanceFromCenter: '2 km from Connaught Place',
        distanceFromAttraction: '3 km from Red Fort',
        imageUrl: '',
        address: 'Karol Bagh, Delhi',
        reviewCount: 3900,
        highlights: ['India\'s top-rated hostel chain', 'Great community', 'Delhi city tours offered']
      },
      {
        id: 'del-h2',
        name: 'Bloom Hotel CP',
        rating: 4.4,
        pricePerNightINR: 3200,
        pricePerNightUSD: 38,
        tier: 'standard',
        amenities: ['WiFi', 'Restaurant', 'Bar', 'AC', 'Gym'],
        distanceFromCenter: '0.5 km from Connaught Place',
        distanceFromAttraction: '1.5 km from India Gate',
        imageUrl: '',
        address: 'Connaught Place, New Delhi',
        reviewCount: 2200,
        highlights: ['Prime CP location', 'Trendy interiors', 'Good dining options']
      },
      {
        id: 'del-h3',
        name: 'Hyatt Regency Delhi',
        rating: 4.6,
        pricePerNightINR: 12000,
        pricePerNightUSD: 144,
        tier: 'luxury',
        amenities: ['Pool', 'Spa', '6 Restaurants', 'Gym', 'Tennis', 'Business Center'],
        distanceFromCenter: '8 km from Connaught Place',
        distanceFromAttraction: '4 km from Qutub Minar',
        imageUrl: '',
        address: 'Bhikaji Cama Place, New Delhi',
        reviewCount: 5400,
        highlights: ['5-star luxury', 'La Piazza Italian restaurant', 'Excellent spa']
      },
      {
        id: 'del-h4',
        name: 'The Leela Palace New Delhi',
        rating: 4.9,
        pricePerNightINR: 28000,
        pricePerNightUSD: 336,
        tier: 'luxury',
        amenities: ['Outdoor Pool', 'Spa', '5 Restaurants', 'Concierge', 'Limousine', 'Butler'],
        distanceFromCenter: '5 km from Connaught Place',
        distanceFromAttraction: '3 km from Humayun\'s Tomb',
        imageUrl: '',
        address: 'Diplomatic Enclave, Chanakyapuri, New Delhi',
        reviewCount: 7200,
        highlights: ['India\'s best hotel', 'Next to embassies', 'Royal Rajasthani décor']
      },
      {
        id: 'del-h5',
        name: 'Hotel Intercontinental Eros',
        rating: 4.5,
        pricePerNightINR: 8500,
        pricePerNightUSD: 102,
        tier: 'standard',
        amenities: ['Pool', 'Multiple Restaurants', 'Bar', 'Gym', 'Spa'],
        distanceFromCenter: '0.5 km from Connaught Place',
        distanceFromAttraction: '2 km from India Gate',
        imageUrl: '',
        address: 'Barakhamba Road, Connaught Place',
        reviewCount: 3800,
        highlights: ['Excellent central location', 'Dum Pukht biryani restaurant', 'Business friendly']
      }
    ],
    restaurants: [
      {
        id: 'del-r1',
        name: 'Paranthe Wali Gali',
        rating: 4.5,
        cuisineType: 'North Indian Street Food',
        avgMealCostPerPersonINR: 150,
        avgMealCostPerPersonUSD: 2,
        famousDishes: [
          { name: 'Aloo Paratha', description: 'Crispy stuffed flatbread with spiced potato, dollop of butter & pickle', priceINR: 80 },
          { name: 'Matar Paneer Paratha', description: 'Flatbread stuffed with peas and cottage cheese', priceINR: 100 },
          { name: 'Rabri Paratha', description: 'Sweet condensed milk paratha — unique dessert version', priceINR: 120 }
        ],
        address: 'Paranthe Wali Gali, Chandni Chowk, Delhi',
        openingHours: '9:00 AM – 9:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Paranthe+Wali+Gali+Chandni+Chowk',
        mustTry: ['Aloo Paratha'],
        tier: 'budget'
      },
      {
        id: 'del-r2',
        name: 'Karim\'s',
        rating: 4.6,
        cuisineType: 'Mughlai / Kebabs',
        avgMealCostPerPersonINR: 500,
        avgMealCostPerPersonUSD: 6,
        famousDishes: [
          { name: 'Mutton Burra Kebab', description: 'Smoky marinated mutton chops, slow-cooked — legendary', priceINR: 450 },
          { name: 'Nihari', description: 'Slow-cooked mutton shank stew eaten for breakfast', priceINR: 350 },
          { name: 'Sheermal', description: 'Saffron flatbread for dipping', priceINR: 80 }
        ],
        address: 'Jama Masjid Gate No. 1, Old Delhi',
        openingHours: '9:00 AM – 11:30 PM',
        mapsUrl: 'https://maps.google.com/?q=Karims+Delhi',
        mustTry: ['Mutton Burra Kebab', 'Nihari'],
        tier: 'budget'
      },
      {
        id: 'del-r3',
        name: 'Indian Accent',
        rating: 4.8,
        cuisineType: 'Modern Indian Fine Dining',
        avgMealCostPerPersonINR: 5000,
        avgMealCostPerPersonUSD: 60,
        famousDishes: [
          { name: 'Meetha Achaar Pork Ribs', description: 'Tender ribs with sweet Indian pickle glaze', priceINR: 1800 },
          { name: 'Doda Barfi Treacle Tart', description: 'Indian milk cake in modern tart format', priceINR: 800 }
        ],
        address: 'The Lodhi Hotel, Lodhi Road, New Delhi',
        openingHours: '12:00 PM – 2:30 PM, 7:00 PM – 10:30 PM',
        mapsUrl: 'https://maps.google.com/?q=Indian+Accent+Delhi',
        mustTry: ['Meetha Achaar Pork Ribs'],
        tier: 'luxury'
      },
      {
        id: 'del-r4',
        name: 'Sagar Ratna',
        rating: 4.3,
        cuisineType: 'South Indian',
        avgMealCostPerPersonINR: 350,
        avgMealCostPerPersonUSD: 4,
        famousDishes: [
          { name: 'Paper Masala Dosa', description: 'Crispy thin rice crepe with spiced potato filling', priceINR: 180 },
          { name: 'Idli Sambar', description: 'Steamed rice cakes with lentil vegetable soup', priceINR: 130 }
        ],
        address: 'Multiple locations, New Delhi',
        openingHours: '8:00 AM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Sagar+Ratna+Delhi',
        mustTry: ['Paper Masala Dosa'],
        tier: 'budget'
      },
      {
        id: 'del-r5',
        name: 'Bukhara',
        rating: 4.7,
        cuisineType: 'North West Frontier / Tandoor',
        avgMealCostPerPersonINR: 4000,
        avgMealCostPerPersonUSD: 48,
        famousDishes: [
          { name: 'Dal Bukhara', description: 'Black lentils slow-cooked for 18 hours — US Presidents have eaten this', priceINR: 1200 },
          { name: 'Sikandari Raan', description: 'Whole leg of lamb marinated overnight and tandoor-roasted', priceINR: 4500 }
        ],
        address: 'ITC Maurya, Diplomatic Enclave, New Delhi',
        openingHours: '12:30 PM – 2:45 PM, 7:30 PM – 11:30 PM',
        mapsUrl: 'https://maps.google.com/?q=Bukhara+ITC+Maurya+Delhi',
        mustTry: ['Dal Bukhara'],
        tier: 'luxury'
      }
    ],
    attractions: [
      {
        id: 'del-a1',
        name: 'Red Fort (Lal Qila)',
        description: 'UNESCO World Heritage Mughal fortress built in 1648 by Shah Jahan — site of India\'s Independence Day flag hoisting.',
        entryFeeINR: 35,
        entryFeeUSD: 1,
        visitingHours: '9:30 AM – 4:30 PM (Closed Mondays)',
        estimatedVisitDuration: '2-3 hours',
        distanceFromCityCenter: '5 km from Connaught Place',
        bestTimeToVisit: 'Morning',
        category: ['historical'],
        mustVisit: true,
        tips: ['Sound and light show in evenings', 'Combine with Chandni Chowk food walk', 'Hire guide for ₹250']
      },
      {
        id: 'del-a2',
        name: 'Qutub Minar',
        description: 'UNESCO World Heritage 73m-tall minaret, the tallest brick minaret in the world, built in 1193.',
        entryFeeINR: 35,
        entryFeeUSD: 1,
        visitingHours: '7:00 AM – 5:00 PM',
        estimatedVisitDuration: '1.5-2 hours',
        distanceFromCityCenter: '14 km from Connaught Place',
        bestTimeToVisit: 'Morning or late afternoon',
        category: ['historical'],
        mustVisit: true,
        tips: ['Combine with Mehrauli Archaeological Park', 'Great sunset photography spot']
      },
      {
        id: 'del-a3',
        name: 'India Gate',
        description: 'War memorial archway honoring 70,000 soldiers — iconic Delhi landmark surrounded by lawns.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '24 hours',
        estimatedVisitDuration: '1 hour',
        distanceFromCityCenter: '3 km from Connaught Place',
        bestTimeToVisit: 'Evening (lit up beautifully)',
        category: ['historical'],
        mustVisit: true,
        tips: ['Try the iconic Amul ice cream nearby', 'Carry water in summer', 'Best viewed at night']
      },
      {
        id: 'del-a4',
        name: 'Humayun\'s Tomb',
        description: 'UNESCO World Heritage 16th-century Mughal tomb — inspiration for the Taj Mahal design.',
        entryFeeINR: 35,
        entryFeeUSD: 1,
        visitingHours: '6:00 AM – 6:00 PM',
        estimatedVisitDuration: '1.5-2 hours',
        distanceFromCityCenter: '6 km from Connaught Place',
        bestTimeToVisit: 'Golden hour (5-6 PM)',
        category: ['historical'],
        mustVisit: false,
        tips: ['Less crowded than Taj Mahal', 'Beautiful garden setting', 'Great for photography']
      },
      {
        id: 'del-a5',
        name: 'Lotus Temple',
        description: 'Breathtaking Bahá\'í House of Worship shaped like a blooming lotus flower — open to all religions.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '9:00 AM – 5:30 PM (Closed Mondays)',
        estimatedVisitDuration: '1 hour',
        distanceFromCityCenter: '10 km',
        bestTimeToVisit: 'Morning',
        category: ['religious'],
        mustVisit: false,
        tips: ['Silent inside — no photography inside', 'Beautiful architecture — good photo outside', 'Metro: Kalkaji Mandir']
      }
    ],
    activities: [
      {
        id: 'del-act1',
        name: 'Old Delhi Food & Heritage Walk',
        description: 'Guided 4-hour walk through Chandni Chowk, Jama Masjid, and spice market with food tastings.',
        costPerPersonINR: 1800,
        costPerPersonUSD: 22,
        durationHours: 4,
        difficulty: 'Easy',
        bestSeason: 'Winter',
        interests: ['food', 'historical', 'family'],
        location: 'Chandni Chowk, Old Delhi',
        included: ['8 food tastings', 'Guide', 'Water']
      },
      {
        id: 'del-act2',
        name: 'Rickshaw Ride through Chandni Chowk',
        description: 'Authentic cycle rickshaw ride through the narrow lanes of Old Delhi.',
        costPerPersonINR: 300,
        costPerPersonUSD: 4,
        durationHours: 1,
        difficulty: 'Easy',
        bestSeason: 'Winter',
        interests: ['historical', 'family'],
        location: 'Chandni Chowk, Delhi',
        included: ['Rickshaw ride', 'Basic narration']
      }
    ]
  },

  // ===========================
  // RISHIKESH
  // ===========================
  {
    id: 'rishikesh',
    name: 'Rishikesh',
    state: 'Uttarakhand',
    country: 'India',
    description: 'The Yoga Capital of the World on the banks of the sacred Ganges — adventure sports, spiritual retreats, and stunning Himalayan views.',
    tagline: 'Where the Ganges meets adventure',
    bestMonths: ['February', 'March', 'April', 'September', 'October', 'November'],
    peakMonths: ['October', 'November'],
    famousFor: ['River Rafting', 'Bungee Jumping', 'Yoga & Meditation', 'Laxman Jhula', 'Aarti at Triveni Ghat'],
    localTips: [
      'Alcohol and non-veg food is banned in Rishikesh — respect local customs',
      'Book river rafting in advance during peak season',
      'Evening Ganga Aarti at Parmarth Niketan starts at sunset — don\'t miss it',
      'Wear closed-toe shoes for rafting'
    ],
    avgDailyFoodCostINR: { budget: 350, standard: 700, luxury: 1500 },
    weatherInfo: {
      'January': { temp: '5-18°C', condition: 'Cold, misty mornings', crowd: 'Low' },
      'February': { temp: '8-22°C', condition: 'Crisp & Cool', crowd: 'Medium' },
      'March': { temp: '13-28°C', condition: 'Pleasant, ideal for rafting', crowd: 'High' },
      'April': { temp: '18-35°C', condition: 'Warm, great for camping', crowd: 'High' },
      'May': { temp: '22-40°C', condition: 'Hot', crowd: 'Medium' },
      'June': { temp: '24-36°C', condition: 'Monsoon begins, rafting suspended', crowd: 'Low' },
      'July': { temp: '23-32°C', condition: 'Heavy Monsoon', crowd: 'Low' },
      'August': { temp: '23-32°C', condition: 'Monsoon', crowd: 'Low' },
      'September': { temp: '20-32°C', condition: 'Post Monsoon, rafting resumes', crowd: 'Medium' },
      'October': { temp: '13-28°C', condition: 'Perfect weather & rafting', crowd: 'High' },
      'November': { temp: '8-24°C', condition: 'Cool & Clear', crowd: 'High' },
      'December': { temp: '4-18°C', condition: 'Cold, foggy mornings', crowd: 'Low' }
    },
    hotels: [
      {
        id: 'rsh-h1',
        name: 'Moustache Rishikesh',
        rating: 4.5,
        pricePerNightINR: 700,
        pricePerNightUSD: 8,
        tier: 'budget',
        amenities: ['WiFi', 'Rooftop Café', 'Adventure Booking', 'Yoga Space', 'River View'],
        distanceFromCenter: '0.5 km from Laxman Jhula',
        distanceFromAttraction: '2 min walk to Ganga ghats',
        imageUrl: '',
        address: 'Tapovan, Rishikesh',
        reviewCount: 5600,
        highlights: ['River Ganga views', 'Adventure sports booking', 'Best hostel in Rishikesh']
      },
      {
        id: 'rsh-h2',
        name: 'Aloha on the Ganges',
        rating: 4.4,
        pricePerNightINR: 4500,
        pricePerNightUSD: 54,
        tier: 'standard',
        amenities: ['River View Rooms', 'Yoga Classes', 'Ayurvedic Spa', 'Restaurant', 'WiFi'],
        distanceFromCenter: '3 km from Laxman Jhula',
        distanceFromAttraction: 'Direct Ganges access',
        imageUrl: '',
        address: 'Neelkanth Road, Rishikesh',
        reviewCount: 2100,
        highlights: ['Private beach on Ganges', 'Daily yoga included', 'Riverside restaurant']
      },
      {
        id: 'rsh-h3',
        name: 'Ananda in the Himalayas',
        rating: 4.9,
        pricePerNightINR: 35000,
        pricePerNightUSD: 420,
        tier: 'luxury',
        amenities: ['Luxury Spa', 'Pool', 'Yoga & Ayurveda', 'Himalayan Views', 'Fine Dining', 'Helipad'],
        distanceFromCenter: '25 km from Rishikesh',
        distanceFromAttraction: 'Narendra Nagar Palace Estate',
        imageUrl: '',
        address: 'Palace Estate, Narendra Nagar, Tehri Garhwal',
        reviewCount: 3400,
        highlights: ['World\'s #1 Wellness Resort', 'Complete digital detox', 'Personalized wellness programs']
      },
      {
        id: 'rsh-h4',
        name: 'Camp Ganga Vatika',
        rating: 4.3,
        pricePerNightINR: 2500,
        pricePerNightUSD: 30,
        tier: 'budget',
        amenities: ['Riverside Camping', 'Bonfire', 'Activities', 'Meals Included', 'Rafting Packages'],
        distanceFromCenter: '5 km from Rishikesh',
        distanceFromAttraction: 'River rafting launch point',
        imageUrl: '',
        address: 'Shivpuri, Rishikesh',
        reviewCount: 1800,
        highlights: ['Riverside tents', 'Full board meals', 'Adventure packages included']
      },
      {
        id: 'rsh-h5',
        name: 'SIGHTSEEING Riverview Hotel',
        rating: 4.0,
        pricePerNightINR: 1800,
        pricePerNightUSD: 22,
        tier: 'budget',
        amenities: ['WiFi', 'River View', 'Restaurant', 'AC'],
        distanceFromCenter: '1 km from Laxman Jhula',
        distanceFromAttraction: 'River view from room',
        imageUrl: '',
        address: 'Ram Jhula Road, Rishikesh',
        reviewCount: 950,
        highlights: ['Budget-friendly', 'Good river views', 'Central location']
      }
    ],
    restaurants: [
      {
        id: 'rsh-r1',
        name: 'Little Buddha Café',
        rating: 4.5,
        cuisineType: 'Multi-Cuisine / Café (Pure Veg)',
        avgMealCostPerPersonINR: 400,
        avgMealCostPerPersonUSD: 5,
        famousDishes: [
          { name: 'Masala Chai & Aloo Paratha Breakfast', description: 'Start the day right with Himalayan chai and stuffed flatbread', priceINR: 120 },
          { name: 'Banana Pancakes', description: 'Backpacker favorite — fluffy pancakes with local honey', priceINR: 180 },
          { name: 'Tibetan Thukpa', description: 'Hearty noodle soup — popular in cooler months', priceINR: 220 }
        ],
        address: 'Laxman Jhula Road, Rishikesh',
        openingHours: '8:00 AM – 10:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Little+Buddha+Cafe+Rishikesh',
        mustTry: ['Masala Chai & Aloo Paratha Breakfast'],
        tier: 'budget'
      },
      {
        id: 'rsh-r2',
        name: 'Chotiwala Restaurant',
        rating: 4.3,
        cuisineType: 'North Indian / Rajasthani (Pure Veg)',
        avgMealCostPerPersonINR: 350,
        avgMealCostPerPersonUSD: 4,
        famousDishes: [
          { name: 'Special Thali', description: 'Complete North Indian vegetarian thali with 12+ items', priceINR: 280 },
          { name: 'Kadai Paneer', description: 'Rich cottage cheese in tomato-capsicum gravy', priceINR: 250 }
        ],
        address: 'Swargashram, Rishikesh',
        openingHours: '8:00 AM – 10:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Chotiwala+Rishikesh',
        mustTry: ['Special Thali'],
        tier: 'budget'
      },
      {
        id: 'rsh-r3',
        name: 'Tavern',
        rating: 4.4,
        cuisineType: 'Continental / Indian (Pure Veg)',
        avgMealCostPerPersonINR: 600,
        avgMealCostPerPersonUSD: 7,
        famousDishes: [
          { name: 'Avocado Toast', description: 'Fresh avocado on sourdough with local herbs', priceINR: 250 },
          { name: 'Mango Lassi', description: 'Thick Alphonso mango lassi', priceINR: 150 }
        ],
        address: 'Laxman Jhula Area, Rishikesh',
        openingHours: '8:00 AM – 10:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Tavern+Rishikesh',
        mustTry: ['Mango Lassi'],
        tier: 'standard'
      },
      {
        id: 'rsh-r4',
        name: '60s Restaurant',
        rating: 4.2,
        cuisineType: 'Israeli / Continental / Hippie Café',
        avgMealCostPerPersonINR: 500,
        avgMealCostPerPersonUSD: 6,
        famousDishes: [
          { name: 'Falafel Wrap', description: 'Israeli-style crispy chickpea patties in pita with hummus', priceINR: 280 },
          { name: 'Shakshuka', description: 'Israeli eggs in spiced tomato sauce', priceINR: 220 }
        ],
        address: 'Laxman Jhula, Rishikesh',
        openingHours: '8:30 AM – 10:30 PM',
        mapsUrl: 'https://maps.google.com/?q=60s+Restaurant+Rishikesh',
        mustTry: ['Falafel Wrap'],
        tier: 'budget'
      },
      {
        id: 'rsh-r5',
        name: 'Ananda Spa Restaurant',
        rating: 4.6,
        cuisineType: 'Sattvic / Ayurvedic / Wellness',
        avgMealCostPerPersonINR: 2500,
        avgMealCostPerPersonUSD: 30,
        famousDishes: [
          { name: 'Sattvic Thali', description: 'Ayurvedic meal designed for your dosha type', priceINR: 1800 },
          { name: 'Herbal Infusion', description: 'Custom Himalayan herb tea blend', priceINR: 400 }
        ],
        address: 'Ananda Spa, Narendra Nagar',
        openingHours: '7:30 AM – 10:30 PM',
        mapsUrl: 'https://maps.google.com/?q=Ananda+in+Himalayas+Rishikesh',
        mustTry: ['Sattvic Thali'],
        tier: 'luxury'
      }
    ],
    attractions: [
      {
        id: 'rsh-a1',
        name: 'Laxman Jhula Suspension Bridge',
        description: 'Iconic 137-year-old iron rope suspension bridge over the Ganges, connecting two sides of the city.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '24 hours',
        estimatedVisitDuration: '30-45 min',
        distanceFromCityCenter: '3 km from main Rishikesh',
        bestTimeToVisit: 'Sunrise or Sunset',
        category: ['religious', 'nature'],
        mustVisit: true,
        tips: ['Cross carefully — gets crowded', 'Watch for cows and monkeys', 'Best photo opportunity at sunrise']
      },
      {
        id: 'rsh-a2',
        name: 'Ganga Aarti at Triveni Ghat',
        description: 'Mesmerizing evening ritual of fire, chanting, and incense on the banks of the holy Ganges River.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: 'Sunset daily',
        estimatedVisitDuration: '1 hour',
        distanceFromCityCenter: '1 km from main market',
        bestTimeToVisit: 'At sunset — check exact time for each month',
        category: ['religious'],
        mustVisit: true,
        tips: ['Arrive 30 min early for good seating', 'Participate in floating diyas (candles)', 'Very moving experience']
      },
      {
        id: 'rsh-a3',
        name: 'Neelkanth Mahadev Temple',
        description: 'Ancient Shiva temple at 1330m altitude surrounded by dense forest — scenic drive through jungle.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '6:00 AM – 7:00 PM',
        estimatedVisitDuration: '3-4 hours (including travel)',
        distanceFromCityCenter: '35 km from Rishikesh center',
        bestTimeToVisit: 'Morning',
        category: ['religious', 'nature'],
        mustVisit: false,
        tips: ['Jeep available from Laxman Jhula for ₹80 per person', 'Scenic mountain drive', 'Dress modestly']
      }
    ],
    activities: [
      {
        id: 'rsh-act1',
        name: 'White Water River Rafting',
        description: 'Thrilling Grade III-IV rapids on the sacred Ganges — the most popular adventure activity in India.',
        costPerPersonINR: 1200,
        costPerPersonUSD: 14,
        durationHours: 3,
        difficulty: 'Moderate',
        bestSeason: 'Winter',
        interests: ['adventure'],
        location: 'Shivpuri to Rishikesh stretch',
        operator: 'De-N-ascent / Aqua Terra',
        ageLimit: '14+ years, must be able to swim',
        included: ['Life jacket', 'Helmet', 'Paddle', 'Safety briefing', 'Guides']
      },
      {
        id: 'rsh-act2',
        name: 'Bungee Jumping',
        description: 'India\'s highest and only fixed platform bungee jump at 83 meters from Mohanchatti.',
        costPerPersonINR: 3550,
        costPerPersonUSD: 43,
        durationHours: 2,
        difficulty: 'Extreme',
        bestSeason: 'Winter',
        interests: ['adventure'],
        location: 'Mohanchatti, 23 km from Rishikesh',
        operator: 'Jumpin Heights',
        ageLimit: '18-60 years, 50-110 kg',
        included: ['Safety briefing', 'Equipment', 'Insurance', 'Certificate', 'Video option']
      },
      {
        id: 'rsh-act3',
        name: 'Yoga & Meditation Retreat',
        description: 'Daily sunrise yoga and meditation classes with certified instructors on the Ganges banks.',
        costPerPersonINR: 1000,
        costPerPersonUSD: 12,
        durationHours: 2,
        difficulty: 'Easy',
        bestSeason: 'All Year',
        interests: ['nature', 'family'],
        location: 'Parmarth Niketan / Various Ashrams',
        included: ['Mat', 'Teacher', 'Tea']
      },
      {
        id: 'rsh-act4',
        name: 'Flying Fox (Zip Line)',
        description: 'Soar across the Ganga river canyon on India\'s longest flying fox zip line at 450m.',
        costPerPersonINR: 2000,
        costPerPersonUSD: 24,
        durationHours: 1,
        difficulty: 'Easy',
        bestSeason: 'Winter',
        interests: ['adventure', 'nature'],
        location: 'Mohan Chatti, Rishikesh',
        operator: 'Jumpin Heights',
        ageLimit: '10-60 years, 30-100 kg',
        included: ['Harness', 'Safety equipment', 'Briefing']
      },
      {
        id: 'rsh-act5',
        name: 'Trekking to Rajaji National Park',
        description: 'Guided jungle trek spotting elephants, deer, leopards and hundreds of bird species.',
        costPerPersonINR: 2000,
        costPerPersonUSD: 24,
        durationHours: 6,
        difficulty: 'Moderate',
        bestSeason: 'Winter',
        interests: ['nature', 'adventure'],
        location: 'Rajaji National Park, Haridwar',
        included: ['Guide', 'Entry fees', 'Basic transport']
      }
    ]
  },

  // ===========================
  // AGRA
  // ===========================
  {
    id: 'agra',
    name: 'Agra',
    state: 'Uttar Pradesh',
    country: 'India',
    description: 'Home to the immortal Taj Mahal — Mughal monuments, Agra Fort, marble craftwork, and legendary Petha sweets.',
    tagline: 'A testament to eternal love',
    bestMonths: ['October', 'November', 'February', 'March'],
    peakMonths: ['December', 'January'],
    famousFor: ['Taj Mahal', 'Agra Fort', 'Petha', 'Marble Inlay Work', 'Mughal Cuisine'],
    localTips: [
      'Visit Taj Mahal at sunrise for the most magical experience and fewer crowds',
      'Buy the composite ticket to visit Taj, Agra Fort, and Fatehpur Sikri',
      'Beware of touts near the Taj — only buy tickets from official counters',
      'Original Petha from Panchhi only — avoid roadside imitations'
    ],
    avgDailyFoodCostINR: { budget: 350, standard: 800, luxury: 2000 },
    weatherInfo: {
      'January': { temp: '6-20°C', condition: 'Cool & Foggy — occasional Taj hidden in mist!', crowd: 'High' },
      'February': { temp: '10-24°C', condition: 'Pleasant', crowd: 'High' },
      'March': { temp: '15-30°C', condition: 'Warm & Sunny', crowd: 'Medium' },
      'April': { temp: '22-40°C', condition: 'Hot', crowd: 'Low' },
      'May': { temp: '28-46°C', condition: 'Extremely Hot', crowd: 'Low' },
      'June': { temp: '29-44°C', condition: 'Hot & Dusty', crowd: 'Low' },
      'July': { temp: '26-36°C', condition: 'Monsoon', crowd: 'Low' },
      'August': { temp: '25-35°C', condition: 'Monsoon', crowd: 'Low' },
      'September': { temp: '24-35°C', condition: 'Post Monsoon', crowd: 'Medium' },
      'October': { temp: '16-33°C', condition: 'Perfect', crowd: 'High' },
      'November': { temp: '9-27°C', condition: 'Cool & Clear', crowd: 'High' },
      'December': { temp: '6-22°C', condition: 'Cool & Misty', crowd: 'High' }
    },
    hotels: [
      {
        id: 'agr-h1',
        name: 'Hotel Kamal (Budget)',
        rating: 3.9,
        pricePerNightINR: 1000,
        pricePerNightUSD: 12,
        tier: 'budget',
        amenities: ['WiFi', 'AC', 'Restaurant', 'Rooftop Taj View'],
        distanceFromCenter: '0.2 km from South Gate of Taj Mahal',
        distanceFromAttraction: 'Walking distance from Taj Mahal South Gate',
        imageUrl: '',
        address: 'Taj Ganj, Agra',
        reviewCount: 2800,
        highlights: ['Rooftop Taj Mahal view', 'Walking distance to Taj', 'Budget-friendly']
      },
      {
        id: 'agr-h2',
        name: 'Crystal Sarovar Premiere',
        rating: 4.3,
        pricePerNightINR: 5000,
        pricePerNightUSD: 60,
        tier: 'standard',
        amenities: ['Pool', 'Restaurant', 'Spa', 'Gym', 'WiFi'],
        distanceFromCenter: '4 km from Taj Mahal',
        distanceFromAttraction: '4 km from Taj Mahal',
        imageUrl: '',
        address: 'Fatehabad Road, Agra',
        reviewCount: 1900,
        highlights: ['Good pool', 'Central location', 'Complimentary breakfast']
      },
      {
        id: 'agr-h3',
        name: 'The Oberoi Amarvilas',
        rating: 5.0,
        pricePerNightINR: 60000,
        pricePerNightUSD: 720,
        tier: 'luxury',
        amenities: ['Taj Mahal View from Every Room', 'Pool', 'Spa', 'Butler Service', 'Fine Dining', 'Infinity Pool'],
        distanceFromCenter: '0.6 km from Taj Mahal',
        distanceFromAttraction: 'Every room faces the Taj Mahal',
        imageUrl: '',
        address: 'Taj East Gate Road, Agra',
        reviewCount: 6700,
        highlights: ['Every room has Taj view', 'World\'s top hotel', '24hr butler service']
      },
      {
        id: 'agr-h4',
        name: 'Taj Hotel and Convention Centre',
        rating: 4.6,
        pricePerNightINR: 12000,
        pricePerNightUSD: 144,
        tier: 'luxury',
        amenities: ['Pool', 'Spa', 'Restaurant', 'Gym', 'Taj View'],
        distanceFromCenter: '2 km from Taj Mahal',
        distanceFromAttraction: '2 km from Taj Mahal',
        imageUrl: '',
        address: 'Fatehabad Road, Agra',
        reviewCount: 4200,
        highlights: ['Partial Taj Mahal view', '5-star amenities', 'Mughal-inspired décor']
      },
      {
        id: 'agr-h5',
        name: 'Zostel Agra',
        rating: 4.0,
        pricePerNightINR: 550,
        pricePerNightUSD: 7,
        tier: 'budget',
        amenities: ['WiFi', 'Common Room', 'Tours', 'Lockers'],
        distanceFromCenter: '1 km from Taj Mahal East Gate',
        distanceFromAttraction: '1 km from Taj Mahal',
        imageUrl: '',
        address: 'Taj Ganj, Agra',
        reviewCount: 1600,
        highlights: ['Budget backpacker option', 'Walking to Taj', 'Good community']
      }
    ],
    restaurants: [
      {
        id: 'agr-r1',
        name: 'Panchhi Petha (Sweet Shop)',
        rating: 4.7,
        cuisineType: 'Sweets / Indian',
        avgMealCostPerPersonINR: 200,
        avgMealCostPerPersonUSD: 2,
        famousDishes: [
          { name: 'Angoori Petha', description: 'Grape-shaped crystal-clear sugar candy from ash gourd — Agra\'s signature sweet', priceINR: 200 },
          { name: 'Kesari Petha', description: 'Saffron-flavored Petha with rich golden color', priceINR: 200 }
        ],
        address: 'Sadar Bazar, Agra (Main Branch)',
        openingHours: '8:00 AM – 10:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Panchhi+Petha+Agra',
        mustTry: ['Angoori Petha'],
        tier: 'budget'
      },
      {
        id: 'agr-r2',
        name: 'Pinch of Spice',
        rating: 4.4,
        cuisineType: 'North Indian / Mughlai',
        avgMealCostPerPersonINR: 800,
        avgMealCostPerPersonUSD: 10,
        famousDishes: [
          { name: 'Dal Makhani', description: 'Black lentils slow-cooked overnight in butter and cream', priceINR: 350 },
          { name: 'Mutton Rogan Josh', description: 'Kashmiri-style tender mutton in aromatic gravy', priceINR: 550 }
        ],
        address: 'Fatehabad Road, Agra',
        openingHours: '11:00 AM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Pinch+of+Spice+Agra',
        mustTry: ['Dal Makhani'],
        tier: 'standard'
      },
      {
        id: 'agr-r3',
        name: 'Esphahan',
        rating: 4.8,
        cuisineType: 'Mughlai Fine Dining',
        avgMealCostPerPersonINR: 5000,
        avgMealCostPerPersonUSD: 60,
        famousDishes: [
          { name: 'Gosht Biryani', description: 'Mughal-era dum biryani with whole spices and saffron', priceINR: 2200 },
          { name: 'Murgh Jahangiri', description: 'Emperor Jahangir\'s royal chicken preparation', priceINR: 1800 }
        ],
        address: 'The Oberoi Amarvilas, Agra',
        openingHours: '7:00 PM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Esphahan+Oberoi+Amarvilas+Agra',
        mustTry: ['Gosht Biryani'],
        tier: 'luxury'
      },
      {
        id: 'agr-r4',
        name: 'Sheroes Hangout',
        rating: 4.3,
        cuisineType: 'Multi-Cuisine Café',
        avgMealCostPerPersonINR: 250,
        avgMealCostPerPersonUSD: 3,
        famousDishes: [
          { name: 'Aloo Tikki Burger', description: 'Café-style burger with local spices', priceINR: 120 },
          { name: 'Cold Coffee', description: 'Their specialty cold coffee', priceINR: 100 }
        ],
        address: 'Opposite Taj Mahal West Gate, Agra',
        openingHours: '9:00 AM – 7:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Sheroes+Hangout+Agra',
        mustTry: ['Cold Coffee'],
        tier: 'budget'
      },
      {
        id: 'agr-r5',
        name: 'Joney\'s Place',
        rating: 4.1,
        cuisineType: 'North Indian / Continental',
        avgMealCostPerPersonINR: 200,
        avgMealCostPerPersonUSD: 2,
        famousDishes: [
          { name: 'Bedai Aloo', description: 'Local Agra breakfast — fried poori with spiced potato curry', priceINR: 80 }
        ],
        address: 'Taj Ganj, Agra',
        openingHours: '8:00 AM – 9:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Joneys+Place+Agra',
        mustTry: ['Bedai Aloo'],
        tier: 'budget'
      }
    ],
    attractions: [
      {
        id: 'agr-a1',
        name: 'Taj Mahal',
        description: 'UNESCO World Heritage wonder — the world\'s greatest monument to love, built by Emperor Shah Jahan for Mumtaz Mahal.',
        entryFeeINR: 200,
        entryFeeUSD: 15,
        visitingHours: '30 min before sunrise to 30 min after sunset (Closed Fridays)',
        estimatedVisitDuration: '2-3 hours',
        distanceFromCityCenter: '2 km from Agra Fort',
        bestTimeToVisit: 'Sunrise (most magical, fewer crowds)',
        category: ['historical'],
        mustVisit: true,
        tips: ['Sunrise visit is magical — book tickets online', 'Moonlit Taj visit available on full moon nights', 'Remove shoes before entering main mausoleum']
      },
      {
        id: 'agr-a2',
        name: 'Agra Fort',
        description: 'UNESCO World Heritage Mughal fortress where Shah Jahan was imprisoned by his son, with a view of the Taj Mahal.',
        entryFeeINR: 50,
        entryFeeUSD: 1,
        visitingHours: '6:00 AM – 6:00 PM',
        estimatedVisitDuration: '2-3 hours',
        distanceFromCityCenter: '2 km from Taj Mahal',
        bestTimeToVisit: 'Morning',
        category: ['historical'],
        mustVisit: true,
        tips: ['See the Taj from Musamman Burj tower — where Shah Jahan was held prisoner']
      },
      {
        id: 'agr-a3',
        name: 'Fatehpur Sikri',
        description: 'Abandoned Mughal capital city built by Akbar in 1569 — a perfectly preserved ghost city with palaces and mosques.',
        entryFeeINR: 50,
        entryFeeUSD: 1,
        visitingHours: '6:00 AM – 6:00 PM',
        estimatedVisitDuration: '2-3 hours',
        distanceFromCityCenter: '40 km from Agra',
        bestTimeToVisit: 'Morning to avoid heat',
        category: ['historical'],
        mustVisit: false,
        tips: ['Hire a guide for ₹300', 'Beware of touts on the way', 'Combine with Agra day trip']
      }
    ],
    activities: [
      {
        id: 'agr-act1',
        name: 'Taj Mahal Sunrise Photography Tour',
        description: 'Professional photography tour starting before sunrise for the best Taj Mahal shots.',
        costPerPersonINR: 2500,
        costPerPersonUSD: 30,
        durationHours: 3,
        difficulty: 'Easy',
        bestSeason: 'Winter',
        interests: ['historical', 'family'],
        location: 'Taj Mahal, Agra',
        included: ['Entry tickets', 'Photography tips', 'Hotel pickup', 'Breakfast after']
      }
    ]
  },

  // ===========================
  // MANALI
  // ===========================
  {
    id: 'manali',
    name: 'Manali',
    state: 'Himachal Pradesh',
    country: 'India',
    description: 'Himalayan paradise nestled at 2050m — snow-capped peaks, adventure sports, apple orchards, and the gateway to Leh-Ladakh.',
    tagline: 'Where adventure meets the Himalayas',
    bestMonths: ['March', 'April', 'May', 'October'],
    peakMonths: ['May', 'June', 'October'],
    famousFor: ['Rohtang Pass', 'Solang Valley', 'River Rafting', 'Paragliding', 'Snow Activities', 'Himachali Cuisine'],
    localTips: [
      'Acclimatize for a day before going to high altitudes',
      'Book Rohtang Pass permit online in advance (limited daily permits)',
      'Old Manali is more peaceful and scenic than main Manali market',
      'Try Siddu (traditional Himachali bread) at local dhabas'
    ],
    avgDailyFoodCostINR: { budget: 400, standard: 800, luxury: 2000 },
    weatherInfo: {
      'January': { temp: '-15 to 5°C', condition: 'Heavy Snow — Ski Season', crowd: 'Medium' },
      'February': { temp: '-10 to 7°C', condition: 'Snow Everywhere', crowd: 'Medium' },
      'March': { temp: '-3 to 14°C', condition: 'Snow melting, pleasant', crowd: 'High' },
      'April': { temp: '5 to 20°C', condition: 'Beautiful, flower season', crowd: 'High' },
      'May': { temp: '10 to 25°C', condition: 'Peak tourist season, pleasant', crowd: 'High' },
      'June': { temp: '14 to 28°C', condition: 'Warm, Rohtang open', crowd: 'High' },
      'July': { temp: '14 to 25°C', condition: 'Monsoon, landslides possible', crowd: 'Low' },
      'August': { temp: '14 to 24°C', condition: 'Monsoon', crowd: 'Low' },
      'September': { temp: '10 to 22°C', condition: 'Post Monsoon, clear skies', crowd: 'Medium' },
      'October': { temp: '3 to 18°C', condition: 'Beautiful autumn colors', crowd: 'High' },
      'November': { temp: '-3 to 12°C', condition: 'First snowfall, quiet', crowd: 'Low' },
      'December': { temp: '-10 to 5°C', condition: 'Heavy snow', crowd: 'Low' }
    },
    hotels: [
      {
        id: 'mnl-h1',
        name: 'Zostel Manali',
        rating: 4.4,
        pricePerNightINR: 650,
        pricePerNightUSD: 8,
        tier: 'budget',
        amenities: ['WiFi', 'Mountain Views', 'Common Area', 'Activity Desk', 'Café'],
        distanceFromCenter: '1 km from Old Manali',
        distanceFromAttraction: '3 km from Hadimba Temple',
        imageUrl: '',
        address: 'Old Manali, Manali',
        reviewCount: 4800,
        highlights: ['Mountain views', 'Great community', 'Adventure booking desk']
      },
      {
        id: 'mnl-h2',
        name: 'Hotel Rohtang Retreat',
        rating: 4.2,
        pricePerNightINR: 2500,
        pricePerNightUSD: 30,
        tier: 'standard',
        amenities: ['Mountain View', 'Restaurant', 'WiFi', 'AC/Heater', 'Travel Desk'],
        distanceFromCenter: '2 km from Mall Road',
        distanceFromAttraction: '5 km from Solang Valley',
        imageUrl: '',
        address: 'Hadimba Road, Manali',
        reviewCount: 1800,
        highlights: ['Great mountain views', 'Near Hadimba Temple', 'Good value']
      },
      {
        id: 'mnl-h3',
        name: 'Solang Valley Resort',
        rating: 4.5,
        pricePerNightINR: 8000,
        pricePerNightUSD: 96,
        tier: 'luxury',
        amenities: ['Mountain View', 'Spa', 'Restaurant', 'Bonfire', 'Adventure Activities'],
        distanceFromCenter: '14 km from Manali',
        distanceFromAttraction: '0 km from Solang Valley ski slopes',
        imageUrl: '',
        address: 'Solang Valley, Manali',
        reviewCount: 1400,
        highlights: ['Ski resort property', 'Stunning valley views', 'Ski-in ski-out in winter']
      },
      {
        id: 'mnl-h4',
        name: 'Apple Country Resorts',
        rating: 4.3,
        pricePerNightINR: 5500,
        pricePerNightUSD: 66,
        tier: 'standard',
        amenities: ['Apple Orchard', 'Mountain Views', 'Restaurant', 'Bonfire', 'WiFi'],
        distanceFromCenter: '4 km from Mall Road',
        distanceFromAttraction: 'Walk to Beas River',
        imageUrl: '',
        address: 'Kullu Road, Manali',
        reviewCount: 2200,
        highlights: ['Set in apple orchard', 'Peaceful setting', 'Mountain backdrop']
      },
      {
        id: 'mnl-h5',
        name: 'Camp Solace',
        rating: 4.1,
        pricePerNightINR: 2000,
        pricePerNightUSD: 24,
        tier: 'budget',
        amenities: ['Riverside Camping', 'Bonfire', 'Meals', 'Adventure Packages'],
        distanceFromCenter: '8 km from Manali',
        distanceFromAttraction: 'Next to Beas River',
        imageUrl: '',
        address: 'Beas River Bank, near Kullu',
        reviewCount: 1100,
        highlights: ['Riverside camping', 'Adventure packages', 'Bonfire evenings']
      }
    ],
    restaurants: [
      {
        id: 'mnl-r1',
        name: 'Johnson\'s Café',
        rating: 4.5,
        cuisineType: 'Continental / Himachali / Multi-Cuisine',
        avgMealCostPerPersonINR: 700,
        avgMealCostPerPersonUSD: 8,
        famousDishes: [
          { name: 'Trout in Butter Garlic', description: 'Fresh Himalayan river trout — caught fresh and grilled with local herbs', priceINR: 450 },
          { name: 'Siddu with Ghee', description: 'Steamed Himachali bread stuffed with walnuts and poppy seeds, with pure ghee', priceINR: 200 },
          { name: 'Apple Pie', description: 'Made with local Manali apples — legendary dessert', priceINR: 180 }
        ],
        address: 'Circuit House Road, Old Manali',
        openingHours: '8:00 AM – 10:30 PM',
        mapsUrl: 'https://maps.google.com/?q=Johnsons+Cafe+Manali',
        mustTry: ['Trout in Butter Garlic', 'Siddu with Ghee'],
        tier: 'standard'
      },
      {
        id: 'mnl-r2',
        name: 'Drifters\' Inn & Rooftop Café',
        rating: 4.3,
        cuisineType: 'Multi-Cuisine / Himalayan Café',
        avgMealCostPerPersonINR: 500,
        avgMealCostPerPersonUSD: 6,
        famousDishes: [
          { name: 'Thukpa', description: 'Tibetan noodle soup — perfect for cold Manali evenings', priceINR: 220 },
          { name: 'Nutella Pancakes', description: 'Fluffy pancakes with Nutella and banana', priceINR: 200 }
        ],
        address: 'Old Manali, Manali',
        openingHours: '9:00 AM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Drifters+Inn+Manali',
        mustTry: ['Thukpa'],
        tier: 'budget'
      },
      {
        id: 'mnl-r3',
        name: 'Lazy Dog Lounge',
        rating: 4.4,
        cuisineType: 'Himachali / Continental / Israeli',
        avgMealCostPerPersonINR: 600,
        avgMealCostPerPersonUSD: 7,
        famousDishes: [
          { name: 'Himachali Dham Thali', description: 'Traditional festive meal — madra (chickpeas in yoghurt curry), rice, khatta', priceINR: 350 },
          { name: 'Walnut Brownie', description: 'Made with Kullu walnuts — the best in Manali', priceINR: 150 }
        ],
        address: 'Old Manali Market, Manali',
        openingHours: '9:00 AM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Lazy+Dog+Lounge+Manali',
        mustTry: ['Himachali Dham Thali'],
        tier: 'budget'
      },
      {
        id: 'mnl-r4',
        name: 'Renuka Hut',
        rating: 4.2,
        cuisineType: 'Himachali Street Food',
        avgMealCostPerPersonINR: 150,
        avgMealCostPerPersonUSD: 2,
        famousDishes: [
          { name: 'Chow Mein', description: 'Himalayan-style stir-fried noodles with local vegetables', priceINR: 80 },
          { name: 'Momos', description: 'Steamed dumplings with spicy tomato chutney — essential mountain food', priceINR: 70 }
        ],
        address: 'Mall Road, Manali',
        openingHours: '10:00 AM – 8:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Renuka+Hut+Manali',
        mustTry: ['Momos'],
        tier: 'budget'
      },
      {
        id: 'mnl-r5',
        name: 'Casa Bella Vista',
        rating: 4.5,
        cuisineType: 'Italian / European',
        avgMealCostPerPersonINR: 900,
        avgMealCostPerPersonUSD: 11,
        famousDishes: [
          { name: 'Wood-Fired Pizza', description: 'Pizza baked in clay oven with local toppings including Himachali cheese', priceINR: 500 },
          { name: 'Mulled Wine', description: 'Hot spiced wine — perfect for cold evenings', priceINR: 300 }
        ],
        address: 'Old Manali, Manali',
        openingHours: '11:00 AM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Casa+Bella+Vista+Manali',
        mustTry: ['Wood-Fired Pizza'],
        tier: 'standard'
      }
    ],
    attractions: [
      {
        id: 'mnl-a1',
        name: 'Solang Valley',
        description: 'Stunning alpine valley with snow activities in winter (skiing, snowboarding) and adventure sports in summer.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: 'Daylight hours',
        estimatedVisitDuration: 'Full day',
        distanceFromCityCenter: '14 km from Manali',
        bestTimeToVisit: 'Jan-March for snow, May for green meadows',
        category: ['nature', 'adventure'],
        mustVisit: true,
        tips: ['Ropeway to valley top ₹500', 'Ski equipment rental ₹1000/day', 'Best in early morning']
      },
      {
        id: 'mnl-a2',
        name: 'Rohtang Pass (3978m)',
        description: 'High-altitude mountain pass with snow all year — dramatic landscapes and gateway to Lahaul & Spiti valleys.',
        entryFeeINR: 500,
        entryFeeUSD: 6,
        visitingHours: '9:00 AM – 4:00 PM (Closed in heavy winter)',
        estimatedVisitDuration: 'Full day trip',
        distanceFromCityCenter: '51 km from Manali',
        bestTimeToVisit: 'May to October',
        category: ['nature', 'adventure'],
        mustVisit: true,
        tips: ['Permit required — book online', 'Only 1200 vehicles per day allowed', 'Carry extra warm clothes']
      },
      {
        id: 'mnl-a3',
        name: 'Hadimba Devi Temple',
        description: 'Ancient 1553 CE wooden pagoda temple dedicated to Hadimba Devi amidst towering cedar trees.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '8:00 AM – 6:00 PM',
        estimatedVisitDuration: '1-1.5 hours',
        distanceFromCityCenter: '2.5 km from Mall Road',
        bestTimeToVisit: 'Morning',
        category: ['religious', 'historical'],
        mustVisit: true,
        tips: ['Combine with short nature walk in the cedar forest', 'Yak rides available nearby for photos', 'Remove shoes inside']
      }
    ],
    activities: [
      {
        id: 'mnl-act1',
        name: 'Skiing & Snowboarding',
        description: 'Ski down Solang Valley slopes with HPTDC certified instructors — beginners to advanced.',
        costPerPersonINR: 2000,
        costPerPersonUSD: 24,
        durationHours: 3,
        difficulty: 'Moderate',
        bestSeason: 'Winter',
        interests: ['adventure', 'nature'],
        location: 'Solang Valley / Rohtang',
        included: ['Equipment rental', 'Instructor', 'Helmet']
      },
      {
        id: 'mnl-act2',
        name: 'Paragliding over Manali Valley',
        description: 'Tandem paragliding flight over the stunning Kullu-Manali valley with experienced pilots.',
        costPerPersonINR: 2500,
        costPerPersonUSD: 30,
        durationHours: 0.5,
        difficulty: 'Easy',
        bestSeason: 'Post-Monsoon',
        interests: ['adventure'],
        location: 'Solang Valley Launch Point, Manali',
        ageLimit: '10-60 years, max 100 kg',
        included: ['Safety harness', 'Pilot', 'Video recording']
      },
      {
        id: 'mnl-act3',
        name: 'Manali Leh Highway Road Trip',
        description: 'Epic 5-day road trip on one of the world\'s highest motorable roads through mountain deserts.',
        costPerPersonINR: 15000,
        costPerPersonUSD: 180,
        durationHours: 120,
        difficulty: 'Hard',
        bestSeason: 'Summer',
        interests: ['adventure', 'nature'],
        location: 'Manali to Leh',
        included: ['4WD vehicle', 'Driver', 'Night stays', 'Basic meals']
      }
    ]
  },

  // ===========================
  // VARANASI
  // ===========================
  {
    id: 'varanasi',
    name: 'Varanasi',
    state: 'Uttar Pradesh',
    country: 'India',
    description: 'The world\'s oldest living city on the banks of the sacred Ganges — the spiritual heart of India, famous for ghats, silk sarees, and ancient culture.',
    tagline: 'Where eternity meets the sacred Ganges',
    bestMonths: ['October', 'November', 'February', 'March'],
    peakMonths: ['November', 'December', 'January'],
    famousFor: ['Ganga Aarti', 'Ghats', 'Banarasi Silk', 'Kachori Sabzi', 'Oldest City'],
    localTips: [
      'The Ganga Aarti at Dashashwamedh Ghat at sunset is unmissable',
      'Take a boat ride at sunrise — most magical experience of your life',
      'Banarasi silk sarees and paan (betel leaf) are must-buy',
      'Be respectful of cremation ceremonies at Manikarnika Ghat'
    ],
    avgDailyFoodCostINR: { budget: 300, standard: 700, luxury: 2000 },
    weatherInfo: {
      'January': { temp: '8-22°C', condition: 'Cool & Misty', crowd: 'High' },
      'February': { temp: '12-26°C', condition: 'Pleasant', crowd: 'High' },
      'March': { temp: '18-33°C', condition: 'Warm', crowd: 'Medium' },
      'April': { temp: '25-40°C', condition: 'Very Hot', crowd: 'Low' },
      'May': { temp: '30-46°C', condition: 'Extremely Hot', crowd: 'Low' },
      'June': { temp: '30-43°C', condition: 'Hot & Humid', crowd: 'Low' },
      'July': { temp: '26-36°C', condition: 'Monsoon', crowd: 'Low' },
      'August': { temp: '26-36°C', condition: 'Monsoon', crowd: 'Low' },
      'September': { temp: '25-34°C', condition: 'Post Monsoon', crowd: 'Medium' },
      'October': { temp: '18-32°C', condition: 'Perfect', crowd: 'High' },
      'November': { temp: '10-26°C', condition: 'Cool & Beautiful', crowd: 'High' },
      'December': { temp: '7-22°C', condition: 'Cool & Misty', crowd: 'High' }
    },
    hotels: [
      {
        id: 'var-h1',
        name: 'Zostel Varanasi',
        rating: 4.2,
        pricePerNightINR: 550,
        pricePerNightUSD: 7,
        tier: 'budget',
        amenities: ['WiFi', 'Ganga View', 'Rooftop', 'Tours'],
        distanceFromCenter: '0.5 km from Dashashwamedh Ghat',
        distanceFromAttraction: 'Walking distance to main ghats',
        imageUrl: '',
        address: 'Lahori Tola, near Dashashwamedh Ghat, Varanasi',
        reviewCount: 3100,
        highlights: ['Ganga River view', 'Ghat walking distance', 'Morning boat rides available']
      },
      {
        id: 'var-h2',
        name: 'BrijRama Palace',
        rating: 4.8,
        pricePerNightINR: 22000,
        pricePerNightUSD: 264,
        tier: 'luxury',
        amenities: ['Ganga View Heritage Rooms', 'Restaurant', 'Spa', 'Yoga', 'Aarti Viewing Platform'],
        distanceFromCenter: '0 km — directly on Darbhanga Ghat',
        distanceFromAttraction: 'On the ghats',
        imageUrl: '',
        address: 'Darbhanga Ghat, Varanasi',
        reviewCount: 4500,
        highlights: ['300-year-old heritage palace on the Ganga', 'Private aarti viewing', 'Every room with Ganga view']
      },
      {
        id: 'var-h3',
        name: 'Ganpati Guest House',
        rating: 4.1,
        pricePerNightINR: 1500,
        pricePerNightUSD: 18,
        tier: 'budget',
        amenities: ['WiFi', 'Rooftop Restaurant', 'Ganga View', 'Boat Tours'],
        distanceFromCenter: '0.1 km from Dashashwamedh Ghat',
        distanceFromAttraction: 'On the ghats',
        imageUrl: '',
        address: 'Meer Ghat, Varanasi',
        reviewCount: 2800,
        highlights: ['On the ghats', 'Rooftop restaurant with river views', 'Amazing location']
      },
      {
        id: 'var-h4',
        name: 'Radisson Hotel Varanasi',
        rating: 4.4,
        pricePerNightINR: 7000,
        pricePerNightUSD: 84,
        tier: 'standard',
        amenities: ['Pool', 'Restaurant', 'Spa', 'Gym', 'Bar', 'WiFi'],
        distanceFromCenter: '5 km from Ghats',
        distanceFromAttraction: '5 km from Dashashwamedh Ghat',
        imageUrl: '',
        address: 'The Mall, Varanasi',
        reviewCount: 3200,
        highlights: ['Modern amenities', 'Good pool', 'Easy Cab access to ghats']
      },
      {
        id: 'var-h5',
        name: 'Hotel Surya',
        rating: 4.0,
        pricePerNightINR: 2500,
        pricePerNightUSD: 30,
        tier: 'budget',
        amenities: ['WiFi', 'Restaurant', 'Travel Desk', 'Silk Shopping Assistance'],
        distanceFromCenter: '1 km from Ghats',
        distanceFromAttraction: '10 min walk to ghats',
        imageUrl: '',
        address: 'The Mall, Varanasi',
        reviewCount: 1500,
        highlights: ['Helpful for silk shopping', 'Good breakfast', 'Reliable property']
      }
    ],
    restaurants: [
      {
        id: 'var-r1',
        name: 'Deena Chat Bhandar',
        rating: 4.6,
        cuisineType: 'Banarasi Street Food',
        avgMealCostPerPersonINR: 100,
        avgMealCostPerPersonUSD: 1,
        famousDishes: [
          { name: 'Kachori Sabzi', description: 'Banarasi breakfast staple — crispy fried bread with spiced vegetable curry', priceINR: 50 },
          { name: 'Jalebi', description: 'Crispy spiral sweets soaked in saffron syrup — best in India', priceINR: 80 },
          { name: 'Tamatar Chaat', description: 'Varanasi-special tomato-based chaat with chutneys', priceINR: 60 }
        ],
        address: 'Kachori Gali, near Kashi Vishwanath Temple, Varanasi',
        openingHours: '7:00 AM – 2:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Deena+Chat+Bhandar+Varanasi',
        mustTry: ['Kachori Sabzi', 'Jalebi'],
        tier: 'budget'
      },
      {
        id: 'var-r2',
        name: 'Keshari Restaurant',
        rating: 4.3,
        cuisineType: 'North Indian / Banarasi',
        avgMealCostPerPersonINR: 350,
        avgMealCostPerPersonUSD: 4,
        famousDishes: [
          { name: 'Banarasi Thali', description: 'Complete meal with dal fry, sabzi, poori, rice, and dessert', priceINR: 280 },
          { name: 'Baati Chokha', description: 'Bhojpuri wheat dumplings with mashed vegetables', priceINR: 200 }
        ],
        address: 'Godowlia Chowk, Varanasi',
        openingHours: '10:00 AM – 10:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Keshari+Restaurant+Varanasi',
        mustTry: ['Banarasi Thali'],
        tier: 'budget'
      },
      {
        id: 'var-r3',
        name: 'Brown Bread Bakery',
        rating: 4.4,
        cuisineType: 'Café / Continental / Healthy',
        avgMealCostPerPersonINR: 500,
        avgMealCostPerPersonUSD: 6,
        famousDishes: [
          { name: 'Wholegrain Bread & Cheese Spread', description: 'Fresh-baked artisanal bread', priceINR: 200 },
          { name: 'Lassi', description: 'Classic sweet lassi or ayurvedic spiced lassi', priceINR: 120 }
        ],
        address: 'Tripura Bhairavi Road, Assi Ghat, Varanasi',
        openingHours: '7:30 AM – 9:30 PM',
        mapsUrl: 'https://maps.google.com/?q=Brown+Bread+Bakery+Varanasi',
        mustTry: ['Lassi'],
        tier: 'budget'
      },
      {
        id: 'var-r4',
        name: 'Momo Café',
        rating: 4.2,
        cuisineType: 'Tibetan / Himalayan',
        avgMealCostPerPersonINR: 250,
        avgMealCostPerPersonUSD: 3,
        famousDishes: [
          { name: 'Steamed Veg Momos', description: 'Tibetan dumplings with spicy garlic chutney', priceINR: 80 },
          { name: 'Butter Tea', description: 'Traditional Tibetan butter tea', priceINR: 60 }
        ],
        address: 'Near Assi Ghat, Varanasi',
        openingHours: '9:00 AM – 9:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Momo+Cafe+Varanasi',
        mustTry: ['Steamed Veg Momos'],
        tier: 'budget'
      },
      {
        id: 'var-r5',
        name: 'Varuna Restaurant',
        rating: 4.5,
        cuisineType: 'Fine Dining / Indian',
        avgMealCostPerPersonINR: 2000,
        avgMealCostPerPersonUSD: 24,
        famousDishes: [
          { name: 'Ganga Aarti Thali', description: 'Special premium thali named after the evening aarti ceremony', priceINR: 1500 },
          { name: 'Banarasi Sour & Sweet Paan', description: 'Traditional Varanasi paan as digestive dessert', priceINR: 100 }
        ],
        address: 'BrijRama Palace Hotel, Varanasi',
        openingHours: '7:00 AM – 10:30 PM',
        mapsUrl: 'https://maps.google.com/?q=BrijRama+Palace+Varanasi',
        mustTry: ['Ganga Aarti Thali'],
        tier: 'luxury'
      }
    ],
    attractions: [
      {
        id: 'var-a1',
        name: 'Ganga Aarti at Dashashwamedh Ghat',
        description: 'Daily elaborate fire-prayer ceremony performed by priests on the main ghat — one of India\'s most powerful experiences.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: 'Sunset daily',
        estimatedVisitDuration: '1-1.5 hours',
        distanceFromCityCenter: '0 km (city center)',
        bestTimeToVisit: 'Sunset — arrive 45 min early',
        category: ['religious'],
        mustVisit: true,
        tips: ['Pay for boat to watch from river — incredible view', 'Arrive early for front seats', 'Video allowed from outside boundary']
      },
      {
        id: 'var-a2',
        name: 'Boat Ride at Sunrise on Ganges',
        description: 'Watch the sun rise over the ancient ghats from a wooden rowing boat — serene and deeply moving.',
        entryFeeINR: 200,
        entryFeeUSD: 2,
        visitingHours: 'Dawn (5:30-8:00 AM)',
        estimatedVisitDuration: '1.5 hours',
        distanceFromCityCenter: '1 km',
        bestTimeToVisit: 'Sunrise (6:00 AM)',
        category: ['religious', 'nature'],
        mustVisit: true,
        tips: ['Negotiate boat price to ₹200-300 per person', 'Rowing boats are better than motorboats — more peaceful', 'Carry jacket in winter mornings']
      },
      {
        id: 'var-a3',
        name: 'Kashi Vishwanath Temple',
        description: 'One of the most sacred Shiva temples in India — the golden temple is the spiritual heart of Varanasi.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '4:00 AM – 11:00 PM',
        estimatedVisitDuration: '1-2 hours',
        distanceFromCityCenter: '1 km from main ghats',
        bestTimeToVisit: 'Early morning',
        category: ['religious'],
        mustVisit: true,
        tips: ['Leave bags and cameras outside (lockers available)', 'Very long queues — try express darshan', 'New corridor makes access easier']
      }
    ],
    activities: [
      {
        id: 'var-act1',
        name: 'Silk Weaving Workshop',
        description: 'Learn the ancient art of Banarasi silk weaving from master craftsmen in their homes.',
        costPerPersonINR: 500,
        costPerPersonUSD: 6,
        durationHours: 2,
        difficulty: 'Easy',
        bestSeason: 'All Year',
        interests: ['historical', 'shopping', 'family'],
        location: 'Varanasi Weaver Colony',
        included: ['Workshop demonstration', 'Tea', 'Small silk souvenir']
      }
    ]
  },

  // ===========================
  // AMRITSAR
  // ===========================
  {
    id: 'amritsar',
    name: 'Amritsar',
    state: 'Punjab',
    country: 'India',
    description: 'The holiest city for Sikhs — home to the magnificent Golden Temple, vibrant Punjabi food culture, and the emotional Wagah Border ceremony.',
    tagline: 'City of faith, food, and golden splendour',
    bestMonths: ['October', 'November', 'February', 'March'],
    peakMonths: ['October', 'November'],
    famousFor: ['Golden Temple', 'Wagah Border', 'Amritsari Kulcha', 'Langar', 'Jallianwala Bagh'],
    localTips: [
      'The Golden Temple serves free langar (community kitchen) 24/7 to everyone',
      'Cover your head and remove shoes before entering Golden Temple',
      'Visit Wagah Border ceremony 1 hour before sunset and book a seat',
      'Best Amritsari Kulcha at Kulcha Land near Golden Temple'
    ],
    avgDailyFoodCostINR: { budget: 350, standard: 700, luxury: 1800 },
    weatherInfo: {
      'January': { temp: '4-17°C', condition: 'Very Cold & Foggy', crowd: 'Medium' },
      'February': { temp: '7-20°C', condition: 'Cool', crowd: 'Medium' },
      'March': { temp: '14-28°C', condition: 'Pleasant', crowd: 'High' },
      'April': { temp: '20-36°C', condition: 'Hot', crowd: 'Low' },
      'May': { temp: '26-42°C', condition: 'Very Hot', crowd: 'Low' },
      'June': { temp: '29-43°C', condition: 'Extremely Hot', crowd: 'Low' },
      'July': { temp: '26-37°C', condition: 'Monsoon', crowd: 'Low' },
      'August': { temp: '25-36°C', condition: 'Monsoon', crowd: 'Low' },
      'September': { temp: '22-34°C', condition: 'Post Monsoon', crowd: 'Medium' },
      'October': { temp: '14-30°C', condition: 'Perfect', crowd: 'High' },
      'November': { temp: '7-24°C', condition: 'Cool & Crisp', crowd: 'High' },
      'December': { temp: '4-18°C', condition: 'Cold', crowd: 'Medium' }
    },
    hotels: [
      {
        id: 'amt-h1',
        name: 'Zostel Amritsar',
        rating: 4.3,
        pricePerNightINR: 600,
        pricePerNightUSD: 7,
        tier: 'budget',
        amenities: ['WiFi', 'Tours', 'Lockers', 'Café'],
        distanceFromCenter: '1 km from Golden Temple',
        distanceFromAttraction: '15 min walk to Golden Temple',
        imageUrl: '',
        address: 'Near Golden Temple, Amritsar',
        reviewCount: 2800,
        highlights: ['Walking distance to Golden Temple', 'Good tour operator', 'Budget-friendly']
      },
      {
        id: 'amt-h2',
        name: 'Hotel Grand Heritage',
        rating: 4.4,
        pricePerNightINR: 3500,
        pricePerNightUSD: 42,
        tier: 'standard',
        amenities: ['Pool', 'Restaurant', 'Spa', 'Gym', 'WiFi'],
        distanceFromCenter: '2 km from Golden Temple',
        distanceFromAttraction: '20 min walk to Golden Temple',
        imageUrl: '',
        address: 'Queens Road, Amritsar',
        reviewCount: 2100,
        highlights: ['Heritage architecture', 'Good Punjabi restaurant', 'Swimming pool']
      },
      {
        id: 'amt-h3',
        name: 'Taj Swarna Amritsar',
        rating: 4.7,
        pricePerNightINR: 9000,
        pricePerNightUSD: 108,
        tier: 'luxury',
        amenities: ['Pool', 'Spa', 'Restaurant', 'Bar', 'Gym', 'Business Center'],
        distanceFromCenter: '3 km from Golden Temple',
        distanceFromAttraction: '25 min walk',
        imageUrl: '',
        address: 'Opposite District Courts, Amritsar',
        reviewCount: 3500,
        highlights: ['5-star Taj property', 'Best luxury option in Amritsar', 'Excellent Punjab cuisine']
      },
      {
        id: 'amt-h4',
        name: 'Hotel City Palace',
        rating: 4.1,
        pricePerNightINR: 1800,
        pricePerNightUSD: 22,
        tier: 'budget',
        amenities: ['WiFi', 'AC', 'Restaurant'],
        distanceFromCenter: '0.5 km from Golden Temple',
        distanceFromAttraction: '5 min walk to Golden Temple',
        imageUrl: '',
        address: 'Katra Sher Singh, near Golden Temple',
        reviewCount: 1900,
        highlights: ['Closest budget hotel to Golden Temple', 'Simple but clean', 'Great location']
      },
      {
        id: 'amt-h5',
        name: 'Ranjit\'s Svaasa Heritage Hotel',
        rating: 4.5,
        pricePerNightINR: 12000,
        pricePerNightUSD: 144,
        tier: 'luxury',
        amenities: ['Heritage Rooms', 'Pool', 'Spa', 'Ayurveda', 'Restaurant'],
        distanceFromCenter: '3 km from Golden Temple',
        distanceFromAttraction: '3 km from Golden Temple',
        imageUrl: '',
        address: 'Ranjit Avenue, Amritsar',
        reviewCount: 1800,
        highlights: ['200-year-old restored haveli', 'Sikh-style heritage architecture', 'Excellent spa']
      }
    ],
    restaurants: [
      {
        id: 'amt-r1',
        name: 'Kulcha Land',
        rating: 4.8,
        cuisineType: 'Punjabi Street Food',
        avgMealCostPerPersonINR: 200,
        avgMealCostPerPersonUSD: 2,
        famousDishes: [
          { name: 'Amritsari Kulcha', description: 'Crispy stuffed bread baked in tandoor with butter, served with chhole — Amritsar\'s signature dish', priceINR: 100 },
          { name: 'Aloo Kulcha', description: 'Potato-stuffed tandoor kulcha with white butter', priceINR: 80 },
          { name: 'Paneer Kulcha', description: 'Cottage cheese stuffed in crispy kulcha', priceINR: 100 }
        ],
        address: 'Near Golden Temple, Amritsar',
        openingHours: '8:00 AM – 3:00 PM (closes early, fresh stock only)',
        mapsUrl: 'https://maps.google.com/?q=Kulcha+Land+Amritsar',
        mustTry: ['Amritsari Kulcha'],
        tier: 'budget'
      },
      {
        id: 'amt-r2',
        name: 'Kesar Da Dhaba',
        rating: 4.6,
        cuisineType: 'Punjabi / North Indian',
        avgMealCostPerPersonINR: 400,
        avgMealCostPerPersonUSD: 5,
        famousDishes: [
          { name: 'Dal Makhani', description: 'Overnight slow-cooked black dal with cream and butter — world-famous recipe since 1916', priceINR: 250 },
          { name: 'Sarson Da Saag & Makki Di Roti', description: 'Mustard greens curry with corn flour flatbread — Punjab\'s classic winter dish', priceINR: 300 }
        ],
        address: 'Shastri Market, Amritsar',
        openingHours: '9:00 AM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Kesar+Da+Dhaba+Amritsar',
        mustTry: ['Dal Makhani'],
        tier: 'budget'
      },
      {
        id: 'amt-r3',
        name: 'Bharawan da Dhaba',
        rating: 4.5,
        cuisineType: 'Traditional Punjabi',
        avgMealCostPerPersonINR: 350,
        avgMealCostPerPersonUSD: 4,
        famousDishes: [
          { name: 'Amritsari Fish', description: 'Crispy battered river fish — Amritsar\'s famous street snack', priceINR: 300 },
          { name: 'Aloo Parathas', description: 'Stuffed flatbread with white butter', priceINR: 120 }
        ],
        address: 'Town Hall, Amritsar',
        openingHours: '9:00 AM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Bharawan+da+Dhaba+Amritsar',
        mustTry: ['Amritsari Fish', 'Aloo Parathas'],
        tier: 'budget'
      },
      {
        id: 'amt-r4',
        name: 'Brothers\' Dhaba',
        rating: 4.4,
        cuisineType: 'Punjabi / Street Food',
        avgMealCostPerPersonINR: 300,
        avgMealCostPerPersonUSD: 4,
        famousDishes: [
          { name: 'Chole Bhature', description: 'Fluffy fried bread with spiced chickpea curry — ultimate Punjabi breakfast', priceINR: 120 },
          { name: 'Lassi', description: 'Thick creamy full-fat lassi served in a pot', priceINR: 80 }
        ],
        address: 'Lawrence Road, Amritsar',
        openingHours: '8:00 AM – 10:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Brothers+Dhaba+Amritsar',
        mustTry: ['Chole Bhature', 'Lassi'],
        tier: 'budget'
      },
      {
        id: 'amt-r5',
        name: 'Crystal Restaurant',
        rating: 4.3,
        cuisineType: 'North Indian / Continental',
        avgMealCostPerPersonINR: 800,
        avgMealCostPerPersonUSD: 10,
        famousDishes: [
          { name: 'Butter Chicken', description: 'Punjabi original — creamy tomato-based chicken curry', priceINR: 450 },
          { name: 'Tandoori Platter', description: 'Mix of chicken tikka, seekh kebab, and paneer tikka', priceINR: 700 }
        ],
        address: 'Queens Road, Amritsar',
        openingHours: '12:00 PM – 11:00 PM',
        mapsUrl: 'https://maps.google.com/?q=Crystal+Restaurant+Amritsar',
        mustTry: ['Butter Chicken'],
        tier: 'standard'
      }
    ],
    attractions: [
      {
        id: 'amt-a1',
        name: 'Golden Temple (Harmandir Sahib)',
        description: 'The holiest Sikh shrine — a breathtaking gold-clad temple surrounded by the sacred Amrit Sarovar pool.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '24 hours',
        estimatedVisitDuration: '2-3 hours',
        distanceFromCityCenter: '0 km (city center)',
        bestTimeToVisit: 'Early morning (4-7 AM for Palki Sahib ceremony) or at night (illuminated)',
        category: ['religious'],
        mustVisit: true,
        tips: ['Cover head with provided cloth', 'Free langar (meal) for everyone', 'Most beautiful at night when lit']
      },
      {
        id: 'amt-a2',
        name: 'Wagah Border Ceremony',
        description: 'Daily spectacular flag-lowering ceremony at the India-Pakistan border — patriotic, emotional, and unforgettable.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: 'Approximately 1 hour before sunset daily',
        estimatedVisitDuration: '2-3 hours (including travel)',
        distanceFromCityCenter: '28 km from Amritsar',
        bestTimeToVisit: 'Arrive 1.5 hours early for best seats',
        category: ['historical'],
        mustVisit: true,
        tips: ['Get VIP seating (closer) for ₹100 at BSFC counter', 'Extremely crowded on weekends and national holidays', 'Hire cab from Amritsar — ₹600-800 round trip']
      },
      {
        id: 'amt-a3',
        name: 'Jallianwala Bagh',
        description: 'Historic memorial garden where the 1919 Jallianwala Bagh massacre took place — a moving and important historical site.',
        entryFeeINR: 0,
        entryFeeUSD: 0,
        visitingHours: '6:30 AM – 8:00 PM',
        estimatedVisitDuration: '1-1.5 hours',
        distanceFromCityCenter: '0.2 km from Golden Temple',
        bestTimeToVisit: 'Anytime',
        category: ['historical'],
        mustVisit: true,
        tips: ['The bullet marks on the walls are preserved as memorial', 'Sound & Light show in evenings', 'Emotionally intense place']
      }
    ],
    activities: [
      {
        id: 'amt-act1',
        name: 'Langar Seva (Volunteer)',
        description: 'Volunteer in the Golden Temple\'s community kitchen serving 50,000+ free meals daily.',
        costPerPersonINR: 0,
        costPerPersonUSD: 0,
        durationHours: 2,
        difficulty: 'Easy',
        bestSeason: 'All Year',
        interests: ['religious', 'family'],
        location: 'Golden Temple, Amritsar',
        included: ['Free experience', 'Meal provided']
      }
    ]
  }
];

// Helper functions
export function getCityById(id: string): CityData | undefined {
  return CITIES_DATA.find(c => c.id === id);
}

export function getCityByName(name: string): CityData | undefined {
  return CITIES_DATA.find(c => c.name.toLowerCase() === name.toLowerCase());
}

export function getAllCityNames(): string[] {
  return CITIES_DATA.map(c => c.name).sort();
}

export const STARTING_LOCATIONS = [
  'Delhi', 'Mumbai', 'Bangalore', 'Chennai', 'Kolkata', 'Hyderabad',
  'Pune', 'Ahmedabad', 'Surat', 'Jaipur', 'Lucknow', 'Kanpur',
  'Nagpur', 'Indore', 'Thane', 'Bhopal', 'Visakhapatnam', 'Patna'
];

export const INDIA_STATES = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab',
  'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura',
  'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh', 'Delhi', 'Jammu and Kashmir', 'Ladakh'
];
