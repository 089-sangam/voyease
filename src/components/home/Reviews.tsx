import { motion } from 'framer-motion'
import { REVIEWS } from '../../data/site'
import './Reviews.css'

export default function Reviews() {
  return (
    <section className="section reviews" id="reviews">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Reviews</span>
          <h2 className="section-title">Trusted by Travelers Worldwide</h2>
        </div>

        <div className="reviews-grid">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.platform}
              className="review-card card"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <h3>{r.platform}</h3>
              <div className="review-rating">
                <span className="rating-num">{r.rating}</span>
                <span className="stars">★★★★★</span>
              </div>
              <p>{r.count}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
