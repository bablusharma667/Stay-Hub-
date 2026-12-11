import { useState } from 'react'
import { Heart, MapPin, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import StayImage from './StayImage.jsx'

function HourlyPropertyCard({ property, duration, onSelectRoom }) {
  const [favorite, setFavorite] = useState(false)
  const price = property.prices[duration]
  const originalPrice = property.originalPrices?.[duration]
  const discount = originalPrice ? Math.round(((originalPrice - price) / originalPrice) * 100) : 0
  const detailsPath = `/properties/${property.id}`

  return (
    <article className="hourly-property-card">
      <div className="hourly-property-image-wrap">
        <StayImage photo={property.image} alt={`${property.roomType} at ${property.name}`} width={800} quality={82} />
        <span className="hourly-type-badge">{property.type}</span>
        <button className={`hourly-favorite${favorite ? ' active' : ''}`} type="button" aria-label={favorite ? `Remove ${property.name} from favorites` : `Add ${property.name} to favorites`} aria-pressed={favorite} onClick={() => setFavorite((value) => !value)}><Heart size={18} fill={favorite ? 'currentColor' : 'none'} /></button>
      </div>
      <div className="hourly-property-content">
        <div className="hourly-property-title"><h2>{property.name}</h2><span><Star size={14} fill="currentColor" /> {property.rating} <small>({property.reviews})</small></span></div>
        <p className="hourly-property-location"><MapPin size={14} /> {property.area}, {property.city}</p>
        <p className="hourly-room-type">{property.roomType}</p>
        <p className="hourly-property-description">{property.description}</p>
        <div className="hourly-amenities">{property.amenities.map((amenity) => <span key={amenity}>{amenity}</span>)}</div>
        <div className="hourly-price-row">
          <div><span className="hourly-selected-duration">{duration} · demo price</span><p><strong>₹{price.toLocaleString('en-IN')}</strong>{originalPrice && <><del>₹{originalPrice.toLocaleString('en-IN')}</del><em>{discount}% off</em></>}</p></div>
          <span className="hourly-price-label">for selected duration</span>
        </div>
        <div className="hourly-card-actions">
          <Link className="hourly-details-button" to={detailsPath}>View Details</Link>
          <button className="hourly-select-button" type="button" onClick={() => onSelectRoom(property)}>Select Room</button>
        </div>
      </div>
    </article>
  )
}

export default HourlyPropertyCard
