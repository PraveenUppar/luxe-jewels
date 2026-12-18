export type Collection = {
  id: string
  name: string
  category: string
  description: string
  image: string
}

/** Collection content. Swap copy or images here; the carousel updates automatically. */
export const collections: Collection[] = [
  {
    id: 'aurelia',
    name: 'Aurelia',
    category: 'Gold Necklaces',
    description: 'Sculpted 18k gold, polished until it holds the light like water.',
    image: '/media/collection-aurelia.webp',
  },
  {
    id: 'eternelle',
    name: 'Éternelle',
    category: 'Rings',
    description: 'Single-stone rings cut to be worn every day for a lifetime.',
    image: '/media/collection-eternelle.webp',
  },
  {
    id: 'nocturne',
    name: 'Nocturne',
    category: 'Diamond Earrings',
    description: 'Teardrop diamonds that move with a quiet, candle-like glow.',
    image: '/media/collection-nocturne.webp',
  },
  {
    id: 'soleil',
    name: 'Soleil',
    category: 'Bracelets',
    description: 'Warm, bold cuffs and links with a soft, sunlit finish.',
    image: '/media/collection-soleil.webp',
  },
]
