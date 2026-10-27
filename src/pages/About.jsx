import { Container } from '../design-system'
import BehindTheScreens from '../components/about/BehindTheScreens.jsx'
import PersonalGallery from '../components/home/PersonalGallery.jsx'
import './About.css'

function About() {
  return (
    <main className="page page-about">
      <Container>
        <div className="page-about__greeting">
          <p className="page-about__hello">
            <span className="page-about__wave" aria-hidden="true">👋</span>
            <span>Hey, glad you are here!</span>
          </p>
        </div>
      </Container>
      <BehindTheScreens />
      <PersonalGallery />
      {/* TODO: rest of about content */}
    </main>
  )
}

export default About
