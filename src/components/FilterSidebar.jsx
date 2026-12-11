import { SlidersHorizontal, X } from 'lucide-react'
import { amenityOptions, propertyTypes, stayTypeOptions } from '../data/exploreProperties.js'

function FilterSidebar({ filters, onChange, onClear, onClose }) {
  function toggleFilter(group, value) {
    const current = filters[group]
    const next = current.includes(value) ? current.filter((item) => item !== value) : [...current, value]
    onChange({ ...filters, [group]: next })
  }

  function updatePrice(key, value) {
    const parsed = value === '' ? '' : Number(value)
    onChange({ ...filters, [key]: parsed })
  }

  return (
    <div className="filter-sidebar">
      <div className="filter-heading">
        <div><SlidersHorizontal size={17} /><h2>Filters</h2></div>
        <button className="filter-close" type="button" aria-label="Close filters" onClick={onClose}><X size={19} /></button>
      </div>
      <button className="clear-filters" type="button" onClick={onClear}>Clear all filters</button>

      <fieldset className="filter-group">
        <legend>Property Type</legend>
        {propertyTypes.map((type) => <label className="filter-option" key={type}><input type="checkbox" checked={filters.types.includes(type)} onChange={() => toggleFilter('types', type)} /><span>{type}</span></label>)}
      </fieldset>

      <fieldset className="filter-group price-filter">
        <legend>Price Range <small>(per night)</small></legend>
        <div className="price-inputs">
          <label><span>Min (₹)</span><input type="number" min="0" step="500" value={filters.minPrice} onChange={(event) => updatePrice('minPrice', event.target.value)} aria-label="Minimum price in rupees" /></label>
          <span className="price-separator">—</span>
          <label><span>Max (₹)</span><input type="number" min="0" step="500" value={filters.maxPrice} onChange={(event) => updatePrice('maxPrice', event.target.value)} aria-label="Maximum price in rupees" /></label>
        </div>
      </fieldset>

      <fieldset className="filter-group">
        <legend>Star Rating</legend>
        {[5, 4, 3, 2].map((stars) => <label className="filter-option" key={stars}><input type="checkbox" checked={filters.stars.includes(stars)} onChange={() => toggleFilter('stars', stars)} /><span>{stars} Star</span></label>)}
      </fieldset>

      <fieldset className="filter-group">
        <legend>Amenities</legend>
        {amenityOptions.map((amenity) => <label className="filter-option" key={amenity}><input type="checkbox" checked={filters.amenities.includes(amenity)} onChange={() => toggleFilter('amenities', amenity)} /><span>{amenity}</span></label>)}
      </fieldset>

      <fieldset className="filter-group">
        <legend>Stay Type</legend>
        {stayTypeOptions.map((type) => <label className="filter-option" key={type}><input type="checkbox" checked={filters.stayTypes.includes(type)} onChange={() => toggleFilter('stayTypes', type)} /><span>{type}</span></label>)}
      </fieldset>
      <button className="mobile-apply-filters" type="button" onClick={onClose}>Show stays</button>
    </div>
  )
}

export default FilterSidebar
