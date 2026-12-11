import { SlidersHorizontal, X } from 'lucide-react'
import { hourlyAmenities, hourlyPropertyTypes } from '../data/hourlyStays.js'

function HourlyFilterSidebar({ filters, onChange, onClear, onClose }) {
  function toggle(group, value) {
    const values = filters[group]
    onChange({ ...filters, [group]: values.includes(value) ? values.filter((item) => item !== value) : [...values, value] })
  }

  return (
    <div className="hourly-filter-panel">
      <div className="hourly-filter-title"><div><SlidersHorizontal size={17} /><h2>Filters</h2></div><button type="button" className="hourly-filter-close" onClick={onClose} aria-label="Close filters"><X size={19} /></button></div>
      <button type="button" className="hourly-clear-all" onClick={onClear}>Clear All</button>
      <label className="hourly-filter-group city-filter"><span>Location / city</span><input type="search" value={filters.city} placeholder="Try Delhi or Mumbai" onChange={(event) => onChange({ ...filters, city: event.target.value })} /></label>
      <fieldset className="hourly-filter-group"><legend>Price for selected duration</legend><div className="hourly-price-range">
        <label><span>Min ₹</span><input type="number" min="0" step="100" value={filters.minPrice} onChange={(event) => onChange({ ...filters, minPrice: event.target.value === '' ? '' : Number(event.target.value) })} aria-label="Minimum hourly stay price" /></label>
        <span>—</span>
        <label><span>Max ₹</span><input type="number" min="0" step="100" value={filters.maxPrice} onChange={(event) => onChange({ ...filters, maxPrice: event.target.value === '' ? '' : Number(event.target.value) })} aria-label="Maximum hourly stay price" /></label>
      </div></fieldset>
      <fieldset className="hourly-filter-group"><legend>Property type</legend>{hourlyPropertyTypes.map((type) => <label className="hourly-filter-option" key={type}><input type="checkbox" checked={filters.types.includes(type)} onChange={() => toggle('types', type)} /><span>{type}</span></label>)}</fieldset>
      <fieldset className="hourly-filter-group"><legend>Star rating</legend>{[5, 4, 3, 2].map((rating) => <label className="hourly-filter-option" key={rating}><input type="checkbox" checked={filters.stars.includes(rating)} onChange={() => toggle('stars', rating)} /><span>{rating} Star</span></label>)}</fieldset>
      <fieldset className="hourly-filter-group"><legend>Amenities</legend>{hourlyAmenities.map((amenity) => <label className="hourly-filter-option" key={amenity}><input type="checkbox" checked={filters.amenities.includes(amenity)} onChange={() => toggle('amenities', amenity)} /><span>{amenity}</span></label>)}</fieldset>
      <button type="button" className="hourly-apply-filters" onClick={onClose}>Show stays</button>
    </div>
  )
}

export default HourlyFilterSidebar
