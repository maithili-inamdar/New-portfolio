import { useEffect, useRef } from 'react'

const BIRD_COUNT = 4
const LERP = 0.28
const WING_SPEED = 0.012

/**
 * A tiny flock that trails the cursor while it hovers the hero card.
 * Each bird eases toward the one ahead of it (the leader eases toward the
 * pointer), so the flock reads as following rather than snapping to it.
 */
function HeroBirds({ containerRef }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const container = containerRef.current
    const canvas = canvasRef.current
    if (!container || !canvas) return undefined

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) return undefined

    const ctx = canvas.getContext('2d')
    const birds = Array.from({ length: BIRD_COUNT }, () => ({ x: 0, y: 0, angle: 0 }))
    const pointer = { x: 0, y: 0 }
    let active = false
    let animationFrame
    let width = 0
    let height = 0
    let wingPhase = 0

    function resize() {
      const rect = container.getBoundingClientRect()
      width = rect.width
      height = rect.height
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    function handlePointerMove(event) {
      const rect = container.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
    }

    function handlePointerEnter(event) {
      const rect = container.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      for (const bird of birds) {
        bird.x = pointer.x
        bird.y = pointer.y
      }
      active = true
    }

    function handlePointerLeave() {
      active = false
      ctx.clearRect(0, 0, width, height)
    }

    function drawBird(x, y, angle, flap, color) {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(angle)
      ctx.strokeStyle = color
      ctx.lineWidth = 1.5
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(-6, flap)
      ctx.quadraticCurveTo(-2, -flap, 0, 0)
      ctx.quadraticCurveTo(2, -flap, 6, flap)
      ctx.stroke()
      ctx.restore()
    }

    function step() {
      animationFrame = requestAnimationFrame(step)
      if (!active) return

      wingPhase += WING_SPEED * 16
      let leaderX = pointer.x
      let leaderY = pointer.y

      ctx.clearRect(0, 0, width, height)
      const color = getComputedStyle(document.documentElement).getPropertyValue('--ds-color-text-primary').trim() || '#fff'

      birds.forEach((bird, index) => {
        const prevX = bird.x
        const prevY = bird.y
        bird.x += (leaderX - bird.x) * LERP
        bird.y += (leaderY - bird.y) * LERP

        const dx = bird.x - prevX
        const dy = bird.y - prevY
        if (dx !== 0 || dy !== 0) {
          bird.angle = Math.atan2(dy, dx) + Math.PI / 2
        }

        const flap = Math.sin(wingPhase + index * 0.8) * 3
        const scale = 1 - index * 0.14
        ctx.globalAlpha = 1 - index * 0.18
        ctx.save()
        ctx.translate(bird.x, bird.y)
        ctx.scale(scale, scale)
        drawBird(0, 0, bird.angle, flap, color)
        ctx.restore()

        leaderX = prevX
        leaderY = prevY
      })

      ctx.globalAlpha = 1
    }

    resize()
    window.addEventListener('resize', resize)
    container.addEventListener('pointermove', handlePointerMove)
    container.addEventListener('pointerenter', handlePointerEnter)
    container.addEventListener('pointerleave', handlePointerLeave)

    animationFrame = requestAnimationFrame(step)

    return () => {
      window.removeEventListener('resize', resize)
      container.removeEventListener('pointermove', handlePointerMove)
      container.removeEventListener('pointerenter', handlePointerEnter)
      container.removeEventListener('pointerleave', handlePointerLeave)
      if (animationFrame) cancelAnimationFrame(animationFrame)
    }
  }, [containerRef])

  return <canvas ref={canvasRef} className="hero-birds" aria-hidden="true" />
}

export default HeroBirds
