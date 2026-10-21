import Reveal from '../components/Reveal.jsx'
import { Annotated, Decision } from './AvailabilityStory.jsx'
import './AvailabilityStory.css'
import './PatientStory.css'

const ASSET_PATH = '/images/projects/envera-health'
const HERO_SRC = `${ASSET_PATH}/envera-hero.png`

const FOCUS = [
  "Making the patient's current stage of care easy to understand",
  'Bringing upcoming appointments and pending tasks into view',
  'Keeping important information accessible on both web and mobile',
]

/* Marker positions are percentages of the exported screenshot. */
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
        <p className="ds-text-label pat__label">What I focused on</p>
        <ul className="avail__questions">
          {FOCUS.map((item) => (
            <li key={item}>
              <p className="ds-text-body-small pat__focus">{item}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <Decision
          kicker="The dashboard"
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
          kicker="Web and mobile"
          title="The experience needed to work beyond the desktop."
          lead="The web and mobile experiences give patients access to their care information across devices. The key was to retain the information patients need most while adapting the layout to a smaller screen."
        >
          <div className="avail__support pat__support">
            <figure className="avail__support-item">
              <div className="avail__support-frame pat__frame">
                <a
                  href={`${ASSET_PATH}/08-patient-appointments.png`}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Open the web appointments screen full size"
                >
                  <img
                    src={`${ASSET_PATH}/08-patient-appointments.png`}
                    alt="Web appointments screen: the next session highlighted, then upcoming and past sessions"
                    width="1440"
                    height="900"
                    loading="lazy"
                  />
                </a>
              </div>
              <figcaption>
                <span className="avail__note-title">Web</span>
                <span className="avail__note-text">
                  Appointments: the next session gets its own moment before the list.
                </span>
              </figcaption>
            </figure>

            <figure className="avail__support-item">
              <div className="avail__support-frame pat__frame">
                <div className="pat__phone">
                  <img
                    src={HERO_SRC}
                    alt="Mobile appointments screen: your next session, then upcoming sessions"
                    loading="lazy"
                    className="pat__phone-img"
                  />
                </div>
              </div>
              <figcaption>
                <span className="avail__note-title">Mobile</span>
                <span className="avail__note-text">
                  The same appointment information, adapted to a phone screen.
                </span>
              </figcaption>
            </figure>
          </div>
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
