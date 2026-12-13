import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Gift,
  HandHeart,
  Heart,
  HeartHandshake,
  Quote,
} from "lucide-react";
import { PHOTOS } from "@/lib/images";
import ImpactGallerySection from "@/components/sections/ImpactGallerySection";
import SectionHub from "@/components/navigation/SectionHub";
import Reveal from "@/components/motion/Reveal";
import GiftBand, { NSA_WISHLIST_URL } from "@/components/sections/GiftBand";
import { DONATE_URL, externalProps } from "@/lib/donate";
import PartnersStrip from "@/components/sections/PartnersStrip";
import { getHero, imageUrl } from "@/lib/cms";
import { getPageContent } from "@/lib/page-content";

export const metadata: Metadata = {
  title: "BIR CARES | Black in Rehab Foundation",
  description:
    "Compassion in action. BIR CARES brings together sponsors, volunteers, and community partners to support therapist training in Ghana, NSA's sensory room, our annual retreat, and student scholarships.",
};


/**
 * BIR CARES — the Impact section's landing page.
 *
 * Layout follows the client's "Compassion in Action" mockup: a photographic
 * hero, an arched "about" band, three photo cards, a featured partnership,
 * the programme grid, a picture mosaic and a dark closing band. The mockup's
 * sample content (an NCCE partnership, stock children, invented stats) is NOT
 * used: copy is the client's verbatim from the "Website Updates" document,
 * the partner is the real one (Nature Sprouts Academy), and every photo is
 * the foundation's own.
 *
 * The seven "Where the Work Goes" cards are deliberately not links — the
 * client asked for them to be informational only.
 *
 * EDITABLE: the hero's heading, highlight, lede, photo and two buttons are
 * Page Banners → /impact (applied the same way PageHero applies them); every
 * other heading, paragraph, button and photo is a row in dashboard → Page
 * Text & Photos → BIR CARES.
 */
