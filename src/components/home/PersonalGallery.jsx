import { useEffect, useRef } from 'react'
import { Section, SectionHeading } from '../../design-system'
import Reveal from '../Reveal.jsx'
import './PersonalGallery.css'

const GALLERY_PATH = '/images/gallery'
const AUTO_SCROLL_SPEED = 40 // px per second
const TOUCH_RESUME_DELAY = 1200 // ms of scroll idle after a swipe before auto-scroll resumes

const GALLERY_ITEMS = [
  { src: `${GALLERY_PATH}/Shiva.jpeg`, alt: 'Painting of Shiva' },
  { src: `${GALLERY_PATH}/gallery-01-bougainvillea.jpg`, alt: 'Bougainvillea in bloom, photographed against the sky' },
  { src: `${GALLERY_PATH}/gallery-02-painting-process.jpg`, alt: 'Mid-progress acrylic painting of a colorful hillside town' },
  { src: `${GALLERY_PATH}/gallery-03-cat.jpg`, alt: 'A stray cat stretching in the afternoon sun' },
  { src: `${GALLERY_PATH}/gallery-04-painting-eye.jpg`, alt: 'Close-up acrylic painting of an eye in blue and pink tones' },
  { src: `${GALLERY_PATH}/gallery-05-ink-sketch.jpg`, alt: 'Ink pen sketch of an eye in a sketchbook' },
  { src: `${GALLERY_PATH}/gallery-06-painting-portrait.jpg`, alt: 'Round canvas painting of two women against sunflowers' },
  { src: `${GALLERY_PATH}/gallery-07-workspace.jpg`, alt: 'A desk with a laptop, wireframe sketches, and glasses by a window' },
  { src: `${GALLERY_PATH}/24530.jpeg`, alt: 'Marker and ink sketch of an old balcony house with two birds on power lines, held up in the grass' },
]

function PersonalGallery() {
  const items = [...GALLERY_ITEMS, ...GALLERY_ITEMS]
  const viewportRef = useRef(null)
  const trackRef = useRef(null)
  const isInteractingRef = useRef(false)
  const isDraggingRef = useRef(false)
  const dragStartRef = useRef({ x: 0, scrollLeft: 0 })
  const isTouchingRef = useRef(false)
  const touchPauseUntilRef = useRef(0)

  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) return

    // The track is doubled, so once we've scrolled past the first set,
    // jump back by that width for a seamless, endless loop. Images load
    // in asynchronously and change the track's width (but not the
    // viewport's), so the track is observed and the width re-measured.
    const track = trackRef.current
    let loopWidth = 0
    function measureLoopWidth() {
      const firstDuplicate = track?.children[GALLERY_ITEMS.length]
      loopWidth = firstDuplicate ? firstDuplicate.offsetLeft - track.children[0].offsetLeft : 0
    }
    measureLoopWidth()
    const resizeObserver = new ResizeObserver(measureLoopWidth)
    if (track) resizeObserver.observe(track)
    resizeObserver.observe(viewport)

    // While a touch swipe (and its momentum) is in progress, keep pushing
    // the resume time out so auto-scroll doesn't fight native scrolling.
    function handleScroll() {
      if (isTouchingRef.current || performance.now() < touchPauseUntilRef.current) {
        touchPauseUntilRef.current = performance.now() + TOUCH_RESUME_DELAY
      }
    }
    viewport.addEventListener('scroll', handleScroll, { passive: true })

    let frameId = null
    let lastTime = null
    // Track position as a float: some mobile browsers round scrollLeft to
    // whole pixels, which would swallow the sub-pixel per-frame increments.
    let position = viewport.scrollLeft
    let wasPaused = false

    function step(time) {
      if (lastTime === null) lastTime = time
      const delta = (time - lastTime) / 1000
      lastTime = time

      const isPaused =
        isInteractingRef.current ||
        isDraggingRef.current ||
        isTouchingRef.current ||
        performance.now() < touchPauseUntilRef.current

      if (isPaused) {
        wasPaused = true
      } else {
        // Pick up wherever the user left the gallery while it was paused.
        if (wasPaused) {
          position = viewport.scrollLeft
          wasPaused = false
        }
        position += AUTO_SCROLL_SPEED * delta
        const maxScroll = viewport.scrollWidth - viewport.clientWidth
        if (loopWidth > 0 && (position >= loopWidth || position >= maxScroll)) {
          position = Math.max(0, position - loopWidth)
        }
        viewport.scrollLeft = position
      }

      frameId = requestAnimationFrame(step)
    }

    frameId = requestAnimationFrame(step)
    return () => {
      cancelAnimationFrame(frameId)
      resizeObserver.disconnect()
      viewport.removeEventListener('scroll', handleScroll)
    }
  }, [])

  function handlePointerEnter() {
    isInteractingRef.current = true
  }

  function handlePointerLeave() {
    isInteractingRef.current = false
    isDraggingRef.current = false
  }

  function handleTouchStart() {
    isTouchingRef.current = true
  }

  function handleTouchEnd() {
    isTouchingRef.current = false
    touchPauseUntilRef.current = performance.now() + TOUCH_RESUME_DELAY
  }

  function handleWheel(event) {
    const viewport = viewportRef.current
    if (!viewport) return
    // Let a normal vertical wheel gesture drive horizontal scrolling.
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault()
      viewport.scrollLeft += event.deltaY
    }
  }

  function handlePointerDown(event) {
    // Touch and pen use the browser's native swipe scrolling instead.
    if (event.pointerType !== 'mouse') return
    const viewport = viewportRef.current
    if (!viewport) return
    isDraggingRef.current = true
    dragStartRef.current = { x: event.clientX, scrollLeft: viewport.scrollLeft }
    viewport.setPointerCapture(event.pointerId)
  }

  function handlePointerMove(event) {
    if (!isDraggingRef.current) return
    const viewport = viewportRef.current
    if (!viewport) return
    const delta = event.clientX - dragStartRef.current.x
    viewport.scrollLeft = dragStartRef.current.scrollLeft - delta
  }

  function handlePointerUp(event) {
    isDraggingRef.current = false
    const viewport = viewportRef.current
    if (viewport?.hasPointerCapture(event.pointerId)) {
      viewport.releasePointerCapture(event.pointerId)
    }
  }

  return (
    <Section spacing="lg" className="personal-gallery">
      <Reveal>
        <SectionHeading
          align="center"
          heading="“I'm a designer, and this is another part of how I observe and make things.”"
          className="personal-gallery__heading"
        />
      </Reveal>
      <div
        ref={viewportRef}
        className="personal-gallery__viewport"
        role="group"
        aria-label="Photography and painting gallery"
        onMouseEnter={handlePointerEnter}
        onMouseLeave={handlePointerLeave}
        onFocus={handlePointerEnter}
        onBlur={handlePointerLeave}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onTouchCancel={handleTouchEnd}
        onWheel={handleWheel}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
      >
        <div ref={trackRef} className="personal-gallery__track">
          {items.map((item, index) => (
            <figure
              key={`${item.src}-${index}`}
              className="personal-gallery__item"
              aria-hidden={index >= GALLERY_ITEMS.length}
            >
              <img src={item.src} alt={item.alt} draggable={false} />
            </figure>
          ))}
        </div>
      </div>
    </Section>
  )
}

export default PersonalGallery
