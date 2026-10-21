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
import NextProjects from './NextProjects.jsx'
import './CaseStudy.css'

const ASSET_PATH = '/images/projects/envera-health'

const SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'roles', label: 'Three Different Jobs' },
  { id: 'ecosystem', label: 'The Ecosystem' },
  { id: 'availability', label: 'Front-Desk Availability' },
  { id: 'clinical', label: 'Clinical Documentation' },
  { id: 'patient', label: 'Patient Journey' },
  { id: 'system', label: 'Cross-Product UX' },
  { id: 'impact', label: 'Impact' },
  { id: 'reflection', label: 'Reflection' },
]

const ROLE_JOBS = [
  {
    role: 'Front desk / Admin',
    job: 'Find and act on viable appointment opportunities',
    priority: 'Availability, comparison, operational actionability',
  },
  {
    role: 'Provider',
    job: 'Deliver care and document the encounter',
    priority: 'Clinical context, information density, documentation efficiency',
  },
  {
    role: 'Patient',
    job: 'Understand and participate in care',
    priority: 'Clarity, progress, next steps, reassurance',
  },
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

const AVAILABILITY_CONSTRAINTS = [
  'Patient and clinician criteria',
  'Date/day and time range',
  'Session length',
  'Patient time zone',
  'Scheduling preferences (reserved, flexible, or other rules)',
  'Availability across clinicians and days',
]

const AVAILABILITY_WORKFLOW = [
  'Search - define patient and appointment criteria',
  'Results - compare availability across eligible clinicians and days',
  'Edit search - adjust criteria without starting over',
  'Book - move from a viable slot to a confirmed appointment',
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

const SHARED_FOUNDATION = [
  'Navigation patterns',
  'Components and interaction conventions',
  'Status and action patterns',
  'Visual language',
  'Underlying care data',
]

const ROLE_ADAPTATION = [
  'Different priority areas by role',
  'Different information density',
  'Different primary actions',
  'Different content hierarchy',
  'Different mental models',
]

const IMPACT_STATEMENTS = [
  'Connected experiences across Admin/front-desk, Provider, and Patient roles on one underlying care system',
  'A dedicated, slot-based provider-availability workflow instead of a plain calendar view',
  'Complex clinical documentation structured into a navigable provider workspace',
  'A journey-oriented view for patients - care, appointments, actions, and progress in one place',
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
                Envera brings clinical, operational, and patient experiences into one
                behavioral-health care ecosystem. The product spans front-desk operations,
                provider workflows in Envera, and patient-facing care across web and
                mobile - built for individual and couples therapy.
              </p>
              <MetaRow
                className="case-study__meta"
                items={[
                  { label: 'Role', value: 'UX/UI Designer' },
                  { label: 'Project type', value: '0→1, scratch-to-finish' },
                  { label: 'Scope', value: 'Admin, Provider (Envera), Patient' },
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
                  src={`${ASSET_PATH}/envera-hero.png`}
                  alt="Envera provider dashboard on a laptop alongside the patient appointments screen on a phone"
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
                  Behavioral health runs on relationships - between a patient and a therapist,
                  and often between two people in a relationship being treated together. Envera
                  needed a system that could hold that clinical reality alongside the operational
                  reality of running a practice: front-desk staff finding appointment slots,
                  providers documenting sessions and managing caseloads, and patients trying to
                  understand where they are in their own care.
                </p>
                <p className="ds-text-body">
                  UX/UI design across the clinical, operational, scheduling, and patient-facing
                  workflows described below, as part of the broader product team building Envera.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="roles" className="case-study__section">
                <h2 className="ds-text-h3">One care system. Three very different jobs.</h2>
                <p className="ds-text-body">
                  The three roles share the same underlying care system, but they don't share the
                  same mental model. The design challenge was keeping that system coherent while
                  giving each role the information hierarchy and actions its job actually needed.
                </p>
                <div className="case-study__compare case-study__compare--three">
                  {ROLE_JOBS.map(({ role, job, priority }) => (
                    <div className="case-study__compare-col" key={role}>
                      <p className="ds-text-label case-study__compare-label">{role}</p>
                      <p className="ds-text-body">
                        <strong>Job: </strong>
                        {job}
                      </p>
                      <p className="ds-text-body-small case-study__source">
                        <strong>UX priority: </strong>
                        {priority}
                      </p>
                    </div>
                  ))}
                </div>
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
                    <p className="ds-text-label case-study__compare-label">Provider - Envera</p>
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
                  behavioral-health practice. The three flagship stories below - front-desk
                  availability, clinical documentation, and the patient journey - are where that
                  breadth turned into the hardest design decisions.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="availability" className="case-study__section">
                <h2 className="ds-text-h3">Front-desk availability</h2>
                <p className="ds-text-body">
                  <strong>Context.</strong> Front-desk users need to find appointment
                  opportunities across providers in a slot-based scheduling model - the entry
                  point into care for every patient.
                </p>
                <p className="ds-text-body">
                  <strong>Problem.</strong> Finding an appointment isn't a calendar-display
                  problem. It's a constraint-matching problem: a viable slot only exists at the
                  intersection of who the patient can see, when, for how long, and under what
                  scheduling rules.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">Constraints the search model had to hold together</h4>
                  <ul className="case-study__list">
                    {AVAILABILITY_CONSTRAINTS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
                <p className="ds-text-body">
                  <strong>Solution.</strong> Rather than asking someone to check individual
                  clinician calendars, the workflow puts criteria first: define the patient and
                  appointment requirements once, then compare availability across eligible
                  clinicians and days side by side.
                </p>
                <ol className="case-study__list case-study__list--numbered">
                  {AVAILABILITY_WORKFLOW.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
                <Reveal>
                  <ImageFrame
                    ratio="21:4"
                    fit="contain"
                    src={`${ASSET_PATH}/Availability-search.png`}
                    alt="Availability search flow: availability results across clinicians and days, an availability options panel for booking a slot, and an editable search criteria drawer"
                    caption="Availability results across clinicians and days → bookable options → an editable search"
                  />
                </Reveal>
                <p className="ds-text-body">
                  <strong>Outcome.</strong> A dedicated, slot-based availability workflow that
                  turns a multi-constraint search into a comparable set of bookable options,
                  instead of leaving that comparison to whoever is checking calendars by hand.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="clinical" className="case-study__section">
                <h2 className="ds-text-h3">Clinical documentation &amp; the provider workspace</h2>
                <p className="ds-text-body">
                  <strong>Context.</strong> The provider dashboard sets the tone for the whole
                  workspace: a panel-first view that answers "what's on my plate today" before
                  anything else - scheduled sessions, billable-hours progress, pending
                  documentation, and priority clinical alerts, all visible without navigating
                  away.
                </p>
                <Reveal className="case-study__image-pair">
                  <ImageFrame
                    ratio="4:3"
                    fit="contain"
                    src={`${ASSET_PATH}/02-patient-listing.webp`}
                    alt="Provider patient listing showing 199 rows of patients with MRN, insurance, assigned provider, and clinical status"
                    caption="Patient listing - the scale of a single provider workspace"
                  />
                  <ImageFrame
                    ratio="4:3"
                    fit="contain"
                    src={`${ASSET_PATH}/04-task-management.webp`}
                    alt="Provider task management view with open, due-today, overdue, and completed task counts, filterable by priority"
                    caption="Task management - operational work, prioritized"
                  />
                </Reveal>
                <p className="ds-text-body">
                  <strong>Problem.</strong> How do you give a provider access to everything a
                  clinical encounter requires without turning documentation into an overwhelming,
                  contextless form? A single session note carries fourteen distinct sections -
                  treatment context, emotional vitals, patient check-in, session summary,
                  treatment focus, interventions, patient response, progress, functional impact,
                  action plan, risk assessment, mental status, medical necessity, and plan.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">The fourteen sections a session note holds</h4>
                  <ul className="case-study__list">
                    {ENCOUNTER_SECTIONS.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </Card>
                <p className="ds-text-body">
                  <strong>Solution.</strong> Left-side section navigation against a patient header
                  pinned above the note keeps every section a jump away without losing the
                  patient context a provider is documenting against.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="4:3"
                    fit="contain"
                    src={`${ASSET_PATH}/05-encounter-documentation.webp`}
                    alt="Encounter documentation screen with left-side section navigation and patient header pinned above the note"
                    caption="Encounter - Session #4. Left-side navigation against a pinned patient header keeps context and detail visible together"
                  />
                </Reveal>
                <p className="ds-text-body">
                  <strong>Outcome.</strong> Fourteen sections of clinical detail organized into a
                  workspace a provider can navigate mid-session, rather than a long form to scroll
                  through.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="patient" className="case-study__section">
                <h2 className="ds-text-h3">Patient journey</h2>
                <p className="ds-text-body">
                  <strong>Context.</strong> The same care system that gives a provider fourteen
                  documentation sections needs to hand a patient something almost the opposite.
                </p>
                <p className="ds-text-body">
                  <strong>Problem.</strong> Clinical complexity that helps a provider deliver care
                  would only overwhelm a patient. The patient needs one clear answer to "where am
                  I, and what do I need to do next" - not a record.
                </p>
                <p className="ds-text-body">
                  <strong>Solution.</strong> The patient portal reframes the clinical process as a
                  journey - a current stage, a current focus, and overall progress - surfaced
                  alongside next-appointment information, pending actions, care-team visibility,
                  and financial status.
                </p>
                <Reveal className="case-study__image-pair">
                  <ImageFrame
                    ratio="16:10"
                    fit="contain"
                    src={`${ASSET_PATH}/07-patient-journey.png`}
                    alt="Patient journey dashboard showing the Compass Journey stage tracker, next appointment, financials, pending actions, and care team"
                    caption="My Journey - stage tracker, next appointment, financials, pending actions, and care team in one view"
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
                    caption="Appointments - the next session gets its own moment before the list"
                  />
                </Reveal>
                <p className="ds-text-body">
                  My Journey sits alongside a separate Relational Journey, reflecting Envera's
                  individual and couples care models - a distinction the patient experience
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
                <p className="ds-text-body">
                  <strong>Outcome.</strong> A journey-oriented view that gives patients clarity
                  and next steps, in direct contrast to the clinical density the same system
                  exposes to providers.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="system" className="case-study__section">
                <h2 className="ds-text-h3">Cross-product UX</h2>
                <p className="ds-text-body">
                  Consistency didn't mean sameness. Providers, front-desk users, and patients are
                  performing fundamentally different jobs on the same underlying data - the
                  product needed to feel like one system without forcing every role through the
                  same density of information.
                </p>
                <div className="case-study__compare">
                  <div className="case-study__compare-col">
                    <p className="ds-text-label case-study__compare-label">Shared foundation</p>
                    <ul className="case-study__list">
                      {SHARED_FOUNDATION.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="case-study__compare-col">
                    <p className="ds-text-label case-study__compare-label">Role-specific adaptation</p>
                    <ul className="case-study__list">
                      {ROLE_ADAPTATION.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>

              <Divider />

              <Reveal as="section" id="impact" className="case-study__section">
                <h2 className="ds-text-h3">Impact - what the design enabled</h2>
                <ul className="case-study__list">
                  {IMPACT_STATEMENTS.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </Reveal>

              <Divider />

              <Reveal as="section" id="reflection" className="case-study__section">
                <h2 className="ds-text-h3">Reflection</h2>
                <p className="ds-text-body">
                  Enterprise consistency doesn't have to mean identical experiences. Envera's
                  three roles run on one coherent care system, but the system only worked because
                  each role got the information hierarchy its job actually needed - a dense
                  clinical workspace for providers, a constraint-matching search for front desk,
                  and a simplified journey view for patients. Designing for "one system" meant
                  designing three different relationships to the same data, not one screen
                  reused three times.
                </p>
              </Reveal>
            </GridItem>
          </Grid>
        </Container>
      </Section>
      <NextProjects currentId="envera" />
    </article>
  )
}

export default ProjectOne
