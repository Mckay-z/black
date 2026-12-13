import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";
import Reveal from "@/components/motion/Reveal";

/** Editable in Page Text & Photos → Homepage (the finalCta.* rows). */
export default async function FinalCTA() {
  const c = await getPageContent("/", "Homepage");
  const heading = c.text("finalCta.heading", "THIS IS OUR STORY.");
  const accent = c.text("finalCta.accent", "THIS IS OUR PURPOSE.");
  const paragraph = c.text(
    "finalCta.paragraph",
    "We're just getting started—and you can be part of what's next. Your support empowers professionals, inspires students, and strengthens communities across the globe.",
  );
  const button = c.text("finalCta.button", "JOIN THE MOVEMENT");
  const secondaryButton = c.text("finalCta.secondaryButton", "MAKE AN IMPACT");

  return (
    <section className="section-dark relative isolate overflow-hidden bg-secondary py-24 md:py-32">
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-20 bg-cover bg-center opacity-15 mix-blend-overlay"
        style={{ backgroundImage: `url(${c.image("finalCta.photo", PHOTOS.retreatGroupColorful)})` }}
      />

      {/* Wide gold bloom low in the frame, so the closing statement sits in
          light rather than on a flat black rectangle. */}
      <div
        aria-hidden="true"
        className="absolute -z-10 left-1/2 top-1/2 h-120 w-240 max-w-[130vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/45 to-transparent"
      />

      <div className="container relative mx-auto px-4 text-center md:px-6">
        <Reveal as="h2" className="display-1 mx-auto max-w-4xl text-white">
          {heading}
          {heading && accent && <br />}
          {accent && <span className="text-gold-gradient">{accent}</span>}
        </Reveal>

        {paragraph && (
          <Reveal as="p" delay={0.08} className="mx-auto mt-8 max-w-2xl text-lg md:text-xl font-light leading-relaxed text-white/80">
            {paragraph}
          </Reveal>
        )}

        <Reveal delay={0.16} className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
          {button && (
            <Link
              href={c.text("finalCta.buttonLink", "/get-involved")}
              className="btn btn-primary btn-lg group w-full sm:w-auto"
            >
              {button}
              <ArrowRight className="btn-arrow h-5 w-5" aria-hidden="true" />
            </Link>
          )}
          {secondaryButton && (
            <Link
              href={c.text("finalCta.secondaryButtonLink", "/impact/donate")}
              className="btn btn-on-dark btn-lg w-full sm:w-auto"
            >
              {secondaryButton}
            </Link>
          )}
        </Reveal>
      </div>
    </section>
  );
}
