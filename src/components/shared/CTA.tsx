import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './CTA.css'

interface CTAProps {
  title?: string
  subtitle?: string
  buttonText?: string
  buttonLink?: string
}

export default function CTA({
  title = 'Ready to Explore the World?',
  subtitle = 'Let our AI-powered travel experts craft your perfect journey today.',
  buttonText = 'Book Your Trip',
  buttonLink = '/book-trip',
}: CTAProps) {
  return (
    <section className="cta-section">
      <div className="container">
        <motion.div
          className="cta-box"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2>{title}</h2>
          <p>{subtitle}</p>
          <Link to={buttonLink} className="btn btn-primary">{buttonText}</Link>
        </motion.div>
      </div>
    </section>
  )
}
