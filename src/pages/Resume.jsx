import { Section, Container, Badge, Divider, TextLink } from '../design-system'
import Reveal from '../components/Reveal.jsx'
import './Resume.css'

const CONTACT_ITEMS = ['+91 93226 52295', 'maithili.inamdar00@gmail.com', 'Pune, Maharashtra']

const LINKS = [
  { label: 'linkedin.com/in/maithiliinamdar', href: 'https://www.linkedin.com/in/maithiliinamdar/' },
  { label: 'behance.net/maithiliinamdar', href: 'https://www.behance.net/maithiliinamdar' },
]

const SUMMARY = [
  'UX/UI Designer with 2 years of experience designing enterprise SaaS products across healthcare, field service management, HR systems, fleet management, IoT, compliance, POS, and AI-driven applications.',
  'Experienced in transforming complex business requirements into intuitive user experiences through user research, information architecture, workflow design, wireframing, prototyping, and scalable design systems. Strong collaborator with product managers, developers, QA teams, and stakeholders throughout the product lifecycle.',
]

const EXPERIENCE_GROUPS = [
  {
    title: 'Product Design',
    points: [
      'Designed end-to-end user experiences for enterprise SaaS products serving multiple business domains.',
      'Worked across healthcare platforms including EHR/EMR, Physiotherapy, Behavioral Health, Addiction Medicine, and client discovery workflows.',
      'Designed solutions for Field Service Management, Golf Management, HR Systems, POS, and AI-powered applications.',
      'Created intuitive workflows for complex, data-intensive products with multiple user roles and permissions.',
      'Built prototypes and micro-interactions to improve stakeholder alignment and usability testing, reducing review cycles by 25%.',
      'Designed a comprehensive FSM SaaS platform & mobile app from scratch, simplifying onboarding and task management flows, reducing manual processes by 40%.',
    ],
  },
  {
    title: 'UX Process',
    points: [
      'Conducted product discovery through stakeholder discussions, requirement analysis, competitor research, and UX exploration.',
      'Designed information architecture, user flows, task flows, wireframes, interactive prototypes, and high-fidelity interfaces.',
      'Improved usability by simplifying workflows, reducing cognitive load, and maintaining consistency across products.',
      'Validated design decisions through iterative feedback with product, engineering, QA, and business teams.',
    ],
  },
  {
    title: 'UI & Design Systems',
    points: [
      'Built reusable component libraries and scalable design systems to improve consistency across products.',
      'Designed responsive interfaces for desktop and web applications.',
      'Maintained accessibility standards (WCAG) while creating modern, user-friendly interfaces.',
      'Created icons, illustrations, and supporting visual assets aligned with product branding.',
    ],
  },
  {
    title: 'Collaboration',
    points: [
      'Collaborated closely with product managers, developers, QA engineers, and stakeholders throughout the design lifecycle.',
      'Worked within Agile teams from requirement gathering to implementation and design QA.',
      'Ensured design feasibility through continuous communication with engineering teams.',
    ],
  },
  {
    title: 'AI & Productivity',
    points: [
      'Leveraged AI-powered design tools such as Claude, Bolt, Lovable, and Figma Make to accelerate ideation, prototyping, documentation, and design exploration.',
    ],
  },
  {
    title: 'Award',
    points: ['Received Star Performer of the Year 2025.'],
  },
]

const EDUCATION = {
  degree: 'B Tech Civil Engineering',
  school: 'RIT, Islampur, Sangli',
  timeline: 'June 2019 - March 2023',
}

const CERTIFICATIONS = [
  { title: 'Graphics + UI/UX', issuer: 'Creative Concept, Kothrud.' },
  { title: 'UI Kickstart Workshop', issuer: 'Growth School' },
  { title: 'Generative AI Workshop', issuer: 'Growth School' },
  { title: 'Product Design', issuer: 'Growth School' },
]

const DESIGN_SKILLS = [
  'UX Design', 'UI Design', 'Wireframing', 'Prototyping', 'Product Designing',
  'Auto Layout', 'Brainstorming', 'User Research', 'Accessibility (WCAG)',
  'User Flow', 'Card Sorting', 'Design System', 'Branding', 'Heuristic Evaluation',
  'Micro Interactions', 'Responsive', 'Color Theory', 'Info Architecture',
  'User Centric Design', 'Heatmaps', 'Hi-Fidelity Mockup', 'Agile/Scrum',
]

const TOOLS = [
  'Figma', 'Illustrator', 'Photoshop', 'XD', 'AI Tools', 'Claude', 'Bolt',
  'Lovable', 'Figma Make', 'Framer',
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
                      <span className="ds-text-body-small resume-sheet__timeline">Aug 2024 - Current</span>
                    </div>

                    {EXPERIENCE_GROUPS.map((group) => (
                      <div key={group.title} className="resume-sheet__group">
                        <h4 className="ds-text-body resume-sheet__group-title">{group.title}</h4>
                        <ul className="resume-sheet__list ds-text-body-small">
                          {group.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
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
