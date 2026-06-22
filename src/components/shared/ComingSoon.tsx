import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import './ComingSoon.css'

interface ComingSoonProps {
  title: string
  description: string
  features: string[]
  icon: string
}

export default function ComingSoon({ title, description, features, icon }: ComingSoonProps) {
  return (
    <div className="coming-soon-page">
      <div className="page-hero">
        <div className="container">
          <motion.span
            className="coming-icon"
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200 }}
          >
            {icon}
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            {description}
          </motion.p>
          <motion.span
            className="coming-badge"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Coming Soon
          </motion.span>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="coming-features grid-3">
            {features.map((f, i) => (
              <motion.div
                key={f}
                className="coming-feature card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + i * 0.1 }}
              >
                <p>{f}</p>
              </motion.div>
            ))}
          </div>

          <div className="coming-notify">
            <p>Be the first to know when we launch.</p>
            <Link to="/contact" className="btn btn-primary">Notify Me</Link>
            <Link to="/" className="btn btn-outline coming-back">Back to Home</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
