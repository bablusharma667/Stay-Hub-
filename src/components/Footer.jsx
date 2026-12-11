import { Link } from 'react-router-dom'
import { MapPin } from 'lucide-react'

const footerGroups = [
  { title: 'Quick links', links: [
    ['Home', '/'], ['Explore Stays', '/explore'], ['Hotels', '/hotels'],
  ] },
  { title: 'Stay categories', links: [
    ['Hotels', '/hotels'], ['Hourly Stays', '/hourly-stays'], ['Monthly Rentals', '/monthly-rentals'], ['PG', '/pg'],
  ] },
  { title: 'For hosts', links: [
    ['List Your Property', '/list-your-property'], ['Host Login', '/host-login'],
  ] },
  { title: 'Support', links: [
    ['Contact Us', '/contact'], ['Help Center', '/help'], ['Privacy Policy', '/privacy'], ['Terms & Conditions', '/terms'],
  ] },
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-brand-block">
          <Link className="brand footer-brand" to="/" aria-label="StayHub home">
            <span className="brand-mark"><MapPin size={20} strokeWidth={2.5} /></span>
            <span>stay<span className="brand-accent">hub</span></span>
          </Link>
          <p>Find Your Stay.<br />Anytime. Anywhere.</p>
        </div>
        {footerGroups.map(({ title, links }) => (
          <section className="footer-group" key={title}>
            <h2>{title}</h2>
            <ul>
              {links.map(([label, to]) => <li key={label}><Link to={to}>{label}</Link></li>)}
            </ul>
          </section>
        ))}
      </div>
      <div className="footer-bottom">© 2026 StayHub. All rights reserved.</div>
    </footer>
  )
}

export default Footer
