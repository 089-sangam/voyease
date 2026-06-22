import { motion } from 'framer-motion'
import { SERVICES } from '../../data/site'
import './Services.css'

export default function Services() {
  return (
    <section className="section services" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Our Services</span>
          <h2 className="section-title">Everything You Need to Travel</h2>
          <p className="section-desc">
            From guided explorations to AI-powered virtual experiences — VOYEASE covers every aspect of your journey.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((service, i) => (
            <motion.div
              key={service.title}
              className="service-card card"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <span className="service-icon">{service.icon}</span>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
