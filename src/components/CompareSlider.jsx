import { useCallback, useEffect, useRef, useState } from 'react'
import './CompareSlider.css'

const STEP = 5

/**
 * Drag-to-compare before/after image slider. The "before" image sits on
 * top and is clipped at the handle; the "after" image shows underneath.
 * Pointer drag, click-to-jump and arrow keys all move the handle. A short
 * nudge animation hints at the interaction the first time it scrolls in.
 */
function CompareSlider({
  before,
  after,
  beforeAlt = '',
  afterAlt = '',
  beforeLabel = 'Before',
  afterLabel = 'After',
  ratio = '16 / 9',
  caption,
}) {
  const boxRef = useRef(null)
  const dragging = useRef(false)
  const [position, setPosition] = useState(50)
  const [hinted, setHinted] = useState(false)
  const [active, setActive] = useState(false)

  const moveTo = useCallback((clientX) => {
    const rect = boxRef.current?.getBoundingClientRect()
    if (!rect || !rect.width) return
    const next = ((clientX - rect.left) / rect.width) * 100
    setPosition(Math.min(100, Math.max(0, next)))
  }, [])

  // One-time nudge so visitors notice the handle is draggable.
  useEffect(() => {
    const node = boxRef.current
    if (!node || typeof IntersectionObserver === 'undefined') return undefined
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        if (!reduced) setHinted(true)
      },
      { threshold: 0.6 }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const handlePointerDown = (event) => {
    dragging.current = true
    setActive(true)
    setHinted(false)
    event.currentTarget.setPointerCapture(event.pointerId)
    moveTo(event.clientX)
  }

  const handlePointerMove = (event) => {
    if (dragging.current) moveTo(event.clientX)
  }

  const handlePointerUp = (event) => {
    dragging.current = false
    setActive(false)
    event.currentTarget.releasePointerCapture?.(event.pointerId)
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setHinted(false)
      setPosition((p) => Math.max(0, p - STEP))
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      setHinted(false)
      setPosition((p) => Math.min(100, p + STEP))
    } else if (event.key === 'Home') {
      event.preventDefault()
      setPosition(0)
    } else if (event.key === 'End') {
      event.preventDefault()
      setPosition(100)
    }
  }

  return (
    <figure className="compare">
      <div
        ref={boxRef}
        className={`compare__box ${hinted ? 'compare__box--hint' : ''} ${active ? 'compare__box--active' : ''}`}
        style={{ '--pos': `${position}%`, aspectRatio: ratio }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <img src={after} alt={afterAlt} className="compare__img" draggable="false" />
        <img src={before} alt={beforeAlt} className="compare__img compare__img--before" draggable="false" />

        <span className="compare__label compare__label--before" aria-hidden="true">
          {beforeLabel}
        </span>
        <span className="compare__label compare__label--after" aria-hidden="true">
          {afterLabel}
        </span>

        <div
          className="compare__handle"
          role="slider"
          tabIndex={0}
          aria-label={`Compare ${beforeLabel.toLowerCase()} and ${afterLabel.toLowerCase()}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(position)}
          aria-valuetext={`${Math.round(position)}% ${beforeLabel.toLowerCase()}`}
          onKeyDown={handleKeyDown}
        >
          <span className="compare__grip" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 6l-6 6 6 6" />
              <path d="M15 6l6 6-6 6" />
            </svg>
          </span>
        </div>
      </div>
      {caption && <figcaption className="compare__caption ds-text-caption">{caption}</figcaption>}
      <p className="compare__hint ds-text-caption" aria-hidden="true">
        Drag the handle to compare
      </p>
    </figure>
  )
}

export default CompareSlider
