import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './BookPreview.css'

export default function BookPreview() {
  return (
    <section className="section book-preview">
      <div className="container">
        <div className="book-preview-card">
          <motion.div
            className="book-preview-content"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-label">Quick Start</span>
            <h2 className="section-title">Book a Trip in Minutes</h2>
            <p>
              Select your destination, choose your travel dates, and let our AI-powered planners
              craft the perfect itinerary — starting at budget-friendly prices.
            </p>
            <ul>
              <li>Choose from 100+ destinations</li>
              <li>1-day or 2-day guided tours</li>
              <li>Instant price estimates</li>
              <li>Expert planner follow-up within 24 hours</li>
            </ul>
            <Link to="/book-trip" className="btn btn-primary">Start Booking</Link>
          </motion.div>

          <motion.div
            className="book-preview-form"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h3>Trip Preview</h3>
            <div className="preview-fields">
              <div className="preview-field">
                <label>Destination</label>
                <div className="preview-value">Jaipur, India</div>
              </div>
              <div className="preview-field">
                <label>Travel Dates</label>
                <div className="preview-value">Jul 15 – Jul 17, 2025</div>
              </div>
              <div className="preview-field">
                <label>Travelers</label>
                <div className="preview-value">2 Adults</div>
              </div>
              <div className="preview-field">
                <label>Duration</label>
                <div className="preview-value">2-Day Guided Tour</div>
              </div>
            </div>
            <div className="preview-estimate">
              <span>Estimated from</span>
              <strong>₹5,499</strong>
              <span>per person</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
