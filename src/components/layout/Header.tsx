import { Link } from 'react-router-dom'
import Logo from '../shared/Logo'
import TourModeToggle from '../shared/TourModeToggle'
import './Header.css'

interface HeaderProps {
  menuOpen: boolean
  setMenuOpen: (open: boolean) => void
}

export default function Header({ menuOpen, setMenuOpen }: HeaderProps) {
  const close = () => setMenuOpen(false)

  return (
    <header className="header">
      <div className="container header-inner">
        <Logo onClick={close} />

        <nav className={`nav ${menuOpen ? 'nav-open' : ''}`}>
          <Link to="/" onClick={close}>Home</Link>

          <div className="nav-btn-group nav-btn-orange">
            <Link to="/book-trip" onClick={close}>Book a Trip</Link>
            <span className="nav-divider" />
            <Link to="/packages" onClick={close}>Package</Link>
          </div>

          <Link to="/book-by-call" className="nav-btn-blue" onClick={close}>Book by Call</Link>
          <Link to="/blogs" onClick={close}>Blogs</Link>
          <Link to="/contact" onClick={close}>Contact</Link>
          <Link to="/explore" className="nav-explore" onClick={close}>Explore Your Destination</Link>

          <div className="nav-toggle-mobile">
            <TourModeToggle />
          </div>
        </nav>

        <div className="header-actions hide-mobile">
          <TourModeToggle />
        </div>

        <button
          className={`menu-toggle ${menuOpen ? 'active' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
