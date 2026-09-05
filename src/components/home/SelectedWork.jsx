import { Section, Container, SectionHeading } from '../../design-system'
import ProjectShowcase from './ProjectShowcase.jsx'
import { selectedWorkIntro, projects } from './workContent.js'
import './SelectedWork.css'

function SelectedWork() {
  return (
    <Section spacing="md" className="home-selected-work">
      <Container size="wide">
        <SectionHeading
          eyebrow={selectedWorkIntro.eyebrow}
          heading={selectedWorkIntro.heading}
          description={selectedWorkIntro.description}
          className="home-selected-work__heading"
        />
        <div className="home-selected-work__list">
          {projects.map((project) => (
            <ProjectShowcase key={project.id} {...project} />
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default SelectedWork
