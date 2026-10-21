import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import './DesignSystemStory.css'

/* Swatches sampled from the exported colour sheet, 01 (lightest) to 10. */
const PALETTES = [
  {
    name: 'Primary',
    main: 7,
    colors: ['#e0eef7', '#cde4f4', '#9ec5e4', '#7daed6', '#5a8ec7', '#4671a8', '#3e6296', '#304476', '#1a2b56', '#1f2a48'],
  },
  {
    name: 'Success',
    colors: ['#e9fbef', '#c5f0d5', '#9edfb7', '#72c899', '#4caf76', '#3c9b61', '#2f7e4e', '#24673c', '#1c5431', '#154025'],
  },
  {
    name: 'Warning',
    colors: ['#fdf4e5', '#fbe1be', '#fac38d', '#f4a45d', '#f18a3f', '#e37828', '#c9641c', '#a95413', '#89430f', '#6b340d'],
  },
  {
    name: 'Error',
    colors: ['#fceced', '#f7d7da', '#f3bfc3', '#f2999f', '#ee7179', '#ea4a52', '#da363f', '#c72c32', '#a52228', '#871a20'],
  },
  {
    name: 'Grey',
    colors: ['#f5f5f5', '#e9e9e9', '#dbdbdb', '#a5a5a5', '#7c7c7c', '#5e5e5e', '#4f4f4f', '#383838', '#2a2a2a', '#1e2126'],
  },
  {
    name: 'Stroke',
    colors: ['#f7f6fb', '#f3f2f8', '#e2e1e7', '#d2d1d7', '#c6c6c8', '#bfbec3', '#a2a1a7', '#8e8e93', '#76757b', '#636267'],
  },
  {
    name: 'Data viz',
    labels: ['Gray', 'Cyan', 'Yellow', 'Pink', 'Teal', 'Purple', 'Orange', 'Red', 'Green', 'Blue'],
    colors: ['#c6c6c8', '#7fc8d7', '#f4d279', '#da85a4', '#5ea8a9', '#a88ac6', '#e6a156', '#e16b6b', '#5aae72', '#4c89d9'],
  },
]

const TYPE_SIZES = ['56', '48', '40', '32', '24', '18', '16', '14', '12']

function Tile({ kind, title, className = '', index = 0, children }) {
  return (
    <section className={`dsys__tile ${className}`} style={{ '--i': index }} aria-label={title}>
      <header className="dsys__tile-head">
        <span className="dsys__tile-title">{title}</span>
        <span className={`dsys__tile-kind dsys__tile-kind--${kind}`}>{kind === 'foundation' ? 'Foundation' : 'Component'}</span>
      </header>
      {children}
    </section>
  )
}

function ColorTile() {
  const [hover, setHover] = useState(null)
  const readout = hover
    ? `${hover.family} ${String(hover.index + 1).padStart(2, '0')}${hover.main ? ' (main)' : ''} · ${hover.color.toUpperCase()}`
    : 'Hover a swatch'

  return (
    <div className="dsys__color">
      {PALETTES.map((palette) => (
        <div className="dsys__color-row" key={palette.name}>
          <span className="dsys__color-name">{palette.name}</span>
          <div className="dsys__swatches">
            {palette.colors.map((color, index) => {
              const label = palette.labels ? palette.labels[index] : null
              const main = palette.main === index
              const info = { family: label ? `${palette.name} · ${label}` : palette.name, index, color, main }
              return (
                <button
                  type="button"
                  key={color + index}
                  className={`dsys__swatch ${main ? 'dsys__swatch--main' : ''}`}
                  style={{ backgroundColor: color }}
                  aria-label={`${info.family} ${index + 1} ${color}`}
                  onMouseEnter={() => setHover(info)}
                  onFocus={() => setHover(info)}
                  onMouseLeave={() => setHover(null)}
                  onBlur={() => setHover(null)}
                />
              )
            })}
          </div>
        </div>
      ))}
      <p className="dsys__readout" aria-live="polite">
        {readout}
      </p>
    </div>
  )
}

