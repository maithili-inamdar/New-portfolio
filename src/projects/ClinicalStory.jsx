import Reveal from '../components/Reveal.jsx'
import { Annotated, Decision } from './AvailabilityStory.jsx'
import './AvailabilityStory.css'
import './ClinicalStory.css'

const ASSET_PATH = '/images/projects/envera-health'

/* The section list as it appears in the encounter note's left navigation. */
const NOTE_SECTIONS = [
  'Treatment Context',
  'Emotional Vitals',
  'Patient Check-In',
  'Session Summary',
  'Treatment Focus',
  'Interventions',
  'Patient Response',
  'Progress',
  'Functional Impact',
  'Action Plan',
  'Risk Assessment',
  'Mental Status',
  'Medical Necessity',
  'Plan',
]

const CHALLENGES = [
  {
    title: 'A long documentation workflow',
    text: 'Providers needed to move through 14 sections without getting lost in a lengthy form.',
  },
  {
    title: 'Patient context',
    text: 'Relevant patient information needed to remain accessible while providers worked through the encounter.',
  },
]

/* Marker positions are percentages of the exported screenshot. */
const NOTE_SCREEN = {
  src: `${ASSET_PATH}/encounter-note.png`,
  width: 2048,
  height: 1275,
  alt: 'Encounter, Session #4: a patient header above the note, a left-hand list of the 14 note sections, and the Session Information, Treatment Context, Patient Check-In and Session Summary blocks',
  notes: [
    {
      x: 12,
      y: 71.9,
      title: 'Section-based navigation',
      text: 'The 14 sections sit in a left-hand list, so providers can move directly to the relevant part of the encounter.',
    },
    {
      x: 55,
      y: 19.3,
      title: 'A pinned patient header',
      text: 'Name, MRN, contact details and patient, episode and admin status stay above the note instead of being something to scroll back to.',
    },
    {
      x: 55,
      y: 76.9,
      title: 'Focused documentation blocks',
      text: 'Each section is its own titled block, with session information first and the fields to complete below it.',
    },
  ],
}

const CHART_SCREENS = [
  {
    src: `${ASSET_PATH}/patient-assessments.png`,
    alt: 'Patient chart, Assessments tab: score cards for GAD-7, PHQ-9, PCL-5, ISI and PSS-10, an Action Required list and an assessment history table',
    title: 'Assessments',
    text: 'Scores and trends first, with items that need action called out above the history.',
  },
  {
    src: `${ASSET_PATH}/patient-episodes.png`,
    alt: 'Patient chart, Episodes tab: episode status, treatment plans, participants, visit notes, assigned slot and care team',
    title: 'Episodes',
    text: 'Treatment plans, participants, visit notes and care team on one screen.',
  },
]

function ClinicalStory() {
  return (
    <div className="avail clin">
      <header className="avail__intro">
        <p className="ds-text-label avail__kicker">Clinical documentation &amp; provider workspace</p>
        <h2 className="ds-text-h3">Documenting a session shouldn&apos;t mean losing sight of the patient.</h2>
        <p className="ds-text-body">
          Clinical encounter notes brought together 14 sections of information. The challenge was
          to make that complexity easier to navigate while keeping the patient&apos;s context
          accessible throughout documentation.
        </p>
      </header>

      <Reveal>
        <h3 className="ds-text-h4">Two things needed attention at once.</h3>
        <div className="avail__types">
          {CHALLENGES.map((item) => (
            <div className="avail__type" key={item.title}>
              <p className="avail__type-label">{item.title}</p>
              <p className="ds-text-body-small">{item.text}</p>
            </div>
          ))}
        </div>
        <ol className="clin__chips" aria-label="The 14 sections of a session note">
          {NOTE_SECTIONS.map((label, i) => (
            <li key={label}>
              <span className="clin__chip-n">{String(i + 1).padStart(2, '0')}</span>
              {label}
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal>
        <Decision
          n="01"
          title="Make the note easier to navigate, without losing context."
          lead="Organise the 14 sections into a navigable structure, and keep the patient visible while the provider moves through it."
        >
          <Annotated screen={NOTE_SCREEN} />
        </Decision>
      </Reveal>

      <Reveal>
        <Decision
          n="02"
          title="The same patient context, across the chart."
          lead="The patient header carries beyond the note, so the provider keeps their bearings as they move between the screens they work in most."
        >
          <div className="avail__support clin__support">
            {CHART_SCREENS.map((item) => (
              <figure className="avail__support-item" key={item.title}>
                <div className="avail__support-frame">
                  <a href={item.src} target="_blank" rel="noreferrer" aria-label={`Open ${item.title} full size`}>
                    <img src={item.src} alt={item.alt} width="2048" height="1278" loading="lazy" />
                  </a>
                </div>
                <figcaption>
                  <span className="avail__note-title">{item.title}</span>
                  <span className="avail__note-text">{item.text}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </Decision>
      </Reveal>

      <Reveal>
        <p className="ds-text-body">
          <strong>Outcome.</strong> Fourteen sections of clinical detail organised into a
          workspace a provider can navigate mid-session, rather than a long form to scroll
          through.
        </p>
      </Reveal>
    </div>
  )
}

export default ClinicalStory
