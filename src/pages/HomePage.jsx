import React from 'react';
import Seo from '../components/common/Seo';
import HeroSection from '../components/home/HeroSection';
import {
  BrandIntroSection,
  CategoryGridSection,
  FeaturedArtworkSection,
} from '../components/home/CatalogueSections';
import {
  CraftsmanshipSection,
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
    'Traditional Kumaoni Aipan art from Uttarakhand—handcrafted frames, devotional artwork, wall clocks, home decor, and customised gifts.',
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
        imageAlt="Handcrafted Sacred Om Kumaoni Aipan artwork framed against the Himalayan peaks"
        description="Kumoun Aipan Art — Where Tradition Meets Creativity. Discover traditional Kumaoni Aipan art from Uttarakhand, handmade photo frames, devotional pieces, wall clocks, and bespoke gifts."
        structuredData={HOME_STRUCTURED_DATA}
      />
      <HeroSection />
      <BrandIntroSection />
      <CategoryGridSection />
      <FeaturedArtworkSection />
      <CraftsmanshipSection />
      <PersonalisedPromoSection />
      <CulturalHeritageSection />
      <TestimonialsSection />
      <InstagramGallerySection />
      <EnquiryNewsletterSection />
    </>
  );
}
