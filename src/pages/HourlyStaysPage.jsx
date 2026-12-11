import { useCallback, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ArrowDownWideNarrow, Clock3, MapPin, Search, SlidersHorizontal } from 'lucide-react'
import MainLayout from '../layouts/MainLayout.jsx'
import BookingSummaryModal from '../components/BookingSummaryModal.jsx'
import DurationSelector from '../components/DurationSelector.jsx'
import HourlyFilterSidebar from '../components/HourlyFilterSidebar.jsx'
import HourlyPropertyCard from '../components/HourlyPropertyCard.jsx'
import StayImage from '../components/StayImage.jsx'
import { hourlyStays, hourlyStayDurations } from '../data/hourlyStays.js'

const initialFilters = { city: '', minPrice: '', maxPrice: '', types: [], stars: [], amenities: [] }

function HourlyStaysPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedDuration = searchParams.get('duration')
  const [duration, setDuration] = useState(() => hourlyStayDurations.includes(requestedDuration) ? requestedDuration : '2 Hours')
  const [locationInput, setLocationInput] = useState(searchParams.get('location') || '')
  const [filters, setFilters] = useState(() => ({ ...initialFilters, city: searchParams.get('location') || '' }))
  const [sort, setSort] = useState('recommended')
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selectedProperty, setSelectedProperty] = useState(null)
  const closeBookingModal = useCallback(() => setSelectedProperty(null), [])

  const visibleStays = useMemo(() => {
    const city = filters.city.trim().toLowerCase()
    const matches = hourlyStays.filter((property) => {
      const price = property.prices[duration]
      const matchesCity = !city || [property.city, property.area, property.name].some((value) => value.toLowerCase().includes(city))
      const matchesMin = filters.minPrice === '' || price >= Number(filters.minPrice)
      const matchesMax = filters.maxPrice === '' || price <= Number(filters.maxPrice)
      const matchesType = filters.types.length === 0 || filters.types.includes(property.type)
      const matchesStars = filters.stars.length === 0 || filters.stars.includes(property.stars)
      const matchesAmenities = filters.amenities.every((amenity) => property.amenities.includes(amenity))
      return matchesCity && matchesMin && matchesMax && matchesType && matchesStars && matchesAmenities
    })

    if (sort === 'price-asc') matches.sort((a, b) => a.prices[duration] - b.prices[duration])
    if (sort === 'price-desc') matches.sort((a, b) => b.prices[duration] - a.prices[duration])
    if (sort === 'rating-desc') matches.sort((a, b) => b.rating - a.rating)
    return matches
  }, [duration, filters, sort])

  const activeFilterCount = Number(Boolean(filters.city)) + Number(filters.minPrice !== '') + Number(filters.maxPrice !== '')
    + filters.types.length + filters.stars.length + filters.amenities.length

  function handleLocationSearch(event) {
    event.preventDefault()
    setFilters((current) => ({ ...current, city: locationInput }))
    const params = new URLSearchParams(searchParams)
    if (locationInput.trim()) params.set('location', locationInput.trim())
    else params.delete('location')
    params.set('duration', duration)
    setSearchParams(params)
  }

  function changeDuration(nextDuration) {
    setDuration(nextDuration)
    const params = new URLSearchParams(searchParams)
    params.set('duration', nextDuration)
    setSearchParams(params, { replace: true })
  }

  function clearAll() {
    setFilters({ ...initialFilters })
    setLocationInput('')
    const params = new URLSearchParams()
    params.set('duration', duration)
    setSearchParams(params)
  }

  return (
    <MainLayout>
      <div className="hourly-page">
        <section className="hourly-hero">
          <StayImage className="hourly-hero-photo" photo="photo-1611892440504-42a792e24d32" alt="A comfortable, bright hotel room" loading="eager" width={2200} quality={88} />
          <div className="hourly-hero-overlay" />
          <div className="hourly-hero-content">
            <span className="hourly-hero-eyebrow"><Clock3 size={15} /> FLEXIBLE STAYS, ON YOUR TIME</span>
            <h1>Book a Room<br />by the Hour</h1>
            <p>Comfortable private stays whenever you need them. Pay only for the duration you choose.</p>
            <form className="hourly-location-search" onSubmit={handleLocationSearch}>
              <MapPin size={18} />
              <input type="search" aria-label="Search city or location" placeholder="Enter a city or location" value={locationInput} onChange={(event) => setLocationInput(event.target.value)} />
              <button type="submit"><Search size={17} /><span>Find a room</span></button>
            </form>
          </div>
        </section>

        <div className="hourly-page-inner">
          <DurationSelector durations={hourlyStayDurations} selected={duration} onSelect={changeDuration} />
          <div className="hourly-results-layout">
            <aside className={`hourly-filter-drawer${filtersOpen ? ' open' : ''}`} aria-label="Hourly stay filters">
              <HourlyFilterSidebar filters={filters} onChange={setFilters} onClear={clearAll} onClose={() => setFiltersOpen(false)} />
            </aside>
            {filtersOpen && <button className="hourly-filter-backdrop" type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)} />}

            <section className="hourly-results" aria-live="polite">
              <div className="hourly-results-toolbar">
                <div><span className="section-eyebrow">ROOMS FOR YOUR SHORT STAY</span><h2>{visibleStays.length} {visibleStays.length === 1 ? 'stay' : 'stays'} for {duration}</h2><p>Prices shown are illustrative demo prices for the selected duration.</p></div>
                <div className="hourly-results-controls">
                  <button type="button" className="hourly-mobile-filters-button" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={16} /> Filters{activeFilterCount > 0 && <span>{activeFilterCount}</span>}</button>
                  <label className="hourly-sort"><ArrowDownWideNarrow size={15} /><span className="sr-only">Sort stays</span><select aria-label="Sort hourly stays" value={sort} onChange={(event) => setSort(event.target.value)}><option value="recommended">Recommended</option><option value="price-asc">Price: Low to High</option><option value="price-desc">Price: High to Low</option><option value="rating-desc">Highest Rating</option></select></label>
                </div>
              </div>

              {visibleStays.length > 0 ? <div className="hourly-property-grid">{visibleStays.map((property) => <HourlyPropertyCard key={property.id} property={property} duration={duration} onSelectRoom={setSelectedProperty} />)}</div> : (
                <div className="hourly-empty-state"><span><Search size={22} /></span><h2>No rooms match those filters</h2><p>Try another city, duration or set of filters to find a demo stay.</p><button type="button" onClick={clearAll}>Clear All</button></div>
              )}
              <p className="hourly-disclaimer">All property names, room details, ratings and prices are fictional illustrative demo data. Prices are not real offers, and availability is not checked.</p>
            </section>
          </div>
        </div>
        <BookingSummaryModal property={selectedProperty} duration={duration} onClose={closeBookingModal} />
      </div>
    </MainLayout>
  )
}

export default HourlyStaysPage
