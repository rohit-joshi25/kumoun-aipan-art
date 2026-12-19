import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/common/Seo';
import ArtworkMedia from '../components/common/ArtworkMedia';

const MOTIFS = [
  {
    name: 'Laxmi Chauk & Paduka',
    meaning:
      'Small footprints and lotus borders painted during Diwali and housewarmings to welcome good fortune at the doorway.',
    motif: 'devotional-lotus',
    image: '/images/artwork/triple-sacred-front-panel.jpeg',
  },
  {
    name: 'Peacock & Round Mandalas',
    meaning:
      'Concentric white rings built around a central peacock motif, traditionally painted for weddings and festive walls.',
    motif: 'traditional-chauk',
    image: '/images/artwork/peacock-mandala-aipan-art.jpeg',
  },
  {
    name: 'Om & Mirror-Work Borders',
    meaning:
      'Hand-drawn petals accented with small mirrors that catch light in home mandirs and entryways.',
    motif: 'home-decor',
    image: '/images/artwork/om-mirror-closeup.jpeg',
  },
  {
    name: 'Ganesha Chauks',
    meaning:
      'Ganesha placed inside geometric triangle borders for new beginnings, naming ceremonies, and weddings.',
    motif: 'frame-chauk',
    image: '/images/artwork/ganesha-mirror-closeup.jpeg',
  },
];

export default function OurStoryPage() {
  return (
    <>
      <Seo
        title="About Aipan"
        description="Learn about traditional Kumaoni Aipan art from Uttarakhand, its geru and biswar roots, and the motifs we paint in Pithoragarh."
        path="/our-story"
      />

      <section className="bg-[#F6F1E7] border-b border-[#E2D7C6] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#231A15] max-w-2xl leading-tight">
            About Kumaoni Aipan
          </h1>
          <p className="mt-3 max-w-xl text-base text-[#5C493E] leading-relaxed">
            A traditional folk art from the hills of Uttarakhand, painted by hand with red earth
            and white rice paste.
          </p>
        </div>
      </section>

      <section className="bg-[#FFFCF7] py-14 sm:py-20 border-b border-[#E2D7C6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="aspect-[4/5] overflow-hidden rounded-sm bg-[#EDE5D6]">
                <ArtworkMedia
                  image="/images/artwork/ganesha-white-easel-mountains.jpeg"
                  webp={null}
                  alt="Hand-painted Ganesha Aipan frame on a wooden easel in the Kumaon hills"
                  motif="hero-mandala"
                  fallbackLabel="Aipan frame in Pithoragarh"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base text-[#5C493E] leading-relaxed max-w-xl">
              <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#231A15]">
                Geru, biswar, and steady brushwork
              </h2>
              <p>
                Across Kumaon, <strong className="font-medium text-[#231A15]">Aipan</strong> has
                always been part of everyday home rituals. Before Diwali, weddings, or family
                poojas, courtyards and thresholds are coated with red clay called{' '}
                <strong className="font-medium text-[#231A15]">geru</strong>.
              </p>
              <p>
                Once the base dries, patterns are painted freehand with{' '}
                <strong className="font-medium text-[#231A15]">biswar</strong>, a white paste made
                from soaked and ground rice. Dots, petals, lotus rings, and footprints turn plain
                floors and walls into festive spaces.
              </p>
              <p>
                At Kumoun Aipan Art in Aincholi, Pithoragarh, we paint those same motifs on frames,
                pooja thalis, kalash pots, and wall clocks so families can keep and gift them year
                round.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F6F1E7] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-3xl sm:text-4xl font-medium text-[#231A15]">
            Common motifs in our work
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
            {MOTIFS.map((item) => (
              <article key={item.name} className="flex flex-col sm:flex-row gap-5 items-start">
                <div className="w-full sm:w-36 aspect-square shrink-0 overflow-hidden rounded-sm bg-[#EDE5D6]">
                  <ArtworkMedia
                    image={item.image}
                    webp={null}
                    alt={item.name}
                    motif={item.motif}
                    compact
                  />
                </div>
                <div>
                  <h3 className="font-serif text-xl font-medium text-[#231A15]">
                    {item.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#5C493E] leading-relaxed">{item.meaning}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-16 pt-10 border-t border-[#E2D7C6] flex flex-wrap items-center gap-5">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#8F2D25] px-7 py-3 text-sm font-medium text-[#FFFCF7] hover:bg-[#71211B] transition-colors"
            >
              <span>Browse artwork</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/custom-order"
              className="text-sm font-medium text-[#231A15] border-b border-[#231A15]/40 pb-0.5 hover:text-[#8F2D25] hover:border-[#8F2D25] transition-colors"
            >
              Ask for a custom piece
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
