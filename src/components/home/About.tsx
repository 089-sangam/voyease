import { motion } from 'framer-motion'
import './About.css'

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <motion.div
          className="about-image"
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <img
            src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=800&q=80"
            alt="Travelers exploring a scenic destination"
            loading="lazy"
            width={600}
            height={450}
          />
          <div className="about-badge">
            <strong>10+</strong>
            <span>Years of Experience</span>
          </div>
        </motion.div>

        <motion.div
          className="about-content"
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="section-label">About VOYEASE</span>
          <h2 className="section-title">Redefining Travel with AI Intelligence</h2>
          <p>
            VOYEASE is a next-generation travel platform that blends artificial intelligence with
            human expertise to deliver seamless, personalized travel experiences.
          </p>
          <p>
            Whether you need a guided city tour, a fully customized itinerary, budget-friendly hotel
            and cab bookings, or an immersive virtual tour from home — we make travel planning
            intelligent, affordable, and inspiring.
          </p>
          <ul className="about-features">
            <li>AI-optimized itineraries tailored to your preferences</li>
            <li>Expert travel planners for every booking</li>
            <li>Best-rate hotels and reliable cab services</li>
            <li>Virtual AI Guided Tours from home</li>
            <li>Local shops & famous eateries at every destination</li>
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
