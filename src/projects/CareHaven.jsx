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
  { id: 'overview', label: 'The Platform' },
  { id: 'workflow', label: 'The Workflow' },
  { id: 'med-pass', label: 'Finding the Work' },
  { id: 'resident', label: 'The Resident' },
  { id: 'check', label: 'The Check' },
  { id: 'prn', label: 'PRN Medication' },
  { id: 'record', label: 'The Record' },
  { id: 'outcome', label: 'Closing' },
]

// The six steps every medication task moves through.
const FLOW = [
  { title: 'Find the task', body: 'What is due, and what is late?' },
  { title: 'Check the resident', body: 'Who is this, and what should I know?' },
  { title: 'Record it', body: 'Verify, then document the dose.' },
  { title: 'Handle exceptions', body: 'Missed, refused or unusual.' },
  { title: 'Follow up', body: 'How did the resident respond?' },
  { title: 'Look back', body: 'Review what happened, later.' },
]

const MED_PASS_CHANGES = [
  {
    title: 'Residents first',
    body: 'Each resident gets a card, so staff start from the person, not from a list of drugs.',
  },
  {
    title: 'The day in four parts',
    body: 'Morning, Noon, Evening and Bedtime tabs keep staff on the round they are working.',
  },
  {
    title: 'Counts you can scan',
    body: 'Total, due now and overdue sit on every card, so late items stand out before anyone opens a record.',
  },
]

const RESIDENT_CHANGES = [
  {
    title: 'Resident stays on top',
    body: 'Name, room, age, risk factors and allergies stay visible while staff work.',
  },
  {
    title: 'One card per medicine',
    body: 'Name, instructions, route and last given sit together, so one medicine never blurs into the next.',
  },
  {
    title: 'Warnings sit on the medicine',
    body: 'A short note like "check BP before giving" shows up on the card it belongs to.',
  },
]

const CHECK_STEPS = [
  {
    title: 'Verify first',
    body: 'A five rights checklist: patient, medication, dose, route and time.',
  },
  {
    title: 'Then record',
    body: 'Time, dose and notes, in their own clear fields.',
  },
  {
    title: 'Exceptions get a path',
    body: 'One toggle opens a reason field and Missed, Refused or Exception, so a refused dose never looks given.',
  },
]

