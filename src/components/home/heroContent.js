// Working copy - may be refined later after visual review.
// Kept separate from Hero.jsx so content can change without touching layout.
export const heroContent = {
  roleLabel: 'UI/UX DESIGNER',
  greeting: "Hi, I'm Maithili.",
  headline: 'I design digital products that make complex workflows easier to understand and use.',
  description:
    'UX/UI Designer focused on simplifying complex workflows through thoughtful UX, clear interfaces, and scalable design systems.',
  visual: {
    // User-provided personal photo.
    src: '/images/profile/MEE.jpeg',
    alt: 'Portrait of Maithili smiling outdoors at night',
    // Name label on the multiplayer-style cursor beside the photo.
    cursorLabel: 'You',
  },
  // Floating tags around the portrait. icon keys map to SVGs in Hero.jsx.
  focusTags: [
    { label: 'UX Research', icon: 'research' },
    { label: 'Interface Design', icon: 'interface' },
    { label: 'Design Systems', icon: 'system' },
    { label: 'Prototyping', icon: 'prototype' },
  ],
}
