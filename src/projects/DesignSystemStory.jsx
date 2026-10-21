import { useEffect, useRef, useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import './DesignSystemStory.css'

const ASSET_PATH = '/images/projects/envera-health'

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

const TYPE_SCALE = [
  { name: 'Page title', size: '56px', line: '120%', weight: 600, preview: 28, sample: 'Patient care' },
  { name: 'H1', size: '48px', line: '120%', weight: 600, preview: 24, sample: 'Patient care' },
  { name: 'H2', size: '40px', line: '120%', weight: 600, preview: 20, sample: 'Patient care' },
  { name: 'H3', size: '32px', line: '120%', weight: 600, preview: 16, sample: 'Patient care' },
  { name: 'Subtitle', size: '24px', line: '120%', weight: 500, preview: 14, sample: 'Patient care' },
  { name: 'Body', size: '24–10px', line: '150%', weight: 400, preview: 13, sample: 'Clear, readable body text' },
  { name: 'Buttons', size: '18–12px', line: '100%', weight: 500, preview: 13, sample: 'Button label' },
]

const WEIGHTS = [
  { label: 'Semibold', value: 600 },
  { label: 'Medium', value: 500 },
  { label: 'Regular', value: 400 },
]

const TABS = [
  { id: 'color', group: 'Foundations', label: 'Color' },
  { id: 'type', group: 'Foundations', label: 'Typography' },
  { id: 'grid', group: 'Foundations', label: 'Layout grid' },
  {
    id: 'button',
    group: 'Components',
    label: 'Buttons',
    src: `${ASSET_PATH}/ds-button.png`,
    width: 1360,
    height: 1060,
    frames: [
      { label: 'Filled', x: 30, y: 61, w: 1298, h: 216 },
      { label: 'Outlined', x: 30, y: 301, w: 1298, h: 216 },
      { label: 'Neutral', x: 30, y: 541, w: 1298, h: 216 },
      { label: 'Text', x: 30, y: 781, w: 1298, h: 216 },
    ],
    caption: 'Filled, outlined, neutral and text styles in three sizes, with icon-only and disabled versions.',
  },
  {
    id: 'input',
    group: 'Components',
    label: 'Inputs',
    src: `${ASSET_PATH}/ds-input.png`,
    width: 3150,
    height: 810,
    frames: [
      { label: 'Default', x: 76, y: 66, w: 720, h: 634 },
      { label: 'Filled', x: 836, y: 66, w: 719, h: 634 },
      { label: 'Disabled', x: 1595, y: 66, w: 721, h: 634 },
      { label: 'Error', x: 2355, y: 66, w: 721, h: 634 },
    ],
    caption: 'Text, card and multi-select fields with default, filled, disabled and error states, each with hint text.',
  },
  {
    id: 'checkbox',
    group: 'Components',
    label: 'Checkbox',
    src: `${ASSET_PATH}/ds-checkbox.png`,
    width: 1000,
    height: 640,
    frames: [
      { label: 'Unchecked', x: 651, y: 58, w: 249, h: 80 },
      { label: 'Checked', x: 651, y: 146, w: 249, h: 80 },
      { label: 'Indeterminate', x: 651, y: 322, w: 249, h: 80 },
      { label: 'Two sizes', x: 37, y: 423, w: 479, h: 183 },
    ],
    caption: 'Two sizes, with checked, indeterminate and disabled states, alone or with a label.',
  },
  {
    id: 'radio',
    group: 'Components',
    label: 'Radio',
    src: `${ASSET_PATH}/ds-radio.png`,
    width: 860,
    height: 460,
    frames: [
      { label: 'Unselected', x: 517, y: 58, w: 226, h: 80 },
      { label: 'Selected', x: 517, y: 146, w: 226, h: 80 },
      { label: 'Disabled', x: 517, y: 234, w: 226, h: 167 },
      { label: 'Two sizes', x: 40, y: 247, w: 333, h: 182 },
    ],
    caption: 'Two sizes, with selected and disabled states, alone or with a label.',
  },
  {
    id: 'toggle',
    group: 'Components',
    label: 'Toggle',
    src: `${ASSET_PATH}/ds-toggle.png`,
    width: 1080,
    height: 560,
    frames: [
      { label: 'Off', x: 700, y: 66, w: 267, h: 90 },
      { label: 'On', x: 700, y: 178, w: 267, h: 90 },
      { label: 'Disabled', x: 700, y: 289, w: 267, h: 203 },
      { label: 'Two sizes', x: 38, y: 312, w: 518, h: 214 },
    ],
    caption: 'Two sizes, on and off, with disabled states, alone or with a label.',
  },
  {
    id: 'tabs',
    group: 'Components',
    label: 'Tabs',
    src: `${ASSET_PATH}/ds-tabs.png`,
    width: 1760,
    height: 460,
    frames: [
      { label: 'Underline and filled', x: 61, y: 32, w: 1638, h: 159 },
      { label: 'Plain and segmented', x: 40, y: 256, w: 1680, h: 170 },
    ],
    caption: 'Underline, filled and segmented tab styles.',
  },
  {
    id: 'table',
    group: 'Components',
    label: 'Table cell',
    src: `${ASSET_PATH}/ds-table-cell.png`,
    width: 1060,
    height: 960,
    frames: [
      { label: 'Header', x: 71, y: 63, w: 918, h: 158 },
      { label: 'Actions', x: 71, y: 243, w: 918, h: 164 },
      { label: 'Badges', x: 71, y: 431, w: 918, h: 65 },
      { label: 'Rich row', x: 71, y: 520, w: 918, h: 97 },
      { label: 'Row menu', x: 71, y: 640, w: 918, h: 70 },
      { label: 'Radio and toggle', x: 71, y: 735, w: 918, h: 152 },
    ],
    caption: 'Building blocks for table rows: sortable headers, actions, badges, avatars, row menus, radio and toggle cells.',
  },
]

const FOUNDATION_CAPTIONS = {
  color: 'Ten-step scales for primary, status, grey and stroke colours, plus a data-visualisation set. Hover a swatch for its value.',
  type: 'Poppins, with a fixed scale of sizes and line heights from page titles down to buttons and links.',
  grid: 'A 12-column grid on a 1440px desktop canvas, with a 64px top header and a 64px side nav.',
}

function usePrefersReducedMotion() {
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  return reduced
}

/* A looping walkthrough of one component image: a spotlight moves through the
   states the image shows, with a chip per step. Pauses on hover and focus. */
function ComponentDemo({ tab }) {
  const [frame, setFrame] = useState(0)
  const [paused, setPaused] = useState(false)
  const reduced = usePrefersReducedMotion()
  const count = tab.frames.length

  useEffect(() => {
    setFrame(0)
  }, [tab.id])

  useEffect(() => {
    if (reduced || paused) return undefined
    const timer = setInterval(() => setFrame((f) => (f + 1) % count), 2200)
    return () => clearInterval(timer)
  }, [tab.id, paused, reduced, count])

  const current = tab.frames[frame] ?? tab.frames[0]
  const pad = 14
  const box = {
    left: `${((current.x - pad) / tab.width) * 100}%`,
    top: `${((current.y - pad) / tab.height) * 100}%`,
    width: `${((current.w + pad * 2) / tab.width) * 100}%`,
    height: `${((current.h + pad * 2) / tab.height) * 100}%`,
  }

  return (
    <div
      className="dsys__comp"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <a
        href={tab.src}
        target="_blank"
        rel="noreferrer"
        className="dsys__image-link"
        aria-label={`Open ${tab.label} full size`}
      >
        <img
          key={tab.id}
          src={tab.src}
          alt={`${tab.label} component states`}
          width={tab.width}
          height={tab.height}
          className="dsys__image"
          loading="lazy"
        />
        <span className="dsys__spot" style={box} aria-hidden="true" />
      </a>
      <div className="dsys__chips" role="group" aria-label={`${tab.label} states`}>
        {tab.frames.map((f, i) => (
          <button
            type="button"
            key={f.label}
            className={`dsys__chip ${i === frame ? 'dsys__chip--active' : ''}`}
            aria-pressed={i === frame}
            onClick={() => setFrame(i)}
          >
            {f.label}
          </button>
        ))}
      </div>
    </div>
  )
}

function ColorStage() {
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
              return (
                <button
                  type="button"
                  key={color + index}
                  className={`dsys__swatch ${main ? 'dsys__swatch--main' : ''}`}
                  style={{ backgroundColor: color }}
                  aria-label={`${palette.name} ${label ?? index + 1} ${color}`}
                  onMouseEnter={() => setHover({ family: label ? `${palette.name} · ${label}` : palette.name, index, color, main })}
                  onFocus={() => setHover({ family: label ? `${palette.name} · ${label}` : palette.name, index, color, main })}
                  onMouseLeave={() => setHover(null)}
                  onBlur={() => setHover(null)}
                />
              )
            })}
          </div>
        </div>
      ))}
      <p className="dsys__readout" aria-live="polite">{readout}</p>
    </div>
  )
}