const PRN_SECTIONS = [
  {
    title: 'Assess first',
    body: 'Symptoms, severity, vitals and pain score are grouped in their own sections.',
  },
  {
    title: 'Say why',
    body: 'Reason, dose, time and expected effectiveness are captured together.',
  },
  {
    title: 'Plan the follow-up',
    body: 'A checkbox and a date and time make the follow-up a decision, not an afterthought.',
  },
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

const NEXT_TESTS = [
  'Can staff find what is due, fast?',
  'Are exceptions clear under pressure?',
  'Does PRN follow-up finish without doubt?',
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

function Beats({ items }) {
  return (
    <ol className="ch-beats">
      {items.map(({ title, body }) => (
        <li key={title}>
          <h4>{title}</h4>
          <p>{body}</p>
        </li>
      ))}
    </ol>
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
                Bringing medication work into one connected EHR.
              </h1>
              <p className="ds-text-body-large case-study__intro">
                I designed how care staff find what is due, check who they are treating and record
                what happened, all without leaving the task.
              </p>
              <MetaRow
                className="case-study__meta"
                items={[
                  { label: 'Role', value: 'UX/UI Designer' },
                  { label: 'Scope', value: 'eMAR and resident workflows' },
                  { label: 'Process', value: 'Requirements to developer handoff' },
                  { label: 'Status', value: 'Handed off to development' },
                ]}
              />
            </GridItem>
            <GridItem span={6} className="case-study__hero-image">
              <Reveal>
                <ImageFrame
                  ratio="2:1"
                  radius="lg"
                  fit="cover"
                  src={img('Med Pass.png')}
                  alt="CareHaven eMAR Med Pass dashboard with a card for each resident showing total, due now and overdue medications"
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
                <h2 className="ds-text-h3">One resident, a lot of tools</h2>
                <p className="ch-lede">
                  In a senior living facility, one shift means medication rounds, allergy checks,
                  notes, incidents and follow-ups, all for the same people.
                </p>
                <p className="ds-text-body">
                  When each of those lives in a different tool, staff spend their time moving
                  between systems instead of caring for residents. CareHaven brings them into one
                  platform, and eMAR is the part where medication lives.
                </p>
                <p className="ds-text-body">
                  I worked across several modules, but this story follows eMAR, because it is where
                  the stakes are highest.
                </p>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">The question I kept asking</h4>
                  <p className="ds-text-body">
                    How do we help staff manage medication and follow-ups in one clear workflow,
                    while keeping the resident in view?
                  </p>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="workflow" className="case-study__section">
                <h2 className="ds-text-h3">I started with the work, not the screens</h2>
                <p className="ch-lede">
                  Using the product requirements and the existing workflows, I mapped medication
                  work as a chain of six steps.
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
                  Every screen you are about to see exists to serve one of these steps.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="med-pass" className="case-study__section">
                <h2 className="ds-text-h3">Step one: what needs me right now?</h2>
                <p className="ch-lede">
                  A nurse starts a round with one question. Who needs something from me, and when?
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('Med Pass.png')}
                    alt="Med Pass dashboard with Morning, Noon, Evening and Bedtime tabs, a search box, room sorting and a card per resident"
                    caption="Med Pass: every resident at a glance, grouped by time of day"
                  />
                </Reveal>
                <p className="ds-text-body">
                  The hard part was density. Staff need enough to spot the next task without
                  opening every record, but not so much that the screen turns into a wall of
                  numbers.
                </p>
                <Beats items={MED_PASS_CHANGES} />
                <p className="ds-text-body-small case-study__source">
                  Search and room sorting are there for the other way of looking: &quot;I know
                  who I am looking for.&quot;
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="resident" className="case-study__section">
                <h2 className="ds-text-h3">Step two: who am I giving this to?</h2>
                <p className="ch-lede">
                  Before giving a medicine, staff need to know exactly who they are working with.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('Med Pass-1.png')}
                    alt="Resident view with a header showing name, room, risk factors and allergies above individual medication cards"
                    caption="The resident header stays put while staff work through the medicines"
                  />
                </Reveal>
                <Beats items={RESIDENT_CHANGES} />
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">The trade-off</h4>
                  <p className="ds-text-body">
                    Keeping the resident visible costs screen space. I kept it anyway. Hiding it
                    would send staff away from the task to look up the one thing they need most.
                  </p>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="check" className="case-study__section">
                <h2 className="ds-text-h3">Step three: a check, not a click</h2>
                <p className="ch-lede">
                  Giving a medication is a high-stakes moment. The screen should not pretend it is
                  a single click.
                </p>
                <Beats items={CHECK_STEPS} />
                <Reveal className="case-study__image-pair">
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('View medications (1).png')}
                    alt="Administration form with all five rights checked, time and dose filled in, and the exception toggle off"
                    caption="Recording a dose: all five rights confirmed"
                  />
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('View medications.png')}
                    alt="Administration form with the exception toggle on, a required reason field and Mark Missed, Mark Refused and Mark Exception buttons"
                    caption="Recording an exception: a reason is required"
                  />
                </Reveal>
                <p className="ds-text-body">
                  It is more steps on purpose. I wanted the check to feel deliberate rather than
                  fast. How strictly it should block completion is a call for clinical
                  stakeholders, and it is the first thing I would test.
                </p>
              </Reveal>

              <Divider />

              <Reveal as="section" id="prn" className="case-study__section">
                <h2 className="ds-text-h3">PRN: the dose is only half the story</h2>
                <p className="ch-lede">
                  A medicine given as needed comes with questions a routine one does not. Why is it
                  being given, and how did the resident respond?
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('View PRN.png')}
                    alt="PRN administration form with pre-administration assessment, vital signs, reason, dose, time and a follow-up checkbox with date and time"
                    caption="PRN administration: assess, give, and plan the follow-up"
                  />
                </Reveal>
                <p className="ds-text-body">
                  So PRN gets its own form, instead of adding those fields to every routine
                  medication.
                </p>
                <Beats items={PRN_SECTIONS} />

                <h3 className="ds-text-label ch-subhead">Closing the loop</h3>
                <p className="ds-text-body">
                  Later, staff come back to record how it went: pain after medication,
                  effectiveness, what happens next, and any notes.
                </p>
                <Reveal className="case-study__image-pair">
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('PRN- Follow-up (1).png')}
                    alt="PRN follow-up form with pain after medication, effectiveness and next action filled in and a dosing interval reminder"
                    caption="The follow-up form"
                  />
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('PRN Medication History.png')}
                    alt="PRN history table showing administration time, caregiver, dose, reason, pain scores, effectiveness and a Pending or Complete follow-up status"
                    caption="PRN history, with follow-up status"
                  />
                </Reveal>
                <Card padding="lg" className="case-study__callout">
                  <h4 className="ds-text-label">A small detail I like</h4>
                  <p className="ds-text-body">
                    If another dose may be needed, the form reminds staff to check the dosing
                    interval and the resident&apos;s condition first. It shows up right where the
                    decision is made. It is a reminder, not a guarantee, so the real rules still
                    have to be clinically validated.
                  </p>
                </Card>
              </Reveal>

              <Divider />

              <Reveal as="section" id="record" className="case-study__section">
                <h2 className="ds-text-h3">Looking back should be easy too</h2>
                <p className="ch-lede">
                  A record only helps if you can read it later.
                </p>
                <Reveal>
                  <ImageFrame
                    ratio="auto"
                    fit="contain"
                    src={img('History.png')}
                    alt="Medication history table with scheduled and administered times, caregiver, recorded exception, notes and pagination"
                    caption="Medication history: scheduled vs administered, who gave it, any exception"
                  />
                </Reveal>
                <p className="ds-text-body">
                  I used a table here because people compare rows across time. A card layout would
                  take more space and make that comparison harder.
                </p>
                <p className="ds-text-body">
                  And eMAR never stands alone. Resident profiles, incidents, schedules and
                  documents share the same resident context and navigation, so the whole platform
                  feels like one product.
                </p>
                <Chips items={PLATFORM_MODULES} />
              </Reveal>

              <Divider />

              <Reveal as="section" id="outcome" className="case-study__section">
                <h2 className="ds-text-h3">Where it landed</h2>
                <p className="ch-lede">
                  I handed off a connected medication workflow, ready for development.
                </p>
                <p className="ds-text-body">
                  It covers the task views, administration and exception states, PRN follow-up,
                  medication history and the links to the wider resident record.
                </p>
                <h3 className="ds-text-label ch-subhead">What I would test next</h3>
                <p className="ds-text-body">
                  I have not measured results, so I will not claim any. With access to facility
                  staff, I would start here:
                </p>
                <Chips items={NEXT_TESTS} />
                <p className="ds-text-body-small case-study__source">
                  Then I would track task time, errors and follow-up completion before saying
                  anything improved.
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
