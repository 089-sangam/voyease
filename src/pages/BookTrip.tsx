import { useState, useMemo, useEffect, type FormEvent } from 'react'
import { useSearchParams } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import SEO from '../components/SEO'
import { DESTINATIONS, LANGUAGES, SITE } from '../data/site'
import {
  getPackageDetails,
  getDestinationId,
  CUSTOM_TOUR_BASE_PRICE,
  type TourOption,
} from '../data/packages'
import './BookTrip.css'

interface FormData {
  destination: string
  name: string
  phone: string
  people: number
  startDate: string
  language: string
  tourOption: TourOption
}

export default function BookTrip() {
  const [searchParams] = useSearchParams()
  const [step, setStep] = useState(1)
  const [submitted, setSubmitted] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [form, setForm] = useState<FormData>({
    destination: '',
    name: '',
    phone: '',
    people: 2,
    startDate: '',
    language: 'English',
    tourOption: '1-day',
  })

  useEffect(() => {
    const preselected = searchParams.get('destination')
    if (preselected) {
      setForm((f) => ({ ...f, destination: preselected }))
      setStep(2)
    }
  }, [searchParams])

  const destId = getDestinationId(form.destination, DESTINATIONS)
  const packageDetails = form.tourOption !== 'customised'
    ? getPackageDetails(destId, form.tourOption)
    : null

  const pricePerPerson = useMemo(() => {
    if (form.tourOption === 'customised') {
      const dest = DESTINATIONS.find((d) => d.name === form.destination)
      return dest ? Math.round(CUSTOM_TOUR_BASE_PRICE + dest.priceFrom * 0.3) : CUSTOM_TOUR_BASE_PRICE
    }
    return packageDetails?.price ?? CUSTOM_TOUR_BASE_PRICE
  }, [form.tourOption, form.destination, packageDetails])

  const update = (patch: Partial<FormData>) => setForm((f) => ({ ...f, ...patch }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setSubmitError('')

    const body = {
      _subject: `VOYEASE Booking - ${form.destination}`,
      _template: 'table',
      Destination: form.destination,
      'Full Name': form.name,
      Phone: form.phone,
      'Number of People': form.people,
      'Preferred Language': form.language,
      'Travel Start Date': form.startDate,
      'Tour Option': form.tourOption === '1-day' ? '1 Day Pre-planned Tour' : form.tourOption === '2-day' ? '2 Day Pre-planned Tour' : 'Customised Tour',
      'Estimated Price Per Person': `₹${pricePerPerson.toLocaleString('en-IN')}`,
      'Total Estimate': `₹${(pricePerPerson * form.people).toLocaleString('en-IN')}`,
    }

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${SITE.bookingEmail}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(body),
      })
      if (!res.ok) throw new Error('Failed to send')
      setSubmitted(true)
    } catch {
      setSubmitError('Could not send request. Please call us or try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <>
        <SEO title="Booking Confirmed" path="/book-trip" />
        <div className="book-page">
          <motion.div className="success-card" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
            <span className="success-icon">✓</span>
            <h1>Request Received!</h1>
            <div className="price-estimate">
              <span>Estimated Starting Price* (Per Person)</span>
              <strong>₹{pricePerPerson.toLocaleString('en-IN')}</strong>
              <span className="price-note">*Price may fluctuate based on season & availability</span>
              <span>Total for {form.people} traveler{form.people > 1 ? 's' : ''}: ₹{(pricePerPerson * form.people).toLocaleString('en-IN')}</span>
            </div>
            <p className="success-message">
              Our travel planner will contact you shortly with your itinerary and final pricing.
            </p>
            <button type="button" className="btn btn-primary" onClick={() => { setSubmitted(false); setStep(1) }}>
              Book Another Trip
            </button>
          </motion.div>
        </div>
      </>
    )
  }

  return (
    <>
      <SEO title="Book a Trip" path="/book-trip" description="Book your AI-powered travel experience with VoyEase." />
      <div className="book-page">
        <div className="page-hero">
          <div className="container">
            <h1>Book Your Trip</h1>
            <p>Select your destination and fill in your travel details</p>
          </div>
        </div>

        <div className="container book-form-section">
          <div className="steps-indicator">
            {[1, 2].map((s) => (
              <div key={s} className={`step-dot ${step >= s ? 'active' : ''}`}>
                <span>{s}</span>
                <label>{s === 1 ? 'Destination' : 'Details'}</label>
              </div>
            ))}
          </div>

          <form className="book-form card" onSubmit={handleSubmit}>
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }}>
                  <h2>Step 1: Select Destination</h2>
                  <div className="dest-select-grid">
                    {DESTINATIONS.map((d) => (
                      <button
                        type="button"
                        key={d.id}
                        className={`dest-option ${form.destination === d.name ? 'selected' : ''}`}
                        onClick={() => update({ destination: d.name })}
                      >
                        <img src={d.image} alt={d.name} loading="lazy" width={200} height={140} />
                        <span>{d.name}</span>
                      </button>
                    ))}
                  </div>
                  <div className="form-actions">
                    <button type="button" className="btn btn-primary" disabled={!form.destination} onClick={() => setStep(2)}>
                      Continue
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <h2>Step 2: Your Travel Details</h2>
                  <p className="step-desc">Selected: <strong>{form.destination}</strong></p>

                  <div className="form-grid">
                    <div className="form-group">
                      <label htmlFor="name">Full Name *</label>
                      <input id="name" required value={form.name} onChange={(e) => update({ name: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="phone">Phone *</label>
                      <input id="phone" type="tel" required value={form.phone} onChange={(e) => update({ phone: e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="people">Number of People *</label>
                      <input id="people" type="number" min={1} max={20} required value={form.people} onChange={(e) => update({ people: +e.target.value })} />
                    </div>
                    <div className="form-group">
                      <label htmlFor="language">Preferred Language (For Tour Guide) *</label>
                      <select id="language" value={form.language} onChange={(e) => update({ language: e.target.value })}>
                        {LANGUAGES.map((l) => <option key={l} value={l}>{l}</option>)}
                      </select>
                    </div>
                    <div className="form-group form-group-full">
                      <label htmlFor="start">Travel Start Date *</label>
                      <input id="start" type="date" required value={form.startDate} onChange={(e) => update({ startDate: e.target.value })} />
                    </div>
                  </div>

                  <fieldset className="form-group tour-options">
                    <legend>Tour Options *</legend>
                    {([
                      { value: '1-day' as TourOption, label: '1 Day Pre-planned Tour' },
                      { value: '2-day' as TourOption, label: '2 Day Pre-planned Tour' },
                      { value: 'customised' as TourOption, label: 'Customised Tour' },
                    ]).map((opt) => (
                      <label key={opt.value} className="radio-option">
                        <input
                          type="radio"
                          name="tourOption"
                          value={opt.value}
                          checked={form.tourOption === opt.value}
                          onChange={() => update({ tourOption: opt.value })}
                        />
                        <span>{opt.label}</span>
                      </label>
                    ))}
                  </fieldset>

                  {packageDetails && (
                    <div className="package-preview">
                      <h3>Package Details</h3>
                      <div className="package-preview-grid">
                        <div>
                          <h4>Included</h4>
                          <ul>{packageDetails.included.map((i) => <li key={i}>✓ {i}</li>)}</ul>
                        </div>
                        <div>
                          <h4>Not Included</h4>
                          <ul>{packageDetails.notIncluded.map((i) => <li key={i}>✗ {i}</li>)}</ul>
                        </div>
                      </div>
                      <div className="itinerary-block">
                        <h4>Itinerary</h4>
                        <ol>{packageDetails.itinerary.map((i) => <li key={i}>{i}</li>)}</ol>
                      </div>
                    </div>
                  )}

                  <div className="live-estimate">
                    <div>
                      <span>Estimated Starting Price*:</span>
                      <small>(Per Person, may fluctuate)</small>
                    </div>
                    <strong>₹{pricePerPerson.toLocaleString('en-IN')}</strong>
                  </div>

                  {submitError && <p className="submit-error">{submitError}</p>}

                  <div className="form-actions">
                    <button type="button" className="btn btn-outline" onClick={() => setStep(1)}>Back</button>
                    <button type="submit" className="btn btn-primary" disabled={submitting}>
                      {submitting ? 'Sending...' : 'Submit Booking Request'}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </>
  )
}
