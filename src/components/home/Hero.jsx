import { Section, Container, Grid, GridItem, Badge, ImageFrame } from '../../design-system'
import { heroContent } from './heroContent.js'
import './Hero.css'

function Hero() {
  const { roleLabel, greeting, headline, description, photo } = heroContent

  return (
    <Section spacing="lg" className="home-hero">
      <Container size="wide">
        <div className="home-hero__card">
          <Grid columns={12} gap="lg" className="home-hero__grid">
            <GridItem span={7} className="home-hero__content">
              <Badge variant="outline">{roleLabel}</Badge>
              <p className="ds-text-h4 home-hero__greeting">{greeting}</p>
              <h1 className="ds-text-display home-hero__headline">{headline}</h1>
              <p className="ds-text-body-large home-hero__description">{description}</p>
            </GridItem>
            <GridItem span={5} className="home-hero__visual">
              {/* Photo placeholder until a real portrait exists — see heroContent.js */}
              <ImageFrame ratio="4:5" radius="xl" src={photo.src} alt={photo.alt} caption={!photo.src ? 'Personal photo — coming soon' : undefined} />
            </GridItem>
          </Grid>
        </div>
      </Container>
    </Section>
  )
}

export default Hero