function TypeTile() {
  return (
    <div className="dsys__type">
      <p className="dsys__type-aa">Aa</p>
      <p className="dsys__type-name">Poppins</p>
      <p className="dsys__type-weights">
        <span style={{ fontWeight: 600 }}>Semibold</span>
        <span style={{ fontWeight: 500 }}>Medium</span>
        <span style={{ fontWeight: 400 }}>Regular</span>
      </p>
      <p className="dsys__type-sizes" aria-label="Type scale in pixels">
        {TYPE_SIZES.map((size) => (
          <span key={size}>{size}</span>
        ))}
      </p>
    </div>
  )
}

function GridTile() {
  return (
    <div className="dsys__grid">
      <div className="dsys__canvas" role="img" aria-label="Desktop layout: a top header, a side nav and twelve columns">
        <div className="dsys__canvas-header" />
        <div className="dsys__canvas-side" />
        <div className="dsys__canvas-cols">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
      </div>
      <p className="dsys__grid-spec">
        <strong>12 columns</strong> · 16px gutter · 1440px desktop
      </p>
    </div>
  )
}

function ButtonsTile() {
  return (
    <div className="dsys__buttons">
      <button type="button" className="dsys__btn dsys__btn--filled">
        <span className="dsys__btn-dot" /> Button
      </button>
      <button type="button" className="dsys__btn dsys__btn--filled" disabled>
        <span className="dsys__btn-dot" /> Button
      </button>
      <button type="button" className="dsys__btn dsys__btn--outlined">
        <span className="dsys__btn-dot" /> Button
      </button>
      <button type="button" className="dsys__btn dsys__btn--neutral">
        <span className="dsys__btn-dot" /> Button
      </button>
      <button type="button" className="dsys__btn dsys__btn--text">
        <span className="dsys__btn-dot" /> Button
      </button>
      <button type="button" className="dsys__btn dsys__btn--filled dsys__btn--icon" aria-label="Icon-only button">
        <span className="dsys__btn-dot" />
      </button>
    </div>
  )
}

function InputsTile() {
  return (
    <div className="dsys__inputs">
      <label className="dsys__field">
        <span className="dsys__field-label">
          Email <b>*</b>
        </span>
        <input className="dsys__input" defaultValue="johndoe@gmail.com" aria-describedby="dsys-hint" />
        <span className="dsys__hint" id="dsys-hint">
          Hint text
        </span>
      </label>
      <label className="dsys__field">
        <span className="dsys__field-label">
          Card number <b>*</b>
        </span>
        <input className="dsys__input dsys__input--error" defaultValue="1234-3456-6789" aria-invalid="true" aria-describedby="dsys-error" />
        <span className="dsys__hint dsys__hint--error" id="dsys-error">
          Error text
        </span>
      </label>
    </div>
  )
}

function Check({ state, onClick, label }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={state === 'mixed' ? 'mixed' : state === 'on'}
      className={`dsys__check dsys__check--${state}`}
      onClick={onClick}
      aria-label={label}
    >
      {state === 'on' && (
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 6.2l2.4 2.4 4.6-5" />
        </svg>
      )}
      {state === 'mixed' && (
        <svg viewBox="0 0 12 12" aria-hidden="true">
          <path d="M3 6h6" />
        </svg>
      )}
    </button>
  )
}

