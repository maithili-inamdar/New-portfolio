function CaseStudySection({ heading, content, image }) {
  return (
    <section className="case-study-section">
      {heading && <h3>{heading}</h3>}
      {content && <p>{content}</p>}
      {image && <img src={image} alt={heading} />}
    </section>
  )
}

export default CaseStudySection
