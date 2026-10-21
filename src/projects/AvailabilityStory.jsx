import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import './AvailabilityStory.css'

const ASSET_PATH = '/images/projects/envera-health'

const RESULTS_SRC = `${ASSET_PATH}/availability-results.png`

const BOOKING_TYPES = [
  {
    label: 'Reserved slot',
    tone: 'slot',
    text: 'A fixed weekly time, schedulable now. Staff need to see whether that time holds across the whole requested period, not just on its first date.',
    crop: { x: 870, y: 361, w: 345, h: 44 },
    alt: 'Results pill: 02:00-03:00 PM Slot, 8/8 weeks',
  },
  {
    label: 'Flexible fill',
    tone: 'flex',
    text: "Openings most weeks, with the clinician confirming. Staff need a way to explore workable windows when the booking isn't tied to one fixed time.",
    crop: { x: 1600, y: 361, w: 345, h: 44 },
    alt: 'Results pill: 09:30-11:00 AM Flexible, 3/8 weeks',
  },
]

const QUESTIONS = [
  {
    title: 'The requested period',
    text: 'What does availability look like across the full duration?',
  },
  {
    title: 'Existing bookings',
    text: 'How do weeks that are already booked change the options?',
  },
  {
    title: 'The booking approach',
    text: 'How should staff weigh reserved slots against flexible fills?',
  },
]

const RHYTHM = [
  { n: '01', title: 'Search', text: 'Define what the patient needs.' },
  { n: '02', title: 'Evaluate', text: 'Compare availability across clinicians and weeks.' },
  { n: '03', title: 'Proceed', text: 'Select an option with the context it needs.' },
]

/* Marker positions are percentages of the screenshot, measured against
   the exported image so they stay pinned to the control they describe
   at any rendered size. */
const SCREENS = {
  search: {
    src: `${ASSET_PATH}/availability-criteria.png`,
    width: 2168,
    height: 1353,
    alt: 'Check Availability screen: patient, five selected clinicians, preferred days, time range, treatment frequency, scheduling preference, session length, time zone and start date',
    notes: [
      {
        x: 40,
        y: 43.4,
        title: 'Clinicians, compared together',
        text: 'Several clinicians go into one search. Each keeps its colour into the results.',
      },
      {
        x: 85,
        y: 24.2,
        title: "The patient's constraints",
        text: 'Days, time range, frequency, session length and time zone are set once, up front.',
      },
      {
        x: 78,
        y: 52.4,
        title: 'Booking type as a choice',
        text: 'Reserved slot, flexible fill, or either, so results match how the patient needs to book.',
      },
    ],
  },
  results: {
    src: RESULTS_SRC,
    width: 2168,
    height: 1353,
    alt: 'Availability Results: a grid of five clinicians against Monday to Thursday, with Slot and Flexible openings marked by how many of the next eight weeks they are open',
    notes: [
      {
        x: 78.5,
        y: 12.8,
        title: 'Criteria stay with the results',
        text: 'Frequency, session length, days, hours, time zone and review window sit above the grid, with Edit Search alongside.',
      },
      {
        x: 16.5,
        y: 38.6,
        title: 'Capacity beside availability',
        text: 'Each clinician shows DBH hours against scheduled hours and a Full or Available status, so workload is visible without leaving the screen.',
      },
      {
        x: 52,
        y: 36,
        title: 'Type and duration on every opening',
        text: 'Slot or Flexible, plus how many of the next 8 weeks it is open. Days with no openings are hatched out.',
      },
    ],
  },
  options: {
    src: `${ASSET_PATH}/availability-options.png`,
    width: 824,
    height: 624,
    alt: 'Availability Options panel for Arlene McCoy: a reserved slot on Tuesdays at 2:00 PM with an eight-week availability strip',
    notes: [
      {
        x: 68,
        y: 14.7,
        title: 'Clinician context carries over',
        text: 'The same hours summary and an earliest start date keep the decision anchored to who is being booked.',
      },
      {
        x: 48.5,
        y: 31.3,
        title: 'The option in plain terms',
        text: "Day, time, cadence and start date in the patient's time zone, with the clinician's local time alongside.",
      },
      {
        x: 45,
        y: 51.6,
        title: 'Week-by-week availability',
        text: 'Eight week markers show whether a recurring time holds across the review period.',
      },
    ],
  },
}

const SUPPORTING = [
  {
    key: 'edit',
    src: `${ASSET_PATH}/availability-edit-search.png`,
    width: 924,
    height: 584,
    alt: 'Edit Search Criteria dialog with the same fields as the original search',
    title: 'Edit without starting over',
    text: 'Edit Search reopens the same criteria, so staff adjust a day or a time range instead of rebuilding the search.',
  },
  {
    key: 'sort',
    src: `${ASSET_PATH}/availability-sort.png`,
    width: 256,
    height: 176,
    alt: 'Sort menu: Earliest start date, Best recurring slot match, Most flexible availability, Clinician name',
    title: 'Sort by what matters',
    text: 'Earliest start, best recurring match, most flexible, or by name.',
  },
  {
    key: 'legend',
    src: `${ASSET_PATH}/availability-legend.png`,
    width: 340,
    height: 136,
    alt: 'Legend: Reserved slot is a fixed weekly time, schedulable now. Flexible fill is openings most weeks, clinician confirms.',
    title: 'A built-in legend',
    text: 'The info icon explains both booking types in a line each.',
  },
]

/* Crops a region out of the results screenshot (measured on a 2000px-wide
   render) so the booking-type cards show real UI rather than a drawing. */
