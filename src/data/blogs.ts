export interface BlogPost {
  id: string
  title: string
  excerpt: string
  category: 'Travel Guide' | 'Destination Insights' | 'AI Travel Tips'
  image: string
  date: string
  readTime: string
  author: string
}

export const BLOGS: BlogPost[] = [
  {
    id: 'ai-travel-planning-2025',
    title: 'How AI Is Transforming Travel Planning in 2025',
    excerpt: 'Discover how artificial intelligence is making trip planning faster, smarter, and more personalized than ever before.',
    category: 'AI Travel Tips',
    image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800&q=80',
    date: 'Jun 15, 2025',
    readTime: '6 min read',
    author: 'VOYEASE Team',
  },
  {
    id: 'jaipur-hidden-gems',
    title: 'Jaipur Beyond the Forts: Hidden Gems You Must Visit',
    excerpt: 'From secret rooftop cafes to artisan workshops, explore the Pink City like a local with our curated guide.',
    category: 'Destination Insights',
    image: 'https://images.unsplash.com/photo-1599661046280-e842a0710202?w=800&q=80',
    date: 'Jun 10, 2025',
    readTime: '8 min read',
    author: 'Priya Sharma',
  },
  {
    id: 'budget-travel-india',
    title: 'Ultimate Budget Travel Guide for India',
    excerpt: 'Smart tips to explore India\'s diverse landscapes without breaking the bank — hotels, food, and transport hacks.',
    category: 'Travel Guide',
    image: 'https://images.unsplash.com/photo-1524492412937-280b735d6330?w=800&q=80',
    date: 'Jun 5, 2025',
    readTime: '10 min read',
    author: 'Ananya Reddy',
  },
  {
    id: 'virtual-tours-future',
    title: 'Virtual Tours: The Future of Travel Exploration',
    excerpt: 'Experience destinations before you book. Learn how VR and AI-guided tours are changing pre-travel research.',
    category: 'AI Travel Tips',
    image: 'https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=800&q=80',
    date: 'May 28, 2025',
    readTime: '5 min read',
    author: 'VOYEASE Team',
  },
  {
    id: 'goa-monsoon-guide',
    title: 'Goa During Monsoon: A Traveler\'s Secret Season',
    excerpt: 'Why monsoon is the best time for lush landscapes, fewer crowds, and incredible deals in Goa.',
    category: 'Destination Insights',
    image: 'https://images.unsplash.com/photo-1512343879784-a960bf128e56?w=800&q=80',
    date: 'May 20, 2025',
    readTime: '7 min read',
    author: 'James Mitchell',
  },
  {
    id: 'pack-smart-ai',
    title: 'Pack Smart: AI-Generated Packing Lists for Every Destination',
    excerpt: 'Never overpack or forget essentials again. Let AI create climate-aware packing lists tailored to your trip.',
    category: 'AI Travel Tips',
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80',
    date: 'May 12, 2025',
    readTime: '4 min read',
    author: 'VOYEASE Team',
  },
]
