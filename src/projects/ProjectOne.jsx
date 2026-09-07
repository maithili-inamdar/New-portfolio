import {
  Section,
  Container,
  Grid,
  GridItem,
  MetaRow,
  ImageFrame,
  Card,
  Divider,
  CaseStudyNav,
} from '../design-system'
import Reveal from '../components/Reveal.jsx'
import './CaseStudy.css'

const ASSET_PATH = '/images/projects/envera-health'

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'ecosystem', label: 'The Ecosystem' },
  { id: 'availability', label: 'Front-Desk Availability' },
  { id: 'clinical', label: 'Clinical Documentation' },
  { id: 'patient', label: 'Patient Journey' },
  { id: 'system', label: 'Cross-Product UX' },
  { id: 'reflection', label: 'Reflection' },
]

const PROVIDER_WORKSPACE = [
  'Patient listing and onboarding',
  'Encounter notes and patient charting',
  'Episode management',
  'Appointment scheduling',
  'Communication',
  'Billing',
  'AI-assisted workflows, including AI scrubbing',
]

const PATIENT_MODULES = [
  'My Journey',
  'Appointments',
  'My Actions',
  'Practice Tools',
  'Progress',
  'Billing',
  'Documents',
  'Settings',
]

const AVAILABILITY_ELEMENTS = [
  'Patient and provider/clinician search criteria',
  'Date/day selection and time range',
  'Session length and patient time-zone considerations',
  'Scheduling preferences — reserved, flexible, or other availability rules',
  'Availability results displayed across clinicians and days',
  'A path from search to appointment opportunity',
]

const ENCOUNTER_SECTIONS = [
  'Treatment context',
  'Emotional vitals',
  'Patient check-in',
  'Session summary',
  'Treatment focus',
  'Interventions',
  'Patient response',
  'Progress',
  'Functional impact',
  'Action plan',
  'Risk assessment',
  'Mental status',
  'Medical necessity',
  'Plan',
]

const PATIENT_ELEMENTS = [
  'A journey-based progress model with a current stage and current focus',
  'Clear next-appointment information',
  'Pending actions surfaced as tasks, not buried in records',
  'Care-team visibility',
  'Patient-facing financial status and a payment action',
  'Dedicated assessments, such as anxiety check-ins',
]

