import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { DESTINATIONS } from '../data/site'
import { DESTINATION_PACKAGES } from '../data/packages'
import './Packages.css'

type Filter = 'all' | '1-day' | '2-day'

interface DisplayPackage {
  id: string
  title: string
  destination: string
  duration: '1-day' | '2-day'
  image: string
  price: number
  included: string[]
  notIncluded: string[]
  itinerary: string[]
}

function buildPackages(): DisplayPackage[] {
  const list: DisplayPackage[] = []
  DESTINATIONS.forEach((dest) => {
    const pkg = DESTINATION_PACKAGES[dest.id]
    if (!pkg) return
    ;(['1-day', '2-day'] as const).forEach((dur) => {
      const p = pkg[dur]
      list.push({
        id: `${dest.id}-${dur}`,
        title: `${dest.name} ${dur === '1-day' ? '1-Day' : '2-Day'} Tour`,
        destination: dest.name,
        duration: dur,
        image: dest.image,
        price: p.price,
        included: p.included,
        notIncluded: p.notIncluded,
        itinerary: p.itinerary,
      })
    })
  })
  return list
}

const ALL_PACKAGES = buildPackages()

function PackageCard({ pkg }: { pkg: DisplayPackage }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <motion.article className="package-card card" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <div className="package-image">
        <img src={pkg.image} alt={pkg.title} loading="lazy" width={400} height={260} />
        <span className="package-duration">{pkg.duration === '1-day' ? '1 Day' : '2 Days'}</span>
      </div>
      <div className="package-body">
        <span className="package-dest">{pkg.destination}</span>
        <h3>{pkg.title}</h3>
        <div className="package-price">
          <strong>₹{pkg.price.toLocaleString('en-IN')}</strong>
          <span>per person</span>
        </div>
        <button type="button" className="details-toggle" onClick={() => setExpanded(!expanded)}>
          {expanded ? 'Hide Details' : 'View Details'}
        </button>
        {expanded && (
          <motion.div className="package-details" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div className="detail-col">
              <h4>Included</h4>
              <ul>{pkg.included.map((i) => <li key={i}>✓ {i}</li>)}</ul>
            </div>
            <div className="detail-col">
              <h4>Not Included</h4>
              <ul>{pkg.notIncluded.map((i) => <li key={i}>✗ {i}</li>)}</ul>
            </div>
            <div className="detail-col detail-full">
              <h4>Itinerary</h4>
              <ol>{pkg.itinerary.map((i) => <li key={i}>{i}</li>)}</ol>
            </div>
          </motion.div>
        )}
        <Link to={`/book-trip?destination=${encodeURIComponent(pkg.destination)}`} className="btn btn-primary package-book">
          Book This Package
        </Link>
      </div>
    </motion.article>
  )
}

export default function Packages() {
  const [filter, setFilter] = useState<Filter>('all')
  const filtered = filter === 'all' ? ALL_PACKAGES : ALL_PACKAGES.filter((p) => p.duration === filter)

  return (
    <>
      <SEO title="Travel Packages" path="/packages" description="Explore VoyEase pre-planned 1-day and 2-day travel packages across India." />
      <div className="packages-page">
        <div className="page-hero">
          <div className="container">
            <h1>Our Travel Packages</h1>
            <p>Pre-planned tours with expert guides and transparent pricing</p>
          </div>
        </div>
        <section className="section">
          <div className="container">
            <div className="filter-tabs">
              {(['all', '1-day', '2-day'] as Filter[]).map((f) => (
                <button key={f} type="button" className={`filter-tab ${filter === f ? 'active' : ''}`} onClick={() => setFilter(f)}>
                  {f === 'all' ? 'All Packages' : f === '1-day' ? '1-Day Tours' : '2-Day Tours'}
                </button>
              ))}
            </div>
            <div className="packages-grid">
              {filtered.map((pkg) => <PackageCard key={pkg.id} pkg={pkg} />)}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
