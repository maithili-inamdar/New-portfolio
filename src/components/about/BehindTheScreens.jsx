import { useEffect, useRef, useState } from 'react'
import { Section, Container, SectionHeading, Grid, GridItem, Card } from '../../design-system'
import Reveal from '../Reveal.jsx'
import { WhyStage, FixStage, FlowStage, IdeasStage, CraftStage, CareerStage } from './QuirkStages.jsx'
import './BehindTheScreens.css'

const ITEMS = [
  {
    label: 'Design habit',
    Stage: WhyStage,
    title: 'I ask “why?” a lot.',
    body: 'Not because I’m difficult. I just like knowing what problem we’re actually solving before opening Figma.',
  },
  {
    label: 'Design pet peeve',
    Stage: FixStage,
    title: 'I notice weird little things.',
    body: 'Misaligned icons. Unexpected spacing. A button that makes you think twice.',
    kicker: 'And yes, I will probably fix it.',
  },
  {
    label: 'Weirdly enjoy',
    Stage: FlowStage,
    title: 'I like complicated products.',
    body: 'Dashboards. Workflows. Permissions. Tables with way too many columns.',
    kicker: 'Somehow, that’s the fun part.',
  },
  {
    label: 'Process quirk',
    Stage: IdeasStage,
    title: 'I’m a “let me try it” person.',
    body: 'I’ll explore three directions before deciding one is the right one. Sometimes the first idea works.',
    kicker: 'Usually, it doesn’t.',
  },
  {
    label: 'Core belief',
    Stage: CraftStage,
    title: 'I care about the pixels.',
    titleAside: 'But I care about the reason behind them more.',
    body: 'A polished interface is great.',
    kicker: 'A polished interface that solves the right problem is better.',
  },
  {
    label: 'Career plot twist',
    Stage: CareerStage,
    title: 'Plot twist: I wasn’t always a designer.',
    body: 'I started in engineering. Then somewhere along the way, I realised I was much more interested in designing the thing than building the thing.',
  },
]

// Touch screens have no hover, so there the stages play on scroll.
const canHover =
  typeof window === 'undefined' || window.matchMedia('(hover: hover) and (pointer: fine)').matches

/**
 * One card. Its stage plays while the card is "on": on mouse hover or
 * keyboard focus, or - on touch screens - while the card is scrolled
 * into the middle band of the viewport. A tap replays it.
 */
function QuirkCard({ item }) {
  const [on, setOn] = useState(false)
  const wrapRef = useRef(null)
  const { Stage } = item

  useEffect(() => {
    if (canHover || typeof IntersectionObserver === 'undefined') return undefined
    const node = wrapRef.current
    if (!node) return undefined

    const observer = new IntersectionObserver(([entry]) => setOn(entry.isIntersecting), {
      rootMargin: '-38% 0px -38% 0px',
    })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  function replay() {
    setOn(false)
    requestAnimationFrame(() => requestAnimationFrame(() => setOn(true)))
  }

  return (
    <div ref={wrapRef} className="behind-the-screens__card-wrap">
      <Card
        padding="md"
        interactive
        role="button"
        tabIndex={0}
        aria-pressed={on}
        className={`behind-the-screens__item ${on ? 'is-on' : ''}`}
        onPointerEnter={(event) => event.pointerType === 'mouse' && setOn(true)}
        onPointerLeave={(event) => event.pointerType === 'mouse' && setOn(false)}
        onPointerUp={(event) => event.pointerType !== 'mouse' && replay()}
        onFocus={(event) => event.currentTarget.matches(':focus-visible') && setOn(true)}
        onBlur={() => canHover && setOn(false)}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault()
            setOn((value) => !value)
          }
        }}
      >
        <Stage />
        <span className="behind-the-screens__label">
          <span aria-hidden="true">[</span> {item.label} <span aria-hidden="true">]</span>
        </span>
        <h3 className="ds-text-h4 behind-the-screens__title">
          {item.title}
          {item.titleAside && <span className="behind-the-screens__title-aside"> {item.titleAside}</span>}
        </h3>
        <p className="ds-text-body-small behind-the-screens__body">{item.body}</p>
        {item.kicker && <p className="ds-text-body-small behind-the-screens__kicker">{item.kicker}</p>}
      </Card>
    </div>
  )
}

function BehindTheScreens() {
  return (
    <Section spacing="sm" className="behind-the-screens">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How I think"
            heading="Things you’ll probably notice about me"
            description="A few habits, opinions, and slightly obsessive design tendencies."
          />
          <p className="behind-the-screens__hint ds-text-caption">
            <span className="behind-the-screens__hint-hand" aria-hidden="true">
              👆
            </span>
            {canHover
              ? 'Psst — every card does something. Hover or tab through.'
              : 'Psst — every card does something. Scroll slowly.'}
          </p>
        </Reveal>

        <Grid columns={6} gap="md" className="behind-the-screens__grid">
          {ITEMS.map((item, index) => (
            <GridItem span={2} key={item.label}>
              <Reveal as="div" delay={index * 60} className="behind-the-screens__reveal">
                <QuirkCard item={item} />
              </Reveal>
            </GridItem>
          ))}
        </Grid>

        <Reveal delay={120}>
          <div className="behind-the-screens__joy">
            <svg className="behind-the-screens__bulb" viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
              <g className="behind-the-screens__bulb-rays">
                <path d="M12 1.5v1.8M4.2 4.7l1.3 1.3M19.8 4.7l-1.3 1.3M1.8 11.5h1.8M20.4 11.5h1.8" />
              </g>
              <path
                className="behind-the-screens__bulb-glass"
                d="M12 5.5a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2v.7h5.2v-.7c0-.8.4-1.5 1-2A6 6 0 0 0 12 5.5z"
              />
              <path className="behind-the-screens__bulb-base" d="M9.6 21h4.8" />
            </svg>
            <span className="behind-the-screens__label">
              <span aria-hidden="true">[</span> Small joy <span aria-hidden="true">]</span>
            </span>
            <p className="ds-text-body behind-the-screens__joy-text">
              When a flow finally clicks and someone says{' '}
              <q className="behind-the-screens__joy-quote">Ohhh. Got it.</q>
            </p>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}

export default BehindTheScreens
