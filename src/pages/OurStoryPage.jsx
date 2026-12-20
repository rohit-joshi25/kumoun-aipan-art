import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/common/Seo';
import PageHeader from '../components/common/PageHeader';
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

      <PageHeader
        eyebrow="Heritage"
        title="About Kumaoni Aipan"
        description="A traditional folk art from the hills of Uttarakhand, painted by hand with red earth and white rice paste."
      />

      <section className="bg-[#FFFCF7] py-14 sm:py-20 border-b border-[#E2D7C6]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-5">
              <div className="relative">
                <div
                  className="absolute -bottom-4 -right-4 h-full w-full rounded-xl border border-[#8F2D25]/20"
                  aria-hidden="true"
                />
                <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#EDE5D6] ring-1 ring-[#231A15]/5 shadow-[0_30px_55px_-34px_rgba(35,26,21,0.5)]">
                  <ArtworkMedia
                    image="/images/artwork/ganesha-white-easel-mountains.jpeg"
                    webp={null}
                    alt="Hand-painted Ganesha Aipan frame on a wooden easel in the Kumaon hills"
                    motif="hero-mandala"
                    fallbackLabel="Aipan frame in Pithoragarh"
                  />
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-base text-[#5C493E] leading-relaxed max-w-xl">
              <p className="aipan-eyebrow">The craft</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#231A15]">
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

      <section className="bg-[#F6F1E7] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="aipan-eyebrow">Sacred symbols</p>
          <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#231A15]">
            Common motifs in our work
          </h2>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {MOTIFS.map((item) => (
              <article
                key={item.name}
                className="aipan-card group flex flex-col sm:flex-row gap-5 items-start p-4 sm:p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="w-full sm:w-36 aspect-square shrink-0 overflow-hidden rounded-xl bg-[#EDE5D6] ring-1 ring-[#E2D7C6]/70">
                  <ArtworkMedia
                    image={item.image}
                    webp={null}
                    alt={item.name}
                    motif={item.motif}
                    compact
                    imgClassName="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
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
            <Link to="/shop" className="btn-primary">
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
