import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Building2, CalendarDays, Clock3, DoorOpen, Hotel, MapPin, Search, Sparkles, Users } from 'lucide-react'
import MainLayout from '../layouts/MainLayout.jsx'
import PropertyCard from '../components/PropertyCard.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import StayImage from '../components/StayImage.jsx'
import { demoProperties, destinations, hourlyDurations, stayCategories } from '../data/homepage.js'

const categoryIcons = { hotel: Hotel, clock: Clock3, door: DoorOpen, calendar: CalendarDays, users: Users, sparkles: Sparkles }

function formatDateInput(date) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function nextDate(value) {
  if (!value) return formatDateInput(new Date())
  const date = new Date(`${value}T12:00:00`)
  date.setDate(date.getDate() + 1)
  return formatDateInput(date)
}

function HomePage() {
  const navigate = useNavigate()
  const [location, setLocation] = useState('')
  const [guests, setGuests] = useState('2 guests')
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [selectedDuration, setSelectedDuration] = useState('1 Hour')
  const today = formatDateInput(new Date())

  function handleSearch(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const params = new URLSearchParams()
    params.set('location', location.trim())
    params.set('checkIn', formData.get('checkIn'))
    params.set('checkOut', formData.get('checkOut'))
    params.set('guests', guests)
    navigate(`/explore?${params.toString()}`)
  }

  function exploreDestination(name) {
    navigate(`/explore?location=${encodeURIComponent(name)}`)
  }

  return (
    <MainLayout>
      <section className="home-hero">
        <StayImage className="hero-image" photo="photo-1566073771259-6a8506099945" alt="A welcoming, sunlit hotel room" loading="eager" width={2200} quality={88} />
        <div className="hero-shade" />
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="hero-eyebrow"><span /> THE STAY YOU WANT, MADE SIMPLE</span>
            <h1>Find Your Stay.<br />Anytime. <span>Anywhere.</span></h1>
            <p>Hotels, private rooms, hourly stays and monthly rentals — all in one place.</p>
          </div>
          <form className="stay-search" onSubmit={handleSearch}>
            <label className="search-field location-field">
              <span><MapPin size={17} /> Where</span>
              <input type="search" name="location" placeholder="Lucknow, Delhi, Mumbai..." value={location} onChange={(event) => setLocation(event.target.value)} required />
            </label>
            <label className="search-field">
              <span><CalendarDays size={16} /> Check-in</span>
              <input type="date" name="checkIn" aria-label="Check-in date" min={today} value={checkIn} onChange={(event) => { setCheckIn(event.target.value); if (checkOut && checkOut <= event.target.value) setCheckOut('') }} required />
            </label>
            <label className="search-field">
              <span><CalendarDays size={16} /> Check-out</span>
              <input type="date" name="checkOut" aria-label="Check-out date" min={nextDate(checkIn)} value={checkOut} onChange={(event) => setCheckOut(event.target.value)} required />
            </label>
            <label className="search-field guests-field">
              <span><Users size={16} /> Guests</span>
              <select name="guests" value={guests} onChange={(event) => setGuests(event.target.value)} aria-label="Number of guests">
                <option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5+ guests</option>
              </select>
            </label>
            <button className="search-button" type="submit"><Search size={18} /><span>Search stays</span></button>
          </form>
          <div className="hero-trust"><span><Building2 size={15} /> Stays across India</span><span><Clock3 size={15} /> From 30-minute bookings</span><span>Prices in ₹ INR</span></div>
        </div>
      </section>

      <section className="home-section categories-section">
        <SectionHeading eyebrow="FIND YOUR KIND OF STAY" title="Whatever brings you here" description="A place for every plan, pace and kind of trip." />
        <div className="category-grid">
          {stayCategories.map((category) => {
            const Icon = categoryIcons[category.icon]
            return (
              <Link className="category-card" to={category.to} key={category.title}>
                <StayImage photo={category.image} alt="" width={640} />
                <span className="category-overlay" />
                <span className="category-icon"><Icon size={19} /></span>
                <span className="category-copy"><strong>{category.title}</strong><small>{category.detail}</small></span>
                <ArrowUpRight className="category-arrow" size={18} />
              </Link>
            )
          })}
        </div>
      </section>

      <section className="home-section destinations-section">
        <SectionHeading eyebrow="A GOOD PLACE TO BEGIN" title="Explore popular destinations" description="Find a stay in the cities travellers love." action={<Link className="text-link" to="/explore">All destinations <ArrowRight size={16} /></Link>} />
        <div className="destination-grid">
          {destinations.map((destination) => (
            <button className="destination-card" type="button" key={destination.name} onClick={() => exploreDestination(destination.name)}>
              <StayImage photo={destination.image} alt={`${destination.name}, India`} width={640} />
              <span className="destination-overlay" />
              <span className="destination-copy"><strong>{destination.name}</strong><small>{destination.note}</small></span>
              <span className="destination-arrow"><ArrowUpRight size={17} /></span>
            </button>
          ))}
        </div>
      </section>

      <section className="home-section properties-section">
        <SectionHeading eyebrow="A FEW IDEAS FOR YOUR NEXT TRIP" title="Stays worth discovering" description="A preview of the kinds of places you can find on StayHub." action={<span className="demo-disclosure">Illustrative demo listings</span>} />
        <div className="property-grid">
          {demoProperties.map((property) => <PropertyCard property={property} key={property.name} />)}
        </div>
      </section>

      <section className="hourly-promo-section">
        <StayImage className="hourly-promo-image" photo="photo-1611892440504-42a792e24d32" alt="Comfortable private room for a short city stay" width={1000} quality={85} />
        <div className="hourly-promo-content">
          <span className="section-eyebrow">A LITTLE TIME, A LOT MORE COMFORT</span>
          <h2>Need a Room for Just a Few Hours?</h2>
          <p>Book comfortable private rooms and hotels for as little as 30 minutes.</p>
          <div className="duration-options" role="group" aria-label="Choose a stay duration">
            {hourlyDurations.map((duration) => <button className={selectedDuration === duration ? 'selected' : ''} type="button" key={duration} aria-pressed={selectedDuration === duration} onClick={() => setSelectedDuration(duration)}>{duration}</button>)}
          </div>
          <Link className="hourly-cta" to={`/hourly-stays?duration=${encodeURIComponent(selectedDuration)}`}>Explore Hourly Stays <ArrowRight size={17} /></Link>
        </div>
      </section>
    </MainLayout>
  )
}

export default HomePage
