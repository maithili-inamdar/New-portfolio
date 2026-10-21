import Reveal from '../components/Reveal.jsx'
import { Annotated, Decision } from './AvailabilityStory.jsx'
import './AvailabilityStory.css'
import './PatientStory.css'

const ASSET_PATH = '/images/projects/envera-health'

const FOCUS = [
  "Making the patient's current stage of care easy to understand",
  'Bringing upcoming appointments and pending tasks into view',
  'Keeping important information accessible on both web and mobile',
]

/* Marker positions are percentages of each exported screenshot. */
const DASHBOARD = {
  src: `${ASSET_PATH}/07-patient-journey.png`,
  width: 1440,
  height: 900,
  alt: 'Patient dashboard: Your Compass Journey with current stage, current focus and overall progress, a stage tracker, the next appointment, financials, pending actions and the care team',
  notes: [
    {
      x: 62.5,
      y: 24.7,
      title: 'Journey progress',
      text: 'Current stage, current focus and overall progress sit at the top, with the full journey drawn as a stage tracker.',
    },
    {
      x: 41.7,
      y: 60,
      title: 'Next appointment',
      text: 'Date, time, duration, session type and format, with Reschedule and View details alongside.',
    },
    {
      x: 55.6,
      y: 90.3,
      title: 'Pending actions',
      text: 'Tasks that need completing are listed with a type and a due date, such as an assessment due today.',
    },
    {
      x: 88.2,
      y: 90.1,
      title: 'Care team',
      text: 'The primary therapist is listed on the same screen.',
    },
  ],
}

const WEB = {
  src: `${ASSET_PATH}/08-patient-appointments.png`,
  width: 1440,
  height: 900,
  alt: 'Web appointments screen: the next session highlighted, then upcoming and past sessions',
  notes: [
    {
      x: 52.8,
      y: 20.4,
      title: 'The next session leads',
      text: 'It gets its own panel, with date, duration, format and provider, plus Join video visit and Change/Cancel.',
    },
    {
      x: 48.6,
      y: 43.3,
      title: 'Upcoming sessions',
      text: 'The rest of the schedule follows as a list, each with its own Change/Cancel.',
    },
    {
      x: 48.6,
      y: 84.2,
      title: 'Past sessions',
      text: 'Earlier sessions sit below, marked Completed.',
    },
  ],
}

/* Real mobile screens (590 x 1278). Percentages are of each screenshot. */
const MOBILE = [
  {
    src: `${ASSET_PATH}/patient-mobile-journey.png`,
    width: 590,
    height: 1278,
    alt: 'Mobile My Journey screen: a welcome message, the Compass Journey card with stage tracker, and the next appointment',
    notes: [
      {
        x: 92.4,
        y: 29.1,
        title: 'Journey progress first',
        text: 'Current stage, focus and overall progress lead, followed by the stage tracker.',
      },
      {
        x: 81.4,
        y: 60.3,
        title: 'Next appointment',
        text: 'Date, time, duration and session type, stacked for a narrow screen.',
      },
    ],
  },
  {
    src: `${ASSET_PATH}/patient-mobile-appointments.png`,
    width: 590,
    height: 1278,
    alt: 'Mobile Appointments screen: your next session with duration, format and provider, then upcoming sessions',
    notes: [
      {
        x: 55.9,
        y: 26,
        title: 'The next session leads',
        text: 'Duration, format and provider, with Change/Cancel and Join video visit.',
      },
      {
        x: 57.6,
        y: 67.3,
        title: 'Upcoming sessions',
        text: 'A compact list follows, each with its own Change/Cancel.',
      },
    ],
  },
  {
    src: `${ASSET_PATH}/patient-mobile-assessment.png`,
    width: 590,
    height: 1278,
    alt: 'Mobile assessment screen: Emotional Vitals, 5 questions, takes about a minute, with a 0 to 10 scale for each item',
    notes: [
      {
        x: 46,
        y: 22.1,
        title: 'A short task, framed',
        text: 'Emotional Vitals states its length up front: 5 questions, about a minute.',
      },
      {
        x: 55.9,
        y: 40.7,
        title: 'One item at a time',
        text: 'Each item gets its own card with a 0 to 10 scale.',
      },
    ],
  },
]

function PatientStory() {
  return (
    <div className="avail pat">
      <header className="avail__intro">
        <p className="ds-text-label avail__kicker">Patient experience</p>
        <h2 className="ds-text-h3">Helping patients keep track of their care.</h2>
        <p className="ds-text-body">
          Patients need more than a place to view appointments. They also need to keep track of
          their progress, complete pending tasks, and know what&apos;s coming up next.
        </p>
        <p className="ds-text-body">
          I designed the patient experience across web and mobile to bring these details
          together, so patients can check their care information without having to navigate the
          provider&apos;s clinical workflow.
        </p>
      </header>

      <Reveal>
        <h3 className="ds-text-h4">What I focused on.</h3>
        <ol className="avail__rhythm">
          {FOCUS.map((item, i) => (
            <li key={item}>
              <span className="avail__rhythm-n">{String(i + 1).padStart(2, '0')}</span>
              <p className="ds-text-body-small pat__focus">{item}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal>
        <Decision
          n="01"
          title="The first screen should answer the questions patients come back with."
          lead="Where am I in my care journey? When is my next appointment? Is there anything I need to complete?"
        >
          <Annotated screen={DASHBOARD} />
          <p className="ds-text-body pat__body">
            The dashboard brings together journey progress, upcoming appointments, pending
            actions, and care-team information instead of making patients look through separate
            sections to find them.
          </p>
        </Decision>
      </Reveal>

      <Reveal>
        <Decision
          n="02"
          title="The experience needed to work beyond the desktop."
          lead="The web and mobile experiences give patients access to their care information across devices. The key was to retain the information patients need most while adapting the layout to a smaller screen."
        >
          <Annotated screen={WEB} />
          <h3 className="ds-text-h4">On mobile.</h3>
          <div className="pat__phones">
            {MOBILE.map((screen) => (
              <Annotated screen={screen} layout="mini" key={screen.src} />
            ))}
          </div>
          <p className="ds-text-body pat__body">
            Across all three, navigation moves to a bottom tab bar: My Journey, Appointments, My
            Actions and More.
          </p>
        </Decision>
      </Reveal>

      <Reveal>
        <p className="ds-text-body">
          <strong>Outcome.</strong> A journey-oriented view that gives patients clarity and next
          steps, in direct contrast to the clinical density the same system exposes to
          providers.
        </p>
      </Reveal>
    </div>
  )
}

export default PatientStory
