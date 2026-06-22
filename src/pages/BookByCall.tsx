import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { SITE } from '../data/site'
import './BookByCall.css'

export default function BookByCall() {
  return (
    <>
      <SEO
        title="Book by Call"
        path="/book-by-call"
        description="Talk to a VOYEASE travel expert instantly. Call us for personalized AI-powered travel planning and instant bookings."
      />
      <div className="call-page">
        <div className="page-hero">
          <div className="container">
            <h1>Book by Call</h1>
            <p>Talk to our travel expert instantly</p>
          </div>
        </div>

        <section className="section">
          <div className="container">
            <motion.div
              className="call-card"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <div className="call-icon">📞</div>
              <h2>Speak with a Travel Expert</h2>
              <p>
                Prefer a personal touch? Our experienced travel planners are ready to help you
                design the perfect trip — guided tours, custom packages, hotels, and cabs.
              </p>

              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="phone-cta">
                {SITE.phone}
              </a>

              <p className="call-hours">Available Mon–Sat, 9 AM – 8 PM IST</p>

              <div className="call-actions">
                <a href={`tel:${SITE.phone.replace(/\s/g, '')}`} className="btn btn-primary">
                  Call Now
                </a>
                <Link to="/book-trip" className="btn btn-outline">Book Online Instead</Link>
              </div>
            </motion.div>

            <div className="call-benefits grid-3">
              {[
                { icon: '⚡', title: 'Instant Support', desc: 'Get answers and bookings in real-time' },
                { icon: '🎯', title: 'Personalized Plans', desc: 'Tailored itineraries for your group' },
                { icon: '💰', title: 'Best Prices', desc: 'Exclusive phone-only deals available' },
              ].map((b, i) => (
                <motion.div
                  key={b.title}
                  className="benefit-card card"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.1 }}
                >
                  <span>{b.icon}</span>
                  <h3>{b.title}</h3>
                  <p>{b.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
