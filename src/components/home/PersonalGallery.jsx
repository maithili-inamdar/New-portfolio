import { Section, SectionHeading } from '../../design-system'
import Reveal from '../Reveal.jsx'
import './PersonalGallery.css'

const GALLERY_PATH = '/images/gallery'

const GALLERY_ITEMS = [
  { src: `${GALLERY_PATH}/Shiva.jpeg`, alt: 'Painting of Shiva' },
  { src: `${GALLERY_PATH}/gallery-01-bougainvillea.jpg`, alt: 'Bougainvillea in bloom, photographed against the sky' },
  { src: `${GALLERY_PATH}/gallery-02-painting-process.jpg`, alt: 'Mid-progress acrylic painting of a colorful hillside town' },
  { src: `${GALLERY_PATH}/gallery-03-cat.jpg`, alt: 'A stray cat stretching in the afternoon sun' },
  { src: `${GALLERY_PATH}/gallery-04-painting-eye.jpg`, alt: 'Close-up acrylic painting of an eye in blue and pink tones' },
  { src: `${GALLERY_PATH}/gallery-05-ink-sketch.jpg`, alt: 'Ink pen sketch of an eye in a sketchbook' },
  { src: `${GALLERY_PATH}/gallery-06-painting-portrait.jpg`, alt: 'Round canvas painting of two women against sunflowers' },
  { src: `${GALLERY_PATH}/gallery-07-workspace.jpg`, alt: 'A desk with a laptop, wireframe sketches, and glasses by a window' },
]

function PersonalGallery() {
  const items = [...GALLERY_ITEMS, ...GALLERY_ITEMS]

  return (
    <Section spacing="lg" className="personal-gallery">
      <Reveal>
        <SectionHeading
          align="center"
          heading="“I'm a designer, and this is another part of how I observe and make things.”"
          className="personal-gallery__heading"
        />
      </Reveal>
      <div className="personal-gallery__viewport" role="group" aria-label="Photography and painting gallery">
        <div className="personal-gallery__track">
          {items.map((item, index) => (
            <figure
              key={`${item.src}-${index}`}
              className="personal-gallery__item"
              aria-hidden={index >= GALLERY_ITEMS.length}
            >
              <img src={item.src} alt={item.alt} loading="lazy" />
            </figure>
          ))}
        </div>
      </div>
    </Section>
  )
}

export default PersonalGallery
