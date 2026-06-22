import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import './WelcomePopup.css'

export default function WelcomePopup() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const seen = sessionStorage.getItem('voyease-welcome')
    if (!seen) {
      const timer = setTimeout(() => setVisible(true), 800)
      return () => clearTimeout(timer)
    }
  }, [])

  const close = () => {
    sessionStorage.setItem('voyease-welcome', '1')
    setVisible(false)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="welcome-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={close}
        >
          <motion.div
            className="welcome-popup"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button type="button" className="welcome-close" onClick={close} aria-label="Close">×</button>
            <span className="section-label">Quick Start</span>
            <h2>Book a Trip in Minutes</h2>
            <p>
              Pick your destination, set your dates, and get an instant estimate — our planners handle the rest within 24 hours.
            </p>
            <ul>
              <li>12 curated Indian destinations</li>
              <li>1-day, 2-day & customised tours</li>
              <li>Instant per-person price estimate</li>
            </ul>
            <Link to="/book-trip" className="btn btn-primary" onClick={close}>
              Start Booking
            </Link>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
