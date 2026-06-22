import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { SITE } from '../data/site'
import './Contact.css'

export default function Contact() {
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSent(true)
  }

  return (
    <>
      <SEO
        title="Contact Us"
        path="/contact"
        description="Get in touch with VOYEASE for AI-powered travel planning, bookings, and support. We're here to help plan your perfect trip."
      />
      <div className="contact-page">
        <div className="page-hero">
          <div className="container">
            <h1>Contact Us</h1>
            <p>We'd love to hear from you — reach out for travel planning, support, or partnerships</p>
          </div>
        </div>

        <section className="section">
          <div className="container contact-grid">
            <motion.div
              className="contact-info"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <h2>Get in Touch</h2>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <div>
                  <strong>Phone</strong>
                  <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">✉️</span>
                <div>
                  <strong>Email</strong>
                  <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📍</span>
                <div>
                  <strong>Location</strong>
                  <p>{SITE.address}</p>
                </div>
              </div>

              <div className="map-placeholder">
                <iframe
                  title="VOYEASE Office Location"
                  src="https://maps.google.com/maps?q=Connaught+Place+New+Delhi&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </motion.div>

            <motion.div
              className="contact-form-wrap card"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {sent ? (
                <div className="form-success">
                  <span>✓</span>
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit}>
                  <h2>Send a Message</h2>
                  <div className="form-group">
                    <label htmlFor="c-name">Name *</label>
                    <input id="c-name" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-email">Email *</label>
                    <input id="c-email" type="email" required />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-subject">Subject</label>
                    <input id="c-subject" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="c-message">Message *</label>
                    <textarea id="c-message" rows={5} required />
                  </div>
                  <button type="submit" className="btn btn-primary">Send Message</button>
                </form>
              )}
            </motion.div>
          </div>
        </section>
      </div>
    </>
  )
}
