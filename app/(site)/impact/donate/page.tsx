import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Heart } from "lucide-react";

import DonateWidget from "@/components/donate/DonateWidget";
import PageHero from "@/components/ui/PageHero";
import PhotoSplitBand from "@/components/ui/PhotoSplitBand";
import { getSiteSettings } from "@/lib/cms";
import { DONATE_URL } from "@/lib/donate";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";

export const metadata: Metadata = {
  title: "Donate | Black in Rehab Foundation",
  description:
    "Your gift funds scholarships, global experiences, and programs that change lives for Black rehabilitation professionals and the communities they serve.",
};

/**
 * Donation page.
 *
 * A server component so the processor URL and tax details come from Site
 * Settings. `DonateWidget` embeds the processor's own form where it can, so
 * there is no amount picker of ours to keep in step with theirs — see the note
 * in that file for what went wrong when there was.
 */
export default async function DonatePage() {
  const [settings, c] = await Promise.all([
    getSiteSettings(),
    getPageContent("/impact/donate", "Donate"),
  ]);
  const contactEmail = settings?.email || "info@blackinrehab.com";
  const status = settings?.nonprofitStatus || "501(c)(3)";
  const orgName = settings?.organisationName || "Black in Rehab";

  const IMPACT_TIERS = [
    {
      amount: c.text("gift.1.amount", "$25"),
      impact: c.text("gift.1.text", "Provides educational resources for one student."),
    },
    {
      amount: c.text("gift.2.amount", "$100"),
      impact: c.text("gift.2.text", "Funds a student's conference registration."),
    },
    {
      amount: c.text("gift.3.amount", "$500"),
      impact: c.text("gift.3.text", "Contributes to a scholarship award."),
    },
  ].filter((item) => item.amount);

  const smallPrint = c.text(
    "form.smallPrint",
    "{orgName} is a registered {status} nonprofit. All donations are tax-deductible.{ein} You will receive a receipt via email.",
    { orgName, status, ein: settings?.ein ? ` EIN ${settings.ein}.` : "" },
  );
  const otherText = c.text(
    "other.text",
    "Contribute supplies, resources, or professional services aligned with confirmed initiative needs.",
  );
  const otherButton = c.text("other.button", "SHOP THE NSA WISHLIST");
  const otherSecondaryButton = c.text("other.secondaryButton", "Other Ways to Help");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/impact/donate"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "BIR CARES", href: "/impact" },
          { label: "Donate" },
        ]}
        title="Make an"
        highlight="Impact"
        description="Your generosity funds scholarships, global experiences, and programs that change lives. Every gift — large or small — moves our mission forward."
        image={PHOTOS.impactBackpacks}
      />

      {/* Donation form first — on a phone it is the first thing under the
          hero, and on a desktop the photo and impact amounts sit beside it
          rather than in front of it. */}
      <section className="section pt-12 md:pt-16 bg-background">
        <div className="container mx-auto grid grid-cols-1 items-start gap-12 px-4 md:px-6 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <DonateWidget
              donationUrl={settings?.donationUrl || DONATE_URL}
              contactEmail={contactEmail}
            />

            {smallPrint && <p className="text-muted text-xs text-center mt-6">{smallPrint}</p>}
          </div>

          <aside className="lg:sticky lg:top-28">
            <div className="img-filler aspect-4/3 overflow-hidden rounded-[var(--radius-panel)] shadow-float ring-1 ring-primary/30">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image("gift.photo", PHOTOS.impactHandsUp)}
                alt="Children with their hands raised at a Black in Rehab event"
                loading="lazy"
                className="photo h-full w-full object-cover"
              />
            </div>

            <div className="mt-8 flex items-center gap-3">
              <Heart className="h-6 w-6 text-primary" aria-hidden="true" />
              <h2 className="font-serif text-2xl font-bold text-foreground">
                {c.text("gift.heading", "What Your Gift Does")}
              </h2>
            </div>
            <ul className="mt-5 space-y-3">
              {IMPACT_TIERS.map((item) => (
                <li key={item.amount} className="card flex items-center gap-5 p-5">
                  <p className="w-16 shrink-0 font-serif text-2xl font-bold text-primary">{item.amount}</p>
                  <p className="text-sm text-muted">{item.impact}</p>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </section>

      <PhotoSplitBand image={c.image("other.photo", PHOTOS.impactVolunteersKids)} imageSide="left">
        <p className="eyebrow eyebrow-on-dark mb-5">{c.text("other.eyebrow", "Other Ways to Give")}</p>
        <h2 className="display-2 text-white">{c.text("other.heading", "Give What’s Needed")}</h2>
        {otherText && <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">{otherText}</p>}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {otherButton && (
            <a
              href={c.text(
                "other.buttonLink",
                "https://www.amazon.com/hz/wishlist/ls/92BW299GGA5Z/ref=hz_ls_biz_ex",
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-lg"
            >
              {otherButton} <ArrowUpRight className="h-5 w-5" />
            </a>
          )}
          {otherSecondaryButton && (
            <Link href={c.text("other.secondaryButtonLink", "/get-involved")} className="btn btn-on-dark btn-lg">
              {otherSecondaryButton}
            </Link>
          )}
        </div>
      </PhotoSplitBand>
    </div>
  );
}
