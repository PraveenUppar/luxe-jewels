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
    description: 'Collars shaped by hand from a single bar of 18k gold, as our founder first made them.',
    image: '/media/collection-aurelia.webp',
  },
  {
    id: 'eternelle',
    name: 'Éternelle',
    category: 'Rings',
    description: 'Solitaires and bands, each stone chosen by eye and set by hand. Our oldest line.',
    image: '/media/collection-eternelle.webp',
  },
  {
    id: 'nocturne',
    name: 'Nocturne',
    category: 'Diamond Earrings',
    description: 'Teardrop diamonds hung from hand-drawn gold, made to move like candlelight.',
    image: '/media/collection-nocturne.webp',
  },
  {
    id: 'soleil',
    name: 'Soleil',
    category: 'Bracelets',
    description: 'Cuffs and links with a warm satin finish, a signature of the house since the 1970s.',
    image: '/media/collection-soleil.webp',
  },
]