function SelectionTile() {
  const [checks, setChecks] = useState(['on', 'off', 'mixed'])
  const [radio, setRadio] = useState(1)
  const [toggles, setToggles] = useState([true, false])
  const next = { off: 'on', on: 'mixed', mixed: 'off' }

  return (
    <div className="dsys__selection">
      <div className="dsys__sel-row">
        {checks.map((state, i) => (
          <Check
            key={i}
            state={state}
            label={`Checkbox ${i + 1}`}
            onClick={() => setChecks((c) => c.map((v, j) => (j === i ? next[v] : v)))}
          />
        ))}
        <span className="dsys__sel-label">Checkbox</span>
      </div>
      <div className="dsys__sel-row" role="radiogroup" aria-label="Radio example">
        {[0, 1, 2].map((i) => (
          <button
            type="button"
            key={i}
            role="radio"
            aria-checked={radio === i}
            aria-label={`Radio ${i + 1}`}
            className={`dsys__radio ${radio === i ? 'dsys__radio--on' : ''}`}
            onClick={() => setRadio(i)}
          />
        ))}
        <span className="dsys__sel-label">Radio</span>
      </div>
      <div className="dsys__sel-row">
        {toggles.map((on, i) => (
          <button
            type="button"
            key={i}
            role="switch"
            aria-checked={on}
            aria-label={`Toggle ${i + 1}`}
            className={`dsys__toggle ${on ? 'dsys__toggle--on' : ''}`}
            onClick={() => setToggles((t) => t.map((v, j) => (j === i ? !v : v)))}
          />
        ))}
        <span className="dsys__sel-label">Toggle</span>
      </div>
    </div>
  )
}

const SEGMENTS = ['Overview', 'Schedule', 'Billing']

function TabsTableTile() {
  const [segment, setSegment] = useState(0)
  const [checked, setChecked] = useState('off')

  return (
    <div className="dsys__tabs-table">
      <div className="dsys__segments" role="tablist" aria-label="Segmented tabs example">
        {SEGMENTS.map((label, i) => (
          <button
            type="button"
            key={label}
            role="tab"
            aria-selected={segment === i}
            className={`dsys__segment ${segment === i ? 'dsys__segment--on' : ''}`}
            onClick={() => setSegment(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="dsys__cell dsys__cell--head">
        <Check state="off" label="Select all" onClick={() => {}} />
        <span className="dsys__cell-text">
          <strong>Title</strong>
        </span>
        <span className="dsys__sort" aria-hidden="true">
          ↓↑
        </span>
      </div>
      <div className="dsys__cell">
        <Check state={checked} label="Select row" onClick={() => setChecked((c) => (c === 'on' ? 'off' : 'on'))} />
        <span className="dsys__avatar" aria-hidden="true">
          JD
        </span>
        <span className="dsys__cell-text">
          <strong>Title</strong>
        </span>
        <span className="dsys__badge">Badge</span>
      </div>
    </div>
  )
}

function DesignSystemStory() {
  return (
    <div className="avail dsys">
      <header className="avail__intro">
        <p className="ds-text-label avail__kicker">Design system</p>
        <h2 className="ds-text-h3">The design system behind the flows.</h2>
        <p className="ds-text-body">
          Alongside the flows, I created the foundations and components the designs draw from. These
          are the foundations and a few of the components I used throughout. There are many more.
        </p>
      </header>

      <Reveal>
        <div className="dsys__board">
          <div className="dsys__bento">
            <Tile kind="foundation" title="Color" className="dsys__t-color" index={0}>
              <ColorTile />
            </Tile>
            <Tile kind="foundation" title="Typography" className="dsys__t-type" index={1}>
              <TypeTile />
            </Tile>
            <Tile kind="foundation" title="Layout grid" className="dsys__t-grid" index={2}>
              <GridTile />
            </Tile>
            <Tile kind="component" title="Buttons" className="dsys__t-small" index={3}>
              <ButtonsTile />
            </Tile>
            <Tile kind="component" title="Inputs" className="dsys__t-small" index={4}>
              <InputsTile />
            </Tile>
            <Tile kind="component" title="Selection" className="dsys__t-small" index={5}>
              <SelectionTile />
            </Tile>
            <Tile kind="component" title="Tabs/Table" className="dsys__t-small" index={6}>
              <TabsTableTile />
            </Tile>
          </div>
          <p className="dsys__note">
            <span aria-hidden="true">+</span>A small selection, rebuilt live from my component sheets. The library has many more
            components.
          </p>
        </div>
      </Reveal>
    </div>
  )
}

export default DesignSystemStory
