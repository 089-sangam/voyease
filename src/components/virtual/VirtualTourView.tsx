import { motion } from 'framer-motion'
import './VirtualTourView.css'

export default function VirtualTourView() {
  return (
    <div className="virtual-tour-view">
      <div className="virtual-grid-bg" />
      <div className="container virtual-content">
        <motion.span
          className="virtual-badge"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          COMING SOON
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          Virtual AI Guided Tours
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Step into the future of travel — explore dream destinations through VR with your personal AI robot tour guide.
        </motion.p>

        <motion.div
          className="virtual-scene"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3 }}
        >
          <div className="vr-user">
            <img
              src="https://images.unsplash.com/photo-1617802690992-15d93263d3a9?w=600&q=80"
              alt="Person wearing VR headset exploring virtual travel"
              loading="lazy"
            />
            <div className="vr-glow" />
          </div>

          <div className="vr-portal">
            <div className="portal-light" />
            <div className="portal-screen">
              <img
                src="https://images.unsplash.com/photo-1476514525535-07fb3dd4a0b0?w=600&q=80"
                alt="Dream destination visible through VR portal"
                loading="lazy"
              />
              <div className="portal-overlay">
                <div className="ai-guide">
                  <div className="robot-head">🤖</div>
                  <span>AI Tour Guide</span>
                </div>
                <div className="traveler-avatar">
                  <span>🧳</span>
                  <span className="travel-path" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="virtual-features"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          {['360° Immersive Views', 'Interactive AI Q&A', 'Preview Before You Book'].map((f) => (
            <span key={f} className="virtual-chip">{f}</span>
          ))}
        </motion.div>
      </div>
    </div>
  )
}
