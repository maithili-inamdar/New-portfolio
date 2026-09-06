import { Container, Section, Grid, GridItem, ImageFrame } from '../../design-system'
import Reveal from '../Reveal.jsx'
import './Recognition.css'

function StarIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 2.5l2.7 6.5 7 .6-5.3 4.6 1.6 6.9L12 17.3 5.9 21.1l1.6-6.9L2.3 9.6l7-.6L12 2.5Z" />
    </svg>
  )
}

function Recognition() {
  return (
    <Section spacing="lg" className="recognition">
      <Container>
        <Reveal>
          <div className="recognition__card">
            <Grid columns={12} gap="lg" className="recognition__grid">
              <GridItem span={4}>
                <ImageFrame
                  ratio="4:5"
                  radius="lg"
                  fit="cover"
                  src="/images/gallery/Award.jpeg"
                  alt="Star Performer of the Year award"
                  className="recognition__image"
                />
              </GridItem>
              <GridItem span={8}>
                <div className="recognition__content">
                  <span className="ds-text-label recognition__eyebrow">Recognition</span>
                  <h2 className="ds-text-h2 recognition__title">
                    <StarIcon />
                    Star Performer of the Year
                  </h2>
                  <p className="ds-text-body-small recognition__meta">2025 &middot; Thinkitive Technologies</p>
                  <p className="ds-text-body-large recognition__description">
                    A pretty special one — being recognised for the work I put in and the products I got to be
                    part of.
                  </p>
                </div>
              </GridItem>
            </Grid>
          </div>
        </Reveal>
      </Container>
    </Section>
  )
}

export default Recognition
