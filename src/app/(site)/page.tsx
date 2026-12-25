import type { Metadata } from "next";
import { DiningPreview } from "@/components/home/dining-preview";
import { ExperienceSwitcher } from "@/components/home/experience-switcher";
import { FeaturedStays } from "@/components/home/featured-stays";
import { GalleryPreview } from "@/components/home/gallery-preview";
import { Hero } from "@/components/home/hero";
import { Introduction } from "@/components/home/introduction";
import { LocationSection } from "@/components/home/location-section";
import { OffersPreview } from "@/components/home/offers-preview";
import { Testimonials } from "@/components/home/testimonials";
import { WellnessPreview } from "@/components/home/wellness-preview";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedStays />
      <ExperienceSwitcher />
      <DiningPreview />
      <WellnessPreview />
      <OffersPreview />
      <GalleryPreview />
      <Testimonials />
      <LocationSection />
    </>
  );
}
