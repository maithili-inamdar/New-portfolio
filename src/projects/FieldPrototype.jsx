import { useEffect, useState } from 'react'
import './FieldPrototype.css'

const BASE = '/images/projects/valet-loop/field-flow/'

// Screens are 390x844 (task details are 402x850, close enough). Hotspot
// boxes are [x, y, width, height] in that space. Modal boxes are in the
// modal image's own pixels. `to` is the id of the next node.
const FULL_BTN = [20, 746, 350, 48]

// Single-button dialogs are 358px wide with the button 28px in and 28px
// above the bottom edge.
const dialogOk = (h, to, label) => [{ box: [28, h - 68, 302, 40], to, label }]
const SHEET_ACTIONS = (cancelTo, submitTo, submitLabel) => [
  { box: [26, 532, 169, 40], to: cancelTo, label: 'Cancel' },
  { box: [207, 532, 169, 40], to: submitTo, label: submitLabel },
]

const NODES = {
  details: {
    phase: 0,
    img: 'task-details-upcoming.png',
    hint: 'Review the task, then open the Map tab to see where the jobsite is.',
    hot: [{ box: [196, 118, 170, 40], to: 'mapOut', label: 'Open Map tab' }],
  },
  mapOut: {
    phase: 0,
    img: 'map-outside-geofence.png',
    hint: 'You are not at the jobsite yet. Try to clock in anyway.',
    hot: [{ box: FULL_BTN, to: 'geoBlocked', label: 'Clock In' }],
  },
  geoBlocked: {
    phase: 0,
    base: 'mapOut',
    hint: 'Clock-in is blocked outside the geofence, and the message says what to do.',
    modal: { img: 'geofence-not-entered.png', size: [358, 242], hot: dialogOk(242, 'mapIn', 'OK') },
  },
  mapIn: {
    phase: 0,
    img: 'map-in-geofence-clock-in.png',
    hint: 'You have reached the jobsite. Clock In is now enabled.',
    hot: [{ box: FULL_BTN, to: 'selfie', label: 'Clock In' }],
  },
  selfie: {
    phase: 1,
    img: 'clock-in-selfie.png',
    hint: 'Clock-in is verified with a selfie, with clear instructions up front.',
    hot: [{ box: FULL_BTN, to: 'selfieTaken', label: 'Click Selfie' }],
  },
  selfieTaken: {
    phase: 1,
    img: 'clock-in-selfie-captured.jpg',
    hint: 'Review the selfie, then upload it.',
    hot: [
      { box: FULL_BTN, to: 'selfieOk', label: 'Upload Selfie' },
      { box: [130, 695, 130, 36], to: 'selfie', label: 'Retake Selfie' },
    ],
    alts: [{ label: 'Simulate a failed verification', to: 'selfieFail' }],
  },
  selfieFail: {
    phase: 1,
    base: 'selfieTaken',
    hint: 'If verification fails, the message explains how to fix it.',
    modal: { img: 'selfie-failed.png', size: [358, 234], hot: dialogOk(234, 'selfie', 'Close') },
  },
  selfieOk: {
    phase: 1,
    base: 'selfieTaken',
    hint: 'Selfie verified.',
    modal: { img: 'selfie-verified.png', size: [358, 234], hot: dialogOk(234, 'bin', 'Continue') },
  },
  bin: {
    phase: 1,
    img: 'clock-in-bin-photo.png',
    hint: 'A photo of the compactor bin completes the check-in.',
    hot: [{ box: FULL_BTN, to: 'binTaken', label: 'Click Photo' }],
  },
  binTaken: {
    phase: 1,
    img: 'clock-in-bin-captured.jpg',
    hint: 'Review the photo, then upload it.',
    hot: [
      { box: FULL_BTN, to: 'inOk', label: 'Upload Photo' },
      { box: [130, 695, 130, 36], to: 'bin', label: 'Retake Photo' },
    ],
  },
  inOk: {
    phase: 1,
    base: 'binTaken',
    hint: 'Clocked in.',
    modal: { img: 'clock-in-successful.png', size: [358, 234], hot: dialogOk(234, 'active', 'Proceed') },
  },
  active: {
    phase: 1,
    img: 'task-details-in-progress.png',
    hint: 'The task is now In Progress. Try Clock Out before any work is done.',
    hot: [{ box: [20, 741, 350, 48], to: 'outLocked', label: 'Clock Out' }],
  },
  outLocked: {
    phase: 3,
    base: 'active',
    hint: 'Clock-out is locked until all QR scans and tasks are complete.',
    modal: { img: 'clock-out-not-enabled.png', size: [358, 190], hot: dialogOk(190, 'list1', 'OK') },
  },
  list1: {
    phase: 2,
    img: 'qr-list-1-of-4.png',
    hint: 'Each location has a QR code. Open QR Code 002.',
    hot: [{ box: [20, 219, 350, 73], to: 'scan2', label: 'QR Code 002' }],
  },
  scan2: {
    phase: 2,
    img: 'qr-scan-002.jpg',
    hint: 'Point the camera at the code. Tap the code to scan it.',
    hot: [{ box: [20, 114, 350, 400], to: 'scan2Ok', label: 'Scan the QR code' }],
  },
  scan2Ok: {
    phase: 2,
    base: 'scan2',
    hint: 'Task progress updates after each scan.',
    modal: { img: 'qr-scan-successful.png', size: [358, 213], hot: dialogOk(213, 'list2', 'Continue') },
  },
  list2: {
    phase: 2,
    img: 'qr-list-2-of-4.png',
    hint: 'Next, open QR Code 003.',
    hot: [{ box: [20, 326, 350, 73], to: 'scan3', label: 'QR Code 003' }],
  },
  scan3: {
    phase: 2,
    img: 'qr-scan-003.jpg',
    hint: 'This location has two steps: scan the code, then upload a photo.',
    hot: [{ box: [20, 174, 350, 414], to: 'step1', label: 'Scan the QR code' }],
  },
  step1: {
    phase: 2,
    base: 'scan3',
    hint: 'Step 1 is done.',
    modal: { img: 'step-1-complete.png', size: [358, 234], hot: dialogOk(234, 'upload', 'Continue') },
  },
  upload: {
    phase: 2,
    img: 'qr-step-2-upload.png',
    hint: 'Step 2: take a photo of the area.',
    hot: [{ box: FULL_BTN, to: 'uploadTaken', label: 'Click Photo' }],
  },
  uploadTaken: {
    phase: 2,
    img: 'qr-step-2-captured.jpg',
    hint: 'Review the photo, then upload it.',
    hot: [
      { box: FULL_BTN, to: 'scan3Ok', label: 'Upload Photo' },
      { box: [130, 695, 130, 36], to: 'upload', label: 'Retake Photo' },
    ],
  },
  scan3Ok: {
    phase: 2,
    base: 'uploadTaken',
    hint: 'Location complete.',
    modal: { img: 'qr-scan-successful.png', size: [358, 213], hot: dialogOk(213, 'list3', 'Continue') },
  },
  list3: {
    phase: 3,
    img: 'qr-list-3-of-4.png',
    hint: 'Three of four are done and Clock Out is still locked. Open QR Code 004.',
    hot: [
      { box: [20, 433, 350, 73], to: 'scan4', label: 'QR Code 004' },
      { box: FULL_BTN, to: 'list3Locked', label: 'Clock Out' },
    ],
  },
  list3Locked: {
    phase: 3,
    base: 'list3',
    hint: 'Still locked, because one location is outstanding.',
    modal: { img: 'clock-out-not-enabled.png', size: [358, 190], hot: dialogOk(190, 'list3', 'OK') },
  },
  scan4: {
    phase: 2,
    img: 'qr-scan-002.jpg',
    hint: 'This code is damaged. Tap to scan it anyway.',
    hot: [{ box: [20, 114, 350, 400], to: 'scanFail', label: 'Scan the QR code' }],
  },
  scanFail: {
    phase: 2,
    base: 'scan4',
    hint: 'A failed scan does not dead-end. You can try again or report the issue.',
    modal: {
      img: 'qr-scan-failed.png',
      size: [358, 234],
      hot: [
        { box: [28, 166, 142, 40], to: 'report', label: 'Report Issue' },
        { box: [185, 166, 145, 40], to: 'scan4', label: 'Try Again' },
      ],
    },
  },
  report: {
    phase: 2,
    base: 'scan4',
    hint: 'Say what is wrong and attach photos, then report it.',
    sheet: { img: 'report-issue-filled.png', size: [402, 628], hot: SHEET_ACTIONS('scan4', 'issueSent', 'Report') },
  },
  issueSent: {
    phase: 2,
    base: 'scan4',
    hint: 'The manager is notified.',
    modal: { img: 'issue-reported.png', size: [358, 255], hot: dialogOk(255, 'listIssue', 'Continue') },
  },
  listIssue: {
    phase: 3,
    img: 'qr-list-issue-reported.png',
    hint: 'The code is now marked as reported, and a manual clock-out is available.',
    hot: [{ box: [110, 690, 170, 30], to: 'manual', label: 'Manual Clock-Out' }],
  },
  manual: {
    phase: 3,
    base: 'listIssue',
    hint: 'Choose a reason, describe it and attach a photo.',
    sheet: { img: 'manual-clock-out-qr.png', size: [402, 628], hot: SHEET_ACTIONS('listIssue', 'reqSent', 'Submit') },
  },
  reqSent: {
    phase: 3,
    base: 'listIssue',
    hint: 'The request goes to the manager for review.',
    modal: { img: 'clock-out-request-sent.png', size: [358, 234], hot: dialogOk(234, 'done', 'OK') },
  },
  done: {
    phase: 3,
    img: 'qr-list-issue-reported.png',
    hint: 'That is the full flow, including the way out when a check fails.',
    hot: [],
  },
}

