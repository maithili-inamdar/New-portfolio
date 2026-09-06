import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './CaseStudyNav.css'

/**
 * Sticky in-page section nav for long-form case studies, e.g.
 * Overview / Solution / Outcome. Highlights the section currently in
 * view using IntersectionObserver (read-only - actual scrolling is
 * native anchor-jump behavior, smoothed by the site's base CSS).
 * sections: [{ id: string, label: string }] - each id must match an
 *   element already present in the page (e.g. <section id="overview">)
 * backHref: optional "back to work" link shown above the section list
 */
function CaseStudyNav({ sections, backHref, backLabel = 'Back', className = '', ...rest }) {
  const [activeId, setActiveId] = useState(sections[0]?.id)

  useEffect(() => {
    const elements = sections.map((s) => document.getElementById(s.id)).filter(Boolean)
    if (elements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveId(entry.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sections])

  return (
    <nav className={`ds-case-nav ${className}`} aria-label="Case study sections" {...rest}>
      {backHref && (
        <Link to={backHref} className="ds-case-nav__back ds-text-body-small">
          ← {backLabel}
        </Link>
      )}
      <ul className="ds-case-nav__list">
        {sections.map((section) => {
          const isActive = activeId === section.id
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                className={`ds-case-nav__link ds-text-body-small ${isActive ? 'ds-case-nav__link--active' : ''}`}
                aria-current={isActive ? 'location' : undefined}
              >
                {section.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default CaseStudyNav
