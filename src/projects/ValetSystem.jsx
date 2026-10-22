import { useState } from 'react'
import { ImageFrame } from '../design-system'
import './ValetSystem.css'

const BASE = '/images/projects/valet-loop/field-flow/'

// Colours sampled from the final screens.
const PRIMARY = '#086CEE'

const PRIMARY_USES = [
  'Primary actions',
  'Active tabs and navigation',
  'Links',
  'Sheet headers',
]

const MEANINGS = [
  { name: 'In progress', fg: '#086CEE', bg: '#D7F0FF', use: 'Work underway' },
  { name: 'Upcoming', fg: '#793EF0', bg: '#F0E9FF', use: 'Work scheduled' },
  { name: 'Success', fg: '#049B22', bg: '#CDF9CA', use: 'Done and confirmed' },
  { name: 'Error', fg: '#CE0718', bg: '#FFF2F3', use: 'Failed or destructive' },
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
        With eight roles, the screens could easily have drifted apart. So I kept the shared
        pieces few and fixed. Roles differ in what they see and do, never in how the product
        behaves.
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
        <h3 className="ds-text-label vls__label">Colour carries meaning</h3>
        <ul className="vls__meanings">
          {MEANINGS.map(({ name, fg, bg, use }) => (
            <li className="vls__meaning" key={name}>
              <span className="vls__chip" style={{ color: fg, backgroundColor: bg }}>
                {name}
              </span>
              <span className="ds-text-body-small vls__use">{use}</span>
              <span className="ds-text-caption vls__hex">
                {fg}
              </span>
            </li>
          ))}
        </ul>
      </div>

      <div className="vls__group">
        <h3 className="ds-text-label vls__label">One button hierarchy</h3>
        <div className="vls__buttons" style={{ '--vls-primary': PRIMARY }}>
          <button type="button" className="vls__btn vls__btn--primary">
            Primary
          </button>
          <button type="button" className="vls__btn vls__btn--outline">
            Outlined
          </button>
          <button type="button" className="vls__btn vls__btn--danger">
            Destructive
          </button>
          <button type="button" className="vls__btn vls__btn--primary" disabled>
            Disabled
          </button>
          <button type="button" className="vls__btn vls__btn--text">
            Text link
          </button>
        </div>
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
