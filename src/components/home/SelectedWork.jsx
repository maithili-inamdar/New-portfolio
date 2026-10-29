import { useEffect, useRef, useState } from 'react'
import { Section, Container, SectionHeading, Button } from '../../design-system'
import ProjectShowcase from './ProjectShowcase.jsx'
import Reveal from '../Reveal.jsx'
import { selectedWorkIntro, projects } from './workContent.js'
import './SelectedWork.css'

// How many projects show before "Show more" reveals the rest.
const VISIBLE_COUNT = 3

// How quickly each card's glow eases toward its target each frame.
const EASE = 0.15
// Distance (px) beyond a card's edge at which the shared cursor glow
// has fully faded out - lets nearby cards light up together instead
// of only the one directly under the pointer.
const PROXIMITY_RADIUS = 240
const MAX_GLOW_OPACITY = 0.6

function SelectedWork() {
  const [expanded, setExpanded] = useState(false)
  const visibleProjects = expanded ? projects : projects.slice(0, VISIBLE_COUNT)
  const hasMore = projects.length > VISIBLE_COUNT

  const cardNodes = useRef([])
  const cardState = useRef([])
  const pointer = useRef({ x: 0, y: 0, active: false })
  const rafId = useRef(null)

  useEffect(
    () => () => {
      if (rafId.current) cancelAnimationFrame(rafId.current)
    },
    []
  )

  function ensureState(index) {
    if (!cardState.current[index]) {
      cardState.current[index] = { current: { x: 0, y: 0, o: 0 }, target: { x: 0, y: 0, o: 0 } }
    }
    return cardState.current[index]
  }

  function updateTargets() {
    cardNodes.current.forEach((card, index) => {
      if (!card) return
      const state = ensureState(index)
      const rect = card.getBoundingClientRect()

      if (!pointer.current.active) {
        state.target.o = 0
        return
      }

      const dx = Math.max(rect.left - pointer.current.x, 0, pointer.current.x - rect.right)
      const dy = Math.max(rect.top - pointer.current.y, 0, pointer.current.y - rect.bottom)
      const distance = Math.hypot(dx, dy)

      state.target = {
        x: pointer.current.x - rect.left,
        y: pointer.current.y - rect.top,
        o: Math.max(0, 1 - distance / PROXIMITY_RADIUS) * MAX_GLOW_OPACITY,
      }
    })
  }

  function tick() {
    let stillAnimating = false

    cardNodes.current.forEach((card, index) => {
      if (!card) return
      const state = ensureState(index)
      state.current.x += (state.target.x - state.current.x) * EASE
      state.current.y += (state.target.y - state.current.y) * EASE
      state.current.o += (state.target.o - state.current.o) * EASE

      card.style.setProperty('--spot-x', `${state.current.x}px`)
      card.style.setProperty('--spot-y', `${state.current.y}px`)
      card.style.setProperty('--spot-opacity', state.current.o.toFixed(3))

      if (
        Math.abs(state.target.x - state.current.x) > 0.5 ||
        Math.abs(state.target.y - state.current.y) > 0.5 ||
        Math.abs(state.target.o - state.current.o) > 0.001
      ) {
        stillAnimating = true
      }
    })

    rafId.current = stillAnimating ? requestAnimationFrame(tick) : null
  }

  function startLoop() {
    if (!rafId.current) rafId.current = requestAnimationFrame(tick)
  }

  function handlePointerMove(event) {
    pointer.current = { x: event.clientX, y: event.clientY, active: true }
    updateTargets()
    startLoop()
  }

  function handlePointerLeave() {
    pointer.current.active = false
    updateTargets()
    startLoop()
  }

  // Collapsing removes cards from the page, so bring the section back into
  // view instead of leaving the reader stranded further down.
  function toggleExpanded() {
    if (expanded) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      document
        .getElementById('work')
        ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' })
    }
    setExpanded(!expanded)
  }

  return (
    <Section spacing="sm" id="work" className="home-selected-work">
      <Container size="wide">
        <SectionHeading
          align="center"
          eyebrow={selectedWorkIntro.eyebrow}
          heading={selectedWorkIntro.heading}
          description={selectedWorkIntro.description}
          className="home-selected-work__heading"
        />
        <div
          className="home-selected-work__list"
          onMouseMove={handlePointerMove}
          onMouseLeave={handlePointerLeave}
        >
          {visibleProjects.map((project, index) => (
            <Reveal key={project.id} delay={index * 80}>
              <ProjectShowcase {...project} cardRef={(node) => (cardNodes.current[index] = node)} />
            </Reveal>
          ))}
        </div>
        {hasMore && (
          <div className="home-selected-work__more">
            <Button variant="secondary" onClick={toggleExpanded} aria-expanded={expanded}>
              {expanded ? 'Show less' : 'Show more'}
            </Button>
          </div>
        )}
      </Container>
    </Section>
  )
}

export default SelectedWork
