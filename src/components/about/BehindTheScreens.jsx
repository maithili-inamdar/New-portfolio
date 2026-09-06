import { useState } from 'react'
import { Section, Container, SectionHeading } from '../../design-system'
import Reveal from '../Reveal.jsx'
import './BehindTheScreens.css'

const ITEMS = [
  {
    title: 'I like asking why.',
    body: 'Before figuring out how something should work, I want to know why it needs to work that way.',
  },
  {
    title: 'Less friction, more “oh, I get it.”',
    body: 'That moment when something finally makes sense is usually what I’m designing for.',
  },
  {
    title: 'People first, pixels second.',
    body: 'The interface is important. Understanding the person using it is more important.',
  },
  {
    title: 'There’s always one more detail.',
    body: 'The tiny things are rarely just tiny things.',
  },
  {
    title: 'Good enough is rarely the end.',
    body: 'I like exploring, questioning, and polishing until the solution feels right.',
  },
  {
    title: 'Curiosity is part of the job.',
    body: 'It’s probably also why I ended up switching from engineering to design in the first place.',
  },
]

const HALF = Math.ceil(ITEMS.length / 2)
const COLUMNS = [ITEMS.slice(0, HALF), ITEMS.slice(HALF)]

function BehindTheScreens() {
  const [openIndex, setOpenIndex] = useState(0)

  function toggle(index) {
    setOpenIndex((current) => (current === index ? -1 : index))
  }

  return (
    <Section spacing="lg" background="surface" className="behind-the-screens">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How I think"
            heading="A Few Things Behind the Screens"
            description="A handful of beliefs I keep coming back to, whatever the project."
          />
        </Reveal>

        <div className="behind-the-screens__columns">
          {COLUMNS.map((column, columnIndex) => (
            <ul className="behind-the-screens__list" role="list" key={columnIndex}>
              {column.map((item, itemIndex) => {
                const index = columnIndex * HALF + itemIndex
                const isOpen = openIndex === index
                const panelId = `behind-the-screens-panel-${index}`
                const buttonId = `behind-the-screens-trigger-${index}`

                return (
                  <Reveal
                    as="li"
                    key={item.title}
                    delay={index * 60}
                    className="behind-the-screens__item"
                  >
                    <button
                      type="button"
                      id={buttonId}
                      className="behind-the-screens__trigger"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => toggle(index)}
                    >
                      <span className="behind-the-screens__index ds-text-label">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="behind-the-screens__title ds-text-h3">{item.title}</span>
                      <span className="behind-the-screens__icon" aria-hidden="true">
                        <span />
                        <span />
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      className="behind-the-screens__panel"
                      style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                    >
                      <p className="behind-the-screens__body ds-text-body-large">{item.body}</p>
                    </div>
                  </Reveal>
                )
              })}
            </ul>
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default BehindTheScreens
