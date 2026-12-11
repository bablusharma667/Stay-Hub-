import { useEffect, useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { MapPin, Menu, X } from 'lucide-react'

const navItems = [
  { label: 'Home', to: '/', end: true },
  { label: 'Explore Stays', to: '/explore' },
  { label: 'Hotels', to: '/hotels' },
  { label: 'Hourly Stays', to: '/hourly-stays' },
  { label: 'Monthly Rentals', to: '/monthly-rentals' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    if (!menuOpen) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [menuOpen])

  return (
    <header className="site-header">
      <Link className="brand" to="/" aria-label="StayHub home">
        <span className="brand-mark"><MapPin size={20} strokeWidth={2.5} /></span>
        <span>stay<span className="brand-accent">hub</span></span>
      </Link>
      <p className="header-tagline">Find Your Stay. Anytime. Anywhere.</p>
      <button
        className="menu-button"
        type="button"
        aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={22} /> : <Menu size={22} />}
      </button>
      <div className={`nav-panel${menuOpen ? ' is-open' : ''}`}>
        <nav className="primary-navigation" id="primary-navigation" aria-label="Main navigation">
          {navItems.map(({ label, to, end }) => (
            <NavLink key={to} to={to} end={end} onClick={() => setMenuOpen(false)} className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-actions">
          <NavLink className="login-link" to="/login" onClick={() => setMenuOpen(false)}>Login</NavLink>
          <NavLink className="signup-button" to="/sign-up" onClick={() => setMenuOpen(false)}>Sign Up</NavLink>
          <NavLink className="host-button" to="/list-your-property" onClick={() => setMenuOpen(false)}>List Your Property</NavLink>
        </div>
      </div>
    </header>
  )
}

export default Navbar
