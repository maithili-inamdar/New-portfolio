import './ScrollBlur.css'

// Layer order: strongest blur nearest the very top of the viewport, fading
// out with nothing left by the bottom of the strip. Each layer only reveals
// (via its mask) the band of the strip where its blur amount should read,
// and neighboring bands overlap so the transition between blur amounts
// is smooth rather than banded.
const BLUR_LAYERS = [20, 12, 7, 4, 2, 1]

function ScrollBlur() {
  const segment = 100 / (BLUR_LAYERS.length + 2)

  return (
    <div className="scroll-blur" aria-hidden="true">
      {BLUR_LAYERS.map((blur, index) => {
        const start = index * segment
        const midStart = (index + 1) * segment
        const midEnd = (index + 2) * segment
        const end = (index + 3) * segment
        const mask = `linear-gradient(to bottom, ${index === 0 ? 'black' : 'transparent'} ${start}%, black ${midStart}%, black ${midEnd}%, transparent ${end}%)`

        return (
          <div
            key={blur}
            className="scroll-blur__layer"
            style={{
              backdropFilter: `blur(${blur}px)`,
              WebkitBackdropFilter: `blur(${blur}px)`,
              maskImage: mask,
              WebkitMaskImage: mask,
            }}
          />
        )
      })}
    </div>
  )
}

export default ScrollBlur
