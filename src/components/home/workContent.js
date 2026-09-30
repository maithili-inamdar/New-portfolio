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

// Set hidden: true to keep a project's content but leave it out of the
// home page and "Next up" listings.
const allProjects = [
  {
    id: 'envera',
    heading: 'Behavioral Health EHR',
    category: 'Healthcare',
    description:
      'A 0→1 EHR and care platform for individual and couples therapy, spanning admin, provider (WellQor Compass), and patient experiences on one connected system.',
    href: '/work/envera',
    image: {
      src: '/images/projects/envera-health/envera.png',
      alt: 'Envera banner',
    },
  },
  {
    id: 'clubcore',
    heading: 'Enterprise Golf Management Platform',
    category: 'Sports & Leisure',
    description:
      'A product-wide UX/UI redesign focused on modernising an enterprise desktop application for golf clubs while preserving familiar daily workflows.',
    href: '/work/clubcore',
    image: {
      src: '/images/projects/clubcore/07-event-calendar.png',
      alt: 'ClubCore event calendar preview',
    },
  },
  {
    id: 'valet-loop',
    heading: 'Field Service Management',
    category: 'Property Services',
    description:
      'A multi-role field-service ecosystem connecting service operations, field workers, HR, client teams and residents across web and mobile.',
    href: '/work/valet-loop',
    image: {
      src: '/images/projects/valet-loop/01-hero.png',
      alt: 'Valet Loop web dashboard and mobile app preview',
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

export const projects = allProjects.filter((project) => !project.hidden)
