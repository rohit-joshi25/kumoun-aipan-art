/**
 * Product catalogue for Kumoun Aipan Art.
 * Uses real artwork photos from `public/images/artwork/`.
 *
 * Updating prices & specs:
 * - pricingType: 'fixed' with numeric `price` -> shows "₹1,499"
 * - pricingType: 'starting' with numeric `startingPrice` -> shows "From ₹999"
 * - pricingType: 'request' (default when price is null) -> shows "Ask price on WhatsApp"
 * - Fill in `dimensions` and `materials` strings once confirmed; leave `null` to hide them.
 */
export const PRODUCTS = [
  {
    id: 'KAA-PF-001',
    slug: 'newborn-milestone-aipan-keepsake-frame',
    name: 'Baby Milestone Photo Frame',
    category: 'Photo Frames',
    categorySlug: 'personalised-photo-frames',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Add your baby or family photos, names, birth date, and preferred border colours.',
    shortDescription:
      'Five round photo cutouts bordered by hand-painted red-and-white Aipan patterns.',
    description:
      'Made to hold five favourite baby or family photos inside circular windows, surrounded by hand-drawn white Aipan latticework on a red base.',
    dimensions: null,
    materials: null,
    featured: true,
    bestSeller: true,
    motif: 'frame-chauk',
    images: [
      {
        src: '/images/artwork/newborn-milestone-aipan-frame.jpeg',
        alt: 'Baby milestone photo frame with five circular cutouts and hand-painted Aipan borders',
      },
    ],
  },
  {
    id: 'KAA-PF-002',
    slug: 'neem-karoli-baba-aipan-photo-frame',
    name: 'Neem Karoli Baba Mirror-Work Frame',
    category: 'Photo Frames',
    categorySlug: 'personalised-photo-frames',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Choice of portrait photo, frame finish, and optional short text or date.',
    shortDescription:
      'Portrait framed with mirror-work ring, floral corners, and red-and-white Aipan triangles.',
    description:
      'A portrait of Neem Karoli Baba set inside a hand-placed circle of small mirrors, finished with crisp white Aipan borders and corner florals.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: true,
    motif: 'frame-chauk',
    images: [
      {
        src: '/images/artwork/neem-karoli-baba-photo-frame.jpeg',
        alt: 'Neem Karoli Baba portrait framed with mirror-work and Kumaoni Aipan borders',
      },
    ],
  },
  {
    id: 'KAA-PF-003',
    slug: 'kedarnath-temple-heritage-aipan-frame',
    name: 'Kedarnath Temple Aipan Frame',
    category: 'Photo Frames',
    categorySlug: 'personalised-photo-frames',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Can include family names, yatra dates, or a different temple photo.',
    shortDescription:
      'Kedarnath shrine photo surrounded by mirror petals and hand-painted Aipan borders.',
    description:
      'Kedarnath Temple framed at the centre of a hand-placed mirror halo, bordered with traditional red-and-white Kumaoni triangle patterns.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: true,
    motif: 'frame-chauk',
    images: [
      {
        src: '/images/artwork/kedarnath-pahadi-shawl-frame.jpeg',
        alt: 'Kedarnath Temple Aipan photo frame beside a woven pahadi shawl',
      },
      {
        src: '/images/artwork/kedarnath-mandir-photo-frame.jpeg',
        alt: 'Front view of the Kedarnath Temple Aipan mirror-work frame',
      },
    ],
  },
  {
    id: 'KAA-TA-001',
    slug: 'handpainted-peacock-mandala-aipan-artwork',
    name: 'Peacock Mandala Aipan Painting',
    category: 'Traditional Aipan',
    categorySlug: 'traditional-aipan-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Available unframed or framed, in custom sizes on request.',
    shortDescription:
      'Hand-painted peacock at the centre of classic white-on-red Aipan mandala rings.',
    description:
      'Rings of traditional white Aipan linework painted around a colourful central peacock, finished with lotus motifs in each corner on a deep red base.',
    dimensions: null,
    materials: null,
    featured: true,
    bestSeller: false,
    motif: 'traditional-chauk',
    images: [
      {
        src: '/images/artwork/peacock-mandala-aipan-art.jpeg',
        alt: 'Hand-painted peacock mandala in traditional Kumaoni Aipan style',
      },
    ],
  },
  {
    id: 'KAA-TA-002',
    slug: 'white-ground-ganesha-traditional-aipan-frame',
    name: 'Red-on-White Ganesha Aipan Frame',
    category: 'Traditional Aipan',
    categorySlug: 'traditional-aipan-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Border colour accents and frame style can be adjusted when ordering.',
    shortDescription:
      'Inverted red linework on a white base featuring a central Ganesha mandala.',
    description:
      'A lighter take on Aipan: red linework painted over a bright white ground, set inside an ivory mat and carved wooden frame.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'traditional-chauk',
    images: [
      {
        src: '/images/artwork/ganesha-white-easel-mountains.jpeg',
        alt: 'White-ground Ganesha Aipan frame on a wooden easel in the hills',
      },
    ],
  },
  {
    id: 'KAA-TA-003',
    slug: 'geru-red-floral-corner-ganesha-aipan',
    name: 'Floral Corner Ganesha Wall Piece',
    category: 'Traditional Aipan',
    categorySlug: 'traditional-aipan-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Available in custom portrait sizes and frame finishes.',
    shortDescription:
      'Vertical deep-red Aipan painting with a Ganesha centre and floral corner accents.',
    description:
      'Classic deep geru-red base with crisp white brushwork around a central Ganesha medallion, bordered by scalloped leaf lines and corner flowers.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'traditional-chauk',
    images: [
      {
        src: '/images/artwork/ganesha-floral-corner-vertical.jpeg',
        alt: 'Vertical geru-red Ganesha Aipan artwork in a wooden frame',
      },
    ],
  },
  {
    id: 'KAA-DA-001',
    slug: 'triple-sacred-mandala-om-ganesha-laxmi-paduka',
    name: 'Om, Ganesha & Laxmi Paduka Panel',
    category: 'Devotional & Pooja',
    categorySlug: 'devotional-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Panel size and symbol order can be adjusted for entryways or home mandirs.',
    shortDescription:
      'Wide three-mandala wall panel combining Om, Ganesha, and Laxmi Paduka.',
    description:
      'Three mirror-edged mandalas (Om, Ganesha, and Laxmi Paduka) painted across a wide horizontal board with detailed geometric borders inside a dark wood frame.',
    dimensions: null,
    materials: null,
    featured: true,
    bestSeller: true,
    motif: 'devotional-lotus',
    images: [
      {
        src: '/images/artwork/triple-sacred-editorial-wall.jpeg',
        alt: 'Wide wall panel featuring Om, Ganesha, and Laxmi Paduka Aipan mandalas',
      },
      {
        src: '/images/artwork/triple-sacred-front-panel.jpeg',
        alt: 'Front closeup of the Om, Ganesha, and Laxmi Paduka Aipan panel',
      },
      {
        src: '/images/artwork/triple-sacred-living-room.jpeg',
        alt: 'Three-mandala Aipan panel hung in a living room',
      },
    ],
  },
  {
    id: 'KAA-DA-002',
    slug: 'radha-krishna-mirror-work-aipan-frame',
    name: 'Radha Krishna Mirror-Work Frame',
    category: 'Devotional & Pooja',
    categorySlug: 'devotional-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Optional text, blessing line, or gifting note can be added.',
    shortDescription:
      'Radha Krishna portrait framed by white floral Aipan borders and teardrop mirrors.',
    description:
      'A calm piece for prayer corners and living rooms, pairing a classic Radha Krishna image with hand-drawn corner vines and rings of small mirrors.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'devotional-lotus',
    images: [
      {
        src: '/images/artwork/radha-krishna-photo-frame.jpeg',
        alt: 'Radha Krishna artwork surrounded by an Aipan mandala and mirror petals',
      },
    ],
  },
  {
    id: 'KAA-DA-003',
    slug: 'khatu-shyam-ji-mirror-work-aipan-frame',
    name: 'Khatu Shyam Ji Mirror-Work Frame',
    category: 'Devotional & Pooja',
    categorySlug: 'devotional-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Available in custom sizes for home mandirs or gifting.',
    shortDescription:
      'Khatu Shyam Ji portrait encircled by layered white Aipan brushwork and mirrors.',
    description:
      'Concentric rings of white Aipan patterns and reflective mirror accents painted around a central portrait of Khatu Shyam Ji.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'devotional-lotus',
    images: [
      {
        src: '/images/artwork/khatu-shyam-photo-frame.jpeg',
        alt: 'Khatu Shyam Ji portrait inside a hand-painted Aipan mandala',
      },
    ],
  },
  {
    id: 'KAA-DA-004',
    slug: 'sacred-om-mirror-work-aipan-frame',
    name: 'Om Mirror-Work Aipan Frame',
    category: 'Devotional & Pooja',
    categorySlug: 'devotional-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Made in vertical or horizontal format with your preferred frame colour.',
    shortDescription:
      'Hand-painted Om mandala with mirror petals on a deep red base.',
    description:
      'Om painted at the centre of radiating white petal lines and small mirrors, bordered with traditional Kumaoni corner motifs. Works well near entryways or in pooja rooms.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'devotional-lotus',
    images: [
      {
        src: '/images/artwork/om-himalayan-peaks-vertical.jpeg',
        alt: 'Vertical Om Aipan frame photographed in front of Himalayan peaks',
      },
      {
        src: '/images/artwork/om-mirror-kumaon-hills.jpeg',
        alt: 'Horizontal Om mirror-work Aipan frame photographed in the Kumaon hills',
      },
      {
        src: '/images/artwork/om-mirror-closeup.jpeg',
        alt: 'Closeup of the Om mandala brushwork and mirror work',
      },
    ],
  },
  {
    id: 'KAA-HD-001',
    slug: 'dual-om-ganesha-mirror-work-wall-frame',
    name: 'Dual Om & Ganesha Wall Frame',
    category: 'Home Decor',
    categorySlug: 'home-decor',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Background tone and frame dimensions can be customised for your wall.',
    shortDescription:
      'Wide twin-mandala frame pairing Om and Ganesha over warm ochre dotwork.',
    description:
      'Two mirror-edged mandalas (Om and Ganesha) painted side by side over warm earth-toned dotwork inside a textured dark wood frame.',
    dimensions: null,
    materials: null,
    featured: true,
    bestSeller: true,
    motif: 'home-decor',
    images: [
      {
        src: '/images/artwork/om-ganesha-dual-wall-interior.jpeg',
        alt: 'Dual Om and Ganesha mirror-work Aipan frame hung in a sunlit room',
      },
      {
        src: '/images/artwork/om-ganesha-dual-flatlay.jpeg',
        alt: 'Flat-lay view of the Dual Om and Ganesha Aipan wall frame',
      },
      {
        src: '/images/artwork/om-mirror-closeup.jpeg',
        alt: 'Closeup of the Om mandala with mirror accents',
      },
      {
        src: '/images/artwork/ganesha-mirror-closeup.jpeg',
        alt: 'Closeup of the Ganesha mandala with mirror accents',
      },
    ],
  },
  {
    id: 'KAA-HD-002',
    slug: 'shubh-ganesha-mirror-work-polka-frame',
    name: 'Ganesha Mirror-Work Tabletop Frame',
    category: 'Home Decor',
    categorySlug: 'home-decor',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Available with an ivory mat or carved dark-wood frame.',
    shortDescription:
      'Single Ganesha mirror-work mandala on a warm terracotta-ochre dotted ground.',
    description:
      'Sized for side tables, shelves, or small walls. Combines a hand-painted central Ganesha motif with radiating mirrors and golden dots.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'home-decor',
    images: [
      {
        src: '/images/artwork/ganesha-mirror-tabletop-frame.jpeg',
        alt: 'Ganesha mirror-work Aipan frame on a wooden table beside a diya',
      },
      {
        src: '/images/artwork/ganesha-himalayan-peaks.jpeg',
        alt: 'Ganesha mirror-work Aipan frame against Himalayan peaks',
      },
      {
        src: '/images/artwork/ganesha-pine-hills.jpeg',
        alt: 'Ganesha mirror-work Aipan frame with pine trees behind',
      },
      {
        src: '/images/artwork/ganesha-kumaon-meadow.jpeg',
        alt: 'Ganesha mirror-work Aipan frame in the Kumaon hills',
      },
    ],
  },
  {
    id: 'KAA-CG-001',
    slug: 'twin-ganesha-blessing-gift-frames',
    name: 'Twin Ganesha Gift Frame Pair',
    category: 'Gift Sets',
    categorySlug: 'customised-gifts',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Good for wedding return gifts, Griha Pravesh hampers, or family gifts with a short note.',
    shortDescription:
      'Matching pair of hand-painted Ganesha mirror-work frames ready for gifting.',
    description:
      'A matched pair of framed Ganesha mandalas with hand-placed mirror borders, made for housewarmings, weddings, and festive gifts.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: true,
    motif: 'custom-gift',
    images: [
      {
        src: '/images/artwork/ganesha-twin-frames-valley.jpeg',
        alt: 'Pair of matching Ganesha mirror-work Aipan frames overlooking a mountain valley',
      },
      {
        src: '/images/artwork/ganesha-himalayan-peaks.jpeg',
        alt: 'Single Ganesha mirror-work Aipan frame detail',
      },
    ],
  },
  {
    id: 'KAA-WC-001',
    slug: 'kumaoni-mandala-handpainted-wall-clock',
    name: 'Hand-Painted Aipan Gear Wall Clock',
    category: 'Wall Clocks',
    categorySlug: 'aipan-wall-clocks',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Custom rim colours and Aipan border styles available when ordering.',
    shortDescription:
      'Round crimson wall clock with hand-painted Aipan borders and an exposed gear dial.',
    description:
      'A deep crimson round clock with white and ochre Aipan borders painted along both the dial rim and the entire outer side edge, finished with a glass front and exposed metallic gears.',
    dimensions: null,
    materials: null,
    featured: true,
    bestSeller: true,
    motif: 'wall-clock',
    images: [
      {
        src: '/images/artwork/aipan-gear-clock-living-room.jpeg',
        alt: 'Hand-painted Aipan gear wall clock hanging in a living room',
      },
      {
        src: '/images/artwork/aipan-gear-clock-top-angle.jpeg',
        alt: 'Top angle of the Aipan gear wall clock showing the exposed gears and painted rim',
      },
      {
        src: '/images/artwork/aipan-gear-clock-side-rim-1.jpeg',
        alt: 'Side edge detail showing hand-painted Aipan border around the clock',
      },
      {
        src: '/images/artwork/aipan-gear-clock-workshop-rim.jpeg',
        alt: 'Closeup of painted Aipan detailing on the round clock rim',
      },
      {
        src: '/images/artwork/aipan-gear-clock-artisan-view.jpeg',
        alt: 'Overhead view of the finished Aipan wall clock',
      },
    ],
  },
  {
    id: 'KAA-DA-005',
    slug: 'gayatri-mantra-om-aipan-pooja-thali-set',
    name: 'Gayatri Mantra & Om Pooja Thali',
    category: 'Devotional & Pooja',
    categorySlug: 'devotional-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Order singly or as a matching set of three, with your choice of border colours.',
    shortDescription:
      'Deep red scalloped pooja thali painted with Om and the Gayatri Mantra.',
    description:
      'Hand-painted in red and golden-ochre tones with a raised Om at the centre, sunburst lines, and Devanagari Gayatri Mantra lettering framed by Aipan borders.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: true,
    motif: 'devotional-lotus',
    images: [
      {
        src: '/images/artwork/gayatri-mantra-aipan-thali-set.jpeg',
        alt: 'Three hand-painted Gayatri Mantra and Om Aipan pooja thalis on woven jute',
      },
    ],
  },
  {
    id: 'KAA-DA-006',
    slug: 'shri-ganesha-handpainted-aipan-pooja-thali',
    name: 'Shri Ganesha Pooja Thali',
    category: 'Devotional & Pooja',
    categorySlug: 'devotional-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Available on its own or paired with a matching hand-painted kalash.',
    shortDescription:
      'Red pooja thali with a central white Ganesha motif and layered Aipan rings.',
    description:
      'Made for Diwali, daily pooja, and family ceremonies. A white Ganesha motif sits at the centre, surrounded by ochre petals, diamond lattice, and ivory border lines.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'devotional-lotus',
    images: [
      {
        src: '/images/artwork/ganesha-aipan-pooja-thali.jpeg',
        alt: 'Hand-painted Shri Ganesha Aipan pooja thali on red cloth',
      },
    ],
  },
  {
    id: 'KAA-HD-003',
    slug: 'handpainted-kumaoni-aipan-kalash-lota',
    name: 'Hand-Painted Aipan Kalash & Lota',
    category: 'Home Decor',
    categorySlug: 'home-decor',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Available singly or as matched pairs with Shri, Ganesha, Swastik, or Laxmi Paduka motifs.',
    shortDescription:
      'Ceremonial vessels hand-painted with Shri, Ganesha, Swastik, and Laxmi Paduka bands.',
    description:
      'Red, white, and ochre bands hand-painted around traditional kalash vessels with auspicious Kumaoni symbols for mandirs, Griha Pravesh, and home display.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: true,
    motif: 'home-decor',
    images: [
      {
        src: '/images/artwork/aipan-shri-ganesha-kalash-courtyard.jpeg',
        alt: 'Hand-painted Aipan kalash with Shri, Ganesha, and Laxmi Paduka in a courtyard',
      },
      {
        src: '/images/artwork/aipan-swastik-paduka-kalash-pair.jpeg',
        alt: 'Pair of hand-painted Aipan kalash pots with Swastik and Laxmi Paduka',
      },
      {
        src: '/images/artwork/aipan-kalash-quartet-himalayas.jpeg',
        alt: 'Four hand-painted Aipan kalash vessels photographed against the Himalayas',
      },
    ],
  },
  {
    id: 'KAA-CG-002',
    slug: 'karwa-chauth-festive-aipan-thali-kalash-set',
    name: 'Karwa Chauth Thali, Kalash & Channi Set',
    category: 'Gift Sets',
    categorySlug: 'customised-gifts',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Ask price on WhatsApp',
    customisable: true,
    customisationDetails:
      'Mix and match thali, kalash, channi sieve, and painted containers with names or gift notes.',
    shortDescription:
      'Matching hand-painted Aipan thali, kalash lota, and channi sieve set.',
    description:
      'A coordinated red-and-white set made for Karwa Chauth, weddings, and festive gifting, bringing together a painted pooja thali, kalash pot, and matching channi sieve.',
    dimensions: null,
    materials: null,
    featured: true,
    bestSeller: true,
    motif: 'custom-gift',
    images: [
      {
        src: '/images/artwork/karwa-chauth-aipan-thali-set.jpeg',
        alt: 'Karwa Chauth hand-painted Aipan thali, kalash, and channi set in the Himalayas',
      },
      {
        src: '/images/artwork/aipan-festive-containers-set.jpeg',
        alt: 'Stacked hand-painted crimson and gold Aipan festive containers',
      },
      {
        src: '/images/artwork/aipan-kalash-quartet-himalayas.jpeg',
        alt: 'Matching hand-painted Aipan kalash pots',
      },
    ],
  },
];

export function getProductBySlug(slug) {
  return PRODUCTS.find((item) => item.slug === slug);
}

export function getRelatedProducts(product, limit = 3) {
  const sameCategory = PRODUCTS.filter(
    (item) => item.id !== product.id && item.categorySlug === product.categorySlug
  );
  const others = PRODUCTS.filter(
    (item) => item.id !== product.id && item.categorySlug !== product.categorySlug
  );
  return [...sameCategory, ...others].slice(0, limit);
}
