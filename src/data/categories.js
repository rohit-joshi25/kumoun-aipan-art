/**
 * Product categories supported by Kumoun Aipan Art.
 * Uses supplied artwork photography wherever available.
 */
export const CATEGORIES = [
  {
    id: 'personalised-photo-frames',
    slug: 'personalised-photo-frames',
    name: 'Personalised Photo Frames',
    shortTitle: 'Photo Frames',
    description:
      'Hand-painted Aipan borders surrounding cherished portraits, family milestones, and devotional memories.',
    motif: 'frame-chauk',
    image: '/images/artwork/newborn-milestone-aipan-frame.jpeg',
    webp: null,
  },
  {
    id: 'traditional-aipan-artwork',
    slug: 'traditional-aipan-artwork',
    name: 'Traditional Aipan Artwork',
    shortTitle: 'Traditional Art',
    description:
      'Classic Kumaoni sacred geometry painted in geru red and crisp rice-paste white motifs for walls and thresholds.',
    motif: 'traditional-chauk',
    image: '/images/artwork/peacock-mandala-aipan-art.jpeg',
    webp: null,
  },
  {
    id: 'devotional-artwork',
    slug: 'devotional-artwork',
    name: 'Devotional Artwork',
    shortTitle: 'Devotional',
    description:
      'Auspicious Om, Ganesha, Laxmi Paduka, and sacred temple-inspired pieces crafted for home mandirs.',
    motif: 'devotional-lotus',
    image: '/images/artwork/triple-sacred-editorial-wall.jpeg',
    webp: null,
  },
  {
    id: 'aipan-wall-clocks',
    slug: 'aipan-wall-clocks',
    name: 'Aipan Wall Clocks',
    shortTitle: 'Wall Clocks',
    description:
      'Hand-painted crimson wall clocks bordered by fine Kumaoni Aipan patterns and metallic gear dials.',
    motif: 'wall-clock',
    image: '/images/artwork/aipan-gear-clock-living-room.jpeg',
    webp: null,
  },
  {
    id: 'home-decor',
    slug: 'home-decor',
    name: 'Home Decor',
    shortTitle: 'Home Decor',
    description:
      'Framed statement wall panels and mirror-work Aipan pieces that bring warmth and Kumaoni heritage indoors.',
    motif: 'home-decor',
    image: '/images/artwork/om-ganesha-dual-wall-interior.jpeg',
    webp: null,
  },
  {
    id: 'customised-gifts',
    slug: 'customised-gifts',
    name: 'Customised Gifts',
    shortTitle: 'Custom Gifts',
    description:
      'Thoughtful handmade keepsakes tailored with portraits, names, and auspicious motifs for weddings and housewarmings.',
    motif: 'custom-gift',
    image: '/images/artwork/neem-karoli-baba-photo-frame.jpeg',
    webp: null,
  },
];

export const CATEGORY_BY_SLUG = Object.fromEntries(
  CATEGORIES.map((category) => [category.slug, category])
);
