import { useState } from 'react'
import { Section, Container, SectionHeading, Button } from '../../design-system'
import ProjectShowcase from './ProjectShowcase.jsx'
import { selectedWorkIntro, projects } from './workContent.js'
import './SelectedWork.css'

// How many projects show before "Show more" reveals the rest.
const VISIBLE_COUNT = 2

function SelectedWork() {
  const [expanded, setExpanded] = useState(false)
  const visibleProjects = expanded ? projects : projects.slice(0, VISIBLE_COUNT)
  const hasMore = projects.length > VISIBLE_COUNT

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
          {visibleProjects.map((project) => (
            <ProjectShowcase key={project.id} {...project} />
          ))}
        </div>
        {hasMore && !expanded && (
          <div className="home-selected-work__more">
            <Button variant="secondary" onClick={() => setExpanded(true)}>
              Show more
            </Button>
          </div>
        )}
      </Container>
    </Section>
  )
}

export default SelectedWork
