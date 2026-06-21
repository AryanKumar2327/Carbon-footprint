// ===========================
// ECOSPHERE — TYPE DEFINITIONS
// ===========================

export interface CalculatorInputs {
  transportType: string;
  commuteDistance: number;
  electricityBill: number;
  cleanEnergyRatio: number;
  dietType: string;
  waterShowerTime: number;
  wasteBags: number;
  recycleHabits: string;
}

export interface EmissionBreakdown {
  transport: number;
  electricity: number;
  food: number;
  water: number;
  waste: number;
  total: number;
}

export interface EcoSuggestion {
  id: string;
  category: string;
  text: string;
  impact: 'High' | 'Medium' | 'Low';
  co2Reduction: number;
  committed: boolean;
}

export interface EcoChallenge {
  id: string;
  title: string;
  description: string;
  targetValue: string;
  duration: string;
  co2Saved: number;
  participants: number;
  joined: boolean;
  completed: boolean;
}

export interface UserHistoryItem {
  date: string;
  score: number;
}

export interface AuditMetric {
  name: string;
  score: number;
  status: 'passed' | 'warning' | 'failed';
  details: string;
}

export interface ParameterAudit {
  score: number;
  description: string;
  icon: string;
  metrics: AuditMetric[];
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
}

// ===========================
// YATRASAHAYAK — TYPE DEFINITIONS
// ===========================

export type Currency = 'INR' | 'USD';
export type TravelPreference = 'budget' | 'standard' | 'luxury';
export type TransportMode = 'train' | 'flight' | 'bus' | 'auto';
export type DifficultyLevel = 'Easy' | 'Moderate' | 'Hard' | 'Extreme';
export type Season = 'Winter' | 'Summer' | 'Monsoon' | 'Post-Monsoon' | 'All Year';

export type Interest =
  | 'adventure'
  | 'nature'
  | 'historical'
  | 'religious'
  | 'food'
  | 'shopping'
  | 'nightlife'
  | 'family';

export interface TripFormData {
  totalBudget: number;
  currency: Currency;
  numberOfDays: number;
  startingLocation: string;
  statesToVisit: string[];
  citiesToVisit: string[];
  numberOfTravelers: number;
  travelPreference: TravelPreference;
  preferredTransport: TransportMode;
  interests: Interest[];
  travelMonth: string;
}

export interface HotelAmenity {
  name: string;
  icon: string;
}

export interface HotelOption {
  id: string;
  name: string;
  rating: number;
  pricePerNightINR: number;
  pricePerNightUSD: number;
  tier: TravelPreference;
  amenities: string[];
  distanceFromCenter: string;
  distanceFromAttraction: string;
  imageUrl: string;
  address: string;
  reviewCount: number;
  highlights: string[];
}

export interface TransportOption {
  id: string;
  from: string;
  to: string;
  mode: 'flight' | 'train' | 'bus';
  operator: string;
  durationHours: number;
  farePerPersonINR: number;
  farePerPersonUSD: number;
  departureTime: string;
  arrivalTime: string;
  isRecommended: boolean;
  pros: string[];
  cons: string[];
  classOptions?: string[];
}

export interface FamousDish {
  name: string;
  description: string;
  priceINR: number;
}

export interface RestaurantRecommendation {
  id: string;
  name: string;
  rating: number;
  cuisineType: string;
  avgMealCostPerPersonINR: number;
  avgMealCostPerPersonUSD: number;
  famousDishes: FamousDish[];
  address: string;
  openingHours: string;
  mapsUrl: string;
  mustTry: string[];
  tier: TravelPreference;
}

export interface TouristAttraction {
  id: string;
  name: string;
  description: string;
  entryFeeINR: number;
  entryFeeUSD: number;
  visitingHours: string;
  estimatedVisitDuration: string;
  distanceFromCityCenter: string;
  bestTimeToVisit: string;
  category: string[];
  mustVisit: boolean;
  tips: string[];
}

export interface AdventureActivity {
  id: string;
  name: string;
  description: string;
  costPerPersonINR: number;
  costPerPersonUSD: number;
  durationHours: number;
  difficulty: DifficultyLevel;
  bestSeason: Season;
  interests: Interest[];
  location: string;
  operator?: string;
  ageLimit?: string;
  included: string[];
}

export interface CityData {
  id: string;
  name: string;
  state: string;
  country: string;
  description: string;
  tagline: string;
  bestMonths: string[];
  peakMonths: string[];
  hotels: HotelOption[];
  restaurants: RestaurantRecommendation[];
  attractions: TouristAttraction[];
  activities: AdventureActivity[];
  avgDailyFoodCostINR: {
    budget: number;
    standard: number;
    luxury: number;
  };
  weatherInfo: Record<string, { temp: string; condition: string; crowd: 'Low' | 'Medium' | 'High' }>;
  localTips: string[];
  famousFor: string[];
}

export interface BestTimeInfo {
  recommendedMonth: string;
  reason: string;
  expectedWeather: string;
  crowdLevel: 'Low' | 'Medium' | 'High';
  estimatedSavingsPercent: number;
  festivals?: string[];
  weatherData: MonthWeather[];
}

export interface MonthWeather {
  month: string;
  shortMonth: string;
  score: number;
  temp: string;
  condition: string;
  crowd: 'Low' | 'Medium' | 'High';
}

export interface BudgetBreakdown {
  transport: number;
  hotels: number;
  food: number;
  activities: number;
  miscellaneous: number;
  total: number;
  currency: Currency;
}

export interface ItinerarySlot {
  time: string;
  activity: string;
  type: 'travel' | 'attraction' | 'food' | 'activity' | 'accommodation' | 'free';
  location?: string;
  cost?: number;
  duration?: string;
  notes?: string;
}

export interface DayItinerary {
  dayNumber: number;
  date?: string;
  city: string;
  title: string;
  slots: ItinerarySlot[];
  accommodation: string;
  estimatedDayCost: number;
}

export interface TripPlan {
  id: string;
  formData: TripFormData;
  cities: string[];
  transport: TransportOption[][];
  selectedTransport: TransportOption[];
  hotels: Record<string, HotelOption[]>;
  selectedHotels: Record<string, HotelOption>;
  restaurants: Record<string, RestaurantRecommendation[]>;
  attractions: Record<string, TouristAttraction[]>;
  activities: Record<string, AdventureActivity[]>;
  selectedActivities: AdventureActivity[];
  itinerary: DayItinerary[];
  budgetBreakdown: BudgetBreakdown;
  bestTime: Record<string, BestTimeInfo>;
  smartSuggestions: SmartSuggestion[];
  generatedAt: string;
}

export interface SmartSuggestion {
  id: string;
  type: 'saving' | 'upgrade' | 'alternative';
  title: string;
  description: string;
  potentialSavingINR?: number;
  potentialSavingUSD?: number;
  actionLabel?: string;
  priority: 'high' | 'medium' | 'low';
}

export type AppTab =
  | 'hero'
  | 'planner'
  | 'dashboard'
  | 'transport'
  | 'hotels'
  | 'restaurants'
  | 'attractions'
  | 'activities'
  | 'itinerary'
  | 'besttime'
  | 'download';

export type PlannerStep = 1 | 2 | 3;
