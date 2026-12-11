import { useState } from 'react'
import { CalendarDays, MapPin, Search, Users } from 'lucide-react'

function SearchBar({ values, onChange, onSubmit }) {
  const [dateError, setDateError] = useState('')
  const today = new Date()
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`
  const checkoutMin = values.checkIn ? (() => {
    const date = new Date(`${values.checkIn}T12:00:00`)
    date.setDate(date.getDate() + 1)
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`
  })() : minDate

  function handleSubmit(event) {
    if (Boolean(values.checkIn) !== Boolean(values.checkOut)) {
      event.preventDefault()
      setDateError('Enter both check-in and check-out dates, or leave both blank.')
      return
    }
    if (values.checkIn && values.checkOut <= values.checkIn) {
      event.preventDefault()
      setDateError('Check-out must be after check-in.')
      return
    }
    setDateError('')
    onSubmit(event)
  }

  return (
    <form className="explore-search" onSubmit={handleSubmit}>
      <label className="explore-search-field explore-location-field">
        <span><MapPin size={16} /> Location</span>
        <input type="search" name="location" placeholder="City, area or property" value={values.location} onChange={(event) => onChange('location', event.target.value)} />
      </label>
      <label className="explore-search-field">
        <span><CalendarDays size={15} /> Check-in</span>
        <input type="date" name="checkIn" min={minDate} value={values.checkIn} onChange={(event) => { setDateError(''); onChange('checkIn', event.target.value) }} />
      </label>
      <label className="explore-search-field">
        <span><CalendarDays size={15} /> Check-out</span>
        <input type="date" name="checkOut" min={checkoutMin} value={values.checkOut} onChange={(event) => { setDateError(''); onChange('checkOut', event.target.value) }} />
      </label>
      <label className="explore-search-field explore-guests-field">
        <span><Users size={15} /> Guests</span>
        <select name="guests" value={values.guests} onChange={(event) => onChange('guests', event.target.value)}>
          <option>1 guest</option><option>2 guests</option><option>3 guests</option><option>4 guests</option><option>5+ guests</option>
        </select>
      </label>
      <button type="submit" className="explore-search-button"><Search size={17} /><span>Search</span></button>
      {dateError && <p className="search-date-error" role="alert">{dateError}</p>}
    </form>
  )
}

export default SearchBar
