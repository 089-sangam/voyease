import Logo from '../shared/Logo'
import { SITE, FOOTER_LEGAL } from '../../data/site'
import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Logo />
            <p>Next-generation AI-powered travel platform. Explore smarter, travel easier.</p>
            <div className="footer-contact">
              <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a>
              <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
            </div>
          </div>

          <div className="footer-legal">
            <h4>Legal</h4>
            <ul>
              {FOOTER_LEGAL.map((link) => (
                <li key={link.path}>
                  <Link to={link.path}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} VoyEase. All rights reserved.</p>
          <p className="footer-seo">AI Travel Planning | Guided Tours | Custom Itineraries | Virtual Tours</p>
        </div>
      </div>
    </footer>
  )
}
