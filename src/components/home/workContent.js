// Selected Work content. ClubCore fields are placeholders: no
// existing ClubCore content or asset was found anywhere in the repo,
// so nothing about it has been invented - replace the bracketed
// fields with the real description/asset.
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
    description:
      'A 0→1 EHR and care platform for individual and couples therapy, spanning admin, provider (Envera), and patient experiences on one connected system.',
    href: '/work/envera',
    // Soft background that replaces the white of the cover art.
    tint: '#E9E8FA',
    image: {
      src: '/images/projects/envera-health/Envera%20Health%20Dashboard%20Mockup.png',
      alt: 'Envera Health logo beside the provider dashboard on a laptop and the patient appointments screen on a phone',
    },
  },
  {
    id: 'valet-loop',
    heading: 'Field Service Management',
    description:
      'A multi-role field-service ecosystem connecting service operations, field workers, HR, client teams and residents across web and mobile.',
    href: '/work/valet-loop',
    image: {
      src: '/images/projects/valet-loop/valet-loop-cover.webp',
      alt: 'Valet Loop web dashboard and mobile app preview',
    },
  },
  {
    id: 'carehaven',
    heading: 'Senior Living EHR',
    description:
      'A connected senior living EHR, with an eMAR that helps care staff find what is due, verify it, and record medication and PRN follow-ups.',
    href: '/work/carehaven',
    tint: '#E2F0EA',
    image: {
      src: '/images/projects/CareHaven-%20Senior%20living%20EHR/CareHaven%20Senior%20Living%20Dashboard.png',
      alt: 'CareHaven Senior Living EHR logo beside the eMAR Med Pass dashboard on a laptop',
    },
  },
  {
    id: 'clubcore',
    heading: 'Enterprise Golf Management Platform',
    description:
      'A product-wide UX/UI redesign focused on modernising an enterprise desktop application for golf clubs while preserving familiar daily workflows.',
    href: '/work/clubcore',
    image: {
      src: '/images/projects/clubcore/00-hero-calendar-showcase.png',
      alt: 'ClubCore event calendar on a laptop beside a golf ball',
    },
  },
  {
    id: 'virtual-try-on',
    heading: 'Virtual Try-On',
    description:
      'A concept for Nykaa Fashion that brings AR-based 3D virtual fitting to clothing, helping shoppers trust the fit before they buy and reducing returns.',
    href: '/work/virtual-try-on',
    image: {
      src: '/images/projects/virtual-try-on/01-hero.webp',
      alt: '3D virtual try-on concept cover for the Nykaa Fashion app',
    },
  },
]

export const projects = allProjects.filter((project) => !project.hidden)
