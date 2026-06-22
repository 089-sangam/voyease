import { useTourMode } from '../../context/TourModeContext'
import './TourModeToggle.css'

export default function TourModeToggle() {
  const { mode, toggleMode } = useTourMode()
  const isVirtual = mode === 'virtual'

  return (
    <button
      type="button"
      className={`tour-toggle ${isVirtual ? 'virtual' : 'real'}`}
      onClick={toggleMode}
      aria-label={isVirtual ? 'Switch to real tours' : 'Switch to virtual tours'}
    >
      <span className="toggle-track">
        <span className="toggle-thumb" />
      </span>
      <span className="toggle-labels">
        <span className={!isVirtual ? 'active' : ''}>Real</span>
        <span className={isVirtual ? 'active' : ''}>Virtual</span>
      </span>
    </button>
  )
}
