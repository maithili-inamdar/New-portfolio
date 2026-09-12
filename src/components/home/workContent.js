// Selected Work content. ClubCore fields are placeholders: no
// existing ClubCore content or asset was found anywhere in the repo,
// so nothing about it has been invented - replace the bracketed
// fields with the real category/description/asset.
export const selectedWorkIntro = {
  eyebrow: 'SELECTED WORK',
  heading: "A few products I've designed.",
  description:
    'From building complex enterprise products from the ground up to creating focused product experiences.',
}

export const projects = [
  {
    id: 'envera',
    heading: 'Behavioral Health EHR',
    category: 'Healthcare',
    description:
      'A 0→1 EHR and care platform for individual and couples therapy, spanning admin, provider (WellQor Compass), and patient experiences on one connected system.',
    href: '/work/envera',
    image: {
      src: '/images/projects/envera-health/03-provider-dashboard.png',
      alt: 'WellQor Compass provider dashboard preview',
    },
  },
  {
    id: 'clubcore',
    heading: 'ClubCore',
    category: '[Add ClubCore category]',
    description: '[Add a one-line description of ClubCore - problem, role, outcome.]',
    href: '/work/clubcore',
    image: {
      src: null,
      alt: 'ClubCore product preview',
    },
  },
  {
    id: 'virtual-try-on',
    heading: 'Virtual Try-On',
    category: 'UX Case Study · Concept',
    description: '3D Virtual Try-On for Better Fits.',
    href: '/work/virtual-try-on',
    image: {
      src: '/images/projects/virtual-try-on/01-hero.webp',
      alt: '3D virtual try-on concept cover for the Nykaa Fashion app',
    },
  },
]
