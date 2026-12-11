import { useState } from 'react'
import { Heart, MapPin, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import StayImage from './StayImage.jsx'

function PropertyCard({ property, view = 'grid' }) {
  const [isFavorite, setIsFavorite] = useState(false)
  const propertySlug = property.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')
  const propertyPath = `/properties/${propertySlug}`

  return (
    <article className={`property-card${view === 'list' ? ' property-card-list' : ''}`}>
      <div className="property-image-wrap">
        <StayImage className="property-image" photo={property.image} alt={`${property.type} in ${property.city}`} width={800} quality={82} />
        <span className="property-type">{property.type}</span>
        <button className={`favorite-button${isFavorite ? ' is-favorite' : ''}`} type="button" aria-label={isFavorite ? `Remove ${property.name} from favorites` : `Add ${property.name} to favorites`} aria-pressed={isFavorite} onClick={() => setIsFavorite((favorite) => !favorite)}>
          <Heart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
        </button>
      </div>
      <div className="property-content">
        <div className="property-title-row"><h3>{property.name}</h3><span className="property-rating"><Star size={14} fill="currentColor" /> {property.rating}{property.reviews ? <small> ({property.reviews})</small> : null}</span></div>
        <p className="property-location"><MapPin size={14} /> {property.area}, {property.city}</p>
        {property.description && <p className="property-description">{property.description}</p>}
        {property.amenities && <div className="property-amenities">{property.amenities.slice(0, 4).map((amenity) => <span key={amenity}>{amenity}</span>)}{property.amenities.length > 4 && <span>+{property.amenities.length - 4}</span>}</div>}
        <div className="property-bottom-row">
          <p className="property-price"><strong>₹{property.price.toLocaleString('en-IN')}</strong><span> / night · demo</span></p>
          <Link className="details-button" to={propertyPath}>View Details</Link>
        </div>
      </div>
    </article>
  )
}

export default PropertyCard