function TypeStage() {
  return (
    <div className="dsys__type">
      <div className="dsys__specimen">
        <p className="dsys__specimen-label">Typeface</p>
        <p className="dsys__specimen-name">Poppins</p>
        <div className="dsys__weights">
          {WEIGHTS.map((w) => (
            <div key={w.label}>
              <span className="dsys__weight-aa" style={{ fontWeight: w.value }}>
                Aa
              </span>
              <span className="dsys__weight-label">
                {w.label}
              </span>
            </div>
          ))}
        </div>
        <p className="dsys__specimen-note">
          Clean letterforms that stay readable at small sizes, suited to data-dense screens like an EHR.
        </p>
      </div>

      <div className="dsys__scale" role="table" aria-label="Type scale">
        <div className="dsys__scale-head" role="row">
          <span>Style</span>
          <span>Preview (50%)</span>
          <span>Size · Line height</span>
        </div>
        {TYPE_SCALE.map((row) => (
          <div className="dsys__scale-row" role="row" key={row.name}>
            <span className="dsys__scale-meta">{row.name}</span>
            <span className="dsys__scale-sample" style={{ fontSize: row.preview, fontWeight: row.weight }}>
              {row.sample}
            </span>
            <span className="dsys__scale-size">
              {row.size} · {row.line}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}

function GridStage() {
  return (
    <div className="dsys__grid-stage">
      <div className="dsys__canvas" role="img" aria-label="Desktop layout grid: a top header, a side nav and twelve columns">
        <div className="dsys__canvas-header" />
        <div className="dsys__canvas-side" />
        <div className="dsys__canvas-cols">
          {Array.from({ length: 12 }, (_, i) => (
            <span key={i} />
          ))}
        </div>
        <p className="dsys__canvas-label">Desktop 1440px</p>
      </div>
      <dl className="dsys__specs">
        <div>
          <dt>Main content</dt>
          <dd>1440 / 900px · 12 columns</dd>
          <dd>Gutter 16px · Margin 16px</dd>
        </div>
        <div>
          <dt>Header</dt>
          <dd>Top · 64px high</dd>
        </div>
        <div>
          <dt>Side nav</dt>
          <dd>Left · 64px wide · 8px offset</dd>
        </div>
      </dl>
    </div>
  )
}

function DesignSystemStory() {
  const [active, setActive] = useState('color')
  const refs = useRef({})
  const tab = TABS.find((t) => t.id === active)
  const caption = tab.caption ?? FOUNDATION_CAPTIONS[active]

  const onKeyDown = (event) => {
    const index = TABS.findIndex((t) => t.id === active)
    let next = null
    if (event.key === 'ArrowDown' || event.key === 'ArrowRight') next = (index + 1) % TABS.length
    if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') next = (index - 1 + TABS.length) % TABS.length
    if (next === null) return
    event.preventDefault()
    setActive(TABS[next].id)
    refs.current[TABS[next].id]?.focus()
  }

  let lastGroup = null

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
        <div className="dsys__viewer">
          <div className="dsys__rail" role="tablist" aria-label="Design system" aria-orientation="vertical" onKeyDown={onKeyDown}>
            {TABS.map((t) => {
              const heading = t.group !== lastGroup ? t.group : null
              lastGroup = t.group
              return (
                <div className="dsys__rail-item" key={t.id}>
                  {heading && <p className="dsys__rail-group">{heading}</p>}
                  <button
                    type="button"
                    role="tab"
                    id={`dsys-tab-${t.id}`}
                    aria-selected={active === t.id}
                    aria-controls="dsys-panel"
                    tabIndex={active === t.id ? 0 : -1}
                    ref={(el) => {
                      refs.current[t.id] = el
                    }}
                    className={`dsys__tab ${active === t.id ? 'dsys__tab--active' : ''}`}
                    onClick={() => setActive(t.id)}
                  >
                    {t.label}
                  </button>
                </div>
              )
            })}
            <p className="dsys__rail-more" role="presentation">+ Many more components</p>
          </div>

          <div className="dsys__stage" id="dsys-panel" role="tabpanel" aria-labelledby={`dsys-tab-${active}`}>
            <div className="dsys__artboard">
              {active === 'color' && <ColorStage />}
              {active === 'type' && <TypeStage />}
              {active === 'grid' && <GridStage />}
              {tab.src && <ComponentDemo tab={tab} />}
            </div>
            <p className="dsys__caption">{caption}</p>
            {tab.group === 'Components' && (
              <p className="dsys__more">
                <span aria-hidden="true">+</span>
                A small selection. The library has many more components.
              </p>
            )}
          </div>
        </div>
      </Reveal>
    </div>
  )
}

export default DesignSystemStory
