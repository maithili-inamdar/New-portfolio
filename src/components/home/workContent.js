// Selected Work content. Envera copy below is as provided — treat as
// final unless told otherwise. ClubCore fields are placeholders: no
// existing ClubCore content or asset was found anywhere in the repo,
// so nothing about it has been invented — replace the bracketed
// fields with the real category/title/description/tags/asset.
export const selectedWorkIntro = {
  eyebrow: 'SELECTED WORK',
  heading: "A few products I've designed.",
  description:
    'From building complex enterprise products from the ground up to creating focused product experiences.',
}

export const projects = [
  {
    id: 'envera',
    layout: 'compact',
    number: '01',
    name: 'ENVERA',
    category: 'Enterprise Product · 0→1',
    title: 'Designing an enterprise operations platform from the ground up.',
    description:
      'An enterprise platform bringing scheduling, checkout, group bookings, customer management, and operations into one connected system.',
    tags: ['0→1 Product Design', 'Complex Workflows', 'Information Architecture', 'Design Systems'],
    ctaLabel: 'View case study →',
    href: '/work/envera',
    image: {
      // No Envera visual asset exists yet — drop the real one at
      // /public/images/projects/envera/cover.jpg and set src below.
      src: null,
      alt: 'Envera enterprise operations platform preview',
    },
  },
  {
    id: 'clubcore',
    layout: 'compact',
    number: '02',
    name: 'CLUBCORE',
    category: '[Add ClubCore category]',
    title: '[Add ClubCore project title]',
    description: '[Add a 1–2 sentence description of ClubCore — problem, role, outcome.]',
    tags: ['[Tag 1]', '[Tag 2]', '[Tag 3]'],
    ctaLabel: 'View case study →',
    href: '/work/clubcore',
    image: {
      src: null,
      alt: 'ClubCore product preview',
    },
  },
  {
    id: 'virtual-try-on',
    layout: 'compact',
    number: '03',
    name: 'VIRTUAL TRY-ON',
    category: 'UX Case Study · Concept',
    title: '3D Virtual Try-On for Better Fits',
    description:
      'A concept exploring whether AR-style avatars could cut sizing-related returns on fashion e-commerce apps — from user research to a measurement-based virtual try-on flow designed for Nykaa Fashion.',
    tags: ['UX Research', 'Personas & Empathy Maps', 'Wireframing', 'Visual Design'],
    ctaLabel: 'View case study →',
    href: '/work/virtual-try-on',
    image: {
      src: '/images/projects/virtual-try-on/13-hifi-screens.png',
      alt: 'High-fidelity screens from the 3D virtual try-on concept',
    },
  },
]
