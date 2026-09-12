// Selected Work content. ClubCore fields are placeholders: no
// existing ClubCore content or asset was found anywhere in the repo,
// so nothing about it has been invented - replace the bracketed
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
    layout: 'featured',
    number: '01',
    name: 'ENVERA HEALTH',
    category: 'Behavioral-Health EHR · 0→1',
    title: 'Designing a behavioral-health EHR from the ground up.',
    description:
      'A 0→1 EHR and care platform for individual and couples therapy, spanning admin, provider (WellQor Compass), and patient experiences on one connected system.',
    tags: ['0→1 Product Design', 'Complex Clinical Workflows', 'Information Architecture', 'Multi-Role Systems'],
    ctaLabel: 'View case study →',
    href: '/work/envera',
    image: {
      src: '/images/projects/envera-health/03-provider-dashboard.png',
      alt: 'WellQor Compass provider dashboard preview',
    },
  },
  {
    id: 'clubcore',
    layout: 'featured',
    number: '02',
    name: 'CLUBCORE',
    category: '[Add ClubCore category]',
    title: '[Add ClubCore project title]',
    description: '[Add a 1-2 sentence description of ClubCore - problem, role, outcome.]',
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
    layout: 'featured',
    number: '03',
    name: 'VIRTUAL TRY-ON',
    category: 'UX Case Study · Concept',
    title: '3D Virtual Try-On for Better Fits',
    description:
      'A concept exploring whether AR-style avatars could cut sizing-related returns on fashion e-commerce apps - from user research to a measurement-based virtual try-on flow designed for Nykaa Fashion.',
    tags: ['UX Research', 'Personas & Empathy Maps', 'Wireframing', 'Visual Design'],
    ctaLabel: 'View case study →',
    href: '/work/virtual-try-on',
    image: {
      src: '/images/projects/virtual-try-on/01-hero.webp',
      alt: '3D virtual try-on concept cover for the Nykaa Fashion app',
    },
  },
]
