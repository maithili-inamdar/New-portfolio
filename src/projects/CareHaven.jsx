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
import ReadingProgress from '../components/ReadingProgress.jsx'
import NextProjects from './NextProjects.jsx'
import './CaseStudy.css'
import './CareHaven.css'

const ASSET_PATH = '/images/projects/CareHaven-%20Senior%20living%20EHR'
const img = (file) => `${ASSET_PATH}/${encodeURIComponent(file)}`

const SECTIONS = [
  { id: 'overview', label: 'The Problem' },
  { id: 'process', label: 'How I Worked' },
  { id: 'med-pass', label: 'Med Pass' },
  { id: 'resident', label: 'Resident View' },
  { id: 'administration', label: 'Administration' },
  { id: 'prn', label: 'PRN Medication' },
  { id: 'followup', label: 'Follow-up' },
  { id: 'history', label: 'History' },
  { id: 'outcome', label: 'Handoff' },
]

// The six connected tasks the eMAR was organised around.
const FLOW = [
  { title: 'Find the task', body: 'Which residents and medications are due, and which are overdue.' },
  { title: 'Review the context', body: 'Instructions, allergies, risk factors and resident details.' },
  { title: 'Record the administration', body: 'Verify the medication, then document what happened.' },
  { title: 'Handle exceptions', body: 'Missed, refused or exceptional administrations.' },
  { title: 'Complete follow-ups', body: 'The resident’s response to PRN medication, and the next action.' },
  { title: 'Review the record', body: 'Medication history and follow-up status.' },
]

const PLATFORM_MODULES = [
  'Move-ins',
  'Residents',
  'eMAR',
  'Compliance',
  'Occupancy',
  'Schedule',
  'Notes & Incidents',
  'Reports',
  'Settings',
]

const DELIVERED = [
  'Medication task views',
  'Administration and exception states',
  'PRN follow-up',
  'Medication history',
  'Links to the resident record',
]

