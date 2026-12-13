import type { Metadata } from "next";

import Hero from "@/components/sections/Hero";
import Mission from "@/components/sections/Mission";
import FeaturedTrips from "@/components/sections/FeaturedTrips";
import GlobalTrips from "@/components/sections/GlobalTrips";
import Community from "@/components/sections/Community";
import UpcomingEvents from "@/components/sections/UpcomingEvents";
import ImpactGallerySection from "@/components/sections/ImpactGallerySection";
import Leadership from "@/components/sections/Leadership";
import Testimonials from "@/components/sections/Testimonials";
import ResourcesSection from "@/components/sections/ResourcesSection";
import FinalCTA from "@/components/sections/FinalCTA";
import PartnersStrip from "@/components/sections/PartnersStrip";
import { getPageContent } from "@/lib/page-content";

// The layout's relative canonical ("./") resolves the homepage to "/index".
// Name it explicitly.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** The homepage events cards drop past events on their own; re-check hourly. */
export const revalidate = 3600;

/**
 * Every section's copy and photos are editable in dashboard → Page Text &
 * Photos → Homepage; the hero's headline, lede, photo and buttons are Page
 * Banners → "/".
 */
export default async function Home() {
  const c = await getPageContent("/", "Homepage");
  const impactCtaLabel = c.text("impactGallery.button", "SEE OUR FULL IMPACT");
  const impactCtaHref = c.text("impactGallery.buttonLink", "/impact");

  return (
    <>
      <Hero />
      <Mission />
      {/* Leadership sits high on the page at the client's request — who runs
          this, immediately after what it is. */}
      <Leadership />
      <FeaturedTrips />
      <GlobalTrips />
      <Community />
      <UpcomingEvents />
      <ImpactGallerySection
        eyebrow={c.text("impactGallery.eyebrow", "Our Impact")}
        heading={c.text("impactGallery.heading", "Real People. Real Change.")}
        featuredOnly
        limit={6}
        cta={impactCtaLabel ? { label: impactCtaLabel, href: impactCtaHref } : undefined}
      />
      <PartnersStrip />
      <Testimonials />
      <ResourcesSection />
      <FinalCTA />
    </>
  );
}
