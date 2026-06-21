import { Hero } from "@/components/sections/Hero";
import { FeaturedDishes } from "@/components/sections/FeaturedDishes";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { MenuPreview } from "@/components/sections/MenuPreview";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { Testimonials } from "@/components/sections/Testimonials";
import { ReservationCTA } from "@/components/sections/ReservationCTA";
import { MapPreview } from "@/components/sections/MapPreview";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata({
  title: siteConfig.tagline,
  description: siteConfig.description,
  path: "",
});

export default function HomePage() {
  return (
    <main>
      <Hero />
      <FeaturedDishes />
      <AboutPreview />
      <WhyChooseUs />
      <MenuPreview />
      <GalleryPreview />
      <Testimonials />
      <ReservationCTA />
      <MapPreview />
    </main>
  );
}
