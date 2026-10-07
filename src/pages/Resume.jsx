import { Section, Container, Badge, Divider, TextLink } from '../design-system'
import Reveal from '../components/Reveal.jsx'
import './Resume.css'

const CONTACT_ITEMS = ['+91 93226 52295', 'maithili.inamdar00@gmail.com', 'Pune, Maharashtra']

const LINKS = [
  { label: 'linkedin.com/in/maithiliinamdar', href: 'https://www.linkedin.com/in/maithiliinamdar/' },
  { label: 'behance.net/maithiliinamdar', href: 'https://www.behance.net/maithiliinamdar' },
]

const SUMMARY = [
  'UX/UI Designer with 2+ years of experience designing complex enterprise SaaS products across healthcare, field service management, HRMS, POS, golf management, and AI. Experienced in 0 to 1 product design, multi-role workflows, and scalable product experiences, with a strong focus on balancing user needs, business requirements, and implementation feasibility.',
  'Currently serving notice period; available to join by 2 Nov, 2026.',
]

const EXPERIENCE_POINTS = [
  'Designed end-to-end product experiences - information architecture, workflows, multiple role-based portals for enterprise SaaS applications across healthcare, field service management, golf management, HR systems, AI-powered products and POS.',
  'Designed a Behavioral Health EHR from scratch, translating business requirements and discovery inputs into structured information architecture, user flows, task flows, wireframes, prototypes, and high-fidelity interfaces.',
  'Built an FSM SaaS platform and mobile application from scratch, streamlining task-management workflows and reducing manual processes by 40%.',
  'Translated requirements gathered through stakeholder interviews, discovery calls, and requirement-gathering sessions, collaborating with Business Analysts to define actionable UX solutions.',
  'Mapped user and task flows, defined interaction patterns, and prototyped product experiences from early concepts through high-fidelity UI design.',
  'Conducted competitor research and validated design solutions through iterative feedback from cross functional teams.',
  'Established reusable component libraries and standardized design patterns to improve consistency and scalability across product interfaces.',
  'Optimized stakeholder alignment through interactive prototypes and micro-interactions, contributing to a 25% reduction in design review cycles.',
  'Collaborated within Agile/Scrum teams throughout discovery, design, implementation, and design QA, balancing user needs, business requirements, and technical feasibility.',
  'Applied responsive design and WCAG accessibility principles across web and application interfaces.',
]

const EDUCATION = {
  degree: 'B Tech, Civil Engineering',
  school: 'RIT, Islampur, Sangli',
  timeline: 'June 2019 - March 2023',
}

const CERTIFICATIONS = [
  { title: 'Graphics + UI/UX Design', issuer: 'Creative Concept, Kothrud', timeline: 'Sep 2023 - Apr 2024' },
]

const AWARDS = [
  { title: 'Star Performer of the Year 2025', issuer: 'Thinkitive Technologies' },
]

const DESIGN_SKILLS = [
  'UX Design', 'UI Design', 'Wireframing', 'Prototyping', 'Product Design',
  'Auto Layout', 'Brainstorming', 'User Research', 'Accessibility (WCAG)',
  'Task Flows', 'User Flows', 'Card Sorting', 'Design Systems', 'Component Libraries',
  'Heuristic Evaluation', 'Microinteractions', 'Responsive Design', 'Information Architecture',
  'User-Centered Design', 'Heatmaps', 'High-Fidelity UI Design', 'Design Handoff', 'Agile/Scrum',
]

const TOOLS = [
  'Figma', 'FigJam', 'Miro', 'Claude', 'Lovable', 'Bolt', 'Figma Make', 'Jira',
  'Framer', 'XD', 'Illustrator',
]

const HOBBIES = ['Painting', 'Photography', 'Sketching']

