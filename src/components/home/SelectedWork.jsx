import { Section, Container, SectionHeading } from '../../design-system'
import ProjectListItem from '../work/ProjectListItem.jsx'
import { projects } from '../../projects/projectData.js'
import './SelectedWork.css'

function SelectedWork() {
  return (
    <Section spacing="md" className="home-selected-work">
      <Container size="wide">
        <SectionHeading
          eyebrow="Selected Work"
          heading="A few projects I've worked on"
          className="home-selected-work__heading"
        />
        <div className="home-selected-work__list">
          {projects.map((project) => (
            <ProjectListItem key={project.id} {...project} />
          ))}
        </div>
      </Container>
    </Section>
  )
}

export default SelectedWork