function ProjectOne() {
  return (
    <article className="project-detail project-one case-study">
      <Section spacing="lg" className="case-study__hero">
        <Container size="wide">
          <Grid columns={12} gap="lg" className="case-study__hero-grid">
            <GridItem span={6} className="case-study__hero-text">
              <p className="ds-text-label case-study__eyebrow">Behavioral-Health EHR · 0→1</p>
              <h1 className="ds-text-h1 case-study__title">
                Designing a behavioral-health EHR from the ground up.
              </h1>
              <p className="ds-text-body-large case-study__intro">
                Envera Health is a behavioral-health EHR and care platform built to support
                therapy for individuals and couples. It isn't a single-role app — the ecosystem
                spans admin operations, provider clinical work in WellQor Compass, and a
                patient-facing care experience across web and mobile.
              </p>
              <MetaRow
                className="case-study__meta"
                items={[
                  { label: 'Role', value: 'UX/UI Designer' },
                  { label: 'Project type', value: '0→1, scratch-to-finish' },
                  { label: 'Experiences', value: 'Admin, Provider (WellQor Compass), Patient' },
                  { label: 'Care model', value: 'Individual and couples therapy' },
                ]}
              />
            </GridItem>
            <GridItem span={6} className="case-study__hero-image">
              <Reveal>
                <ImageFrame
                  ratio="4:3"
                  radius="lg"
                  fit="cover"
                  src={`${ASSET_PATH}/03-provider-dashboard.png`}
                  alt="WellQor Compass provider dashboard showing schedule, sessions and billable hours, and priority clinical alerts"
                  className="case-study__cover"
                />
              </Reveal>
            </GridItem>
          </Grid>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container size="wide">
          <Grid columns={12} gap="lg" className="case-study__layout">
            <GridItem span={3} className="case-study__nav-col">
              <CaseStudyNav sections={SECTIONS} backHref="/work" backLabel="Back to work" />
            </GridItem>

            <GridItem span={9} className="case-study__content">
              <Reveal as="section" id="overview" className="case-study__section">
                <h2 className="ds-text-h3">Overview</h2>
                <p className="ds-text-body">
                  Behavioral health runs on relationships — between a patient and a therapist,
                  and often between two people in a relationship being treated together. Envera
                  needed a system that could hold that clinical reality alongside the operational
                  reality of running a practice: front-desk staff finding appointment slots,
                  providers documenting sessions and managing caseloads, and patients trying to
                  understand where they are in their own care.
                </p>
                <p className="ds-text-body">
                  The three roles don't share a mental model, even though they're looking at the
                  same underlying care system. That gap between one connected system and three
                  very different jobs-to-be-done is the thread running through the stories below.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="ecosystem" className="case-study__section">
                <h2 className="ds-text-h3">The ecosystem</h2>
                <p className="ds-text-body">
                  Before any single screen, the product had to account for three experiences
                  operating on one care system, each needing different information, actions, and
                  mental models.
                </p>

                <div className="case-study__compare">
                  <div className="case-study__compare-col">
                    <p className="ds-text-label case-study__compare-label">Provider — WellQor Compass</p>
                    <ul className="case-study__list">
                      {PROVIDER_WORKSPACE.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="case-study__compare-col">
                    <p className="ds-text-label case-study__compare-label">Patient portal</p>
                    <ul className="case-study__list">
                      {PATIENT_MODULES.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <p className="ds-text-body">
                  Admin workflows sit alongside both, covering the operational side of running a
                  behavioral-health practice. A front-desk availability experience was designed
                  specifically for the users who sit between all three: finding provider
                  availability in a slot-based appointment model.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="availability" className="case-study__section">
                <h2 className="ds-text-h3">Front-desk availability</h2>
                <p className="ds-text-body">
                  Front-desk users need to find appointment opportunities across providers in a
                  slot-based scheduling model. The hard part isn't displaying a calendar — it's
                  helping someone search, compare, and act on availability under multiple
                  constraints at once: which clinicians are eligible for a given patient, what
                  time range works, how long the session needs to be, the patient's time zone,
                  and whether the practice's scheduling preference calls for a reserved slot,
                  flexible availability, or something else.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="21:4"
                    fit="contain"
                    src={`${ASSET_PATH}/01-availability-search.png`}
                    alt="Availability search flow: search criteria, availability results across clinicians and days, editable search criteria drawer, and a confirmed appointment slot"
                    caption="Search criteria → availability results across clinicians and days → an editable search → a bookable slot"
                  />
                </Reveal>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">What the search model had to hold together</h4>
                  <ul className="case-study__list">
                    {AVAILABILITY_ELEMENTS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
                <p className="ds-text-body-small case-study__source">
                  Open question to confirm before this goes further: what did the front-desk
                  process look like before this, what made slot-based scheduling hard, and which
                  of the search/filter decisions above were mine versus the team's — see the
                  working document for the full list of what still needs to be validated.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="clinical" className="case-study__section">
                <h2 className="ds-text-h3">Clinical documentation &amp; the provider workspace</h2>
                <p className="ds-text-body">
                  The provider dashboard sets the tone for the whole workspace: a panel-first view
                  that answers "what's on my plate today" before anything else — scheduled
                  sessions, billable-hours progress against a team target, pending documentation,
                  and priority clinical alerts, all visible without navigating away.
                </p>
                <Reveal className="case-study__image-pair">
                  <ImageFrame
                    ratio="4:3"
                    fit="contain"
                    src={`${ASSET_PATH}/02-patient-listing.png`}
                    alt="Provider patient listing showing 199 rows of patients with MRN, insurance, assigned provider, and clinical status"
                    caption="Patient listing — the scale of a single provider workspace"
                  />
                  <ImageFrame
                    ratio="4:3"
                    fit="contain"
                    src={`${ASSET_PATH}/04-task-management.png`}
                    alt="Provider task management view with open, due-today, overdue, and completed task counts, filterable by priority"
                    caption="Task management — operational work, prioritized"
                  />
                </Reveal>
                <p className="ds-text-body">
                  The encounter screen is where the design problem gets hardest. A single session
                  note carries treatment context, emotional vitals, patient check-in, session
                  summary, treatment focus, interventions, patient response, progress, functional
                  impact, action plan, risk assessment, mental status, medical necessity, and
                  plan — fourteen sections a provider needs to move through, or jump between,
                  without losing the thread of the session they're documenting.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="4:3"
                    fit="contain"
                    src={`${ASSET_PATH}/05-encounter-documentation.png`}
                    alt="Encounter documentation screen with left-side section navigation and patient header pinned above the note"
                    caption="Encounter — Session #4. Left-side navigation against a pinned patient header keeps context and detail visible together"
                  />
                </Reveal>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">The fourteen sections a session note holds</h4>
                  <ul className="case-study__list">
                    {ENCOUNTER_SECTIONS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
                <p className="ds-text-body-small case-study__source">
                  Still to confirm: the documentation model this started from, how the section
                  hierarchy was decided, what stayed visible while documenting, and how AI
                  scrubbing fits into the workflow.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="patient" className="case-study__section">
                <h2 className="ds-text-h3">Patient journey &amp; engagement</h2>
                <p className="ds-text-body">
                  The same care system that gives a provider fourteen documentation sections needs
                  to hand a patient something almost the opposite: one clear answer to "where am I,
                  and what do I need to do next." The patient portal reframes the clinical process
                  as a journey — a current stage, a current focus, and overall progress — rather
                  than a record.
                </p>
                <Reveal className="case-study__image-pair">
                  <ImageFrame
                    ratio="16:10"
                    fit="contain"
                    src={`${ASSET_PATH}/07-patient-journey.png`}
                    alt="Patient journey dashboard showing the Compass Journey stage tracker, next appointment, financials, pending actions, and care team"
                    caption="My Journey — stage tracker, next appointment, financials, pending actions, and care team in one view"
                  />
                  <ImageFrame
                    ratio="16:10"
                    fit="contain"
                    src={`${ASSET_PATH}/06-anxiety-checkin.png`}
                    alt="Patient-facing GAD-7 anxiety check-in assessment with a warm, illustrated header"
                    caption="A GAD-7 anxiety check-in, framed as a two-minute check-in rather than a clinical instrument"
                  />
                </Reveal>
                <Reveal>
                  <ImageFrame
                    ratio="21:9"
                    fit="contain"
                    src={`${ASSET_PATH}/08-patient-appointments.png`}
                    alt="Patient appointments screen with the next session highlighted, upcoming sessions, and past sessions"
                    caption="Appointments — the next session gets its own moment before the list"
                  />
                </Reveal>
                <p className="ds-text-body">
                  My Journey sits alongside a separate Relational Journey, reflecting Envera's
                  individual and couples care models — a distinction the patient experience
                  surfaces directly in its navigation rather than folding into one generic view.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">What the patient dashboard surfaces</h4>
                  <ul className="case-study__list">
                    {PATIENT_ELEMENTS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="system" className="case-study__section">
                <h2 className="ds-text-h3">Cross-product UX</h2>
                <p className="ds-text-body">
                  Provider, front-desk, and patient are performing fundamentally different jobs on
                  the same underlying data: providers need clinical context and documentation
                  efficiency, front-desk users need operational visibility and scheduling
                  actionability, patients need clarity and reassurance. The product needed to feel
                  like one system — shared navigation patterns, table and card conventions, status
                  and alert states — while letting each role's information hierarchy match its own
                  job, rather than forcing every experience through the same density of
                  information.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="reflection" className="case-study__section">
                <h2 className="ds-text-h3">Reflection</h2>
                <p className="ds-text-body">
                  This case study is built from a working document reconstructing the Envera
                  project, not a finished retrospective. The screens above are real evidence of the
                  three-role system and its hardest workflows — availability search, encounter
                  documentation, and the patient journey model. What's intentionally missing for
                  now is anything this document couldn't confirm: exact ownership scope across
                  Admin/Provider/Patient, the reasoning behind specific trade-offs, stakeholder and
                  engineering feedback that shaped the final designs, and any launch or adoption
                  outcomes. Those get added once they're verified — not invented to fill the page.
                </p>
              </Reveal>
            </GridItem>
          </Grid>
        </Container>
      </Section>
    </article>
  )
}

export default ProjectOne
