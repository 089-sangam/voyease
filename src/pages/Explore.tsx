import { useState } from 'react'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { DESTINATIONS, LOCAL_SHOPS } from '../data/site'
import './Explore.css'

export default function Explore() {
  const [selected, setSelected] = useState(DESTINATIONS[0].id)
  const shops = LOCAL_SHOPS[selected] ?? []

  return (
    <>
      <SEO
        title="Explore Your Destination"
        path="/explore"
        description="VoyEase Recommended Places — explore tourist spots and buy or eat famous local products at your destination."
      />
      <div className="explore-page">
        <div className="page-hero">
          <div className="container">
            <h1>VoyEase Recommended Places</h1>
            <p>Explore tourist places and buy/eat famous local products of your destination</p>
          </div>
        </div>

        <section className="section">
          <div className="container">
            <div className="explore-selector">
              <label htmlFor="dest-select">Choose Destination</label>
              <select id="dest-select" value={selected} onChange={(e) => setSelected(e.target.value)}>
                {DESTINATIONS.map((d) => (
                  <option key={d.id} value={d.id}>{d.name}</option>
                ))}
              </select>
            </div>

            <div className="shops-grid">
              {shops.map((shop, i) => (
                <motion.div
                  key={shop.name}
                  className="shop-card card"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <span className={`shop-type ${shop.type.toLowerCase()}`}>{shop.type}</span>
                  <h3>{shop.name}</h3>
                  <p>{shop.specialty}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
