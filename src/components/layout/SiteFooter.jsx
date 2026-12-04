import { School } from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  demoContactDetails,
  schoolDescription,
  socialProfileLinks,
} from '../../data/schoolData.js'
import './SiteFooter.css'

const socialIcons = {
  Facebook: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M14 8.5V6.8c0-.8.5-1 1-1h2V2.3h-2.8c-3.1 0-4.2 1.8-4.2 4.3v1.9H8v3.4h2V22h4v-10.1h2.7l.4-3.4H14Z" fill="currentColor" />
    </svg>
  ),
  Instagram: (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
    </svg>
  ),
  YouTube: (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M23 7.1a3 3 0 0 0-2.1-2.2C19 4.4 12 4.4 12 4.4s-7 0-8.9.5A3 3 0 0 0 1 7.1 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.9 3 3 0 0 0 2.1 2.2c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.2 31 31 0 0 0 .5-4.9 31 31 0 0 0-.5-4.9ZM9.8 15.6V8.4l6.3 3.6-6.3 3.6Z" fill="currentColor" />
    </svg>
  ),
}

const quickLinks = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Facilities', to: '/facilities' },
  { label: 'Activities', to: '/activities' },
  { label: 'News & Events', to: '/news-events' },
  { label: 'Contact', to: '/contact' },
]

function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="site-footer-main container">
        <div className="site-footer-brand">
          <Link className="school-brand footer-brand-link" to="/">
            <span className="school-brand-mark" aria-hidden="true">
              <School size={24} strokeWidth={1.8} />
            </span>
            <span className="school-brand-name">
              <strong>Greenfield</strong>
              <span>PUBLIC SCHOOL</span>
            </span>
          </Link>
          <p>{schoolDescription}</p>
          <div className="footer-social-links" aria-label="Social media">
            {socialProfileLinks.map(({ name, href }) => {
              const Icon = socialIcons[name]
              const label = href
                ? `Greenfield Public School on ${name}`
                : `${name} profile link not configured`

              return href ? (
                <a
                  aria-label={label}
                  href={href}
                  key={name}
                  rel="noreferrer"
                  target="_blank"
                >
                  <span className="footer-social-icon">{Icon}</span>
                </a>
              ) : (
                <span aria-label={label} key={name} title={label}>
                  <span className="footer-social-icon">{Icon}</span>
                </span>
              )
            })}
          </div>
        </div>

        <div className="site-footer-links">
          <div>
            <h2>Quick Links</h2>
            <ul>
              {quickLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2>Academics</h2>
            <ul>
              <li><Link to="/academics#pre-primary-details">Pre-Primary</Link></li>
              <li><Link to="/academics#primary-school-details">Primary School</Link></li>
              <li><Link to="/academics#middle-school-details">Middle School</Link></li>
              <li><Link to="/academics#high-school-details">High School</Link></li>
              <li><Link to="/academics">Academic Approach</Link></li>
            </ul>
          </div>
          <div className="site-footer-contact">
            <h2>Contact</h2>
            <p>{demoContactDetails.address}</p>
            <p>{demoContactDetails.phone}</p>
            <p>{demoContactDetails.email}</p>
            <Link to="/admissions">Admissions enquiries</Link>
            <p className="footer-demo-note">{demoContactDetails.disclosure}</p>
          </div>
        </div>
      </div>

      <div className="site-footer-bottom">
        <div className="container site-footer-bottom-inner">
          <p>© {new Date().getFullYear()} Greenfield Public School · Demo website</p>
          <div>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default SiteFooter
