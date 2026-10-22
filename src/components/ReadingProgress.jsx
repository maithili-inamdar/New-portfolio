import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import './ReadingProgress.css'

/**
 * Thin accent line fixed to the top of the viewport that fills as the
 * case study is read, with a glowing tip. Rendered into document.body so
 * the page-transition wrapper's transforms can't break position: fixed.
 */
function ReadingProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let frame = 0
    const update = () => {
      frame = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      setProgress(max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [])

  return createPortal(
    <div
      className="reading-progress"
      role="progressbar"
      aria-label="Reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress * 100)}
      style={{ '--progress': progress }}
    >
      <div className="reading-progress__fill" />
      <span className="reading-progress__tip" />
    </div>,
    document.body
  )
}

export default ReadingProgress