function Resume() {
  return (
    <main className="page page-resume">
      <Section spacing="lg">
        <Container size="wide">
          <Reveal>
            <div className="resume-sheet">
              <div className="resume-sheet__header">
                <div className="resume-sheet__identity">
                  <h1 className="ds-text-h1 resume-sheet__name">Maithili Inamdar</h1>
                  <p className="ds-text-h4 resume-sheet__role">UX/UI Designer</p>
                </div>
                <div className="resume-sheet__contact">
                  {CONTACT_ITEMS.map((item) => (
                    <p key={item} className="ds-text-body-small">
                      {item}
                    </p>
                  ))}
                </div>
              </div>

              <div className="resume-sheet__links">
                {LINKS.map((link) => (
                  <TextLink key={link.href} href={link.href} external>
                    {link.label}
                  </TextLink>
                ))}
              </div>

              <Divider className="resume-sheet__divider" />

              <div className="resume-sheet__body">
                <div className="resume-sheet__main">
                  <section className="resume-sheet__section">
                    <h2 className="ds-text-label resume-sheet__label">Summary</h2>
                    {SUMMARY.map((paragraph) => (
                      <p key={paragraph} className="ds-text-body resume-sheet__paragraph">
                        {paragraph}
                      </p>
                    ))}
                  </section>

                  <section className="resume-sheet__section">
                    <h2 className="ds-text-label resume-sheet__label">Work Experience</h2>

                    <div className="resume-sheet__role-head">
                      <div>
                        <h3 className="ds-text-body resume-sheet__company">
                          Thinkitive Technologies <span className="resume-sheet__location">| Pune, Maharashtra</span>
                        </h3>
                        <p className="ds-text-h4 resume-sheet__title">UI/UX Designer</p>
                      </div>
                      <span className="ds-text-body-small resume-sheet__timeline">
                        Aug 2024 - Oct 2026 (Serving Notice Period)
                      </span>
                    </div>

                    <ul className="resume-sheet__list ds-text-body-small">
                      {EXPERIENCE_POINTS.map((point) => (
                        <li key={point}>{point}</li>
                      ))}
                    </ul>
                  </section>
                </div>

                <div className="resume-sheet__sidebar">
                  <section className="resume-sheet__section">
                    <h2 className="ds-text-label resume-sheet__label">Education</h2>
                    <p className="ds-text-body resume-sheet__strong">{EDUCATION.degree}</p>
                    <p className="ds-text-body-small resume-sheet__muted">{EDUCATION.school}</p>
                    <p className="ds-text-body-small resume-sheet__muted">{EDUCATION.timeline}</p>
                  </section>

                  <section className="resume-sheet__section">
                    <h2 className="ds-text-label resume-sheet__label">Certifications</h2>
                    <div className="resume-sheet__cert-list">
                      {CERTIFICATIONS.map((cert) => (
                        <div key={cert.title}>
                          <p className="ds-text-body resume-sheet__strong">{cert.title}</p>
                          <p className="ds-text-body-small resume-sheet__muted">{cert.issuer}</p>
                          <p className="ds-text-body-small resume-sheet__muted">{cert.timeline}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="resume-sheet__section">
                    <h2 className="ds-text-label resume-sheet__label">Awards</h2>
                    <div className="resume-sheet__cert-list">
                      {AWARDS.map((award) => (
                        <div key={award.title}>
                          <p className="ds-text-body resume-sheet__strong">{award.title}</p>
                          <p className="ds-text-body-small resume-sheet__muted">{award.issuer}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="resume-sheet__section">
                    <h2 className="ds-text-label resume-sheet__label">Design Skills</h2>
                    <div className="resume-sheet__badges">
                      {DESIGN_SKILLS.map((skill) => (
                        <Badge key={skill} variant="default">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </section>

                  <section className="resume-sheet__section">
                    <h2 className="ds-text-label resume-sheet__label">Tools</h2>
                    <div className="resume-sheet__badges">
                      {TOOLS.map((tool) => (
                        <Badge key={tool} variant="default">
                          {tool}
                        </Badge>
                      ))}
                    </div>
                  </section>

                  <section className="resume-sheet__section">
                    <h2 className="ds-text-label resume-sheet__label">Hobbies</h2>
                    <div className="resume-sheet__badges">
                      {HOBBIES.map((hobby) => (
                        <Badge key={hobby} variant="default">
                          {hobby}
                        </Badge>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </main>
  )
}

export default Resume
