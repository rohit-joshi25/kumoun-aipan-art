import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/common/Seo';
import { AipanDivider } from '../components/common/AipanMotifs';
import ArtworkMedia from '../components/common/ArtworkMedia';

const SACRED_MOTIFS = [
  {
    name: 'Laxmi Chauk & Paduka',
    meaning:
      'Painted during Deepawali and housewarmings, delicate footprints and concentric lotus borders invite auspiciousness and quiet abundance across the threshold.',
    motif: 'devotional-lotus',
    image: '/images/artwork/triple-sacred-front-panel.jpeg',
  },
  {
    name: 'Mayur & Concentric Mandalas',
    meaning:
      'Rhythmic circular lines and traditional peacock motifs celebrate vitality, grace, and the meditative geometry passed down through Kumaoni households.',
    motif: 'traditional-chauk',
    image: '/images/artwork/peacock-mandala-aipan-art.jpeg',
  },
  {
    name: 'Sacred Om & Mirror-Work Borders',
    meaning:
      'Fine hand-drawn petals accented with reflective glasswork create luminous focal points for home altars and welcoming entryways.',
    motif: 'home-decor',
    image: '/images/artwork/om-mirror-closeup.jpeg',
  },
  {
    name: 'Shri Ganesha & Ritual Chauks',
    meaning:
      'Auspicious Ganesha medallions framed by triangular foliate borders mark new beginnings, naming ceremonies, weddings, and seasonal celebrations across Kumaon.',
    motif: 'frame-chauk',
    image: '/images/artwork/ganesha-mirror-closeup.jpeg',
  },
];

export default function OurStoryPage() {
  return (
    <>
      <Seo
        title="Our Story & Kumaoni Aipan Heritage"
        description="Discover the cultural significance of traditional Kumaoni Aipan art from Uttarakhand—its geru and biswar roots, sacred motifs, and handmade craft."
        path="/our-story"
      />

      {/* Header */}
      <section className="bg-[#FAF7F1] border-b border-[#C8A477]/45 py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
            Cultural Roots &amp; Craft
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-5xl font-semibold text-[#2D1F18] leading-tight">
            The Story of Kumaoni Aipan
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#65483A] leading-relaxed">
            A visual language of devotion, welcome, and sacred geometry from the hills of
            Uttarakhand—honoured in every handmade piece at Kumoun Aipan Art.
          </p>
          <AipanDivider className="mt-8" />
        </div>
      </section>

      {/* Main Narrative */}
      <section className="bg-white py-16 sm:py-24 border-b border-[#C8A477]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="bg-[#FAF7F1] p-3.5 border border-[#C8A477]/55">
                <div className="aspect-[4/5] overflow-hidden">
                  <ArtworkMedia
                    image="/images/artwork/ganesha-white-easel-mountains.jpeg"
                    webp={null}
                    alt="Handcrafted Kumaoni Aipan Ganesha frame displayed on a wooden easel in the hills"
                    motif="hero-mandala"
                    fallbackLabel="Geru & Biswar • Traditional Symmetry"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base text-[#65483A] leading-relaxed">
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2D1F18]">
                Geru, Biswar, and the Rhythm of the Hills
              </h2>
              <p>
                Across the Kumaon region of Uttarakhand, <strong className="font-medium text-[#2D1F18]">Aipan</strong>{' '}
                is far more than decorative ornament—it is an intimate household ritual. Before
                festivals, weddings, or sacred ceremonies, courtyards, thresholds, and prayer
                altars are smoothed with warm red clay known as <strong className="font-medium text-[#2D1F18]">geru</strong>.
              </p>
              <p>
                Once the ochre surface dries, patterns are drawn freehand using <strong className="font-medium text-[#2D1F18]">biswar</strong>,
                a fine paste made from soaked and ground rice. Using steady fingers rather than
                stencils, artists compose concentric mandalas, lotus petals, conch shells, and
                dotted borders that transform everyday spaces into sanctuaries of goodwill.
              </p>
              <p>
                At <strong className="font-medium text-[#2D1F18]">Kumoun Aipan Art</strong>, our
                focus is preserving these traditional proportions and serene aesthetics on durable
                surfaces—bringing authentic Kumaoni craft into contemporary homes through wall
                artwork, devotional pieces, wall clocks, and personalised keepsake frames.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Sacred Motifs Grid */}
      <section className="bg-[#FAF7F1] py-16 sm:py-24 border-b border-[#C8A477]/35">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs uppercase tracking-[0.22em] text-[#963A32] font-medium">
              Symbolism in Every Line
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-semibold text-[#2D1F18]">
              Traditional Motifs &amp; Their Meaning
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {SACRED_MOTIFS.map((item) => (
              <article
                key={item.name}
                className="bg-white border border-[#C8A477]/45 p-6 sm:p-7 flex flex-col sm:flex-row gap-6 items-start"
              >
                <div className="w-full sm:w-32 aspect-square shrink-0 overflow-hidden">
                  <ArtworkMedia
                    image={item.image}
                    webp={null}
                    alt={item.name}
                    motif={item.motif}
                    compact
                  />
                </div>
                <div>
                  <h3 className="font-serif text-2xl font-semibold text-[#2D1F18]">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#65483A] leading-relaxed">{item.meaning}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-[#F5EFE3] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#2D1F18]">
            Carry a Piece of Kumaon Into Your Home
          </h2>
          <p className="mt-3 text-base text-[#65483A] max-w-2xl mx-auto">
            Explore our ready-to-order catalogue or commission a personalised Aipan frame or wall
            piece tailored to your occasion.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-4">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 bg-[#963A32] px-7 py-3.5 text-xs uppercase tracking-[0.15em] font-medium text-white hover:bg-[#782B24] transition-colors"
            >
              <span>Explore Our Collection</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/custom-order"
              className="inline-flex items-center gap-2 border border-[#65483A]/45 bg-white px-7 py-3.5 text-xs uppercase tracking-[0.15em] font-medium text-[#2D1F18] hover:border-[#963A32] hover:text-[#963A32] transition-colors"
            >
              <span>Customise Your Artwork</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
