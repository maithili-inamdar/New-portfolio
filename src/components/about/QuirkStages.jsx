import './QuirkStages.css'

/*
  Mini illustrated "stages" that sit at the top of each card in
  BehindTheScreens. Each one is purely decorative (aria-hidden) and
  plays its little story when the parent card gets the "is-on" class
  (hover, keyboard focus, or a tap on touch screens).
*/

export function WhyStage() {
  return (
    <div className="quirk-stage quirk-chat" aria-hidden="true">
      <span className="quirk-bubble quirk-bubble--me">Why?</span>
      <span className="quirk-bubble quirk-bubble--them quirk-bubble--typing">
        <i />
        <i />
        <i />
      </span>
      <span className="quirk-bubble quirk-bubble--them quirk-bubble--later" style={{ '--d': '150ms' }}>
        Because the client asked for it.
      </span>
      <span className="quirk-bubble quirk-bubble--me quirk-bubble--later" style={{ '--d': '650ms' }}>
        Okay, but why?
      </span>
      <span className="quirk-bubble quirk-bubble--them quirk-bubble--later" style={{ '--d': '1150ms' }}>
        …users keep dropping off at step 3.
      </span>
      <span className="quirk-bubble quirk-bubble--me quirk-bubble--later quirk-bubble--win" style={{ '--d': '1650ms' }}>
        Now we’re getting somewhere. 💡
      </span>
    </div>
  )
}

export function FixStage() {
  return (
    <div className="quirk-stage quirk-fix" aria-hidden="true">
      <span className="quirk-pill quirk-fix__found">
        <svg viewBox="0 0 16 16" width="12" height="12">
          <circle cx="7" cy="7" r="4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <path d="M10.5 10.5 14 14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
        Found one.
      </span>

      <div className="quirk-fix__ui">
        <span className="quirk-fix__icon">
          <svg viewBox="0 0 16 16" width="14" height="14">
            <path d="M8 1.5l1.9 4 4.4.5-3.3 3 .9 4.4L8 11.2l-3.9 2.2.9-4.4-3.3-3 4.4-.5z" fill="currentColor" />
          </svg>
          <span className="quirk-fix__mark quirk-fix__tag" style={{ '--d': '150ms' }}>
            icon ↗
          </span>
        </span>
        <span className="quirk-fix__lines">
          <i />
          <i />
          <span className="quirk-fix__mark quirk-fix__tag quirk-fix__tag--gap" style={{ '--d': '300ms' }}>
            8px → 7px
          </span>
        </span>
        <span className="quirk-fix__btn">
          Save
          <span className="quirk-fix__mark quirk-fix__tag quirk-fix__tag--btn" style={{ '--d': '450ms' }}>
            2px too low
          </span>
        </span>
      </div>

      <span className="quirk-pill quirk-fix__done">✓ Fixed. You’re welcome.</span>
    </div>
  )
}

// Node positions for the tangled (idle) and clean (on) flow states,
// in SVG user units. Each node is a 50×22 chip.
const FLOW_NODES = [
  { label: 'Users', tangled: [150, 18, 9], clean: [14, 59] },
  { label: 'Roles', tangled: [32, 102, -6], clean: [86, 59] },
  { label: 'Rules', tangled: [22, 12, -10], clean: [158, 59] },
  { label: 'Reports', tangled: [200, 100, 6], clean: [230, 59] },
]

