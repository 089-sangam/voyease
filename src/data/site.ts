export const SITE = {
  name: 'VoyEase',
  tagline: 'Trips Now Easy!',
  phone: '+91 98765 43210',
  email: 'hello@voyease.com',
  bookingEmail: 'sangamnittlogin@gmail.com',
  address: 'Travel Hub, Connaught Place, New Delhi, India',
  url: 'https://voyease.com',
}

export const LANGUAGES = [
  'English', 'Hindi', 'Bengali', 'Tamil', 'Telugu', 'Marathi',
  'Gujarati', 'Kannada', 'Malayalam', 'Punjabi', 'Urdu',
  'French', 'Spanish', 'German', 'Arabic', 'Mandarin', 'Japanese',
]

export const DESTINATIONS = [
  { id: 'varanasi', name: 'Varanasi', tag: 'Spiritual', priceFrom: 1999, image: 'https://images.unsplash.com/photo-1561361513-2ae979824423?w=800&q=80' },
  { id: 'ayodhya', name: 'Ayodhya', tag: 'Heritage', priceFrom: 1799, image: 'https://images.unsplash.com/photo-1582510003544-4d0015118237?w=800&q=80' },
  { id: 'mathura-vrindavan', name: 'Mathura Vrindavan', tag: 'Devotional', priceFrom: 1899, image: 'https://images.unsplash.com/photo-1599661046280-e842a0710202?w=800&q=80' },
  { id: 'agra', name: 'Agra', tag: 'Monument', priceFrom: 2199, image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=800&q=80' },
  { id: 'jaipur', name: 'Jaipur', tag: 'Heritage', priceFrom: 2499, image: 'https://images.unsplash.com/photo-1477589452928-5a8a5a414133?w=800&q=80' },
  { id: 'nainital', name: 'Nainital', tag: 'Hills', priceFrom: 2799, image: 'https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?w=800&q=80' },
  { id: 'mussoorie', name: 'Mussoorie', tag: 'Mountains', priceFrom: 2899, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80' },
  { id: 'gaya', name: 'Gaya', tag: 'Spiritual', priceFrom: 1699, image: 'https://images.unsplash.com/photo-1588668214407-6ea9a6d8c272?w=800&q=80' },
  { id: 'parasnath', name: 'Parasnath', tag: 'Pilgrimage', priceFrom: 1599, image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&q=80' },
  { id: 'pune-lonavala', name: 'Pune - Lonavala', tag: 'Nature', priceFrom: 2299, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80' },
  { id: 'mumbai', name: 'Mumbai', tag: 'Metro', priceFrom: 1999, image: 'https://images.unsplash.com/photo-1566554273541-37a9ca77b91f?w=800&q=80' },
  { id: 'wayanad', name: 'Wayanad', tag: 'Wildlife', priceFrom: 2699, image: 'https://images.unsplash.com/photo-1512343879784-a960bf128e56?w=800&q=80' },
]

export interface LocalShop {
  name: string
  type: 'Shop' | 'Eat'
  specialty: string
}

export const LOCAL_SHOPS: Record<string, LocalShop[]> = {
  varanasi: [
    { name: 'Godowlia Silk House', type: 'Shop', specialty: 'Banarasi silk sarees & stoles' },
    { name: 'Kashi Chaat Bhandar', type: 'Eat', specialty: 'Tamatar chaat & kachori sabzi' },
    { name: 'Bharat Mata Mandir Lane Crafts', type: 'Shop', specialty: 'Wooden toys & brass idols' },
    { name: 'Blue Lassi Shop', type: 'Eat', specialty: 'Famous thick lassi varieties' },
  ],
  ayodhya: [
    { name: 'Ram Path Souvenir Store', type: 'Shop', specialty: 'Religious artifacts & prasad boxes' },
    { name: 'Hanuman Garhi Snacks', type: 'Eat', specialty: 'Local peda & samosa' },
    { name: 'Saryu Ghat Handicrafts', type: 'Shop', specialty: 'Ayodhya-themed gifts' },
  ],
  'mathura-vrindavan': [
    { name: 'Brijwasi Sweets', type: 'Eat', specialty: 'Peda, rabri & milk sweets' },
    { name: 'Vrindavan Poshak Store', type: 'Shop', specialty: 'Traditional dresses & mala' },
    { name: 'Prem Mandir Gift Shop', type: 'Shop', specialty: 'Incense, books & idols' },
  ],
  agra: [
    { name: 'Subhash Emporium', type: 'Shop', specialty: 'Marble inlay & handicrafts' },
    { name: 'Panchhi Petha Store', type: 'Eat', specialty: 'Original Agra petha' },
    { name: 'Sadar Bazaar Leather', type: 'Shop', specialty: 'Leather goods & footwear' },
  ],
  jaipur: [
    { name: 'Johari Bazaar Gems', type: 'Shop', specialty: 'Kundan jewellery & textiles' },
    { name: 'LMB Sweets', type: 'Eat', specialty: 'Ghewar & Rajasthani thali' },
    { name: 'Bapu Bazaar Crafts', type: 'Shop', specialty: 'Bandhani & mojris' },
  ],
  nainital: [
    { name: 'Mall Road Woolens', type: 'Shop', specialty: 'Shawls & winter wear' },
    { name: 'Sakley\'s Restaurant', type: 'Eat', specialty: 'Bakery & hill-station cafe' },
    { name: 'Bhotia Market', type: 'Shop', specialty: 'Candles & local preserves' },
  ],
  mussoorie: [
    { name: 'Cambridge Book Depot', type: 'Shop', specialty: 'Books & hill souvenirs' },
    { name: 'Kalsang Restaurant', type: 'Eat', specialty: 'Tibetan momos & thukpa' },
    { name: 'Landour Bakehouse', type: 'Eat', specialty: 'Fresh bakes & coffee' },
  ],
  gaya: [
    { name: 'Vishnupad Lane Prasad', type: 'Shop', specialty: 'Religious offerings & incense' },
    { name: 'Tikari Lal Sweets', type: 'Eat', specialty: 'Tilkut & local sweets' },
  ],
  parasnath: [
    { name: 'Shikharji Base Souvenirs', type: 'Shop', specialty: 'Jain pilgrimage memorabilia' },
    { name: 'Madhuban Local Eatery', type: 'Eat', specialty: 'Satvik thali & snacks' },
  ],
  'pune-lonavala': [
    { name: 'Cooper\'s Fudge & Chikki', type: 'Eat', specialty: 'Lonavala chikki & fudge' },
    { name: 'Maganlal Chikki', type: 'Eat', specialty: 'Famous chikki varieties' },
    { name: 'Hill View Souvenirs', type: 'Shop', specialty: 'Maple syrup & hill gifts' },
  ],
  mumbai: [
    { name: 'Crawford Market Spices', type: 'Shop', specialty: 'Spices & dry fruits' },
    { name: 'Mohammed Ali Road Eateries', type: 'Eat', specialty: 'Kebabs & biryani' },
    { name: 'Colaba Causeway', type: 'Shop', specialty: 'Street fashion & antiques' },
  ],
  wayanad: [
    { name: 'Wayanad Spice Route', type: 'Shop', specialty: 'Organic spices & coffee' },
    { name: 'Bamboo Factory Outlet', type: 'Shop', specialty: 'Eco-friendly bamboo products' },
    { name: 'Malabar Kitchen', type: 'Eat', specialty: 'Kerala sadya & appam' },
  ],
}

export const SERVICES = [
  {
    icon: '🗺️',
    title: 'Guided Tours',
    desc: 'Expert-led city explorations with AI-enhanced insights and real-time recommendations.',
  },
  {
    icon: '✨',
    title: 'Custom Travel Planning',
    desc: 'Personalised itineraries made by experienced travel planners and refined by AI.',
  },
  {
    icon: '🏨',
    title: 'Hotel & Cab Booking',
    desc: 'Best-rate hotels and reliable cab services — all booked at minimal prices for you.',
  },
  {
    icon: '🥽',
    title: 'Virtual AI Guided Tours',
    desc: 'Explore destinations from home with immersive VR and interactive AI-guided experiences.',
  },
  {
    icon: '🛍️',
    title: 'Local Shops & Eateries',
    desc: 'Discover famous local shops and eat at authentic destinations — buy and taste what locals love.',
  },
]

export const TESTIMONIALS = [
  { name: 'Priya Sharma', location: 'Mumbai, India', text: 'VOYEASE planned our Jaipur trip flawlessly. The AI suggestions were spot-on!', rating: 5, avatar: 'PS' },
  { name: 'Rahul Verma', location: 'Varanasi, India', text: 'The Varanasi spiritual tour was deeply moving. Local shop recommendations were perfect.', rating: 5, avatar: 'RV' },
  { name: 'Ananya Reddy', location: 'Hyderabad, India', text: 'Booked hotels and cabs through VOYEASE — everything was seamless and affordable.', rating: 5, avatar: 'AR' },
]

export const REVIEWS = [
  { platform: 'Google', rating: 4.9, count: '2,400+ reviews' },
  { platform: 'TripAdvisor', rating: 4.8, count: '1,800+ reviews' },
  { platform: 'Trustpilot', rating: 4.9, count: '950+ reviews' },
]

export const TRUST_STATS = [
  { value: '10+', label: 'Years Experience', desc: 'Crafting unforgettable journeys' },
  { value: '98%', label: 'Customer Satisfaction', desc: 'Happy travelers worldwide' },
  { value: '50K+', label: 'Trips Planned', desc: 'Reliable & on-time delivery' },
]

export const FAQ_ITEMS = [
  { q: 'How does AI-powered travel planning work?', a: 'Our AI analyzes your preferences, budget, and travel dates to suggest optimized itineraries. A human travel expert then refines the plan and handles all bookings.' },
  { q: 'Can I customize my travel package?', a: 'Yes! Choose "Customised Tour" when booking and our planners will build a tailored itinerary for you.' },
  { q: 'What is included in guided tour packages?', a: 'Packages typically include expert guide services, curated sightseeing, transport between spots, and AI-enhanced recommendations.' },
  { q: 'Do you offer virtual tours?', a: 'Yes! Toggle to Virtual Tours mode to preview our upcoming immersive VR experiences with AI guides.' },
  { q: 'How quickly will I receive my itinerary?', a: 'After submitting your booking request, our travel planner contacts you within 24 hours with a detailed itinerary and final pricing.' },
  { q: 'What languages do your guides support?', a: 'We support all major Indian languages plus international options including English, French, Spanish, German, Arabic, Mandarin, and Japanese.' },
]

export const FOOTER_LEGAL = [
  { label: 'Privacy Policy', path: '/privacy-policy' },
  { label: 'Customers Terms and Conditions', path: '/customers-terms' },
  { label: 'Tour Guides Terms and Conditions', path: '/tour-guides-terms' },
  { label: 'Tour Buddies Terms and Conditions', path: '/tour-buddies-terms' },
]
