import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Gift, Users } from "lucide-react";

import { NAV_ICONS } from "@/components/navigation/SectionHub";
import GiftBand from "@/components/sections/GiftBand";
import PhotoCard from "@/components/ui/PhotoCard";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { PHOTOS } from "@/lib/images";
import { getHero, imageUrl } from "@/lib/cms";
import { getPageContent } from "@/lib/page-content";
import { NAV_SECTIONS } from "@/lib/navigation";
import { DONATE_URL, externalProps } from "@/lib/donate";

export const metadata: Metadata = {
  title: "Get Involved | Black In Rehab Foundation",
  description:
    "Every way to take part in Black In Rehab — as a student, a professional, a partner, a sponsor, or a volunteer.",
};

/**
 * The merged Community + Support landing page, laid out after the client's
 * "You Belong Here" mockup: photographic hero, three photo cards, a dark
 * Accountability Lab band, the section's pages as photo cards, and the shared
 * "Your Gift Powers the Mission" band.
 *
 * `/community` and `/support` redirect here. Their children keep their
 * original URLs — see the note in `lib/navigation.ts`.
 */

const HUB = NAV_SECTIONS.find((section) => section.href === "/get-involved");

export default async function GetInvolvedPage() {
  const [c, banner] = await Promise.all([
    getPageContent("/get-involved", "Get Involved"),
    getHero("/get-involved"),
  ]);

  // The hero is a Page Banner (dashboard → Page Banners → /get-involved):
  // whatever is filled in there replaces the shipped copy, photo and buttons.
  const hero = {
    title: banner?.heading || "You Belong",
    highlight: banner?.heading ? banner.highlight ?? undefined : "Here",
    description:
      banner?.description ||
      "A global movement of rehabilitation professionals, students, and allies. However much you have to give — an evening, a skill, a cheque — there is a way in.",
    image: imageUrl(banner?.image, PHOTOS.ghanaKente),
    cta:
      banner?.ctaLabel && banner?.ctaHref
        ? { label: banner.ctaLabel, href: banner.ctaHref }
        : { label: "BLACK IN REHAB UNIVERSITY", href: "/community/students" },
    secondaryCta:
      banner?.secondaryCtaLabel && banner?.secondaryCtaHref
        ? { label: banner.secondaryCtaLabel, href: banner.secondaryCtaHref }
        : { label: "DONATE", href: DONATE_URL },
  };

  /** The two shapes participation actually takes, before the detail. */
  const WAYS = [
    {
      icon: Users,
      title: c.text("ways.1.title", "Bring yourself"),
      description: c.text(
        "ways.1.text",
        "Black in Rehab University for students, ambassador meetups in your city, and the people nearest you. Free to start.",
      ),
      href: c.text("ways.1.link", "/community/students"),
      cta: c.text("ways.1.button", "Explore BIR University"),
      image: c.image("ways.1.photo", PHOTOS.conferenceNetworking),
    },
    {
      icon: Gift,
      title: c.text("ways.2.title", "Bring your resources"),
      description: c.text(
        "ways.2.text",
        "Donate, sponsor a programme, or partner with us as an organization.",
      ),
      // The donate link is the site-wide one (lib/donate.ts), not page copy.
      href: DONATE_URL,
      cta: c.text("ways.2.button", "Donate or sponsor"),
      image: c.image("ways.2.photo", PHOTOS.conferenceGroupBranded),
    },
  ].filter((way) => way.title);

  /**
   * A photo per Get Involved page for the "Pick Your Starting Point" cards.
   * Titles, descriptions and icons come from `lib/navigation.ts`, so the cards
   * always match the menu; a page without a photo here falls back to a
   * community shot rather than going blank.
   */
  const HUB_PHOTOS: Record<string, string> = {
    "/community/students": c.image("hub.studentsPhoto", PHOTOS.studentsLectureHall),
    "/get-involved/accountability-lab": c.image("hub.accountabilityLabPhoto", PHOTOS.conferencePresentation),
    "/community/partner": c.image("hub.partnerPhoto", PHOTOS.speakingTeamWagmc),
    "/support/sponsors": c.image("hub.sponsorsPhoto", PHOTOS.retreatGroupFormal),
    "/support/corporate": c.image("hub.corporatePhoto", PHOTOS.speakingAfricaSummit),
  };
  const labNote = c.text(
    "lab.note",
    "The current cohort is underway. Join the waitlist for the next cohort.",
  );
  const hubFallbackPhoto = c.image("hub.fallbackPhoto", PHOTOS.conferenceGroupBranded);

  return (
    <div className="min-h-screen bg-background">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="section-dark relative isolate overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[75%_30%]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-black via-black/75 to-transparent md:from-black/90 md:via-black/45"
        />

        <div className="container mx-auto px-4 md:px-6 pt-32 pb-20 md:pt-40 md:pb-28">
          <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-2 text-sm font-medium">
            <Link href="/" className="text-primary transition-colors hover:text-accent">
              Home
            </Link>
            <span className="text-white/30">/</span>
            <span className="text-white/60">Get Involved</span>
          </nav>

          <Reveal className="max-w-2xl">
            <h1 className="display-1 text-white">
              {hero.title}
              {hero.highlight && (
                <>
                  {" "}
                  <span className="font-serif italic text-gold-gradient">{hero.highlight}</span>
                </>
              )}
            </h1>
            {hero.description && (
              <p className="mt-6 text-lg leading-relaxed text-white/80 md:text-xl">
                {hero.description}
              </p>
            )}
          </Reveal>

          <Reveal delay={0.12} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link href={hero.cta.href} {...externalProps(hero.cta.href)} className="btn btn-primary btn-lg group">
              {hero.cta.label}
              <ArrowRight className="btn-arrow h-5 w-5" />
            </Link>
            <Link
              href={hero.secondaryCta.href}
              {...externalProps(hero.secondaryCta.href)}
              className="btn btn-on-dark btn-lg"
            >
              {hero.secondaryCta.label}
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ── Make a difference: two doors ─────────────────────────────── */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow mb-5">{c.text("ways.eyebrow", "Get Involved")}</p>
            <h2 className="display-2 text-foreground">{c.text("ways.heading", "Make a Difference")}</h2>
            <p className="mt-5 text-lg leading-relaxed text-muted">
              {c.text(
                "ways.text",
                "There are many ways to support our mission. Choose how you’d like to get involved.",
              )}
            </p>
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {WAYS.map(({ icon, title, description, href, cta, image }) => (
              <StaggerItem key={title} className="flex">
                <PhotoCard image={image} icon={icon} title={title} href={href} cta={cta} imageClassName="h-48 md:h-60">
                  {description}
                </PhotoCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── Accountability Lab ───────────────────────────────────────────
          Its own band rather than one of the doors above: it is a paid
          professional programme, and the client wants it kept clearly apart
          from the free Black in Rehab University. Copy is the revision
          document's overview card, verbatim. */}
      <section className="section-dark relative isolate overflow-hidden bg-black">
        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div className="order-2 px-6 py-16 md:order-1 md:px-12 md:py-20 lg:pl-[max(1.5rem,calc((100vw-80rem)/2+1.5rem))]">
            <p className="chip chip-dark mb-6 uppercase tracking-[0.14em]">
              {c.text("lab.eyebrow", "For Professionals")}
            </p>
            <h2 className="display-2 text-white">{c.text("lab.heading", "Accountability Lab")}</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
              {c.text(
                "lab.text",
                "A focused space for Black rehabilitation professionals to make progress on business, creative, and leadership goals through structure, shared work time, and community support.",
              )}
            </p>
            {labNote && <p className="mt-4 font-semibold text-white">{labNote}</p>}
            <Link
              href={c.text("lab.buttonLink", "/get-involved/accountability-lab")}
              className="btn btn-primary btn-lg group mt-9"
            >
              {c.text("lab.button", "Explore the Accountability Lab")}
              <ArrowRight className="btn-arrow h-5 w-5" aria-hidden="true" />
            </Link>
          </div>
          <div className="relative order-1 min-h-64 md:order-2 md:min-h-full">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={c.image("lab.photo", PHOTOS.conferencePodium)}
              alt=""
              aria-hidden="true"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-black/70 to-transparent md:bg-linear-to-l md:from-transparent md:via-black/20 md:to-black"
            />
          </div>
        </div>
      </section>

      {/* ── Pick Your Starting Point ─────────────────────────────────── */}
      {HUB && (
        <section className="section bg-surface border-b border-border">
          <div className="container mx-auto px-4 md:px-6">
            <Reveal className="mb-12 max-w-2xl">
              <p className="eyebrow mb-5">{c.text("hub.eyebrow", "Every Way In")}</p>
              <h2 className="display-2 text-foreground">{c.text("hub.heading", "Pick Your Starting Point")}</h2>
              <p className="mt-5 text-lg leading-relaxed text-muted">
                {c.text(
                  "hub.text",
                  "Students, the Accountability Lab, partnership, and sponsorship — all of it, on one page.",
                )}
              </p>
            </Reveal>

            <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {HUB.children.map((child) => (
                <StaggerItem key={child.href} className="flex">
                  <PhotoCard
                    image={HUB_PHOTOS[child.href] ?? hubFallbackPhoto}
                    icon={NAV_ICONS[child.icon]}
                    title={child.label}
                    href={child.href}
                    imageClassName="h-40"
                  >
                    {child.description}
                  </PhotoCard>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <GiftBand image={c.image("gift.photo", PHOTOS.impactVolunteersKids)} />
    </div>
  );
}
