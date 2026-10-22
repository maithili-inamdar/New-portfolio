import { useEffect, useRef, useState } from 'react'

const prefersReducedMotion =
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Fades + slides children into view the first time they scroll into the
 * viewport, then stays visible. Renders already-visible immediately when
 * the user prefers reduced motion, or if IntersectionObserver isn't
 * available.
 * delay: stagger in ms for sequenced reveals (e.g. a row of cards).
 */
function Reveal({ children, as: As = 'div', delay = 0, className = '', ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(
    prefersReducedMotion || typeof IntersectionObserver === 'undefined'
  )

  useEffect(() => {
    if (visible) return undefined
    const node = ref.current
    if (!node) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Very tall elements (e.g. a long image-heavy section) can never be
        // 15% visible, so also accept 15% of the viewport height.
        const viewport = entry.rootBounds?.height ?? window.innerHeight
        const seen =
          entry.intersectionRatio >= 0.15 || entry.intersectionRect.height >= viewport * 0.15
        if (entry.isIntersecting && seen) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: [0, 0.01, 0.05, 0.1, 0.15], rootMargin: '0px 0px -10% 0px' }
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [visible])

  return (
    <As
      ref={ref}
      className={`reveal ${visible ? 'reveal--visible' : ''} ${className}`}
      style={delay ? { '--reveal-delay': `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </As>
  )
}

export default Reveal
