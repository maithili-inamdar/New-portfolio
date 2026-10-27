import { Badge, Container } from '../design-system'
import BehindTheScreens from '../components/about/BehindTheScreens.jsx'
import PersonalGallery from '../components/home/PersonalGallery.jsx'
import './About.css'

function About() {
  return (
    <main className="page page-about">
      <Container>
        <div className="page-about__greeting">
          <Badge variant="outline">Hey, Glad you are here...</Badge>
        </div>
      </Container>
      <BehindTheScreens />
      <PersonalGallery />
      {/* TODO: rest of about content */}
    </main>
  )
}

export default About
