function SectionHeading({ eyebrow, title, description, action }) {
  return (
    <div className="home-section-heading">
      <div>
        <span className="section-eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  )
}

export default SectionHeading
