import { Section, Container, SectionHeading, Grid, GridItem, Card } from '../../design-system'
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

function BehindTheScreens() {
  return (
    <Section spacing="sm" className="behind-the-screens">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How I think"
            heading="A Few Things Behind the Screens"
            description="A handful of beliefs I keep coming back to, whatever the project."
          />
        </Reveal>

        <Grid columns={6} gap="md" className="behind-the-screens__grid">
          {ITEMS.map((item, index) => (
            <GridItem span={2} key={item.title}>
              <Reveal as="div" delay={index * 60} className="behind-the-screens__reveal">
                <Card padding="md" className="behind-the-screens__item">
                  <span className="behind-the-screens__index ds-text-label" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="ds-text-h4 behind-the-screens__title">{item.title}</h3>
                  <p className="ds-text-body-small behind-the-screens__body">{item.body}</p>
                </Card>
              </Reveal>
            </GridItem>
          ))}
        </Grid>
      </Container>
    </Section>
  )
}

export default BehindTheScreens
