import { useState } from 'react'
import { ImageFrame } from '../design-system'
import './ValetSystem.css'

const BASE = '/images/projects/valet-loop/field-flow/'

// Colours sampled from the final screens.
const PRIMARY = '#086CEE'

const PRIMARY_USES = ['Primary actions', 'Active tabs and navigation', 'Links', 'Sheet headers']

const STATUS = {
  progress: { label: 'In Progress', fg: '#086CEE', bg: '#D7F0FF' },
  upcoming: { label: 'Upcoming', fg: '#793EF0', bg: '#F0E9FF' },
}

const MEANINGS = [
  { name: 'Underway', fg: '#086CEE', bg: '#D7F0FF' },
  { name: 'Upcoming', fg: '#793EF0', bg: '#F0E9FF' },
  { name: 'Done', fg: '#049B22', bg: '#CDF9CA' },
  { name: 'Problem', fg: '#CE0718', bg: '#FFF2F3' },
]

const DIALOGS = [
  { file: 'clock-in-successful.png', alt: 'Success dialog: clock-in successful', caption: 'Success' },
  { file: 'selfie-failed.png', alt: 'Error dialog: selfie verification failed', caption: 'Error' },
  { file: 'geofence-not-entered.png', alt: 'Blocked dialog: geofence not entered', caption: 'Blocked' },
  { file: 'qr-scan-failed.png', alt: 'Error dialog with two actions: QR scan failed', caption: 'Two actions' },
]

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
}

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...stroke}>
    <path d="M4 11.5 12 4l8 7.5V19a1 1 0 0 1-1 1h-4v-5H9v5H5a1 1 0 0 1-1-1z" />
  </svg>
)

const ListIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...stroke}>
    <path d="M9 6h11M9 12h11M9 18h11M4.5 6h.01M4.5 12h.01M4.5 18h.01" />
  </svg>
)

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" {...stroke}>
    <rect x="4" y="5" width="16" height="15" rx="2" />
    <path d="M8 3v4M16 3v4M4 10h16" />
  </svg>
)

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" {...stroke}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z" />
  </svg>
)

// The rules behind each part of the card. `id` links a rule to its pin.
const RULES = [
  {
    id: 'tab',
    title: 'Blue marks where you are',
    body: 'The active tab, the active nav item and the main action all use the same blue, so one colour does one job.',
  },
  {
    id: 'status',
    title: 'Colour means something',
    body: 'Tap the status. Blue is work underway, purple is upcoming, green is done and red is a problem.',
    chips: true,
  },
  {
    id: 'details',
    title: 'Small label, strong value',
    body: 'People scan the values first and only read a label when they are unsure.',
  },
  {
    id: 'call',
    title: 'Contact sits beside the person',
    body: 'Calling the regional manager is one tap, right next to their name.',
  },
  {
    id: 'action',
    title: 'One main action, sometimes locked',
    body: 'Tap the button. When the work is not ready, the action greys out instead of disappearing.',
  },
]

const DETAILS = [
  ['Task ID', 'T-001-20250221'],
  ['Jobsite', 'Salão de festas'],
  ['Task type', 'One day task'],
  ['Client name', 'Client 1'],
]

