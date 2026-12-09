import React from 'react';
import { HeroBanner } from '@/components/home/HeroBanner';
import { TrustStrip } from '@/components/home/TrustStrip';
import { PopularCategories } from '@/components/home/PopularCategories';
import { LatestArrivals } from '@/components/home/LatestArrivals';
import { PromoBannerGrid } from '@/components/home/PromoBannerGrid';
import { FeaturedLaptops } from '@/components/home/FeaturedLaptops';
import { FeaturedDesktops } from '@/components/home/FeaturedDesktops';
import { CustomPcBuilderCta } from '@/components/home/CustomPcBuilderCta';
import { ComponentsTabbedGrid } from '@/components/home/ComponentsTabbedGrid';
import { BrandsCarousel } from '@/components/home/BrandsCarousel';
import { PreOwnedSection } from '@/components/home/PreOwnedSection';
import { DealsOfTheWeek } from '@/components/home/DealsOfTheWeek';
import { WhyBrixo } from '@/components/home/WhyBrixo';
import { CustomerReviews } from '@/components/home/CustomerReviews';
import { ServicesStrip } from '@/components/home/ServicesStrip';
import { ReelsStrip } from '@/components/home/ReelsStrip';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero */}
      <HeroBanner />

      {/* 2. Trust Strip */}
      <TrustStrip />

      {/* 3. Popular Categories */}
      <PopularCategories />

      {/* 4. The Latest. What's new right now. */}
      <LatestArrivals />

      {/* 5. Promo banner grid */}
      <PromoBannerGrid />

      {/* 6. Featured collection section: Laptops */}
      <FeaturedLaptops />

      {/* 7. Featured collection section: Desktops & Gaming PCs */}
      <FeaturedDesktops />

      {/* 8. Custom PC Builder CTA */}
      <CustomPcBuilderCta />

      {/* 9. Components & Accessories tabbed grid */}
      <ComponentsTabbedGrid />

      {/* 10. Brands carousel */}
      <BrandsCarousel />

      {/* 11. Pre-Owned section */}
      <PreOwnedSection />

      {/* 12. Deals of the week */}
      <DealsOfTheWeek />

      {/* 13. Why Brixo */}
      <WhyBrixo />

      {/* 14. Customer reviews */}
      <CustomerReviews />

      {/* 15. Repair & Upgrade services strip */}
      <ServicesStrip />

      {/* 16. Instagram/TikTok reels strip */}
      <ReelsStrip />
    </>
  );
}
