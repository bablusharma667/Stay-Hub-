import { Link, useLocation } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import MainLayout from '../layouts/MainLayout.jsx'

function NotFoundPage() {
  const location = useLocation()

  return (
    <MainLayout>
      <section className="not-found-page">
        <span><Compass size={25} /></span>
        <p className="section-eyebrow">STAYHUB DEMO</p>
        <h1>This page isn’t available yet</h1>
        <p className="not-found-copy">There isn’t a page at <code>{location.pathname}</code> in this frontend demo.</p>
        <div><Link to="/" className="not-found-primary">Back to StayHub</Link><Link to="/explore" className="not-found-secondary"><ArrowLeft size={15} /> Explore stays</Link></div>
      </section>
    </MainLayout>
  )
}

export default NotFoundPage
