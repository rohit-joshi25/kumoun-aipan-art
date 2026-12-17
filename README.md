# Kumoun Aipan Art

> **Where Tradition Meets Creativity.**

Official static frontend web application for **Kumoun Aipan Art** — celebrating traditional handmade Kumaoni Aipan artwork, personalised photo frames, devotional pieces, hand-painted wall clocks, home decor, and customised gifts from Uttarakhand, India.

---

## Brand & Contact Configuration

All brand metadata is centralised in `src/data/brand.js`:

- **Brand Name:** Kumoun Aipan Art
- **Tagline:** Where Tradition Meets Creativity.
- **Studio Address:** Aincholi, Pithoragarh, Uttarakhand 262530, India
- **Instagram:** [@kumoun_aipan.art](https://www.instagram.com/kumoun_aipan.art)
- **Facebook:** [Kumoun Aipan Art](https://www.facebook.com/profile.php?id=61596229184289)

---

## Tech Stack

- **Framework:** React `^19.3.1`
- **Build Tool:** Vite `^8.4.3`
- **Styling:** Tailwind CSS `^4` (`@tailwindcss/vite`)
- **Routing:** React Router (`react-router-dom`)
- **Icons:** Lucide React (`lucide-react`) + custom SVG brand/Aipan icons
- **Linting:** `oxlint`

---

## Design Direction

- **Colour Palette:**
  - Aipan Red: `#963A32` (dark hover `#782B24`)
  - Warm Ivory: `#F5EFE3` (soft surface `#FAF7F1`)
  - Muted Gold: `#C8A477`
  - Earth Brown: `#65483A` (deep ink `#2D1F18`)
  - Pure White: `#FFFFFF`
- **Typography:**
  - Headings & Wordmark: `Cormorant Garamond` (Google Fonts serif)
  - Body & Controls: `Plus Jakarta Sans` (Google Fonts sans-serif)
- **Visual Identity:** Editorial Indian handicraft layout featuring a text-based `KUMOUN AIPAN ART` wordmark, subtle Aipan geometric dividers (`AipanMotifs.jsx`), clean whitespace, and authentic supplied photography.

---

## Pages & Routes

| Route | Component | Purpose |
| --- | --- | --- |
| `/` | `HomePage` | Editorial homepage with all 13 ordered sections |
| `/shop` | `ShopPage` | Filterable product grid with category tabs (`?category=...`), search, and customisable filter |
| `/product/:slug` | `ProductDetailPage` | Multi-image gallery, price, conditional specs, quantity selector, dynamic WhatsApp CTA, and related pieces |
| `/custom-order` | `CustomOrderPage` | Custom commission enquiry form with WhatsApp submission & clipboard summary copy |
| `/our-story` | `OurStoryPage` | Cultural heritage of Kumaoni Aipan (*geru*, *biswar*, and sacred motifs) |
| `/gallery` | `GalleryPage` | Masonry-style artwork gallery with category filters and keyboard-accessible Lightbox |
| `/contact` | `ContactPage` | Studio channels (WhatsApp, Email, Instagram, Facebook) and enquiry form |
| `*` | `NotFoundPage` | Branded 404 page |

### Homepage Sections (in order)

1. Announcement bar (`AnnouncementBar.jsx`)
2. Navigation bar with wordmark and mobile drawer (`Navbar.jsx`)
3. Editorial hero section (`HeroSection.jsx`)
4. Brand introduction (`BrandIntroSection`)
5. Shop by category (`CategoryGridSection`)
6. Featured & best-selling artwork (`FeaturedArtworkSection`)
7. Our craftsmanship (`CraftsmanshipSection`)
8. Personalised artwork promo (`PersonalisedPromoSection`)
9. Cultural heritage / About Kumaoni Aipan (`CulturalHeritageSection`)
10. Collector notes / Testimonials (`TestimonialsSection`)
11. Studio & Instagram showcase (`InstagramGallerySection`)
12. Newsletter / Studio enquiry form (`EnquiryNewsletterSection`)
13. Detailed footer (`Footer.jsx`)

---

## Catalogue & Assets

- **6 Product Categories** (`src/data/categories.js`):
  1. Personalised Photo Frames
  2. Traditional Aipan Artwork
  3. Devotional Artwork
  4. Aipan Wall Clocks
  5. Home Decor
  6. Customised Gifts
- **18 Products** (`src/data/products.js`) & **16 Gallery Items** (`src/data/gallery.js`) backed by **35 real artwork photographs** stored in `public/images/artwork/`.
- **Dynamic WhatsApp Ordering** (`src/utils/whatsapp.js`): Automatically constructs pre-filled WhatsApp messages containing the Product Name, Product ID, Price, Quantity, Customisation note, and full Product URL.

---

## Project Structure

```text
kumounaipanart/
├── public/
│   ├── images/artwork/        # 35 authentic supplied artwork photographs
│   ├── _redirects             # SPA fallback for Netlify / Cloudflare Pages
│   ├── favicon.svg
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/
│   │   ├── common/            # AipanMotifs, ArtworkMedia, ProductCard, Seo
│   │   ├── home/              # HeroSection, CatalogueSections, StoryAndCommunitySections
│   │   └── layout/            # AnnouncementBar, Navbar, Footer, Layout
│   ├── data/                  # brand.js, categories.js, products.js, gallery.js, testimonials.js
│   ├── pages/                 # Home, Shop, ProductDetail, CustomOrder, OurStory, Gallery, Contact, NotFound
│   ├── utils/                 # whatsapp.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── vercel.json                # SPA fallback for Vercel
└── vite.config.js
```

---

## Manual Content Updates

- **Prices, Dimensions & Materials:** Edit `src/data/products.js`. Leave `price: null` to show `"Price on Request"`, or set a numeric INR amount (e.g. `1499`) to auto-format as `₹1,499`. `dimensions` and `materials` render only when provided.
- **Verified Customer Reviews:** Add entries to `TESTIMONIALS` in `src/data/testimonials.js` (kept empty by default so no unverified reviews are fabricated).
- **WebP Images:** Add `.webp` paths alongside fallback images in `products.js` / `categories.js` / `gallery.js`; `ArtworkMedia.jsx` renders `<picture>` with `<source type="image/webp" />` automatically.

---

## Getting Started

```bash
# Install dependencies
npm install

# Start local development server
npm run dev

# Run linter
npm run lint

# Build for production
npm run build

# Preview production build
npm run preview
```

---

## SEO & Performance

- Dynamic per-route `<title>`, `<meta name="description">`, canonical URLs, and Open Graph / Twitter metadata via `src/components/common/Seo.jsx` and `index.html`.
- Semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) and skip-to-content support.
- Lazy loading (`loading="lazy"`, `decoding="async"`) on below-the-fold images and eager loading on hero/detail views.
- Static `public/robots.txt` and `public/sitemap.xml` ready for deployment.
