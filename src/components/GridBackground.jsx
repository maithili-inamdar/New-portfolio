import { useEffect, useRef } from 'react'
import './GridBackground.css'

const SPACING = 48
// Radius of the accent glow that follows the cursor.
const SPOTLIGHT_RADIUS = 220
// How quickly lit cells fade (per frame multiplier). Ripple cells fade
// faster so the ripple reads as a moving ring rather than a filled disc.
const TRAIL_DECAY = 0.93
const RIPPLE_DECAY = 0.8
// Click ripple: expansion speed (px/s) and how far it travels.
const RIPPLE_SPEED = 700
const RIPPLE_MAX_RADIUS = 520

function hexToRgb(hex) {
  const match = /^#?([0-9a-f]{6})$/i.exec(hex)
  if (!match) return { r: 123, g: 116, b: 255 }
  const value = parseInt(match[1], 16)
  return { r: (value >> 16) & 255, g: (value >> 8) & 255, b: value & 255 }
}

/**
 * Full-viewport decorative grid rendered behind all page content. Line
 * colors read --ds-color-grid-line / --ds-color-accent at runtime so they
 * adapt between light/dark themes. With a mouse, lines glow around the
 * cursor, cells it passes light up and fade, and a click sends a ripple
 * of lit cells outward. The animation loop only runs while something is
 * changing, and trail/ripple are skipped under reduced motion.
 */
function GridBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)')

    let width = 0
    let height = 0
    let colors = readColors()
    let pointer = null
    let spotlight = 0
    let frame = 0
    const cells = new Map()
    const ripples = []

    function readColors() {
      const styles = getComputedStyle(document.documentElement)
      const line =
        styles.getPropertyValue('--ds-color-grid-line').trim() || styles.getPropertyValue('--ds-color-border').trim()
      const accent = styles.getPropertyValue('--ds-color-accent').trim()
      return { line: line || 'rgba(255,255,255,0.08)', accent: hexToRgb(accent) }
    }

    function accentRgba(alpha) {
      const { r, g, b } = colors.accent
      return `rgba(${r}, ${g}, ${b}, ${alpha})`
    }

    function strokeGrid(style) {
      const cols = Math.ceil(width / SPACING) + 2
      const rows = Math.ceil(height / SPACING) + 2
      ctx.strokeStyle = style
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

    function render() {
      ctx.clearRect(0, 0, width, height)
      strokeGrid(colors.line)

      // Lit cells from the cursor trail and click ripples.
      for (const [key, { intensity }] of cells) {
        const [col, row] = key.split(',').map(Number)
        const x = col * SPACING
        const y = row * SPACING
        ctx.fillStyle = accentRgba(intensity * 0.14)
        ctx.fillRect(x, y, SPACING, SPACING)
        ctx.strokeStyle = accentRgba(intensity * 0.55)
        ctx.strokeRect(x, y, SPACING, SPACING)
      }

      // Soft accent glow on the lines around the cursor.
      if (pointer && spotlight > 0.01) {
        const glow = ctx.createRadialGradient(pointer.x, pointer.y, 0, pointer.x, pointer.y, SPOTLIGHT_RADIUS)
        glow.addColorStop(0, accentRgba(0.6 * spotlight))
        glow.addColorStop(1, accentRgba(0))
        strokeGrid(glow)
      }
    }

    function lightCell(col, row, intensity, decay) {
      const key = `${col},${row}`
      const current = cells.get(key)
      if (!current || current.intensity < intensity) cells.set(key, { intensity, decay })
    }

    function tick(now) {
      frame = 0

      for (const [key, cell] of cells) {
        cell.intensity *= cell.decay
        if (cell.intensity < 0.02) cells.delete(key)
      }

      for (let i = ripples.length - 1; i >= 0; i -= 1) {
        const ripple = ripples[i]
        const radius = ((now - ripple.start) / 1000) * RIPPLE_SPEED
        if (radius > RIPPLE_MAX_RADIUS) {
          ripples.splice(i, 1)
          continue
        }
        const strength = 1 - radius / RIPPLE_MAX_RADIUS
        const minCol = Math.floor((ripple.x - radius - SPACING) / SPACING)
        const maxCol = Math.floor((ripple.x + radius + SPACING) / SPACING)
        const minRow = Math.floor((ripple.y - radius - SPACING) / SPACING)
        const maxRow = Math.floor((ripple.y + radius + SPACING) / SPACING)
        for (let col = minCol; col <= maxCol; col += 1) {
          for (let row = minRow; row <= maxRow; row += 1) {
            const cx = col * SPACING + SPACING / 2
            const cy = row * SPACING + SPACING / 2
            const distance = Math.hypot(cx - ripple.x, cy - ripple.y)
            if (Math.abs(distance - radius) < SPACING / 2) lightCell(col, row, 0.9 * strength, RIPPLE_DECAY)
          }
        }
      }

      const target = pointer ? 1 : 0
      spotlight += (target - spotlight) * 0.18
      if (Math.abs(target - spotlight) < 0.01) spotlight = target

      render()

      if (cells.size || ripples.length || spotlight !== target) frame = requestAnimationFrame(tick)
    }

    function kick() {
      if (!frame) frame = requestAnimationFrame(tick)
    }

    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      render()
    }

    function handlePointerMove(event) {
      if (event.pointerType !== 'mouse') return
      pointer = { x: event.clientX, y: event.clientY }
      if (!reducedMotion.matches) {
        lightCell(Math.floor(pointer.x / SPACING), Math.floor(pointer.y / SPACING), 1, TRAIL_DECAY)
      }
      kick()
    }

    function handlePointerDown(event) {
      if (event.pointerType !== 'mouse' || reducedMotion.matches) return
      ripples.push({ x: event.clientX, y: event.clientY, start: performance.now() })
      kick()
    }

    function handlePointerOut(event) {
      // relatedTarget is null when the pointer leaves the window entirely.
      if (event.relatedTarget) return
      pointer = null
      kick()
    }

    function handleThemeChange() {
      colors = readColors()
      render()
    }

    resize()
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerdown', handlePointerDown, { passive: true })
    document.addEventListener('pointerout', handlePointerOut)

    const observer = new MutationObserver(handleThemeChange)
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('pointerout', handlePointerOut)
      observer.disconnect()
    }
  }, [])

  return <canvas ref={canvasRef} className="grid-background" aria-hidden="true" />
}

export default GridBackground
