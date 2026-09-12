import {
  Section,
  Container,
  SectionHeading,
  Card,
  Badge,
  Divider,
  MetaRow,
  Button,
  Grid,
  GridItem,
} from '../design-system'
import Reveal from '../components/Reveal.jsx'
import './Resume.css'

const RESUME_HREF = '/Resume/Maithili Inamdar- resume.pdf'

const CONTACT_ITEMS = [
  { label: 'Phone', value: '+91 93226 52295' },
  { label: 'Email', value: 'maithili.inamdar00@gmail.com' },
  { label: 'Location', value: 'Pune, Maharashtra' },
]

const EXPERIENCE = [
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

const SKILL_GROUPS = [
  {
    label: 'Design Skills',
    skills: [
      'UX Design', 'UI Design', 'Wireframing', 'Prototyping', 'Product Designing',
      'Auto Layout', 'Brainstorming', 'User Research', 'Accessibility (WCAG)',
      'User Flow', 'Card Sorting', 'Design System', 'Branding', 'Heuristic Evaluation',
      'Micro Interactions', 'Responsive', 'Color Theory', 'Info Architecture',
      'User Centric Design', 'Heatmaps', 'Hi-Fidelity Mockup', 'Agile/Scrum',
    ],
  },
  {
    label: 'Tools',
    skills: [
      'Figma', 'Illustrator', 'Photoshop', 'XD', 'AI Tools', 'Claude', 'Bolt',
      'Lovable', 'Figma Make', 'Framer',
    ],
  },
  {
    label: 'Hobbies',
    skills: ['Painting', 'Photography', 'Sketching'],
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

function Resume() {
  return (
    <main className="page page-resume">
      <Section spacing="lg">
        <Container>
          <Reveal>
            <div className="resume-header">
              <div className="resume-header__intro">
                <Badge variant="accent">UX/UI Designer</Badge>
                <h1 className="ds-text-h1 resume-header__name">Maithili Inamdar</h1>
                <p className="ds-text-body-large resume-header__summary">
                  UX/UI Designer with 2 years of experience designing enterprise SaaS products
                  across healthcare, field service management, HR systems, fleet management,
                  IoT, compliance, POS, and AI-driven applications.
                </p>
              </div>
              <div className="resume-header__actions">
                <Button href={RESUME_HREF} download variant="primary" size="md">
                  Download PDF
                </Button>
                <Button href={RESUME_HREF} target="_blank" rel="noreferrer" variant="secondary" size="md">
                  Open in New Tab
                </Button>
              </div>
            </div>

            <MetaRow items={CONTACT_ITEMS} className="resume-header__meta" />
          </Reveal>
        </Container>
      </Section>

      <Divider />

      <Section spacing="lg" background="surface">
        <Container>
          <Grid columns={12} gap="lg">
            <GridItem span={8}>
              <Reveal>
                <SectionHeading eyebrow="Experience" heading="Work Experience" />
              </Reveal>

              <Reveal delay={60}>
                <Card padding="lg" className="resume-role-card">
                  <div className="resume-role-card__head">
                    <div>
                      <h3 className="ds-text-h3 resume-role-card__title">UI/UX Designer</h3>
                      <p className="ds-text-body-small resume-role-card__company">
                        Thinkitive Technologies &middot; Pune, Maharashtra
                      </p>
                    </div>
                    <span className="ds-text-label resume-role-card__timeline">Aug 2024 - Current</span>
                  </div>

                  <div className="resume-role-card__groups">
                    {EXPERIENCE.map((group) => (
                      <div key={group.title} className="resume-role-card__group">
                        <h4 className="ds-text-label resume-role-card__group-title">{group.title}</h4>
                        <ul className="resume-role-card__list ds-text-body">
                          {group.points.map((point) => (
                            <li key={point}>{point}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </Card>
              </Reveal>
            </GridItem>

            <GridItem span={4}>
              <Reveal delay={100} className="resume-sidebar">
                <Card padding="lg" className="resume-sidebar__card">
                  <h4 className="ds-text-label">Education</h4>
                  <p className="ds-text-body resume-sidebar__strong">{EDUCATION.degree}</p>
                  <p className="ds-text-body-small resume-sidebar__muted">{EDUCATION.school}</p>
                  <p className="ds-text-body-small resume-sidebar__muted">{EDUCATION.timeline}</p>
                </Card>

                <Card padding="lg" className="resume-sidebar__card">
                  <h4 className="ds-text-label">Certifications</h4>
                  <ul className="resume-sidebar__cert-list">
                    {CERTIFICATIONS.map((cert) => (
                      <li key={cert.title}>
                        <p className="ds-text-body resume-sidebar__strong">{cert.title}</p>
                        <p className="ds-text-body-small resume-sidebar__muted">{cert.issuer}</p>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            </GridItem>
          </Grid>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container>
          <Reveal>
            <SectionHeading eyebrow="Skills" heading="Skills & Tools" />
          </Reveal>

          <div className="resume-skills">
            {SKILL_GROUPS.map((group, index) => (
              <Reveal as="div" key={group.label} delay={index * 60} className="resume-skills__group">
                <h4 className="ds-text-label resume-skills__label">{group.label}</h4>
                <div className="resume-skills__badges">
                  {group.skills.map((skill) => (
                    <Badge key={skill} variant="outline">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>
    </main>
  )
}

export default Resume
