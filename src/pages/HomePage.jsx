import React from 'react';
import Seo from '../components/common/Seo';
import HeroSection from '../components/home/HeroSection';
import HighlightsMarquee from '../components/home/HighlightsMarquee';
import {
  CategoryGridSection,
  FeaturedArtworkSection,
} from '../components/home/CatalogueSections';
import {
  PersonalisedPromoSection,
  CulturalHeritageSection,
  TestimonialsSection,
  InstagramGallerySection,
  EnquiryNewsletterSection,
} from '../components/home/StoryAndCommunitySections';
import { BRAND } from '../data/brand';

const HOME_STRUCTURED_DATA = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: BRAND.name,
  description:
    'Hand-painted Kumaoni Aipan photo frames, wall clocks, pooja thalis, kalash pots, and custom gifts made in Pithoragarh, Uttarakhand.',
  url: BRAND.siteUrl,
  email: BRAND.email,
  telephone: BRAND.whatsappDisplay,
  image: `${BRAND.siteUrl.replace(/\/$/, '')}/images/artwork/om-himalayan-peaks-vertical.jpeg`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Aincholi',
    addressLocality: 'Pithoragarh',
    addressRegion: 'Uttarakhand',
    postalCode: '262530',
    addressCountry: 'IN',
  },
  sameAs: [BRAND.instagramUrl, BRAND.facebookUrl],
};

export default function HomePage() {
  return (
    <>
      <Seo
        path="/"
        image="/images/artwork/om-himalayan-peaks-vertical.jpeg"
        imageAlt="Hand-painted Om Aipan frame photographed against the Himalayan peaks"
        description="Hand-painted Kumaoni Aipan photo frames, wall clocks, pooja thalis, kalash pots, and custom gifts made in Pithoragarh, Uttarakhand."
        structuredData={HOME_STRUCTURED_DATA}
      />
      <HeroSection />
      <HighlightsMarquee />
      <FeaturedArtworkSection />
      <CategoryGridSection />
      <PersonalisedPromoSection />
      <CulturalHeritageSection />
      <TestimonialsSection />
      <InstagramGallerySection />
      <EnquiryNewsletterSection />
    </>
  );
}
