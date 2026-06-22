import { Link } from 'react-router-dom'
import './Logo.css'

interface LogoProps {
  showTagline?: boolean
  className?: string
  onClick?: () => void
}

export default function Logo({ showTagline = true, className = '', onClick }: LogoProps) {
  return (
    <Link to="/" className={`brand-logo ${className}`} onClick={onClick}>
      <img src="/logo.png" alt="VoyEase logo" className="brand-logo-img" width={48} height={48} />
      <div className="brand-logo-text">
        <span className="brand-name">
          <span className="brand-voy">Voy</span>
          <span className="brand-ease">Ease</span>
        </span>
        {showTagline && <span className="brand-tagline">Trips Now Easy!</span>}
      </div>
    </Link>
  )
}
