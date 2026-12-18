/** Single source of truth for brand copy and navigation. Edit here, not in components. */
export const site = {
  name: 'Luxe Jewels',
  tagline: 'Fine jewellery, quietly extraordinary.',
  /** `id` matches the section id on the page */
  nav: [
    { label: 'Collections', id: 'collections' },
    { label: 'Craftsmanship', id: 'craftsmanship' },
    { label: 'Contact', id: 'contact' },
  ],
  cta: { label: 'Private Viewing', id: 'contact' },
  footer: {
    contact: ['atelier@luxejewels.example', '+00 000 000 0000', 'By appointment only'],
  },
  disclaimer: 'Concept preview. Imagery is AI-generated for demonstration.',
} as const
