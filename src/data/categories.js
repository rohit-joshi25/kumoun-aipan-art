/**
 * Product categories for Kumoun Aipan Art.
 */
export const CATEGORIES = [
  {
    id: 'personalised-photo-frames',
    slug: 'personalised-photo-frames',
    name: 'Photo Frames',
    shortTitle: 'Photo Frames',
    description: 'Family photos, baby milestones, and portraits framed with hand-painted Aipan borders.',
    motif: 'frame-chauk',
    image: '/images/artwork/newborn-milestone-aipan-frame.jpeg',
    webp: null,
  },
  {
    id: 'traditional-aipan-artwork',
    slug: 'traditional-aipan-artwork',
    name: 'Traditional Aipan',
    shortTitle: 'Traditional Art',
    description: 'Classic red-and-white Kumaoni patterns, peacock mandalas, and framed wall paintings.',
    motif: 'traditional-chauk',
    image: '/images/artwork/peacock-mandala-aipan-art.jpeg',
    webp: null,
  },
  {
    id: 'devotional-artwork',
    slug: 'devotional-artwork',
    name: 'Devotional & Pooja',
    shortTitle: 'Devotional',
    description: 'Om, Ganesha, Laxmi Paduka, temple frames, and painted pooja thalis for home mandirs.',
    motif: 'devotional-lotus',
    image: '/images/artwork/triple-sacred-editorial-wall.jpeg',
    webp: null,
  },
  {
    id: 'aipan-wall-clocks',
    slug: 'aipan-wall-clocks',
    name: 'Wall Clocks',
    shortTitle: 'Wall Clocks',
    description: 'Crimson wall clocks hand-painted along the dial rim and edges with Aipan borders.',
    motif: 'wall-clock',
    image: '/images/artwork/aipan-gear-clock-living-room.jpeg',
    webp: null,
  },
  {
    id: 'home-decor',
    slug: 'home-decor',
    name: 'Home Decor',
    shortTitle: 'Home Decor',
    description: 'Mirror-work wall panels, tabletop frames, and painted kalash pots for living spaces.',
    motif: 'home-decor',
    image: '/images/artwork/om-ganesha-dual-wall-interior.jpeg',
    webp: null,
  },
  {
    id: 'customised-gifts',
    slug: 'customised-gifts',
    name: 'Gift Sets',
    shortTitle: 'Gift Sets',
    description: 'Matching thali, kalash, and frame sets for weddings, housewarmings, and Karwa Chauth.',
    motif: 'custom-gift',
    image: '/images/artwork/karwa-chauth-aipan-thali-set.jpeg',
    webp: null,
  },
];

export const CATEGORY_BY_SLUG = Object.fromEntries(
  CATEGORIES.map((category) => [category.slug, category])
);
