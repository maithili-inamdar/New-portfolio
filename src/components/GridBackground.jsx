import { useEffect, useRef } from 'react'
import './GridBackground.css'

const SPACING = 48
const INTERACTION_RADIUS = 170
const STIFFNESS = 0.08
const DAMPING = 0.82
const HIGHLIGHT_COLOR = [224, 166, 62] // warm amber, ties into the hero illustration's lighting

/**
 * Full-viewport decorative grid behind all page content. Reacts to
 * cursor movement (points near the pointer get pulled toward it and
 * spring back), with a warm highlight near the interaction point.
 * Falls back to a fully static grid under prefers-reduced-motion.
 */
function GridBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let width = 0
    let height = 0
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let points = []
    let cols = 0
    let rows = 0
    const mouse = { x: -9999, y: -9999, active: false }
    let animationFrame

    function buildGrid() {
      cols = Math.ceil(width / SPACING) + 2
      rows = Math.ceil(height / SPACING) + 2
      points = []
      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const ox = col * SPACING
          const oy = row * SPACING
          points.push({ ox, oy, x: ox, y: oy, vx: 0, vy: 0 })
        }
      }
    }

    function resize() {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      buildGrid()
    }

    function handlePointerMove(event) {
      mouse.x = event.clientX
      mouse.y = event.clientY
      mouse.active = true
    }

    function handlePointerLeave() {
      mouse.active = false
    }

    function baseLineColor() {
      const value = getComputedStyle(document.documentElement).getPropertyValue('--ds-color-border').trim()
      return value || 'rgba(255,255,255,0.08)'
    }

    function drawStatic() {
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

    function step() {
      for (const point of points) {
        let targetX = point.ox
        let targetY = point.oy

        if (mouse.active) {
          const dx = mouse.x - point.ox
          const dy = mouse.y - point.oy
          const dist = Math.sqrt(dx * dx + dy * dy)
          if (dist < INTERACTION_RADIUS) {
            const pull = 1 - dist / INTERACTION_RADIUS
            targetX = point.ox + dx * pull * 0.6
            targetY = point.oy + dy * pull * 0.6
          }
        }

        point.vx = (point.vx + (targetX - point.x) * STIFFNESS) * DAMPING
        point.vy = (point.vy + (targetY - point.y) * STIFFNESS) * DAMPING
        point.x += point.vx
        point.y += point.vy
      }

      ctx.clearRect(0, 0, width, height)
      const base = baseLineColor()
      const highlighted = []

      // Batch the (vast majority) unaffected grid into a single path —
      // only the handful of segments near the cursor get drawn
      // separately so they can have their own blended color.
      ctx.beginPath()
      ctx.strokeStyle = base
      ctx.lineWidth = 1

      for (let row = 0; row < rows; row += 1) {
        for (let col = 0; col < cols; col += 1) {
          const index = row * cols + col
          const point = points[index]

          const dxMouse = mouse.active ? mouse.x - point.ox : Infinity
          const dyMouse = mouse.active ? mouse.y - point.oy : Infinity
          const distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse)
          const proximity = distMouse < INTERACTION_RADIUS ? 1 - distMouse / INTERACTION_RADIUS : 0

          if (col < cols - 1) {
            addSegment(point, points[index + 1], proximity, highlighted)
          }
          if (row < rows - 1) {
            addSegment(point, points[index + cols], proximity, highlighted)
          }
        }
      }

      ctx.stroke()

      for (const segment of highlighted) {
        ctx.beginPath()
        ctx.strokeStyle = blendColor(segment.proximity)
        ctx.lineWidth = segment.proximity > 0.4 ? 1.5 : 1
        ctx.moveTo(segment.a.x, segment.a.y)
        ctx.lineTo(segment.b.x, segment.b.y)
        ctx.stroke()
      }

      if (mouse.active) {
        ctx.beginPath()
        ctx.fillStyle = 'rgba(255,255,255,0.9)'
        ctx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2)
        ctx.fill()
      }

      animationFrame = requestAnimationFrame(step)
    }

    function addSegment(a, b, proximity, highlighted) {
      if (proximity > 0.05) {
        highlighted.push({ a, b, proximity })
      } else {
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
      }
    }

    function blendColor(amount) {
      const [r, g, b] = HIGHLIGHT_COLOR
      return `rgba(${r}, ${g}, ${b}, ${Math.min(amount, 1)})`
    }

    resize()
    window.addEventListener('resize', resize)

    if (reduceMotion) {
      drawStatic()
    } else {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      window.addEventListener('pointerleave', handlePointerLeave)
      animationFrame = requestAnimationFrame(step)
    }

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      if (animationFrame) cancelAnimationFrame(animationFrame)
    }
  }, [])

  return <canvas ref={canvasRef} className="grid-background" aria-hidden="true" />
}

export default GridBackground
