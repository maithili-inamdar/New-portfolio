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

function ValetSystem() {
  return (
    <>
      <h2 className="ds-text-h3">One blue, a few rules, the same patterns everywhere.</h2>
      <p className="ds-text-body">
        With this many roles across web and mobile, the shared parts had to be dependable. I kept
        the system small, so differences between roles came from the information and actions they
        see, not from the interface changing under them.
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
                {fg} on {bg}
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
          Every message uses the same shape: an icon, a short title, one line of guidance and a
          clear action. Once someone has seen one, they can read all of them.
        </p>
      </div>
    </>
  )
}

export default ValetSystem
