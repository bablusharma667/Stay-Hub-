import { ArrowDownWideNarrow } from 'lucide-react'

function SortDropdown({ value, onChange }) {
  return (
    <label className="sort-control">
      <ArrowDownWideNarrow size={16} aria-hidden="true" />
      <span className="sr-only">Sort properties</span>
      <select value={value} onChange={(event) => onChange(event.target.value)} aria-label="Sort properties">
        <option value="recommended">Recommended</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="rating-desc">Rating: Highest First</option>
      </select>
    </label>
  )
}

export default SortDropdown
