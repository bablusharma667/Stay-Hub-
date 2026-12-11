import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { CalendarClock, MapPin, X } from 'lucide-react'
import StayImage from './StayImage.jsx'

function BookingSummaryModal({ property, duration, onClose }) {
  useEffect(() => {
    if (!property) return undefined
    const previousFocus = document.activeElement
    function closeOnEscape(event) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.body.style.overflow = ''
      previousFocus?.focus?.()
    }
  }, [onClose, property])

  if (!property) return null
  const price = property.prices[duration]

  return (
    <div className="booking-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="booking-summary-modal" role="dialog" aria-modal="true" aria-labelledby="booking-summary-title">
        <button className="booking-modal-close" type="button" aria-label="Close booking summary" onClick={onClose}><X size={19} /></button>
        <span className="booking-modal-icon"><CalendarClock size={22} /></span>
        <span className="section-eyebrow">YOUR SHORT STAY</span>
        <h2 id="booking-summary-title">Room summary</h2>
        <p className="booking-modal-demo">Demo details only · no booking will be made</p>
        <div className="booking-summary-property">
          <StayImage photo={property.image} alt="" width={320} quality={75} />
          <div><strong>{property.name}</strong><span>{property.roomType}</span></div>
        </div>
        <div className="booking-summary-line"><span><MapPin size={15} /> Location</span><strong>{property.area}, {property.city}</strong></div>
        <div className="booking-summary-line"><span><CalendarClock size={15} /> Duration</span><strong>{duration}</strong></div>
        <div className="booking-summary-total"><span>Demo price</span><strong>₹{price.toLocaleString('en-IN')}</strong></div>
        <Link className="booking-continue-button" to={`/properties/${property.id}`} onClick={onClose}>Continue to details</Link>
        <button className="booking-back-button" type="button" onClick={onClose}>Back to stays</button>
      </section>
    </div>
  )
}

export default BookingSummaryModal
