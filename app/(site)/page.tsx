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

// The layout's relative canonical ("./") resolves the homepage to "/index".
// Name it explicitly.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** The homepage events cards drop past events on their own; re-check hourly. */
export const revalidate = 3600;

export default function Home() {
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
        heading="Real People. Real Change."
        featuredOnly
        limit={6}
        cta={{ label: "SEE OUR FULL IMPACT", href: "/impact" }}
      />
      <PartnersStrip />
      <Testimonials />
      <ResourcesSection />
      <FinalCTA />
    </>
  );
}
