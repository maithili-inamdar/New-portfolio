import { Section, Container, Button, TextLink } from '../design-system'
import Reveal from '../components/Reveal.jsx'
import './Resume.css'

const RESUME_HREF = '/Resume/Maithili_Inamdar_UXUI_Designer_Resume.pdf'

const CONTACT_ITEMS = ['Pune, Maharashtra', '+91 9322652295', 'maithili.inamdar00@gmail.com']

const LINKS = [
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/maithiliinamdar/' },
  { label: 'Behance', href: 'https://www.behance.net/maithiliinamdar' },
]

const SUMMARY =
  'UX/UI Designer with 2+ years of experience designing complex enterprise SaaS products across healthcare, field service management, HRMS, POS, golf management, and AI. Experienced in 0 to 1 product design, multi-role workflows, and scalable product experiences, with a strong focus on balancing user needs, business requirements, and implementation feasibility. Availability: Serving notice period | Available to join within 15 days.'

const EXPERIENCE = {
  company: 'Thinkitive Technologies',
  location: 'Pune, Maharashtra',
  title: 'UI/UX Designer',
  timeline: 'Aug 2024 - Oct 2026',
  points: [
    'Design end-to-end product experiences, including information architecture, workflows, and multiple role-based portals for enterprise SaaS applications across healthcare, field service management, golf management, HR systems, AI-powered products, and POS.',
    'Designed a Behavioral Health EHR from scratch using Figma, translating business requirements and discovery inputs into structured information architecture, user flows, task flows, wireframes, prototypes, and high-fidelity interfaces.',
    'Built an FSM SaaS platform and mobile application from scratch for 500+ field technicians and 200 service agents, reducing time spent on manual task-logging, paper-based scheduling, dispatch coordination, tracking task completion, and customer complaint management by 40%.',
    'Translated requirements gathered through stakeholder interviews, discovery calls, and requirement-gathering sessions, collaborating with Business Analysts to define actionable UX solutions.',
    'Applied interaction design principles to map user and task flows, define interaction patterns, and prototype product experiences from early concepts through high-fidelity UI design.',
    'Conducted competitor research and validated design solutions through iterative feedback from cross-functional teams.',
    'Established reusable component libraries and a scalable design system, standardizing patterns to improve consistency and efficiency across enterprise product interfaces.',
    'Optimized stakeholder alignment through interactive prototypes and micro-interactions, contributing to a 25% reduction in design review cycles.',
    'Executed user-centered design methodologies within Agile/Scrum teams throughout discovery, design, implementation, and design QA, effectively balancing user needs, business requirements, and technical feasibility.',
    'Applied responsive design and WCAG accessibility principles across web and application interfaces.',
  ],
}

const SKILLS = [
  {
    label: 'Design Skills',
    items: [
      'UX Design', 'UI Design', 'Wireframing', 'Prototyping', 'Product Design', 'Auto Layout',
      'Brainstorming', 'User Research', 'Accessibility (WCAG)', 'Task Flows', 'User Flows',
      'Card Sorting', 'Design Systems', 'Component Libraries', 'Heuristic Evaluation',
      'Microinteractions', 'Responsive Design', 'Information Architecture', 'User-Centered Design',
      'Heatmaps', 'High-Fidelity UI Design', 'Design Handoff', 'Agile/Scrum',
    ],
  },
  {
    label: 'Tools',
    items: [
      'Figma', 'FigJam', 'Miro', 'Claude', 'Claude Design', 'Lovable', 'Bolt', 'Figma Make', 'Jira',
      'Framer', 'XD', 'Illustrator',
    ],
  },
]

const EDUCATION = [
  { title: 'B Tech, Civil Engineering', details: ['RIT, Islampur, Sangli', 'June 2019 - March 2023'] },
  { title: 'Graphics + UI/UX Design', details: ['Creative Concept, Kothrud', 'Sep 2023 - Apr 2024'] },
]

const AWARDS = [{ title: 'Received Star Performer of the year 2025', details: ['Thinkitive Technologies'] }]

const HOBBIES = ['Painting', 'Photography', 'Sketching']

function DownloadIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v12" />
      <path d="m7 10 5 5 5-5" />
      <path d="M5 21h14" />
    </svg>
  )
}

function ResumeSection({ title, children }) {
  return (
    <section className="resume-sheet__section">
      <h2 className="resume-sheet__heading">{title}</h2>
      {children}
    </section>
  )
}

function EntryLine({ entry }) {
  return (
    <p className="ds-text-body-small resume-sheet__line">
      <strong className="resume-sheet__strong">{entry.title}</strong>
      {entry.details.map((detail) => (
        <span key={detail} className="resume-sheet__muted"> | {detail}</span>
      ))}
    </p>
  )
}

function Resume() {
  return (
    <main className="page page-resume">
      <Section spacing="lg">
        <Container size="wide">
          <Reveal>
            <div className="resume-sheet">
              <header className="resume-sheet__header">
                <div className="resume-sheet__identity">
                  <h1 className="ds-text-h2 resume-sheet__name">
                    Maithili Inamdar <span className="resume-sheet__role">| UX/UI Designer</span>
                  </h1>
                  <p className="ds-text-body-small resume-sheet__contact">
                    {CONTACT_ITEMS.join(' | ')}
                  </p>
                  <p className="ds-text-body-small resume-sheet__contact">
                    {LINKS.map((link, index) => (
                      <span key={link.href}>
                        {index > 0 && ' | '}
                        {link.label}:{' '}
                        <TextLink href={link.href} external>
                          {link.href.replace('https://www.', '').replace(/\/$/, '')}
                        </TextLink>
                      </span>
                    ))}
                  </p>
                </div>

                <Button href={RESUME_HREF} download variant="primary" size="md" className="resume-sheet__download">
                  <DownloadIcon />
                  Download Resume
                </Button>
              </header>

              <ResumeSection title="Summary">
                <p className="ds-text-body-small resume-sheet__paragraph">{SUMMARY}</p>
              </ResumeSection>

              <ResumeSection title="Work Experience">
                <p className="ds-text-body-small resume-sheet__line">
                  <strong className="resume-sheet__strong">{EXPERIENCE.company}</strong>
                  <span className="resume-sheet__muted"> - {EXPERIENCE.location}</span>
                </p>
                <p className="ds-text-body-small resume-sheet__line">
                  <strong className="resume-sheet__strong resume-sheet__italic">{EXPERIENCE.title}</strong>
                  <span className="resume-sheet__muted"> {EXPERIENCE.timeline}</span>
                </p>
                <ul className="resume-sheet__list ds-text-body-small">
                  {EXPERIENCE.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </ResumeSection>

              <ResumeSection title="Skills">
                {SKILLS.map((group) => (
                  <p key={group.label} className="ds-text-body-small resume-sheet__line">
                    <strong className="resume-sheet__strong resume-sheet__italic">{group.label}</strong>
                    <span className="resume-sheet__muted">: {group.items.join(', ')}</span>
                  </p>
                ))}
              </ResumeSection>

              <ResumeSection title="Education & Certifications">
                {EDUCATION.map((entry) => (
                  <EntryLine key={entry.title} entry={entry} />
                ))}
              </ResumeSection>

              <ResumeSection title="Awards">
                {AWARDS.map((entry) => (
                  <EntryLine key={entry.title} entry={entry} />
                ))}
              </ResumeSection>

              <ResumeSection title="Hobbies">
                <p className="ds-text-body-small resume-sheet__line resume-sheet__muted">{HOBBIES.join(', ')}</p>
              </ResumeSection>
            </div>
          </Reveal>
        </Container>
      </Section>
    </main>
  )
}

export default Resume
