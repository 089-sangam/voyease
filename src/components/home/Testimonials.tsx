import { motion } from 'framer-motion'
import { TESTIMONIALS } from '../../data/site'
import './Testimonials.css'

export default function Testimonials() {
  return (
    <section className="section testimonials" id="testimonials">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Testimonials</span>
          <h2 className="section-title">What Our Travelers Say</h2>
        </div>

        <div className="grid-3">
          {TESTIMONIALS.map((t, i) => (
            <motion.blockquote
              key={t.name}
              className="testimonial-card card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="stars">{'★'.repeat(t.rating)}</div>
              <p>&ldquo;{t.text}&rdquo;</p>
              <footer>
                <span className="avatar">{t.avatar}</span>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.location}</span>
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
