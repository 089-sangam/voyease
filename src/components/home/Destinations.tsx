import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { DESTINATIONS } from '../../data/site'
import './Destinations.css'

export default function Destinations() {
  return (
    <section className="section destinations" id="destinations">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Explore</span>
          <h2 className="section-title">Recommended Destinations</h2>
          <p className="section-desc">
            Handpicked destinations loved by our travelers — click any card to start booking.
          </p>
        </div>

        <div className="dest-grid">
          {DESTINATIONS.map((dest, i) => (
            <motion.div key={dest.id} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Link
                to={`/book-trip?destination=${encodeURIComponent(dest.name)}`}
                className="dest-card"
              >
                <img src={dest.image} alt={dest.name} loading="lazy" width={400} height={300} />
                <div className="dest-overlay">
                  <span className="dest-tag">{dest.tag}</span>
                  <h3>{dest.name}</h3>
                  <span className="dest-price">From ₹{dest.priceFrom.toLocaleString('en-IN')}/person</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
