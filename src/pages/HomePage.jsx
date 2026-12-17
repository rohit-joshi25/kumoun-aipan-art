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

export default function HomePage() {
  return (
    <>
      <Seo
        path="/"
        description="Kumoun Aipan Art — Where Tradition Meets Creativity. Discover traditional Kumaoni Aipan art from Uttarakhand, handmade photo frames, devotional pieces, wall clocks, and bespoke gifts."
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
