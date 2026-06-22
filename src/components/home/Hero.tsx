import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './Hero.css'

export default function Hero() {
  return (
    <section className="hero">
      <div className="hero-bg">
        <img
          src="https://images.unsplash.com/photo-1526778548025-fa2f5cd577c4?w=1920&q=80"
          alt="Colorful travel adventure landscape"
          loading="eager"
          fetchPriority="high"
        />
        <div className="hero-overlay" />
      </div>

      <div className="container hero-content">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="hero-badge">✨ AI-Powered Travel Platform</span>
          <h1>
            Travel Smarter with{' '}
            <span className="highlight">Intelligent</span> Planning
          </h1>
          <p>
            Guided city tours, custom itineraries, best-rate bookings, and Virtual AI Guided Tours —
            all crafted to make every journey effortless and unforgettable.
          </p>
          <div className="hero-actions">
            <Link to="/book-trip" className="btn btn-primary">Book Your Trip</Link>
            <Link to="/explore" className="btn btn-outline hero-outline">Explore Destinations</Link>
          </div>
        </motion.div>

        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <div><strong>50K+</strong><span>Trips Planned</span></div>
          <div><strong>98%</strong><span>Satisfaction</span></div>
          <div><strong>12</strong><span>Destinations</span></div>
        </motion.div>
      </div>
    </section>
  )
}
