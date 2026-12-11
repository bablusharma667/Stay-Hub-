import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { LayoutGrid, List, SlidersHorizontal } from 'lucide-react'
import MainLayout from '../layouts/MainLayout.jsx'
import FilterSidebar from '../components/FilterSidebar.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import SearchBar from '../components/SearchBar.jsx'
import SortDropdown from '../components/SortDropdown.jsx'
import { exploreProperties } from '../data/exploreProperties.js'

const initialFilters = { types: [], minPrice: 0, maxPrice: 15000, stars: [], amenities: [], stayTypes: [] }

function ExplorePage({ presetType, presetStay }) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState(() => ({
    location: searchParams.get('location') || '',
    checkIn: searchParams.get('checkIn') || '',
    checkOut: searchParams.get('checkOut') || '',
    guests: searchParams.get('guests') || '2 guests',
  }))
  const [appliedLocation, setAppliedLocation] = useState(searchParams.get('location') || '')
  const [filters, setFilters] = useState(() => ({
    ...initialFilters,
    types: presetType ? [presetType] : [],
    stayTypes: presetStay ? [presetStay] : [],
  }))
  const [sortBy, setSortBy] = useState('recommended')
  const [view, setView] = useState('grid')
  const [filtersOpen, setFiltersOpen] = useState(false)

  const filteredProperties = useMemo(() => {
    const query = appliedLocation.trim().toLowerCase()
    const filtered = exploreProperties.filter((property) => {
      const matchesLocation = !query || [property.city, property.area, property.name].some((value) => value.toLowerCase().includes(query))
      const matchesType = filters.types.length === 0 || filters.types.includes(property.type)
      const matchesMin = filters.minPrice === '' || property.price >= Number(filters.minPrice)
      const matchesMax = filters.maxPrice === '' || property.price <= Number(filters.maxPrice)
      const matchesStars = filters.stars.length === 0 || filters.stars.includes(property.stars)
      const matchesAmenities = filters.amenities.every((amenity) => property.amenities.includes(amenity))
      const matchesStay = filters.stayTypes.length === 0 || filters.stayTypes.some((stayType) => property.stays.includes(stayType))
      return matchesLocation && matchesType && matchesMin && matchesMax && matchesStars && matchesAmenities && matchesStay
    })

    if (sortBy === 'price-asc') filtered.sort((a, b) => a.price - b.price)
    if (sortBy === 'price-desc') filtered.sort((a, b) => b.price - a.price)
    if (sortBy === 'rating-desc') filtered.sort((a, b) => b.rating - a.rating)
    return filtered
  }, [appliedLocation, filters, sortBy])

  const activeFilterCount = filters.types.length + filters.stars.length + filters.amenities.length + filters.stayTypes.length
    + (filters.minPrice !== initialFilters.minPrice ? 1 : 0) + (filters.maxPrice !== initialFilters.maxPrice ? 1 : 0)

  function updateSearch(key, value) {
    setSearch((current) => ({ ...current, [key]: value }))
  }

  function handleSearch(event) {
    event.preventDefault()
    setAppliedLocation(search.location)
    const params = new URLSearchParams()
    if (search.location.trim()) params.set('location', search.location.trim())
    if (search.checkIn) params.set('checkIn', search.checkIn)
    if (search.checkOut) params.set('checkOut', search.checkOut)
    if (search.guests) params.set('guests', search.guests)
    setSearchParams(params)
  }

  function clearFilters() {
    setFilters({ ...initialFilters })
  }

  return (
    <MainLayout>
      <div className="explore-page">
        <div className="explore-page-heading">
          <div>
            <span className="section-eyebrow">MAKE YOUR NEXT STAY YOURS</span>
            <h1>Explore Stays</h1>
            <p>Discover comfortable stays that match your needs.</p>
          </div>
          <span className="demo-note">Demo listings · No real-time availability</span>
        </div>

        <SearchBar values={search} onChange={updateSearch} onSubmit={handleSearch} />

        <div className="explore-layout">
          <aside className={`explore-filters${filtersOpen ? ' filters-open' : ''}`} aria-label="Property filters">
            <FilterSidebar filters={filters} onChange={setFilters} onClear={clearFilters} onClose={() => setFiltersOpen(false)} />
          </aside>
          {filtersOpen && <button className="filters-backdrop" type="button" aria-label="Close filters" onClick={() => setFiltersOpen(false)} />}

          <section className="explore-results" aria-live="polite">
            <div className="results-toolbar">
              <div className="results-count"><strong>{filteredProperties.length}</strong> {filteredProperties.length === 1 ? 'stay' : 'stays'} found{appliedLocation ? <> in <strong>{appliedLocation}</strong></> : null}</div>
              <div className="results-controls">
                <button className="mobile-filter-button" type="button" onClick={() => setFiltersOpen(true)}><SlidersHorizontal size={16} /> Filters{activeFilterCount > 0 && <span>{activeFilterCount}</span>}</button>
                <SortDropdown value={sortBy} onChange={setSortBy} />
                <div className="view-switch" role="group" aria-label="Listing layout">
                  <button type="button" className={view === 'grid' ? 'selected' : ''} onClick={() => setView('grid')} aria-label="Grid view" aria-pressed={view === 'grid'}><LayoutGrid size={17} /></button>
                  <button type="button" className={view === 'list' ? 'selected' : ''} onClick={() => setView('list')} aria-label="List view" aria-pressed={view === 'list'}><List size={18} /></button>
                </div>
              </div>
            </div>

            {filteredProperties.length > 0 ? (
              <div className={`explore-property-grid ${view === 'list' ? 'list-view' : ''}`}>
                {filteredProperties.map((property) => <PropertyCard property={property} key={property.name} view={view} />)}
              </div>
            ) : (
              <div className="explore-empty-state">
                <span className="empty-icon"><SlidersHorizontal size={22} /></span>
                <h2>No stays match those filters</h2>
                <p>Try a different city or adjust your filters to see more demo listings.</p>
                <button type="button" onClick={() => { clearFilters(); setAppliedLocation(''); setSearch((current) => ({ ...current, location: '' })); setSearchParams({}) }}>Clear filters and search</button>
              </div>
            )}
            <p className="demo-footnote">All property names, details, ratings and prices shown are illustrative demo data. No real-time availability is provided.</p>
          </section>
        </div>
      </div>
    </MainLayout>
  )
}

export default ExplorePage