function Crop({ x, y, w, h, alt }) {
  return (
    <div className="avail__crop" style={{ aspectRatio: `${w} / ${h}` }}>
      <img
        src={RESULTS_SRC}
        alt={alt}
        loading="lazy"
        className="avail__crop-img"
        style={{
          width: `${(2000 / w) * 100}%`,
          left: `${(-x / w) * 100}%`,
          top: `${(-y / h) * 100}%`,
        }}
      />
    </div>
  )
}

/* One annotated screenshot: numbered markers pinned on the image, with a
   matching numbered list. Hovering or focusing a note lights its marker. */
function Annotated({ screen, layout = 'stack' }) {
  const [active, setActive] = useState(null)

  return (
    <div className={`avail__annotated avail__annotated--${layout}`}>
      <div className="avail__shot">
        <div className="avail__shot-inner">
        <a
          href={screen.src}
          target="_blank"
          rel="noreferrer"
          className="avail__shot-link"
          aria-label="Open screenshot full size"
        >
          <img
            src={screen.src}
            alt={screen.alt}
            width={screen.width}
            height={screen.height}
            loading="lazy"
            className="avail__shot-img"
          />
        </a>
        {screen.notes.map((note, i) => (
          <span
            key={note.title}
            aria-hidden="true"
            className={`avail__marker ${active === i ? 'avail__marker--active' : ''}`}
            style={{ left: `${note.x}%`, top: `${note.y}%` }}
          >
            {i + 1}
          </span>
        ))}
        </div>
      </div>

      <ol className="avail__notes">
        {screen.notes.map((note, i) => (
          <li
            key={note.title}
            className="avail__note"
            tabIndex={0}
            onMouseEnter={() => setActive(i)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(i)}
            onBlur={() => setActive(null)}
          >
            <span className="avail__note-n">{i + 1}</span>
            <div>
              <p className="avail__note-title">{note.title}</p>
              <p className="avail__note-text">{note.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Decision({ n, title, lead, children }) {
  return (
    <div className="avail__decision">
      <header className="avail__decision-head">
        <p className="ds-text-label avail__kicker">Step {n}</p>
        <h3 className="ds-text-h4">{title}</h3>
        <p className="ds-text-body avail__lead-sm">{lead}</p>
      </header>
      {children}
    </div>
  )
}

function AvailabilityStory() {
  return (
    <div className="avail">
      <header className="avail__intro">
        <p className="ds-text-label avail__kicker">Front-desk availability</p>
        <h2 className="ds-text-h3">Finding an appointment was only half the problem.</h2>
        <p className="ds-text-body">
          A patient needs to book with a provider. But depending on the appointment type, finding
          a suitable time means more than checking whether a calendar has an opening.
        </p>
      </header>

      <Reveal>
        <h3 className="ds-text-h4">Two ways to book, two ways to read availability.</h3>
        <div className="avail__types">
          {BOOKING_TYPES.map((type) => (
            <div className={`avail__type avail__type--${type.tone}`} key={type.label}>
              <Crop {...type.crop} alt={type.alt} />
              <p className="avail__type-label">{type.label}</p>
              <p className="ds-text-body-small">{type.text}</p>
            </div>
          ))}
        </div>
      </Reveal>

      <Reveal>
        <h3 className="ds-text-h4">An open slot didn&apos;t tell the whole story.</h3>
        <p className="ds-text-body">
          A clinician might be free at the start of a requested period, while existing bookings
          affect what is possible across the rest of it. Staff needed to understand those
          constraints before moving ahead with a booking.
        </p>
        <ul className="avail__questions" aria-label="Questions the workflow needed to address">
          {QUESTIONS.map((q) => (
            <li key={q.title}>
              <p className="avail__q-title">{q.title}</p>
              <p className="ds-text-body-small">{q.text}</p>
            </li>
          ))}
        </ul>
      </Reveal>

      <Reveal>
        <h3 className="ds-text-h4">So the search needed to do more than find a time.</h3>
        <p className="ds-text-body">
          The design needed to help staff evaluate a booking in context, understand the options,
          and move toward a suitable choice without checking each clinician&apos;s calendar by
          hand. Three screens carry that: search, evaluate, proceed.
        </p>
        <ol className="avail__rhythm">
          {RHYTHM.map((step) => (
            <li key={step.n}>
              <span className="avail__rhythm-n">{step.n}</span>
              <div>
                <p className="avail__q-title">{step.title}</p>
                <p className="ds-text-body-small">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal>
        <Decision
          n="01"
          title="Start from what the patient needs."
          lead="The search captures the patient's booking needs before staff evaluate any clinician's availability."
        >
          <Annotated screen={SCREENS.search} />
        </Decision>
      </Reveal>

      <Reveal>
        <Decision
          n="02"
          title="Make availability easier to evaluate."
          lead="For recurring bookings the requested period matters. Staff assess options in context rather than relying on a single open time."
        >
          <Annotated screen={SCREENS.results} />
          <div className="avail__support">
            {SUPPORTING.map((item) => (
              <figure className={`avail__support-item avail__support-item--${item.key}`} key={item.key}>
                <div className="avail__support-frame">
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                  />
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
        <Decision
          n="03"
          title="Keep the path to booking clear."
          lead="Once staff have reviewed the options, the interface keeps the next step understandable without losing the context of the search."
        >
          <Annotated screen={SCREENS.options} layout="side" />
          <p className="avail__caveat">
            <strong>Set expectations honestly.</strong> The panel states that choosing an option
            does not hold the time, and that it is re-checked at CRM onboarding.
          </p>
        </Decision>
      </Reveal>

      <Reveal>
        <p className="ds-text-body">
          <strong>Outcome.</strong> A dedicated availability workflow that turns a
          multi-constraint search into a comparable set of bookable options, instead of leaving
          that comparison to whoever is checking calendars by hand.
        </p>
      </Reveal>
    </div>
  )
}

export default AvailabilityStory
