/**
 * Centralised local product catalogue for Kumoun Aipan Art.
 * Uses actual supplied artwork photographs from `public/images/artwork/`.
 *
 * Manual Update Guide:
 * - Pricing supports 3 modes via `pricingType`:
 *   1. `'fixed'`: set `pricingType: 'fixed'` and numeric `price: 1499` -> displays "₹1,499"
 *   2. `'starting'`: set `pricingType: 'starting'` and numeric `startingPrice: 999` -> displays "Starting from ₹999"
 *   3. `'request'`: set `pricingType: 'request'` (with `price: null`) -> displays `priceLabel` ("Price on Request")
 * - Add `dimensions` and `materials` strings when confirmed; leave `null` if unspecified.
 */
export const PRODUCTS = [
  {
    id: 'KAA-PF-001',
    slug: 'newborn-milestone-aipan-keepsake-frame',
    name: 'Personalised Baby Milestone Aipan Frame',
    category: 'Personalised Photo Frames',
    categorySlug: 'personalised-photo-frames',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Customisable with multiple family or baby milestone photographs, names, birth dates, and traditional geometric borders.',
    shortDescription:
      'Five-portrait keepsake frame encircled by hand-painted Kumaoni Aipan geometric borders.',
    description:
      'A deeply personal heirloom piece featuring five circular portrait windows surrounded by intricate white-on-red Aipan latticework and auspicious border geometry—crafted to celebrate newborn arrivals and family milestones.',
    dimensions: null,
    materials: null,
    featured: true,
    bestSeller: true,
    motif: 'frame-chauk',
    images: [
      {
        src: '/images/artwork/newborn-milestone-aipan-frame.jpeg',
        alt: 'Personalised Baby Milestone Aipan Multi-Photo Frame with circular cutouts',
      },
    ],
  },
  {
    id: 'KAA-PF-002',
    slug: 'neem-karoli-baba-aipan-photo-frame',
    name: 'Neem Karoli Baba Mirror-Work Aipan Frame',
    category: 'Personalised Photo Frames',
    categorySlug: 'personalised-photo-frames',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Available with custom portrait selection, preferred frame finish, and personalised blessing notes.',
    shortDescription:
      'Portrait of Neem Karoli Baba framed by delicate mirror-work and Kumaoni floral triangle borders.',
    description:
      'Combining devotion and folk artistry, this framed piece places a serene portrait inside a hand-embellished circular mirror halo, bounded by crisp geometric Aipan borders and corner floral motifs.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: true,
    motif: 'frame-chauk',
    images: [
      {
        src: '/images/artwork/neem-karoli-baba-photo-frame.jpeg',
        alt: 'Neem Karoli Baba framed inside traditional mirror-work Kumaoni Aipan borders',
      },
    ],
  },
  {
    id: 'KAA-PF-003',
    slug: 'kedarnath-temple-heritage-aipan-frame',
    name: 'Kedarnath Temple Heritage Aipan Frame',
    category: 'Personalised Photo Frames',
    categorySlug: 'personalised-photo-frames',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Can be personalised with family names, pilgrimage dates, or custom spiritual photography.',
    shortDescription:
      'Sacred Kedarnath shrine centrepiece surrounded by hand-painted Aipan triangles and mirror petals.',
    description:
      'Honouring the sacred Himalayas of Uttarakhand, this keepsake frames the Kedarnath Temple inside a sunburst of hand-placed mirrorwork and traditional red-and-white Kumaoni geometric borders.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: true,
    motif: 'frame-chauk',
    images: [
      {
        src: '/images/artwork/kedarnath-pahadi-shawl-frame.jpeg',
        alt: 'Kedarnath Temple Aipan photo frame styled beside traditional pahadi woven shawl',
      },
      {
        src: '/images/artwork/kedarnath-mandir-photo-frame.jpeg',
        alt: 'Front view of Kedarnath Temple Aipan mirror-work frame',
      },
    ],
  },
  {
    id: 'KAA-TA-001',
    slug: 'handpainted-peacock-mandala-aipan-artwork',
    name: 'Hand-Painted Mayur (Peacock) Mandala Aipan Art',
    category: 'Traditional Aipan Artwork',
    categorySlug: 'traditional-aipan-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Available unframed or framed on request with custom sizing options.',
    shortDescription:
      'Traditional Kumaoni mandala centred around an intricate hand-painted peacock and corner florals.',
    description:
      'Richly detailed concentric rings of classic Aipan geometry surround a colourful traditional peacock motif at the centre, accented with hand-painted lotus corners on a deep crimson-red ground.',
    dimensions: null,
    materials: null,
    featured: true,
    bestSeller: false,
    motif: 'traditional-chauk',
    images: [
      {
        src: '/images/artwork/peacock-mandala-aipan-art.jpeg',
        alt: 'Hand-painted Mayur Peacock Mandala traditional Kumaoni Aipan wall artwork',
      },
    ],
  },
  {
    id: 'KAA-TA-002',
    slug: 'white-ground-ganesha-traditional-aipan-frame',
    name: 'Classic White-Ground Ganesha Aipan Frame',
    category: 'Traditional Aipan Artwork',
    categorySlug: 'traditional-aipan-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Customisable border accents and framing style available on request.',
    shortDescription:
      'Inverted red-on-white Kumaoni Aipan composition featuring a central Ganesha mandala and carved frame.',
    description:
      'A crisp, meditative variation of traditional Kumaoni brushwork—fine red-ochre motifs on a bright white surface framed inside an ivory mat and textured wooden border.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'traditional-chauk',
    images: [
      {
        src: '/images/artwork/ganesha-white-easel-mountains.jpeg',
        alt: 'White-ground Ganesha traditional Aipan frame displayed on a wooden easel in the hills',
      },
    ],
  },
  {
    id: 'KAA-TA-003',
    slug: 'geru-red-floral-corner-ganesha-aipan',
    name: 'Geru-Red Floral Corner Ganesha Aipan Artwork',
    category: 'Traditional Aipan Artwork',
    categorySlug: 'traditional-aipan-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Available in custom portrait dimensions and optional corner embellishments.',
    shortDescription:
      'Vertical crimson-red Aipan wall piece with a hand-drawn Ganesha medallion and foliate borders.',
    description:
      'Painted in authentic deep geru-red and crisp white rice-paste tones, this vertical artwork frames an auspicious Ganesha mandala with scalloped leaf borders and corner flower accents.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'traditional-chauk',
    images: [
      {
        src: '/images/artwork/ganesha-floral-corner-vertical.jpeg',
        alt: 'Vertical geru-red Ganesha Aipan artwork in a carved wooden frame',
      },
    ],
  },
  {
    id: 'KAA-DA-001',
    slug: 'triple-sacred-mandala-om-ganesha-laxmi-paduka',
    name: 'Triple Sacred Mandala Panel (Om, Ganesha & Laxmi Paduka)',
    category: 'Devotional Artwork',
    categorySlug: 'devotional-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Customisable panel dimensions and motif arrangement for home entryways or mandirs.',
    shortDescription:
      'Statement horizontal Aipan panel uniting Om, Shri Ganesha, and auspicious Laxmi Paduka mandalas.',
    description:
      'An heirloom statement piece celebrating Kumaon’s devotional iconography. Three concentric mirror-accented mandalas—Om, Lord Ganesha, and Laxmi Paduka—are woven into rich geometric borders within a carved dark wood frame.',
    dimensions: null,
    materials: null,
    featured: true,
    bestSeller: true,
    motif: 'devotional-lotus',
    images: [
      {
        src: '/images/artwork/triple-sacred-editorial-wall.jpeg',
        alt: 'Triple Sacred Mandala Aipan Wall Panel featuring Om, Ganesha, and Laxmi Paduka above a console',
      },
      {
        src: '/images/artwork/triple-sacred-front-panel.jpeg',
        alt: 'Close front view of Triple Sacred Mandala Aipan panel showing detailed border brushwork',
      },
      {
        src: '/images/artwork/triple-sacred-living-room.jpeg',
        alt: 'Triple Sacred Mandala Aipan artwork styled in a warm living room',
      },
    ],
  },
  {
    id: 'KAA-DA-002',
    slug: 'radha-krishna-mirror-work-aipan-frame',
    name: 'Radha Krishna Mirror-Work Aipan Frame',
    category: 'Devotional Artwork',
    categorySlug: 'devotional-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Can be tailored with custom devotional calligraphy or anniversary gifting notes.',
    shortDescription:
      'Serene Radha Krishna centrepiece framed by lacy white Aipan borders and teardrop mirrorwork.',
    description:
      'Designed for prayer corners and peaceful living spaces, pairing a classic depiction of Radha Krishna with finely hand-drawn floral corner vines and concentric mirror petals.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'devotional-lotus',
    images: [
      {
        src: '/images/artwork/radha-krishna-photo-frame.jpeg',
        alt: 'Radha Krishna devotional artwork surrounded by Kumaoni Aipan mandala and mirror petals',
      },
    ],
  },
  {
    id: 'KAA-DA-003',
    slug: 'khatu-shyam-ji-mirror-work-aipan-frame',
    name: 'Khatu Shyam Ji Mirror-Work Aipan Frame',
    category: 'Devotional Artwork',
    categorySlug: 'devotional-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Available in custom sizes for home altars and devotional gifting.',
    shortDescription:
      'Devotional Khatu Shyam Ji portrait encircled by layered Aipan patterns and traditional borders.',
    description:
      'Handcrafted with concentric rings of intricate white brushwork and subtle reflective mirror accents surrounding a revered portrait of Khatu Shyam Ji.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'devotional-lotus',
    images: [
      {
        src: '/images/artwork/khatu-shyam-photo-frame.jpeg',
        alt: 'Khatu Shyam Ji framed inside a detailed hand-painted Kumaoni Aipan mandala',
      },
    ],
  },
  {
    id: 'KAA-DA-004',
    slug: 'sacred-om-mirror-work-aipan-frame',
    name: 'Sacred Om Mirror-Work Aipan Frame',
    category: 'Devotional Artwork',
    categorySlug: 'devotional-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Available in vertical or landscape format and custom frame finishes.',
    shortDescription:
      'Meditative Om mandala encircled by mirror petals and classic Kumaoni corner motifs.',
    description:
      'Hand-painted on crimson canvas and embellished with delicate mirrorwork, this Om mandala captures the serenity of Kumaoni devotional art for meditation rooms and entryways.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'devotional-lotus',
    images: [
      {
        src: '/images/artwork/om-himalayan-peaks-vertical.jpeg',
        alt: 'Vertical Sacred Om Aipan frame photographed against snow-capped Himalayan peaks',
      },
      {
        src: '/images/artwork/om-mirror-kumaon-hills.jpeg',
        alt: 'Landscape Sacred Om mirror-work Aipan frame in Kumaon hills',
      },
      {
        src: '/images/artwork/om-mirror-closeup.jpeg',
        alt: 'Detailed closeup of Om mandala brushwork and mirror accents',
      },
    ],
  },
  {
    id: 'KAA-HD-001',
    slug: 'dual-om-ganesha-mirror-work-wall-frame',
    name: 'Dual Om & Ganesha Polka-Border Wall Frame',
    category: 'Home Decor',
    categorySlug: 'home-decor',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Customisable background palette and sizing for living room focal walls.',
    shortDescription:
      'Wide twin-mandala wall artwork pairing Om and Ganesha against warm ochre dotwork.',
    description:
      'A rich contemporary-traditional fusion featuring twin mirror-edged mandalas of Om and Lord Ganesha set over warm earth-toned polka patterns inside a textured dark wood frame.',
    dimensions: null,
    materials: null,
    featured: true,
    bestSeller: true,
    motif: 'home-decor',
    images: [
      {
        src: '/images/artwork/om-ganesha-dual-wall-interior.jpeg',
        alt: 'Dual Om and Ganesha mirror-work Aipan frame styled in a sunlit interior',
      },
      {
        src: '/images/artwork/om-ganesha-dual-flatlay.jpeg',
        alt: 'Full flat-lay view of Dual Om and Ganesha Aipan wall frame',
      },
      {
        src: '/images/artwork/om-mirror-closeup.jpeg',
        alt: 'Detail of the Om mandala with mirror accents',
      },
      {
        src: '/images/artwork/ganesha-mirror-closeup.jpeg',
        alt: 'Detail of the Ganesha mandala with mirror accents',
      },
    ],
  },
  {
    id: 'KAA-HD-002',
    slug: 'shubh-ganesha-mirror-work-polka-frame',
    name: 'Shubh Ganesha Mirror-Work Aipan Wall Frame',
    category: 'Home Decor',
    categorySlug: 'home-decor',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Available with warm ivory mat or carved dark-wood frame options.',
    shortDescription:
      'Single Ganesha mirror-work mandala set against warm terracotta-ochre dotwork.',
    description:
      'Handcrafted to bring warmth and auspicious presence to study tables, consoles, and living spaces—pairing intricate central Aipan brushwork with radial mirrors and golden floral dots.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'home-decor',
    images: [
      {
        src: '/images/artwork/ganesha-mirror-tabletop-frame.jpeg',
        alt: 'Shubh Ganesha mirror-work Aipan frame styled on a wooden tabletop with diya',
      },
      {
        src: '/images/artwork/ganesha-himalayan-peaks.jpeg',
        alt: 'Shubh Ganesha mirror-work Aipan frame photographed with Himalayan peaks',
      },
      {
        src: '/images/artwork/ganesha-pine-hills.jpeg',
        alt: 'Shubh Ganesha mirror-work Aipan frame against Himalayan pine forests',
      },
      {
        src: '/images/artwork/ganesha-kumaon-meadow.jpeg',
        alt: 'Shubh Ganesha mirror-work Aipan frame in Kumaon hills',
      },
    ],
  },
  {
    id: 'KAA-CG-001',
    slug: 'twin-ganesha-blessing-gift-frames',
    name: 'Twin Ganesha Blessing Mirror-Work Gift Set',
    category: 'Customised Gifts',
    categorySlug: 'customised-gifts',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Ideal for wedding return gifts, Griha Pravesh hampers, or coordinated family gifting with personalised notes.',
    shortDescription:
      'Coordinated pair of handcrafted Ganesha mirror-work Aipan frames for gifting.',
    description:
      'Created as thoughtful handmade gifts for housewarmings, weddings, and festive occasions—each framed Ganesha mandala reflects hours of patient brushwork and mirror embellishment.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: true,
    motif: 'custom-gift',
    images: [
      {
        src: '/images/artwork/ganesha-twin-frames-valley.jpeg',
        alt: 'Pair of matching Ganesha mirror-work Aipan gift frames overlooking mountain valley',
      },
      {
        src: '/images/artwork/ganesha-himalayan-peaks.jpeg',
        alt: 'Individual Ganesha mirror-work Aipan frame detail',
      },
    ],
  },
  {
    id: 'KAA-WC-001',
    slug: 'kumaoni-mandala-handpainted-wall-clock',
    name: 'Hand-Painted Aipan Gear Wall Clock',
    category: 'Aipan Wall Clocks',
    categorySlug: 'aipan-wall-clocks',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Hand-painted crimson clock frame with detailed Aipan side borders and exposed metallic gear centrepiece; custom colour or motif accents available on request.',
    shortDescription:
      'Circular crimson wall clock hand-painted along the rim with Kumaoni Aipan motifs and exposed gear dial.',
    description:
      'Where functional horology meets Kumaoni folk artistry—this deep crimson wall clock features intricate hand-painted white and ochre Aipan geometric borders wrapping both the dial rim and the entire outer wooden edge, paired with a glass cover and sculptural metallic gear centrepiece.',
    dimensions: null,
    materials: null,
    featured: true,
    bestSeller: true,
    motif: 'wall-clock',
    images: [
      {
        src: '/images/artwork/aipan-gear-clock-living-room.jpeg',
        alt: 'Hand-Painted Aipan Gear Wall Clock mounted in a sunlit living room',
      },
      {
        src: '/images/artwork/aipan-gear-clock-top-angle.jpeg',
        alt: 'Angled top view of the Aipan Gear Wall Clock showing exposed gears and painted rim',
      },
      {
        src: '/images/artwork/aipan-gear-clock-side-rim-1.jpeg',
        alt: 'Side detail of hand-painted Kumaoni Aipan patterns along the clock edge',
      },
      {
        src: '/images/artwork/aipan-gear-clock-workshop-rim.jpeg',
        alt: 'Workshop closeup of intricate Aipan brushwork on the circular clock rim',
      },
      {
        src: '/images/artwork/aipan-gear-clock-artisan-view.jpeg',
        alt: 'Overhead artisan studio view of the finished Aipan Wall Clock',
      },
    ],
  },
  {
    id: 'KAA-DA-005',
    slug: 'gayatri-mantra-om-aipan-pooja-thali-set',
    name: 'Gayatri Mantra & Om Hand-Painted Pooja Thali',
    category: 'Devotional Artwork',
    categorySlug: 'devotional-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Available individually or as coordinated sets of three with custom mantra calligraphy or border palettes.',
    shortDescription:
      'Deep crimson hand-painted pooja thali inscribed with the Gayatri Mantra around a radiant Om.',
    description:
      'Thoughtfully hand-painted in traditional red and golden-ochre tones, each scalloped plate features a raised central Om surrounded by sunbeams and fine Devanagari Gayatri Mantra lettering framed by rhythmic Aipan borders.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: true,
    motif: 'devotional-lotus',
    images: [
      {
        src: '/images/artwork/gayatri-mantra-aipan-thali-set.jpeg',
        alt: 'Three hand-painted Gayatri Mantra and Om Aipan pooja thalis arranged on woven jute',
      },
    ],
  },
  {
    id: 'KAA-DA-006',
    slug: 'shri-ganesha-handpainted-aipan-pooja-thali',
    name: 'Shri Ganesha Hand-Painted Aipan Pooja Thali',
    category: 'Devotional Artwork',
    categorySlug: 'devotional-artwork',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Customisable as a single ritual thali or paired with matching hand-painted kalash.',
    shortDescription:
      'Hand-painted Ganesha centrepiece encircled by floral petals, diamond lattice, and radial Aipan rings.',
    description:
      'Crafted for auspicious ceremonies, Diwali rituals, and daily worship—this crimson pooja thali radiates outward from a crisp white Ganesha motif through layered golden-ochre and ivory folk patterns.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: false,
    motif: 'devotional-lotus',
    images: [
      {
        src: '/images/artwork/ganesha-aipan-pooja-thali.jpeg',
        alt: 'Hand-painted Shri Ganesha Aipan pooja thali on patterned red cloth',
      },
    ],
  },
  {
    id: 'KAA-HD-003',
    slug: 'handpainted-kumaoni-aipan-kalash-lota',
    name: 'Hand-Painted Kumaoni Aipan Kalash & Lota',
    category: 'Home Decor',
    categorySlug: 'home-decor',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Available individually or as paired sets featuring Shri, Ganesha, Swastik, or Laxmi Paduka motifs.',
    shortDescription:
      'Traditional ceremonial vessels hand-painted with Shri, Ganesha, Swastik, and Laxmi Paduka Aipan bands.',
    description:
      'Each vessel is carefully hand-painted in layered crimson, white, and ochre geometric bands incorporating auspicious Kumaoni symbols—ideal for home mandirs, Griha Pravesh ceremonies, and heritage decor.',
    dimensions: null,
    materials: null,
    featured: false,
    bestSeller: true,
    motif: 'home-decor',
    images: [
      {
        src: '/images/artwork/aipan-shri-ganesha-kalash-courtyard.jpeg',
        alt: 'Hand-painted Aipan Kalash vessel featuring Shri, Ganesha, and Laxmi Paduka in a village courtyard',
      },
      {
        src: '/images/artwork/aipan-swastik-paduka-kalash-pair.jpeg',
        alt: 'Pair of hand-painted Aipan Kalash pots with Swastik and Laxmi Paduka motifs',
      },
      {
        src: '/images/artwork/aipan-kalash-quartet-himalayas.jpeg',
        alt: 'Four hand-painted Kumaoni Aipan Kalash vessels photographed against the Himalayas',
      },
    ],
  },
  {
    id: 'KAA-CG-002',
    slug: 'karwa-chauth-festive-aipan-thali-kalash-set',
    name: 'Karwa Chauth & Festive Aipan Thali, Kalash & Channi Set',
    category: 'Customised Gifts',
    categorySlug: 'customised-gifts',
    pricingType: 'request',
    price: null,
    startingPrice: null,
    priceLabel: 'Price on Request',
    customisable: true,
    customisationDetails:
      'Customisable festive gift sets including coordinated thali, kalash, channi (sieve), and matching containers with names or gift notes.',
    shortDescription:
      'Complete matching hand-painted Aipan thali, kalash lota, and channi sieve ensemble for festive gifting.',
    description:
      'Designed for Karwa Chauth, weddings, and family celebrations, this coordinated handmade set unites matching crimson-and-ivory Aipan thalis, painted kalash pots, and hand-embellished sieves in one memorable keepsake.',
    dimensions: null,
    materials: null,
    featured: true,
    bestSeller: true,
    motif: 'custom-gift',
    images: [
      {
        src: '/images/artwork/karwa-chauth-aipan-thali-set.jpeg',
        alt: 'Complete Karwa Chauth hand-painted Aipan thali, kalash, and channi sieve set in the Himalayas',
      },
      {
        src: '/images/artwork/aipan-festive-containers-set.jpeg',
        alt: 'Stacked hand-painted crimson and gold Aipan festive storage containers',
      },
      {
        src: '/images/artwork/aipan-kalash-quartet-himalayas.jpeg',
        alt: 'Matching hand-painted Kumaoni Aipan kalash pots',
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