export function FlowStage() {
  return (
    <div className="quirk-stage quirk-flow" aria-hidden="true">
      <span className="quirk-flow__caption">
        <span className="quirk-flow__caption-idle">47 edge cases</span>
        <span className="quirk-flow__caption-on">1 clear flow ✓</span>
      </span>
      <svg viewBox="0 0 280 140" className="quirk-flow__svg">
        <path
          className="quirk-flow__tangle"
          pathLength="1"
          d="M47 23 C 140 -20, 250 40, 175 29 C 100 18, 270 150, 225 111 C 180 72, 10 165, 57 113 C 100 60, 235 72, 150 82 C 65 92, 0 62, 47 23"
        />
        <path
          className="quirk-flow__tangle quirk-flow__tangle--b"
          pathLength="1"
          d="M175 29 C 120 125, 25 35, 225 111 M57 113 C 80 20, 200 140, 140 50"
        />
        <path
          className="quirk-flow__clean"
          pathLength="1"
          d="M64 70 H84 M79 65 L84 70 L79 75 M136 70 H156 M151 65 L156 70 L151 75 M208 70 H228 M223 65 L228 70 L223 75"
        />
        {FLOW_NODES.map(({ label, tangled, clean }, i) => (
          <g
            key={label}
            className="quirk-flow__node"
            style={{
              '--tx': tangled[0],
              '--ty': tangled[1],
              '--tr': tangled[2],
              '--cx': clean[0],
              '--cy': clean[1],
              '--d': `${250 + i * 70}ms`,
            }}
          >
            <rect width="50" height="22" rx="6" />
            <text x="25" y="14.5">
              {label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  )
}

const IDEA_SKETCHES = ['circle', 'grid', 'split']

export function IdeasStage() {
  return (
    <div className="quirk-stage quirk-ideas" aria-hidden="true">
      {IDEA_SKETCHES.map((sketch, i) => (
        <div key={sketch} className={`quirk-idea quirk-idea--${i + 1}`}>
          <span className={`quirk-idea__sketch quirk-idea__sketch--${sketch}`}>
            <i />
            <i />
            <i />
            <i />
          </span>
          <span className="quirk-idea__label">Idea 0{i + 1}</span>
          {i < 2 ? (
            <svg className="quirk-idea__x" viewBox="0 0 40 40">
              <path pathLength="1" d="M8 8 C 18 16, 24 24, 32 33 M33 7 C 24 15, 16 25, 7 32" />
            </svg>
          ) : (
            <span className="quirk-idea__check">✓</span>
          )}
        </div>
      ))}
    </div>
  )
}

export function CraftStage() {
  return (
    <div className="quirk-stage quirk-craft" aria-hidden="true">
      <div className="quirk-craft__frame">
        <span className="quirk-craft__name">
          <span className="quirk-craft__name-idle"># Frame 1</span>
          <span className="quirk-craft__name-on"># final_FINAL_v3</span>
        </span>

        <div className="quirk-craft__layer quirk-craft__layer--wire">
          <span className="quirk-craft__img" />
          <span className="quirk-craft__copy">
            <i />
            <i />
            <i />
            <b />
          </span>
        </div>
        <div className="quirk-craft__layer quirk-craft__layer--final">
          <span className="quirk-craft__img" />
          <span className="quirk-craft__copy">
            <i />
            <i />
            <i />
            <b>Start</b>
          </span>
        </div>

        <span className="quirk-craft__cursor">
          <svg viewBox="0 0 16 16" width="14" height="14">
            <path d="M2 1.5 13.5 7 8.2 8.4 6.4 14z" />
          </svg>
          <span className="quirk-craft__cursor-tag">me</span>
        </span>
      </div>
      <span className="quirk-craft__note">
        Solves the
        <br />
        right problem ✓
      </span>
    </div>
  )
}

export function CareerStage() {
  return (
    <div className="quirk-stage quirk-code" aria-hidden="true">
      <div className="quirk-code__window">
        <div className="quirk-code__bar">
          <i />
          <i />
          <i />
          <span>career.js</span>
        </div>
        <ol className="quirk-code__lines">
          <li>
            <span className="quirk-code__kw">const</span> me = {'{'}
          </li>
          <li>
            {'  '}role: <span className="quirk-code__str">
              "
              <span className="quirk-code__swap">
                <span className="quirk-code__old">engineer</span>
                <span className="quirk-code__new">designer</span>
              </span>
              <span className="quirk-code__caret" />"
            </span>
            ,
          </li>
          <li>{'}'};</li>
          <li className="quirk-code__twist">
            <span className="quirk-code__comment">// plot twist ✨</span>
          </li>
        </ol>
      </div>
    </div>
  )
}
