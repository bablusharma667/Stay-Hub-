import { Clock3 } from 'lucide-react'

function DurationSelector({ durations, selected, onSelect }) {
  return (
    <section className="hourly-duration-panel" aria-label="Choose stay duration">
      <div className="hourly-duration-heading">
        <span className="duration-icon"><Clock3 size={19} /></span>
        <div><h2>How long do you need?</h2><p>Choose one duration to see demo prices</p></div>
      </div>
      <div className="hourly-duration-options" role="group" aria-label="Stay duration">
        {durations.map((duration) => <button key={duration} type="button" className={selected === duration ? 'selected' : ''} aria-pressed={selected === duration} onClick={() => onSelect(duration)}>{duration}</button>)}
      </div>
      <p className="duration-demo-note">All prices are illustrative demo prices. No real offers or availability are shown.</p>
    </section>
  )
}

export default DurationSelector