export default async function ImpactPage() {
  const [c, banner] = await Promise.all([
    getPageContent("/impact", "BIR CARES"),
    getHero("/impact"),
  ]);

  const hero = {
    title: banner?.heading || "Compassion in Action.",
    highlight: banner?.heading ? banner.highlight ?? undefined : "Healing Beyond Borders.",
    description:
      banner?.description ||
      "BIR CARES brings together sponsors, volunteers, and community partners to help turn care into action — in the clinic and in the communities we serve.",
    image: imageUrl(banner?.image, PHOTOS.impactHandsUp),
    cta:
      banner?.ctaLabel && banner?.ctaHref
        ? { label: banner.ctaLabel, href: banner.ctaHref }
        : { label: "DONATE NOW", href: DONATE_URL },
    secondaryCta:
      banner?.secondaryCtaLabel && banner?.secondaryCtaHref
        ? { label: banner.secondaryCtaLabel, href: banner.secondaryCtaHref }
        : { label: "SHOP THE NSA WISHLIST", href: NSA_WISHLIST_URL },
  };

  /** The four current initiatives, from the client's overview copy. */
  const INITIATIVES = [
    c.text("initiatives.1", "Therapist training in Ghana"),
    c.text("initiatives.2", "NSA’s sensory room"),
    c.text("initiatives.3", "Our annual retreat"),
    c.text("initiatives.4", "Student scholarships"),
  ].filter(Boolean);

  const WAYS_TO_HELP = [
    {
      icon: HandHeart,
      title: c.text("ways.1.title", "Become a Sponsor"),
      body: c.text(
        "ways.1.text",
        "Help support training initiatives, sensory room development, our annual retreat, and student scholarships.",
      ),
      cta: c.text("ways.1.button", "Become a sponsor"),
      href: c.text("ways.1.link", "/support/sponsors"),
      image: c.image("ways.1.photo", PHOTOS.impactNeurodiversity),
    },
    {
      icon: HeartHandshake,
      title: c.text("ways.2.title", "Volunteer With Us"),
      body: c.text(
        "ways.2.text",
        "Share your time, skills, and compassion to support meaningful community projects.",
      ),
      cta: c.text("ways.2.button", "Get involved"),
      href: c.text("ways.2.link", "/impact/service"),
      image: c.image("ways.2.photo", PHOTOS.impactTherapy),
    },
    {
      icon: Gift,
      title: c.text("ways.3.title", "Give What’s Needed"),
      body: c.text(
        "ways.3.text",
        "Contribute supplies, resources, or professional services aligned with confirmed initiative needs.",
      ),
      cta: c.text("ways.3.button", "Shop the wishlist"),
      href: c.text("ways.3.link", "https://www.amazon.com/hz/wishlist/ls/92BW299GGA5Z/ref=hz_ls_biz_ex"),
      image: c.image("ways.3.photo", PHOTOS.impactBackpacks),
    },
  ].filter((way) => way.title);

  const aboutParagraph1 = c.text(
    "about.paragraph1",
    "At Black in Rehab Foundation, we believe care reaches beyond the clinic and into the communities we serve. BIR CARES brings together sponsors, volunteers, and community partners to help turn that belief into action.",
  );
  const aboutParagraph2 = c.text(
    "about.paragraph2",
    "Our current initiatives support bringing therapists to Ghana for training at Nature Sprouts Academy and other partner initiatives, developing NSA’s sensory room, our annual retreat, and student scholarships.",
  );
  const waysDescription = c.text(
    "ways.description",
    "Whether you represent a business, an organization, or simply a heart ready to serve, there is a place for you in BIR CARES.",
  );
  const waysClosing = c.text(
    "ways.closing",
    "Together, we can extend care, create opportunity, and help communities thrive.",
  );
  const partnershipText = c.text(
    "partnership.text",
    "Black in Rehab partners with Nature Sprouts Academy to train and equip staff with practical, evidence-informed strategies to better support children with developmental disabilities—advancing health equity, inclusion, and quality care in Ghana.",
  );
  const partnershipButton = c.text("partnership.button", "LEARN MORE");
  const partnershipSecondaryButton = c.text("partnership.secondaryButton", "Support NSA’s Sensory Room");

  return (
    <div className="bg-background min-h-screen">
      {/* ── Hero ─────────────────────────────────────────────────────── */}
      <section className="section-dark relative isolate overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={hero.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 -z-20 h-full w-full object-cover object-[70%_center]"
        />
        {/* Dark on the left where the copy sits, clearing to the right so
            the children's faces stay bright. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-r from-black via-black/80 to-black/10 md:via-black/60"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-linear-to-t from-black/70 to-transparent"
        />

        <div className="container mx-auto px-4 md:px-6 pt-28 pb-12 md:pt-32 md:pb-16">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-sm font-medium text-primary">
            <Link href="/" className="hover:text-primary-hover">Home</Link>
            <span className="text-white/40">/</span>
            <span className="text-white/70">BIR CARES</span>
          </nav>

          <div className="max-w-2xl">
            <div className="mb-5 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/logos/bir-cares-emblem.png"
                alt=""
                aria-hidden="true"
                width={286}
                height={244}
                className="h-11 w-auto md:h-14"
              />
              <div className="leading-none">
                <p className="font-serif text-xl font-bold tracking-wide text-white md:text-2xl">
                  {c.text("hero.wordmark", "BIR CARES")}
                </p>
                <p className="mt-1.5 text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-white/70">
                  {c.text("hero.wordmarkTagline", "Black in Rehab Foundation")}
                </p>
              </div>
            </div>

            <p className="eyebrow eyebrow-on-dark mb-4">
              {c.text("hero.eyebrow", "Sponsors · Volunteers · Community Partners")}
            </p>
            <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-white md:text-5xl lg:text-[3.5rem]">
              {hero.title}
              {hero.highlight && (
                <>
                  {" "}
                  <span className="text-gold-gradient">{hero.highlight}</span>
                </>
              )}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
              {hero.description}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href={hero.cta.href} {...externalProps(hero.cta.href)} className="btn btn-primary group">
                {hero.cta.label} <ArrowRight className="btn-arrow h-5 w-5" />
              </Link>
              <a href={hero.secondaryCta.href} {...externalProps(hero.secondaryCta.href)} className="btn btn-on-dark">
                <Heart className="h-5 w-5" aria-hidden="true" /> {hero.secondaryCta.label}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── About ────────────────────────────────────────────────────── */}
      <section className="section bg-background">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 md:px-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <Reveal direction="left" className="mx-auto w-full max-w-sm lg:max-w-none">
            {/* The arch from the mockup: a rounded top over a portrait. */}
            <div className="img-filler relative aspect-[4/5] overflow-hidden rounded-t-[999px] rounded-b-[var(--radius-panel)] shadow-float ring-1 ring-primary/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image("about.photo", PHOTOS.impactPediatric)}
                alt="A Black in Rehab therapist with children in Ghana"
                loading="lazy"
                className="photo h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal className="grid grid-cols-1 gap-10 md:grid-cols-[minmax(0,1fr)_auto]">
            <div>
              <p className="eyebrow mb-5">{c.text("about.eyebrow", "About BIR CARES")}</p>
              <h2 className="display-2 text-foreground">
                {c.text("about.headingLine1", "Compassion in Action.")}
                <br />
                {c.text("about.headingLine2", "Healing Beyond Borders.")}
              </h2>
              <div className="mt-7 space-y-5 text-lg leading-relaxed text-muted">
                {aboutParagraph1 && <p>{aboutParagraph1}</p>}
                {aboutParagraph2 && <p>{aboutParagraph2}</p>}
              </div>
            </div>

            <ul className="self-center border-l border-primary/40 pl-6 md:min-w-52">
              {INITIATIVES.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 py-2 text-xs font-bold uppercase tracking-[0.14em] text-primary"
                >
                  <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ── Put Your Heart Into Action ───────────────────────────────── */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow mb-5">{c.text("ways.eyebrow", "Get Involved")}</p>
            <h2 className="display-2 text-foreground">{c.text("ways.heading", "Put Your Heart Into Action")}</h2>
            {waysDescription && (
              <p className="mt-5 text-lg leading-relaxed text-muted">{waysDescription}</p>
            )}
          </Reveal>

          <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            {WAYS_TO_HELP.map(({ icon: Icon, ...way }) => (
              <li key={way.title}>
                <Link
                  href={way.href}
                  {...externalProps(way.href)}
                  className="card card-hover group grid h-full grid-cols-[minmax(0,1fr)_42%] overflow-hidden"
                >
                  <div className="flex flex-col p-6 md:p-7">
                    <Icon className="mb-5 h-7 w-7 text-primary" aria-hidden="true" />
                    <h3 className="font-serif text-xl font-bold text-foreground">{way.title}</h3>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">{way.body}</p>
                    <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-primary">
                      {way.cta}
                      <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                  <div className="img-filler relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={way.image}
                      alt=""
                      loading="lazy"
                      className="photo absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                    />
                  </div>
                </Link>
              </li>
            ))}
          </ul>

          {waysClosing && (
            <p className="mt-10 text-center text-lg font-semibold text-foreground">{waysClosing}</p>
          )}

          {/* ── Featured partnership ─────────────────────────────────── */}
          <Reveal className="mt-16">
            <div className="card grid grid-cols-1 overflow-hidden lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
              <div className="flex flex-col gap-8 p-8 md:flex-row md:items-center md:p-12">
                <div className="shrink-0 self-start rounded-2xl bg-white p-5 shadow-soft md:self-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logos/nature-sprouts-academy.png"
                    alt="Nature Sprouts Academy"
                    width={377}
                    height={59}
                    className="h-9 w-auto md:h-10"
                  />
                </div>
                <div>
                  <p className="eyebrow mb-4">{c.text("partnership.eyebrow", "Featured Partnership")}</p>
                  <h2 className="font-serif text-2xl font-bold text-foreground md:text-3xl">
                    {c.text("partnership.heading", "Black in Rehab × Nature Sprouts Academy (Ghana)")}
                  </h2>
                  {partnershipText && <p className="mt-4 leading-relaxed text-muted">{partnershipText}</p>}
                  <div className="mt-7 flex flex-wrap gap-3">
                    {partnershipButton && (
                      <Link
                        href={c.text("partnership.buttonLink", "/impact/mission-projects")}
                        className="btn btn-primary group whitespace-nowrap"
                      >
                        {partnershipButton} <ArrowRight className="btn-arrow h-4 w-4" />
                      </Link>
                    )}
                    {partnershipSecondaryButton && (
                      <a
                        href={c.text(
                          "partnership.secondaryButtonLink",
                          "https://www.amazon.com/hz/wishlist/ls/92BW299GGA5Z/ref=hz_ls_biz_ex",
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline whitespace-nowrap"
                      >
                        {partnershipSecondaryButton} <ArrowUpRight className="h-4 w-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              <div className="img-filler relative min-h-64">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={c.image("partnership.photo", PHOTOS.impactChildren)}
                  alt="Children at a Black in Rehab session in Ghana"
                  loading="lazy"
                  className="photo absolute inset-0 h-full w-full object-cover"
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Where the Work Goes (not links, by request) ──────────────── */}
      <PartnersStrip
        description={c.text(
          "partners.description",
          "The organizations BIR CARES partners with to extend care, training, and opportunity.",
        )}
        className="section-sm bg-background"
      />

      <SectionHub
        section="/impact"
        eyebrow={c.text("hub.eyebrow", "Our Impact")}
        title={c.text("hub.heading", "Where the Work Goes")}
        description={c.text("hub.description", "The programmes BIR CARES supports.")}
        linked={false}
        className="bg-background"
      />

      {/* ── Gallery ──────────────────────────────────────────────────── */}
      <ImpactGallerySection
        eyebrow={c.text("gallery.eyebrow", "Our Gallery")}
        heading={c.text("gallery.heading", "The Work, In Pictures")}
        description={c.text("gallery.description", "Real people. Real change.")}
        layout="mosaic"
        limit={7}
        cta={{
          label: c.text("gallery.button", "View more photos"),
          href: c.text("gallery.buttonLink", "/about/media-press"),
        }}
        aside={
          <figure className="card flex h-full flex-col justify-center p-6">
            <Quote className="mb-3 h-6 w-6 text-primary" aria-hidden="true" />
            <blockquote className="font-serif text-lg leading-snug text-foreground">
              {c.text(
                "gallery.quote",
                "Together, we can extend care, create opportunity, and help communities thrive.",
              )}
            </blockquote>
            <Heart className="mt-4 h-4 w-4 text-primary" aria-hidden="true" />
          </figure>
        }
        className="section bg-surface border-t border-border"
      />

      <GiftBand />
    </div>
  );
}
