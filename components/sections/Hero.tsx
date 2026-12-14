import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";

import { getHero, imageUrl } from "@/lib/cms";
import { DONATE_URL, externalProps } from "@/lib/donate";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";

/**
 * Homepage hero.
 *
 * Headline, lede, background photo and both buttons are editable in the
 * dashboard under Page Banners → the record for "/". Anything left blank
 * there keeps the value below, so the client can change just the photo
 * without having to re-enter the copy. The trust strip under the buttons is
 * in Page Text & Photos → Homepage (the hero.* rows).
 *
 * PHONES show the photograph whole, at its own shape, above the copy. As a
 * full-height background on a portrait screen it was cropped to a narrow
 * slice of the group and enlarged two to three times, which is what made it
 * look oversized and soft.
 *
 * FROM TABLETS UP it fills the banner behind the copy, where it is shown at
 * close to its real size. It carries two treatments that a single flat
 * overlay cannot: a vertical scrim that stays light across the band where the
 * group's faces fall, and a radial one that darkens the corners while leaving
 * the centre open — so the copy has contrast without the picture being dimmed
 * flat. The shipped photo is 1800 px wide; a photo of 2800 px or more chosen
 * in Page Banners will look sharper on large high-resolution screens.
 */

const DEFAULTS = {
  image: PHOTOS.retreatGroupBlazers,
  description:
    "Black in Rehab equips rehabilitation professionals to lead with excellence, serve with purpose, and create lasting impact worldwide.",
  cta: { label: "DONATE", href: DONATE_URL },
  secondaryCta: { label: "EXPLORE OUR IMPACT", href: "/impact" },
};

export default async function Hero() {
  const hero = await getHero("/");
  const c = await getPageContent("/", "Homepage");
  const trust = [
    c.text("hero.trust1", "A global professional community"),
    c.text("hero.trust2", "Conferences · Retreats · Global service"),
    c.text("hero.trust3", "Scholarships & mentorship"),
  ];

  const image = imageUrl(hero?.image, DEFAULTS.image);
  const description = hero?.description || DEFAULTS.description;
  const ctaLabel = hero?.ctaLabel || DEFAULTS.cta.label;
  const ctaHref = hero?.ctaHref || DEFAULTS.cta.href;
  const secondaryLabel = hero?.secondaryCtaLabel || DEFAULTS.secondaryCta.label;
  const secondaryHref = hero?.secondaryCtaHref || DEFAULTS.secondaryCta.href;

  return (
    <section className="section-dark relative isolate overflow-hidden bg-secondary md:flex md:min-h-svh md:items-center md:justify-center">
      {/* Phones: the whole photograph, uncropped, under the fixed header. */}
      <div className="relative bg-black pt-18 md:hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt=""
          fetchPriority="high"
          className="block aspect-3/2 w-full object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-secondary to-transparent"
        />
      </div>

      {/* Tablets and up. The group's faces sit just above the middle of the
          photo, so the crop is biased upward and the scrim is a gradient
          rather than a flat wash — lighter across the band where the heads
          fall, darker behind the copy. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={image}
        alt=""
        fetchPriority="high"
        className="absolute inset-0 -z-20 hidden h-full w-full bg-black object-cover md:block"
        style={{ objectPosition: "center 25%" }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden bg-linear-to-b from-black/40 via-black/50 to-black/80 md:block"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 hidden md:block"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 38%, transparent 0%, rgb(0 0 0 / 0.2) 55%, rgb(0 0 0 / 0.6) 100%)",
        }}
      />


      <div className="container relative mx-auto px-4 pt-6 pb-16 text-center md:px-6 md:pt-28 md:pb-24">
        <h1 className="display-1 enter enter-1 mx-auto max-w-4xl text-white">
          {hero?.heading ? (
            <>
              {hero.heading}
              {hero.highlight && (
                <span className="text-gold-gradient"> {hero.highlight}</span>
              )}
            </>
          ) : (
            <>
              We <span className="text-gold-gradient">Empower.</span> We{" "}
              <span className="text-gold-gradient">Serve.</span>
              <br />
              We Transform Lives.
            </>
          )}
        </h1>

        <p className="enter enter-2 mx-auto mt-7 max-w-2xl text-lg md:text-xl font-light leading-relaxed text-white/80">
          {description}
        </p>

        <div className="enter enter-3 mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href={ctaHref}
            {...externalProps(ctaHref)}
            className="btn btn-primary btn-lg group w-full sm:w-auto"
          >
            {ctaLabel}
            <ArrowRight className="btn-arrow h-5 w-5" />
          </Link>
          <Link
            href={secondaryHref}
            className="btn btn-on-dark btn-lg w-full sm:w-auto"
          >
            {secondaryLabel}
          </Link>
        </div>

        {/* A short trust strip. It gives the fold something concrete under the
            promise, and it is static copy — the measured figures live in the
            editable stats band immediately below. */}
        {trust.some(Boolean) && (
          <ul className="enter enter-4 mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-sm text-white/60">
            {trust[0] && (
              <li className="flex items-center gap-2">
                <Globe2 className="h-4 w-4 text-primary" aria-hidden="true" />
                {trust[0]}
              </li>
            )}
            {trust[0] && trust[1] && (
              <li aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-white/30 sm:block" />
            )}
            {trust[1] && <li>{trust[1]}</li>}
            {(trust[0] || trust[1]) && trust[2] && (
              <li aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-white/30 sm:block" />
            )}
            {trust[2] && <li>{trust[2]}</li>}
          </ul>
        )}
      </div>

      {/* Scroll cue. Decorative, hidden from assistive tech, and it disappears
          on short viewports where there is no room for it. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-8 hidden justify-center md:flex"
      >
        <span className="flex h-10 w-6 items-start justify-center rounded-full border border-white/25 p-1.5">
          <span className="h-2 w-1 animate-bounce rounded-full bg-primary" />
        </span>
      </div>
    </section>
  );
}
