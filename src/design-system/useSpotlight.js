import { useRef } from 'react'

/**
 * Cursor-tracking glow used on every clickable element (buttons, nav
 * links, interactive cards). Spread the returned props onto the
 * element and add the "ds-spotlight" class - see spotlight.css for
 * the actual glow rendering.
 */
function useSpotlight() {
  const ref = useRef(null)

  function onMouseMove(event) {
    const node = ref.current
    if (!node) return
    const rect = node.getBoundingClientRect()
    node.style.setProperty('--spot-x', `${event.clientX - rect.left}px`)
    node.style.setProperty('--spot-y', `${event.clientY - rect.top}px`)
  }

  return { ref, onMouseMove }
}

export default useSpotlight