// A real task card built from the system. Pins and the rule list point at
// the same parts, so either one can explain the other.
function Anatomy() {
  const [active, setActive] = useState(null)
  const [tab, setTab] = useState('details')
  const [status, setStatus] = useState('progress')
  const [locked, setLocked] = useState(false)

  const part = (id) => `vls__part${active === id ? ' is-active' : ''}${active && active !== id ? ' is-dim' : ''}`
  const focus = (id) => ({
    onMouseEnter: () => setActive(id),
    onMouseLeave: () => setActive(null),
    onFocus: () => setActive(id),
    onBlur: () => setActive(null),
  })
  const pin = (n) => (
    <span className="vls__pin" aria-hidden="true">
      {n}
    </span>
  )
  const { label, fg, bg } = STATUS[status]

  return (
    <div className="vls__anatomy">
      <div className="vls__card-wrap">
        <div className="vls__task" style={{ '--vls-primary': PRIMARY }}>
          <div className={part('tab')} {...focus('tab')}>
            {pin(1)}
            <div className="vls__tabs" role="tablist">
              {['details', 'map'].map((id) => (
                <button
                  type="button"
                  key={id}
                  role="tab"
                  aria-selected={tab === id}
                  className={tab === id ? 'is-on' : ''}
                  onClick={() => setTab(id)}
                >
                  {id === 'details' ? 'Details' : 'Map'}
                </button>
              ))}
            </div>
          </div>

          <div className="vls__title-row">
            <div>
              <p className="vls__task-title">Pet waste Collection</p>
              <p className="vls__task-by">Assigned by: Marvin McKinney</p>
            </div>
            <div className={part('status')}>
              {pin(2)}
              <button
                type="button"
                className="vls__status"
                style={{ color: fg, backgroundColor: bg }}
                onClick={() => setStatus(status === 'progress' ? 'upcoming' : 'progress')}
                {...focus('status')}
              >
                {label}
              </button>
            </div>
          </div>

          <div className={part('details')} {...focus('details')} tabIndex={0}>
            {pin(3)}
            <dl className="vls__details">
              {DETAILS.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="vls__manager">
            <div>
              <p className="vls__label-sm">Regional Manager</p>
              <p className="vls__value">Jacob Jones</p>
            </div>
            <div className={part('call')}>
              {pin(4)}
              <button type="button" className="vls__call" aria-label="Call Jacob Jones" {...focus('call')}>
                <PhoneIcon />
              </button>
            </div>
          </div>

          <div className={part('action')}>
            {pin(5)}
            <button
              type="button"
              className="vls__main"
              disabled={locked}
              aria-pressed={locked}
              onClick={() => setLocked(true)}
              {...focus('action')}
            >
              {locked ? 'Clock Out' : 'Clock In'}
            </button>
          </div>
          {locked && (
            <button type="button" className="vls__reset" onClick={() => setLocked(false)}>
              Reset
            </button>
          )}
        </div>
      </div>

      <ol className="vls__rules">
        {RULES.map(({ id, title, body, chips }, index) => (
          <li key={id}>
            <button
              type="button"
              className={`vls__rule${active === id ? ' is-active' : ''}`}
              {...focus(id)}
            >
              <span className="vls__rule-n">{index + 1}</span>
              <span className="vls__rule-text">
                <span className="vls__rule-title">{title}</span>
                <span className="vls__rule-body">{body}</span>
                {chips && (
                  <span className="vls__chips">
                    {MEANINGS.map(({ name, fg: f, bg: b }) => (
                      <span key={name} style={{ color: f, backgroundColor: b }}>
                        {name}
                      </span>
                    ))}
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  )
}

// Small controls with the states from the product. Interactive, like the product.
function Controls() {
  const [nav, setNav] = useState('active')
  const [view, setView] = useState('list')
  const [checked, setChecked] = useState(true)
  const [on, setOn] = useState(true)
  const [radio, setRadio] = useState('b')

  return (
    <div className="vls__controls">
      <div className="vls__control">
        <span className="vls__control-name">Navigation</span>
        <div className="vls__navitems">
          <button
            type="button"
            className={`vls__nav${nav === 'default' ? ' vls__nav--on' : ''}`}
            onClick={() => setNav('default')}
          >
            <HomeIcon /> Dashboard
          </button>
          <button
            type="button"
            className={`vls__nav${nav === 'active' ? ' vls__nav--on' : ''}`}
            onClick={() => setNav('active')}
          >
            <HomeIcon /> Dashboard
          </button>
        </div>
      </div>

      <div className="vls__control">
        <span className="vls__control-name">View switch</span>
        <div className="vls__segment" role="group" aria-label="View">
          <button
            type="button"
            aria-label="List view"
            aria-pressed={view === 'list'}
            className={view === 'list' ? 'is-on' : ''}
            onClick={() => setView('list')}
          >
            <ListIcon />
          </button>
          <button
            type="button"
            aria-label="Calendar view"
            aria-pressed={view === 'calendar'}
            className={view === 'calendar' ? 'is-on' : ''}
            onClick={() => setView('calendar')}
          >
            <CalendarIcon />
          </button>
        </div>
      </div>

      <div className="vls__control">
        <span className="vls__control-name">Checkbox</span>
        <div className="vls__row">
          <button
            type="button"
            role="checkbox"
            aria-checked={checked}
            aria-label="Checkbox"
            className={`vls__check${checked ? ' is-on' : ''}`}
            onClick={() => setChecked(!checked)}
          >
            {checked && (
              <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" {...stroke} strokeWidth="3">
                <path d="m5 12.5 4.5 4.5L19 7.5" />
              </svg>
            )}
          </button>
          <span className="vls__check vls__check--disabled" role="img" aria-label="Disabled checkbox" />
          <span className="vls__check vls__check--mixed" role="img" aria-label="Partly selected checkbox">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" {...stroke} strokeWidth="3">
              <path d="M6 12h12" />
            </svg>
          </span>
        </div>
      </div>

      <div className="vls__control">
        <span className="vls__control-name">Switch and radio</span>
        <div className="vls__row">
          <button
            type="button"
            role="switch"
            aria-checked={on}
            aria-label="Switch"
            className={`vls__switch${on ? ' is-on' : ''}`}
            onClick={() => setOn(!on)}
          >
            <span />
          </button>
          {['a', 'b'].map((id) => (
            <button
              type="button"
              key={id}
              role="radio"
              aria-checked={radio === id}
              aria-label={`Option ${id}`}
              className={`vls__radio${radio === id ? ' is-on' : ''}`}
              onClick={() => setRadio(id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

function ValetSystem() {
  return (
    <>
      <h2 className="ds-text-h3">A few shared pieces, used everywhere.</h2>
      <p className="ds-text-body">
        With eight roles, the screens could easily have drifted apart. So I kept the shared pieces
        few and fixed. Roles differ in what they see and do, never in how the product behaves.
      </p>

      <div className="vls__primary" style={{ '--vls-primary': PRIMARY }}>
        <div className="vls__primary-main">
          <span className="vls__primary-label">Primary</span>
          <span className="vls__primary-hex">{PRIMARY}</span>
        </div>
        <ul className="vls__uses" aria-label="Where the primary blue is used">
          {PRIMARY_USES.map((use) => (
            <li key={use}>{use}</li>
          ))}
        </ul>
      </div>

      <div className="vls__group">
        <h3 className="ds-text-label vls__label">Take a task card apart</h3>
        <Anatomy />
      </div>

      <div className="vls__group">
        <h3 className="ds-text-label vls__label">Small controls, clear states</h3>
        <Controls />
      </div>

      <div className="vls__group">
        <h3 className="ds-text-label vls__label">One dialog, every state</h3>
        <div className="vls__dialogs">
          {DIALOGS.map(({ file, alt, caption }) => (
            <ImageFrame
              key={file}
              ratio="auto"
              fit="contain"
              src={BASE + file}
              alt={alt}
              caption={caption}
            />
          ))}
        </div>
        <p className="ds-text-body">
          Every message has the same shape: an icon, a short title, one line of help and one clear
          action. Once you have seen one, you can read them all.
        </p>
      </div>
    </>
  )
}

export default ValetSystem
