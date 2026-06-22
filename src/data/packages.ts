export interface TourPackageDetails {
  price: number
  included: string[]
  notIncluded: string[]
  itinerary: string[]
}

export type TourOption = '1-day' | '2-day' | 'customised'

const DEFAULT_1DAY: Omit<TourPackageDetails, 'price'> = {
  included: ['Expert tour guide', 'AC transport', 'Entry tickets', 'Bottled water'],
  notIncluded: ['Meals', 'Hotel stay', 'Personal expenses'],
  itinerary: ['Morning: Key landmarks & heritage sites', 'Afternoon: Local market & cultural spots', 'Evening: Sunset viewpoint & wrap-up'],
}

const DEFAULT_2DAY: Omit<TourPackageDetails, 'price'> = {
  included: ['Expert tour guide', 'AC transport', '1-night hotel stay', 'Breakfast', 'Entry tickets'],
  notIncluded: ['Lunch & dinner', 'Personal shopping', 'Travel insurance'],
  itinerary: ['Day 1: Major attractions & local experiences', 'Day 2: Hidden gems, shops & scenic spots', 'Evening: Cultural experience & departure'],
}

export const DESTINATION_PACKAGES: Record<string, { '1-day': TourPackageDetails; '2-day': TourPackageDetails }> = {
  varanasi: {
    '1-day': { price: 1999, ...DEFAULT_1DAY, itinerary: ['Kashi Vishwanath Darshan', 'Ganga Aarti at Dashashwamedh Ghat', 'Sarnath Buddhist site', 'Godowlia market walk'] },
    '2-day': { price: 4499, ...DEFAULT_2DAY, itinerary: ['Day 1: Temples, ghats & aarti', 'Day 2: Sarnath, silk weaving & local food trail'] },
  },
  ayodhya: {
    '1-day': { price: 1799, ...DEFAULT_1DAY, itinerary: ['Ram Janmabhoomi', 'Hanuman Garhi', 'Kanak Bhawan', 'Saryu Ghat'] },
    '2-day': { price: 3999, ...DEFAULT_2DAY, itinerary: ['Day 1: Sacred temples & ghats', 'Day 2: Naya Ayodhya & local crafts'] },
  },
  'mathura-vrindavan': {
    '1-day': { price: 1899, ...DEFAULT_1DAY, itinerary: ['Krishna Janmabhoomi', 'Banke Bihari Temple', 'Prem Mandir', 'Local sweets trail'] },
    '2-day': { price: 4299, ...DEFAULT_2DAY, itinerary: ['Day 1: Mathura temples & Yamuna ghats', 'Day 2: Vrindavan parikrama & cultural sites'] },
  },
  agra: {
    '1-day': { price: 2199, ...DEFAULT_1DAY, itinerary: ['Taj Mahal sunrise', 'Agra Fort', 'Itimad-ud-Daulah', 'Local petha tasting'] },
    '2-day': { price: 4999, ...DEFAULT_2DAY, itinerary: ['Day 1: Taj & Agra Fort', 'Day 2: Fatehpur Sikri & handicraft markets'] },
  },
  jaipur: {
    '1-day': { price: 2499, ...DEFAULT_1DAY, itinerary: ['Amber Fort', 'Hawa Mahal', 'City Palace', 'Johari Bazaar'] },
    '2-day': { price: 5499, ...DEFAULT_2DAY, itinerary: ['Day 1: Forts & palaces', 'Day 2: Nahargarh, Chokhi Dhani & artisan workshops'] },
  },
  nainital: {
    '1-day': { price: 2799, ...DEFAULT_1DAY, itinerary: ['Naini Lake boating', 'Mall Road walk', 'Naina Devi Temple', 'Viewpoint sunset'] },
    '2-day': { price: 5799, ...DEFAULT_2DAY, itinerary: ['Day 1: Lake & mall road', 'Day 2: Snow View, Tiffin Top & local markets'] },
  },
  mussoorie: {
    '1-day': { price: 2899, ...DEFAULT_1DAY, itinerary: ['Kempty Falls', 'Gun Hill ropeway', 'Mall Road', 'Landour bakehouse stop'] },
    '2-day': { price: 5999, ...DEFAULT_2DAY, itinerary: ['Day 1: Falls & viewpoints', 'Day 2: Landour, Lal Tibba & cafe trail'] },
  },
  gaya: {
    '1-day': { price: 1699, ...DEFAULT_1DAY, itinerary: ['Vishnupad Temple', 'Mangla Gauri', 'Bodh Gaya (day trip)', 'Local tilkut tasting'] },
    '2-day': { price: 3799, ...DEFAULT_2DAY, itinerary: ['Day 1: Gaya temples & rituals', 'Day 2: Bodh Gaya Mahabodhi & monasteries'] },
  },
  parasnath: {
    '1-day': { price: 1599, ...DEFAULT_1DAY, itinerary: ['Shikharji base trek', 'Jain temple darshan', 'Madhuban exploration', 'Local satvik meal'] },
    '2-day': { price: 3499, ...DEFAULT_2DAY, itinerary: ['Day 1: Pilgrimage trek', 'Day 2: Surrounding temples & nature walk'] },
  },
  'pune-lonavala': {
    '1-day': { price: 2299, ...DEFAULT_1DAY, itinerary: ['Lonavala viewpoints', 'Bhushi Dam', 'Chikki factory visit', 'Tiger\'s Leap'] },
    '2-day': { price: 4799, ...DEFAULT_2DAY, itinerary: ['Day 1: Lonavala nature spots', 'Day 2: Pune heritage & food trail'] },
  },
  mumbai: {
    '1-day': { price: 1999, ...DEFAULT_1DAY, itinerary: ['Gateway of India', 'Marine Drive', 'Colaba Causeway', 'Local street food'] },
    '2-day': { price: 4499, ...DEFAULT_2DAY, itinerary: ['Day 1: South Mumbai landmarks', 'Day 2: Elephanta Caves & market tour'] },
  },
  wayanad: {
    '1-day': { price: 2699, ...DEFAULT_1DAY, itinerary: ['Edakkal Caves', 'Banasura Sagar Dam', 'Spice plantation', 'Local Kerala lunch'] },
    '2-day': { price: 5499, ...DEFAULT_2DAY, itinerary: ['Day 1: Caves & dam', 'Day 2: Wildlife safari, waterfalls & tribal crafts'] },
  },
}

export function getPackageDetails(destinationId: string, tourType: '1-day' | '2-day'): TourPackageDetails | null {
  return DESTINATION_PACKAGES[destinationId]?.[tourType] ?? null
}

export function getDestinationId(name: string, destinations: { id: string; name: string }[]): string {
  const dest = destinations.find((d) => d.name === name)
  return dest?.id ?? name.toLowerCase().replace(/\s+/g, '-')
}

export const CUSTOM_TOUR_BASE_PRICE = 1499
