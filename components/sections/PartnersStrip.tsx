import Link from "next/link";
import { ArrowRight } from "lucide-react";

import Reveal from "@/components/motion/Reveal";
import { PARTNERS } from "@/lib/partners";
import { getPageContent } from "@/lib/page-content";

/**
 * "Our Partners" — the current partner logos on white tiles, with an optional
 * link to where partnership is explained. Used on the homepage, BIR CARES and
 * Partner With Us so the partners are visible beyond the Corporate page.
 *
 * Its default copy is one shared record: Page Text & Photos → "Shared:
 * Partners strip". Props passed by a page still win.
 */
export default async function PartnersStrip({
  eyebrow: eyebrowProp,
  title: titleProp,
  description: descriptionProp,
  cta: ctaProp,
  className = "section-sm bg-surface border-y border-border",
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  cta?: { label: string; href: string } | null;
  className?: string;
}) {
  // Props passed by a page win; anything left out uses the shared copy.
  const c = await getPageContent("/shared/partners-strip", "Shared: Partners strip");
  const eyebrow = eyebrowProp ?? c.text("partnersStrip.eyebrow", "Our Partners");
  const title = titleProp ?? c.text("partnersStrip.heading", "Working Together");
  const description =
    descriptionProp ??
    c.text(
      "partnersStrip.description",
      "The organizations we partner with to extend care, training, and opportunity.",
    );
  const sharedCtaLabel = c.text("partnersStrip.button", "Partner with us");
  const sharedCtaHref = c.text("partnersStrip.buttonLink", "/community/partner");
  const cta =
    ctaProp !== undefined
      ? ctaProp
      : sharedCtaLabel
        ? { label: sharedCtaLabel, href: sharedCtaHref }
        : null;

  return (
    <section className={className}>
      <div className="container mx-auto px-4 md:px-6">
        <Reveal className="mb-10 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            {eyebrow && <p className="eyebrow mb-4">{eyebrow}</p>}
            <h2 className="display-2 text-foreground">{title}</h2>
            {description && (
              <p className="mt-4 text-lg leading-relaxed text-muted">{description}</p>
            )}
          </div>
          {cta && (
            <Link href={cta.href} className="link-arrow group shrink-0">
              {cta.label}
              <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3">
          {PARTNERS.map((partner) => (
            <li
              key={partner.name}
              className="flex h-28 items-center justify-center rounded-[var(--radius-card)] border border-border bg-white p-5 shadow-soft md:h-32"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={partner.logo}
                alt={partner.name}
                width={partner.width}
                height={partner.height}
                loading="lazy"
                className="h-auto max-h-full w-auto max-w-[85%] object-contain"
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
