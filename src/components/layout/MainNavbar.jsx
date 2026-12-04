import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronDown, Menu, School, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import './MainNavbar.css'

const navigation = [
  { label: 'Home', to: '/' },
  {
    label: 'About Us',
    children: [
      { label: 'School Overview', to: '/about' },
      { label: 'Vision and Mission', to: '/about#vision-mission' },
      { label: 'Core Values', to: '/about#core-values' },
    ],
  },
  {
    label: 'Academics',
    children: [
      { label: 'Academic Levels', to: '/academics' },
      { label: 'Teaching Methodology', to: '/academics#teaching-methodology' },
      { label: 'Student Development', to: '/academics#student-development' },
    ],
  },
  { label: 'Facilities', to: '/facilities' },
  {
    label: 'Admissions',
    children: [
      { label: 'Admission Process', to: '/admissions#admission-process' },
      { label: 'Documents Required', to: '/admissions#documents-required' },
      { label: 'Enquire About Admission', to: '/admissions#admission-enquiry' },
    ],
  },
  { label: 'Activities', to: '/activities' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact', to: '/contact' },
]

function NavigationDropdown({ item, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false)
  const prefersReducedMotion = useReducedMotion()

  function handleNavigate() {
    setIsOpen(false)
    onNavigate()
  }

  return (
    <details
      className="navigation-dropdown"
      open={isOpen}
      onToggle={(event) => setIsOpen(event.currentTarget.open)}
    >
      <summary className="navigation-link">
        {item.label}
        <ChevronDown size={14} aria-hidden="true" />
      </summary>
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.ul
            className="navigation-dropdown-list"
            initial={prefersReducedMotion ? false : { opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? undefined : { opacity: 0, y: -3 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.16,
              ease: 'easeOut',
            }}
          >
            {item.children.map((child) => (
              <li key={child.label}>
                <Link to={child.to} onClick={handleNavigate}>
                  {child.label}
                </Link>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </details>
  )
}

function MainNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="site-header">
      <div className="site-header-inner">
        <Link
          className="school-brand"
          to="/"
          aria-label="Greenfield Public School home"
          onClick={closeMenu}
        >
          <span className="school-brand-mark" aria-hidden="true">
            <School size={26} strokeWidth={1.8} />
          </span>
          <span className="school-brand-name">
            <strong>Greenfield</strong>
            <span>PUBLIC SCHOOL</span>
          </span>
        </Link>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          aria-controls="primary-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav
          className={`site-navigation${menuOpen ? ' is-open' : ''}`}
          id="primary-navigation"
          aria-label="Main navigation"
        >
          <ul className="primary-navigation-list">
            {navigation.map((item) => (
              <li className="primary-navigation-item" key={item.label}>
                {item.children ? (
                  <NavigationDropdown item={item} onNavigate={closeMenu} />
                ) : (
                  <Link
                    className="navigation-link"
                    to={item.to}
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li className="mobile-enquire-item">
              <Link
                className="button enquire-button"
                to="/admissions#admission-enquiry"
                onClick={closeMenu}
              >
                Enquire Now
              </Link>
            </li>
          </ul>
        </nav>

        <Link
          className="button enquire-button desktop-enquire-button"
          to="/admissions#admission-enquiry"
        >
          Enquire Now
        </Link>
      </div>
    </header>
  )
}

export default MainNavbar
