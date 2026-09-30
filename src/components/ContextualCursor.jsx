import { useEffect, useRef, useState } from 'react'
import './ContextualCursor.css'

/*
  Cursor states. To add one, add an entry here and tag any element with
  data-cursor="<key>". label: null keeps the plain dot.
  A one-off label needs no new state: data-cursor-label="Play" on the
  element overrides the state's label.
*/
const CURSOR_STATES = {
  default: { label: null },
  view: { label: 'View' },
  explore: { label: 'Explore' },
  email: { label: 'Email' },
  external: { label: 'Open ↗' },
  download: { label: 'Download' },
  click: { label: 'Click' },
}

/*
  Fallbacks for elements without a data-cursor attribute, so links and
  buttons anywhere on the site get a sensible state automatically.
  First match wins; an explicit data-cursor always takes priority
  (data-cursor="default" opts an element out).
*/
const INFERRED_STATES = [
  { selector: 'a[href^="mailto:"]', state: 'email' },
  { selector: 'a[download]', state: 'download' },
  { selector: 'a[target="_blank"], a[href^="http"]', state: 'external' },
  { selector: 'button:not(:disabled), [role="button"], a.ds-btn', state: 'click' },
]

const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

// How quickly the indicator eases toward the pointer each frame.
const EASE = 0.22
// Within this distance (px) of the right edge the label opens to the
// left of the pointer instead, so it never runs off-screen.
const FLIP_MARGIN = 140

const IDLE = { state: 'default', expanded: false, label: '' }

// Walks up from the hovered element; the nearest tagged or inferred
// ancestor decides the state.
function resolveCursor(element) {
  for (let node = element; node instanceof Element; node = node.parentElement) {
    const explicit = node.getAttribute('data-cursor')
    const state = explicit ?? INFERRED_STATES.find((rule) => node.matches(rule.selector))?.state
    if (!state) continue

    const label = node.getAttribute('data-cursor-label') ?? CURSOR_STATES[state]?.label
    return label ? { state, expanded: true, label } : IDLE
  }
  return IDLE
}

/**
 * Small indicator that follows the pointer and turns into a label
 * ("View", "Email", "Open ↗"...) describing what a click will do on
 * the element underneath. Mounted once for the whole site; the native
 * cursor stays visible and this never intercepts pointer events.
 * Not rendered on touch/coarse-pointer devices. With reduced motion it
 * tracks the pointer directly instead of easing toward it.
 */
function ContextualCursor() {
  const nodeRef = useRef(null)
  const [enabled, setEnabled] = useState(() => window.matchMedia(FINE_POINTER_QUERY).matches)
  const [visible, setVisible] = useState(false)
  const [flipped, setFlipped] = useState(false)
  const [cursor, setCursor] = useState(IDLE)

  useEffect(() => {
    const query = window.matchMedia(FINE_POINTER_QUERY)
    const handleChange = () => setEnabled(query.matches)
    query.addEventListener('change', handleChange)
    return () => query.removeEventListener('change', handleChange)
  }, [])

  useEffect(() => {
    if (!enabled) return undefined

    const node = nodeRef.current
    const reducedMotion = window.matchMedia(REDUCED_MOTION_QUERY)
    const target = { x: 0, y: 0 }
    const current = { x: 0, y: 0 }
    let placed = false
    let rafId = null
    let scrollRafId = null

    function tick() {
      const ease = reducedMotion.matches ? 1 : EASE
      current.x += (target.x - current.x) * ease
      current.y += (target.y - current.y) * ease

      const settled = Math.abs(target.x - current.x) < 0.1 && Math.abs(target.y - current.y) < 0.1
      if (settled) {
        current.x = target.x
        current.y = target.y
      }

      node.style.transform = `translate3d(${current.x}px, ${current.y}px, 0)`
      rafId = settled ? null : requestAnimationFrame(tick)
    }

    function update(element) {
      const next = resolveCursor(element)
      setCursor((prev) => {
        if (prev.state === next.state && prev.label === next.label) return prev
        // Keep the old text while collapsing so it fades out with the
        // pill instead of vanishing.
        return next.expanded ? next : { ...IDLE, label: prev.label }
      })
    }

    function handlePointerMove(event) {
      if (event.pointerType !== 'mouse') return

      target.x = event.clientX
      target.y = event.clientY
      if (!placed) {
        // First move (or re-entering the window): start at the pointer
        // rather than gliding in from wherever it was last.
        current.x = target.x
        current.y = target.y
        placed = true
      }

      setVisible(true)
      setFlipped(event.clientX > window.innerWidth - FLIP_MARGIN)
      update(event.target)
      if (!rafId) rafId = requestAnimationFrame(tick)
    }

    function handleLeave() {
      placed = false
      setVisible(false)
    }

    // Content moves under a stationary pointer while scrolling.
    function handleScroll() {
      if (!placed || scrollRafId) return
      scrollRafId = requestAnimationFrame(() => {
        scrollRafId = null
        const element = document.elementFromPoint(target.x, target.y)
        if (element) update(element)
      })
    }

    document.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.documentElement.addEventListener('mouseleave', handleLeave)
    window.addEventListener('blur', handleLeave)
    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      document.removeEventListener('pointermove', handlePointerMove)
      document.documentElement.removeEventListener('mouseleave', handleLeave)
      window.removeEventListener('blur', handleLeave)
      window.removeEventListener('scroll', handleScroll)
      if (rafId) cancelAnimationFrame(rafId)
      if (scrollRafId) cancelAnimationFrame(scrollRafId)
    }
  }, [enabled])

  if (!enabled) return null

  const classes = [
    'contextual-cursor',
    visible ? 'contextual-cursor--visible' : '',
    cursor.expanded ? 'contextual-cursor--expanded' : '',
    flipped ? 'contextual-cursor--flipped' : '',
  ].join(' ')

  return (
    <div ref={nodeRef} className={classes} data-state={cursor.state} aria-hidden="true">
      <div className="contextual-cursor__shell">
        <span className="contextual-cursor__label ds-text-label">{cursor.label}</span>
      </div>
    </div>
  )
}

export default ContextualCursor
