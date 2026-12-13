import Link from "next/link";
import { ArrowRight, BookOpen, GraduationCap, Heart, Library } from "lucide-react";

import PageHero from "@/components/ui/PageHero";
import PhotoCard from "@/components/ui/PhotoCard";
import PhotoSplitBand from "@/components/ui/PhotoSplitBand";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";

export const metadata = {
  title: "Resources & Tools | Black In Rehab Foundation",
  description:
    "Curated content to help Black rehabilitation professionals and students grow, lead with purpose and serve their communities.",
};

/**
 * What the Resources section actually holds today: the library (Nancy's
 * clinical guides and Dr. Altidor's parent resources) and the free student
 * sessions. Cards rather than the generic section hub, so each gets a photo.
 */
export default async function ResourcesPage() {
  const c = await getPageContent("/resources", "Resources");

  const PICKS = [
    {
      icon: Library,
      title: c.text("picks.1.title", "Resource Library"),
      body: c.text("picks.1.text", "Practical guides for Black rehabilitation professionals and students, collected in one place."),
      href: c.text("picks.1.link", "/resources/library"),
      cta: c.text("picks.1.button", "Browse the library"),
      image: c.image("picks.1.photo", PHOTOS.conferencePresentation),
    },
    {
      icon: BookOpen,
      title: c.text("picks.2.title", "Clinical Guides"),
      body: c.text("picks.2.text", "Practical guides from Nancy Yamoah, published through LovelyyOT, her own store."),
      href: c.text("picks.2.link", "/resources/library#clinical-guides"),
      cta: c.text("picks.2.button", "See the guides"),
      image: c.image("picks.2.photo", PHOTOS.speakingNancyWagmc),
      imagePosition: "center 25%",
    },
    {
      icon: Heart,
      title: c.text("picks.3.title", "For Parents & Families"),
      body: c.text("picks.3.text", "Dr. Chauntel Altidor's support for parents of neurodivergent children, through OT with Faith."),
      href: c.text("picks.3.link", "/resources/library#parents"),
      cta: c.text("picks.3.button", "See parent resources"),
      image: c.image("picks.3.photo", PHOTOS.teamChauntel),
      imagePosition: "center 25%",
    },
    {
      icon: GraduationCap,
      title: c.text("picks.4.title", "Black in Rehab University"),
      body: c.text("picks.4.text", "Free monthly virtual sessions for OT, PT, and SLP students."),
      href: c.text("picks.4.link", "/community/students"),
      cta: c.text("picks.4.button", "Explore BIR University"),
      image: c.image("picks.4.photo", PHOTOS.studentsAwards),
      imagePosition: "center 30%",
    },
  ].filter((pick) => pick.title);

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/resources"
        crumbs={[{ label: "Home", href: "/" }, { label: "Resources" }]}
        title="Resources &"
        highlight="Tools"
        description="Curated content to help you grow as a professional, lead with purpose, and serve your community with excellence."
        image={PHOTOS.studentsLectureHall}
        imagePosition="center 60%"
        cta={{ label: "BROWSE THE LIBRARY", href: "/resources/library" }}
      />

      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow mb-5">{c.text("intro.eyebrow", "In This Section")}</p>
            <h2 className="display-2 text-foreground">{c.text("intro.heading", "Learn, Grow & Lead")}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              {c.text(
                "intro.text",
                "Guides from our founders and free sessions for students — here is what is available so far.",
              )}
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PICKS.map((pick) => (
              <StaggerItem key={pick.title} className="flex">
                <PhotoCard
                  image={pick.image}
                  imagePosition={pick.imagePosition}
                  icon={pick.icon}
                  title={pick.title}
                  href={pick.href}
                  cta={pick.cta}
                  imageClassName="h-44"
                >
                  {pick.body}
                </PhotoCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <PhotoSplitBand image={c.image("connected.photo", PHOTOS.retreatGroupOutdoors)} imageSide="left">
        <p className="eyebrow eyebrow-on-dark mb-5">{c.text("connected.eyebrow", "Get Involved")}</p>
        <h2 className="display-2 text-white">{c.text("connected.heading", "Stay Connected")}</h2>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">
          {c.text(
            "connected.text",
            "New guides and resources are added as they are ready. Find a way to take part in the community.",
          )}
        </p>
        <Link href={c.text("connected.buttonLink", "/get-involved")} className="btn btn-primary btn-lg group mt-9">
          {c.text("connected.button", "GET INVOLVED")} <ArrowRight className="btn-arrow h-5 w-5" />
        </Link>
      </PhotoSplitBand>
    </div>
  );
}
