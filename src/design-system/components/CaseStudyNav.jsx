import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './CaseStudyNav.css'

// A section becomes "current" once its top passes this fraction of the viewport.
const SPY_LINE = 0.35

/**
 * Sticky in-page section nav for long-form case studies, e.g.
 * Overview / Solution / Outcome.
 * - Desktop: vertical rail beside the content, pinned below the floating navbar.
 * - Mobile/tablet: horizontal chip bar pinned under the navbar; the current
 *   chip scrolls into view.
 * A single indicator slides between items. The current section comes from
 * scroll position (not observer events), so it is stable and always exactly
 * one. Clicking an item highlights it straight away and holds that choice
 * until the smooth scroll lands, instead of flickering through every section
 * on the way.
 * sections: [{ id: string, label: string }] - each id must match an
 *   element already present in the page (e.g. <section id="overview">)
 * backHref: optional "back to work" link shown with the section list
 */
function CaseStudyNav({ sections, backHref, backLabel = 'Back', className = '', ...rest }) {
  const [activeId, setActiveId] = useState(sections[0]?.id)
  const listRef = useRef(null)
  const linkRefs = useRef({})
  const lock = useRef({ id: null, timer: 0 })

  // Scroll-spy.
  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      if (lock.current.id) return
      const line = window.innerHeight * SPY_LINE
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      let current = sections[0]?.id
      for (const { id } of sections) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= line) current = id
      }
      if (atBottom) current = sections[sections.length - 1]?.id
      setActiveId(current)
    }
    const onScroll = () => {
      if (lock.current.id) {
        // Hold the clicked choice until scrolling has stopped for a moment.
        clearTimeout(lock.current.timer)
        lock.current.timer = setTimeout(() => {
          lock.current.id = null
          update()
        }, 140)
        return
      }
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      clearTimeout(lock.current.timer)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [sections])

  // Slide the indicator to the current item (and keep it in view on mobile).
  const [indicator, setIndicator] = useState(null)
  const place = useCallback(() => {
    const link = linkRefs.current[activeId]
    const list = listRef.current
    if (!link || !list) return
    setIndicator({ x: link.offsetLeft, y: link.offsetTop, w: link.offsetWidth, h: link.offsetHeight })
    if (list.scrollWidth > list.clientWidth) {
      const target = link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2
      list.scrollTo({ left: Math.max(0, target), behavior: 'smooth' })
    }
  }, [activeId])

  useLayoutEffect(() => {
    place()
    window.addEventListener('resize', place)
    return () => window.removeEventListener('resize', place)
  }, [place])

  const handleClick = (id) => {
    clearTimeout(lock.current.timer)
    lock.current.id = id
    setActiveId(id)
    // Safety net in case no scroll happens (already at that position).
    lock.current.timer = setTimeout(() => {
      lock.current.id = null
    }, 700)
  }

  return (
    <nav className={`ds-case-nav ${className}`} aria-label="Case study sections" {...rest}>
      {backHref && (
        <Link to={backHref} className="ds-case-nav__back ds-text-body-small">
          <span aria-hidden="true">←</span> {backLabel}
        </Link>
      )}
      <ul className="ds-case-nav__list" ref={listRef}>
        {indicator && (
          <li
            className="ds-case-nav__indicator"
            aria-hidden="true"
            style={{
              '--ind-x': `${indicator.x}px`,
              '--ind-y': `${indicator.y}px`,
              '--ind-w': `${indicator.w}px`,
              '--ind-h': `${indicator.h}px`,
            }}
          />
        )}
        {sections.map((section) => {
          const isActive = activeId === section.id
          return (
            <li key={section.id}>
              <a
                href={`#${section.id}`}
                ref={(node) => {
                  linkRefs.current[section.id] = node
                }}
                onClick={() => handleClick(section.id)}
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