function Chips({ items }) {
  return (
    <ul className="ch-chips">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function CareHaven() {
  return (
    <article className="project-detail care-haven case-study">
      <ReadingProgress />
      <Section spacing="lg" className="case-study__hero">
        <Container size="wide">
          <Grid columns={12} gap="lg" className="case-study__hero-grid">
            <GridItem span={6} className="case-study__hero-text">
              <p className="ds-text-label case-study__eyebrow">
                Senior Living EHR · Healthcare SaaS · eMAR
              </p>
              <h1 className="ds-text-h1 case-study__title">
                Bringing medication workflows into a connected senior living EHR.
              </h1>
              <p className="ds-text-body-large case-study__intro">
                CareHaven helps facility staff manage resident information and daily care in one
                platform. I designed the eMAR, where medication is administered, recorded and
                followed up.
              </p>
              <MetaRow
                className="case-study__meta"
                items={[
                  { label: 'Role', value: 'UX/UI Designer' },
                  { label: 'Scope', value: 'eMAR and resident workflows' },
                  { label: 'Process', value: 'Requirements analysis, UX/UI design, handoff' },
                ]}
              />
            </GridItem>
            <GridItem
              span={6}
              className="case-study__hero-image case-study__hero-image--natural case-study__hero-image--tinted"
              style={{ '--cover-tint': '#E2F0EA' }}
            >
              <Reveal>
                <ImageFrame
                  ratio="1672:941"
                  radius="lg"
                  fit="contain"
                  src={img('CareHaven Senior Living Dashboard.png')}
                  alt="CareHaven Senior Living EHR logo beside the eMAR Med Pass dashboard on a laptop"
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
              <CaseStudyNav sections={SECTIONS} backHref="/#work" backLabel="Back to work" />
            </GridItem>

            <GridItem span={9} className="case-study__content">
              <Reveal as="section" id="overview" className="case-study__section">
                <h2 className="ds-text-h3">The problem</h2>
                <p className="ds-text-body">
                  Staff in senior living facilities look after many things for each resident:
                  medication, allergy checks, care notes, incidents and follow-ups. When that work
                  is spread across separate applications, staff have to move between systems to
                  find information and finish related tasks, and records are harder to keep
                  consistent.
                </p>
                <p className="ds-text-body">
                  CareHaven puts those workflows on one platform, and eMAR is its space for
                  medication. I worked across several modules. This page covers eMAR.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">The design challenge</h4>
                  <p className="ds-text-body">
                    How might we help staff manage medication administration and follow-ups through
                    a clear, connected workflow, while keeping essential resident information within
                    reach?
                  </p>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="process" className="case-study__section">
                <h2 className="ds-text-h3">How I worked</h2>
                <p className="ds-text-body">
                  I started from the BA and product requirements and the existing workflows, to
                  understand what had to be supported and how medication tasks, resident
                  information and documentation relate to each other. Then I designed the screens
                  and handed them to development.
                </p>
                <p className="ds-text-body">
                  Rather than designing each screen on its own, I treated eMAR as six connected
                  tasks:
                </p>
                <ol className="ch-flow">
                  {FLOW.map(({ title, body }) => (
                    <li key={title}>
                      <h4>{title}</h4>
                      <p>{body}</p>
                    </li>
                  ))}
                </ol>
                <p className="ds-text-body">
                  This chain decided how I organised the views, forms, statuses and history. The
                  rest of the page follows it.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="med-pass" className="case-study__section">
                <h2 className="ds-text-h3">Find the task: Med Pass</h2>
                <p className="ds-text-body">
                  The Med Pass dashboard shows residents as cards and splits the day into Morning,
                  Noon, Evening and Bedtime. Each card shows total medications, how many are due
                  now and how many are overdue, so staff can see where attention is needed without
                  opening every record. Search and sorting by room number help find a particular
                  resident.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('Med Pass.png')}
                    alt="Med Pass dashboard with Morning, Noon, Evening and Bedtime tabs, a search box, room sorting and a card per resident"
                    caption="Med Pass: residents as cards, grouped by time of day"
                  />
                </Reveal>
                <p className="ds-text-body">
                  The balance here was density against scanability: enough on each card to spot the
                  next task, without a wall of numbers.
                </p>
                <p className="ds-text-body-small case-study__source">
                  Focus: information hierarchy, task prioritisation, dashboard structure
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="resident" className="case-study__section">
                <h2 className="ds-text-h3">Review the context: resident view</h2>
                <p className="ds-text-body">
                  Opening a resident keeps their details at the top: name, ID, room, age,
                  responsible person, risk factors and allergies. Below, each medication is its own
                  card with time, instructions, route, last given and any warning, split into
                  Routine and PRN tabs.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('Med Pass-1.png')}
                    alt="Resident view with a header showing name, room, risk factors and allergies above individual medication cards"
                    caption="Resident header on top, one card per medication below"
                  />
                </Reveal>
                <p className="ds-text-body">
                  Keeping this on screen uses space. I accepted that, because hiding it behind
                  another click would send staff away from the task to find it.
                </p>
                <p className="ds-text-body-small case-study__source">
                  Focus: contextual information architecture, progressive disclosure, information
                  grouping
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="administration" className="case-study__section">
                <h2 className="ds-text-h3">Record it: administration and exceptions</h2>
                <p className="ds-text-body">
                  Giving a medication opens a form in three parts: a five rights check (patient,
                  medication, dose, route and time), the administration details (time, dose and
                  notes), and a separate toggle for a missed, refused or exceptional dose, which
                  asks for a reason.
                </p>
                <Reveal className="case-study__image-pair">
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('View medications (1).png')}
                    alt="Administration form with all five rights checked, time and dose filled in, and the exception toggle off"
                    caption="Recording a dose, with all five rights confirmed"
                  />
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('View medications.png')}
                    alt="Administration form with the exception toggle on, a required reason field and Mark Missed, Mark Refused and Mark Exception buttons"
                    caption="Recording an exception, with a required reason"
                  />
                </Reveal>
                <p className="ds-text-body">
                  The checklist adds steps. That is intentional: the goal is to make verification
                  visible, not to cut clicks. A checked box alone does not prove the check was done
                  properly, so this flow needs validating with clinical stakeholders, and the
                  completion rules need to be enforced in the build.
                </p>
                <p className="ds-text-body-small case-study__source">
                  Focus: form structure, error prevention, state handling, exception handling
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="prn" className="case-study__section">
                <h2 className="ds-text-h3">PRN medication gets its own form</h2>
                <p className="ds-text-body">
                  Medication given as needed asks for more than a dose and a time, so I gave it a
                  dedicated form: current symptoms and severity, vital signs and pain score, the
                  reason, dose, time and expected effectiveness, and a follow-up date and time when
                  one is needed.
                </p>
                <Reveal className="ch-modal">
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('View PRN.png')}
                    alt="PRN administration form with pre-administration assessment, vital signs, reason, dose, time and a follow-up checkbox with date and time"
                    caption="PRN administration, with assessment and follow-up in the same form"
                  />
                </Reveal>
                <p className="ds-text-body">
                  A fuller form takes longer to fill in, so which fields appear should follow the
                  medication and the facility&apos;s protocol, rather than asking for everything on
                  every PRN dose.
                </p>
                <p className="ds-text-body-small case-study__source">
                  Focus: translating requirements into a form, conditional workflows, grouping
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="followup" className="case-study__section">
                <h2 className="ds-text-h3">Complete the follow-up</h2>
                <p className="ds-text-body">
                  Recording a PRN dose is not the end of the task. The follow-up form picks up from
                  the original dose and records pain after medication, how effective it was, the
                  next action and any notes. The PRN history lists each dose with its follow-up
                  status, Pending or Complete.
                </p>
                <Reveal className="case-study__image-pair">
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('PRN- Follow-up (1).png')}
                    alt="PRN follow-up form with pain after medication, effectiveness and next action filled in and a dosing interval reminder"
                    caption="PRN follow-up form"
                  />
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('PRN Medication History.png')}
                    alt="PRN history table showing administration time, caregiver, dose, reason, pain scores, effectiveness and a Pending or Complete follow-up status"
                    caption="PRN history with follow-up status"
                  />
                </Reveal>
                <p className="ds-text-body">
                  If the answer is that another dose may be needed, the form shows a reminder to
                  check the minimum dosing interval and the resident&apos;s condition first. It is
                  a reminder at the point of decision, not a guarantee against unsafe dosing. How
                  well it works depends on the rules behind it being clinically validated.
                </p>
                <p className="ds-text-body-small case-study__source">
                  Focus: end-to-end workflow, continuity between tasks, state visibility
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="history" className="case-study__section">
                <h2 className="ds-text-h3">Review the record: history</h2>
                <p className="ds-text-body">
                  The History tab lists medication events in a table: scheduled time, administered
                  time, caregiver, any recorded exception and notes. I used a table because people
                  compare entries across time, and cards would take more space and make that
                  harder.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('History.png')}
                    alt="Medication history table with scheduled and administered times, caregiver, recorded exception, notes and pagination"
                    caption="Medication history"
                  />
                </Reveal>
                <p className="ds-text-body">
                  eMAR sits inside the wider CareHaven platform, next to resident profiles,
                  incidents, schedules and documents. Shared navigation and patterns were meant to
                  make it feel like one product.
                </p>
                <Chips items={PLATFORM_MODULES} />
              </Reveal>

              <Divider />

              <Reveal as="section" id="outcome" className="case-study__section">
                <h2 className="ds-text-h3">Handoff and what comes next</h2>
                <p className="ds-text-body">I handed the designs to development. They cover:</p>
                <Chips items={DELIVERED} />
                <p className="ds-text-body">
                  I have not measured results, so I will not claim any. With access to facility
                  staff, I would test whether the dashboard helps them find due medications
                  quickly, whether the administration and exception flows are clear in real working
                  conditions, and whether PRN follow-up can be completed without ambiguity. I would
                  measure task time, errors and follow-up completion before saying anything
                  improved.
                </p>
              </Reveal>
            </GridItem>
          </Grid>
        </Container>
      </Section>
      <NextProjects currentId="carehaven" />
    </article>
  )
}

export default CareHaven
