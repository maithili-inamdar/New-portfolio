import { useEffect, useRef } from 'react'
import './GridBackground.css'

const SPACING = 48

/**
 * Full-viewport decorative grid rendered behind all page content. Static -
 * base line color reads --ds-color-grid-line at runtime so it adapts
 * automatically between light/dark themes.
 */
function GridBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')

    let width = 0
    let height = 0

    function baseLineColor() {
      const styles = getComputedStyle(document.documentElement)
      const value =
        styles.getPropertyValue('--ds-color-grid-line').trim() || styles.getPropertyValue('--ds-color-border').trim()
      return value || 'rgba(255,255,255,0.08)'
    }

    function draw() {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const cols = Math.ceil(width / SPACING) + 2
      const rows = Math.ceil(height / SPACING) + 2

      ctx.clearRect(0, 0, width, height)
      ctx.strokeStyle = baseLineColor()
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let row = 0; row < rows; row += 1) {
        ctx.moveTo(0, row * SPACING)
        ctx.lineTo(width, row * SPACING)
      }
      for (let col = 0; col < cols; col += 1) {
        ctx.moveTo(col * SPACING, 0)
        ctx.lineTo(col * SPACING, height)
      }
      ctx.stroke()
    }

    draw()
    window.addEventListener('resize', draw)

    const observer = new MutationObserver(draw)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      window.removeEventListener('resize', draw)
      observer.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="grid-background" aria-hidden="true" />
}

export default GridBackground
