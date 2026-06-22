import { motion } from 'framer-motion'
import { TRUST_STATS } from '../../data/site'
import './Trust.css'

export default function Trust() {
  return (
    <section className="section trust">
      <div className="container">
        <div className="trust-grid">
          {TRUST_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              className="trust-item"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <span className="trust-value">{stat.value}</span>
              <h3>{stat.label}</h3>
              <p>{stat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