const PHASES = ['Arrive', 'Clock in', 'Scan', 'Clock out']
const START = 'details'
const BACK = [8, 50, 56, 46]
const BACK_ID = '__back'

// Full screens (not dialogs) that show a back arrow in their header.
const screenOf = (id) => NODES[id].base || id

// The screen drawn behind a node: either its own image or its base's.
const baseImage = (node) => (node.base ? NODES[node.base].img : node.img)

const pct = (value, total) => `${(value / total) * 100}%`

function Hotspots({ hot, width, height, onGo, visible }) {
  return hot.map(({ box: [x, y, w, h], to, label, quiet }) => (
    <button
      type="button"
      key={label}
      className={`fp__hot${visible && !quiet ? '' : ' fp__hot--hidden'}`}
      style={{
        left: pct(x, width),
        top: pct(y, height),
        width: pct(w, width),
        height: pct(h, height),
      }}
      aria-label={label}
      onClick={() => onGo(to)}
    />
  ))
}

function FieldPrototype() {
  const [id, setId] = useState(START)
  const [stack, setStack] = useState([])
  const [showHints, setShowHints] = useState(true)
  const node = NODES[id]

  // Moving to a full screen records where you came from, so the back arrow
  // retraces the path. Returning to a screen already visited unwinds to it.
  const go = (to) => {
    if (!NODES[to].base) {
      const from = screenOf(id)
      const seen = stack.indexOf(to)
      if (seen !== -1) setStack(stack.slice(0, seen))
      else if (from !== to) setStack([...stack, from])
    }
    setId(to)
  }

  const back = () => {
    setId(stack[stack.length - 1])
    setStack(stack.slice(0, -1))
  }

  const restart = () => {
    setId(START)
    setStack([])
  }

  // Preload every screen so taps never flash an empty frame.
  useEffect(() => {
    Object.values(NODES).forEach(({ img, modal, sheet }) => {
      ;[img, modal?.img, sheet?.img].filter(Boolean).forEach((file) => {
        new Image().src = BASE + file
      })
    })
  }, [])

  const overlay = node.modal || node.sheet
  const hot = overlay || !stack.length ? node.hot : [...node.hot, { box: BACK, to: BACK_ID, label: 'Back', quiet: true }]
  const done = id === 'done'

  return (
    <div className="fp">
      <div className="fp__stage">
        <div className="fp__phone">
          <img className="fp__screen" src={BASE + baseImage(node)} alt="" />
          {!overlay && (
            <Hotspots hot={hot} width={390} height={844} onGo={(to) => (to === BACK_ID ? back() : go(to))} visible={showHints} />
          )}
          {overlay && (
            <div className="fp__scrim">
              {node.modal && (
                <div className="fp__dialog">
                  <img src={BASE + node.modal.img} alt="" />
                  <Hotspots
                    hot={node.modal.hot}
                    width={node.modal.size[0]}
                    height={node.modal.size[1]}
                    onGo={go}
                    visible={showHints}
                  />
                </div>
              )}
              {node.sheet && (
                <div className="fp__sheet">
                  <img src={BASE + node.sheet.img} alt="" />
                  <Hotspots
                    hot={node.sheet.hot}
                    width={node.sheet.size[0]}
                    height={node.sheet.size[1]}
                    onGo={go}
                    visible={showHints}
                  />
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      <div className="fp__panel">
        <ol className="fp__phases" aria-label="Flow stage">
          {PHASES.map((name, index) => (
            <li
              key={name}
              className={`ds-text-label fp__phase${index === node.phase ? ' fp__phase--on' : ''}`}
              aria-current={index === node.phase ? 'step' : undefined}
            >
              {name}
            </li>
          ))}
        </ol>
        <p className="ds-text-body-large fp__hint" aria-live="polite">
          {node.hint}
        </p>
        {node.alts?.map(({ label, to }) => (
          <button type="button" key={label} className="fp__link" onClick={() => go(to)}>
            {label}
          </button>
        ))}
        <div className="fp__controls">
          <button type="button" className="fp__link" onClick={restart}>
            {done ? 'Play again' : 'Restart'}
          </button>
          <label className="ds-text-body-small fp__toggle">
            <input
              type="checkbox"
              checked={showHints}
              onChange={(event) => setShowHints(event.target.checked)}
            />
            Highlight tappable areas
          </label>
        </div>
      </div>
    </div>
  )
}

export default FieldPrototype
