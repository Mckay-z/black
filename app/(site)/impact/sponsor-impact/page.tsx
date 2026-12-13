import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle,
  FileText,
  LineChart,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import PageTestimonials from "@/components/sections/PageTestimonials";
import SectionHeading from "@/components/ui/SectionHeading";
import FillerImage from "@/components/ui/FillerImage";
import PhotoCard from "@/components/ui/PhotoCard";
import PhotoSplitBand from "@/components/ui/PhotoSplitBand";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";

export const metadata = {
  title: "Sponsor Impact | Black In Rehab Foundation",
  description:
    "Where Black in Rehab sponsorship dollars go, what they produced, and how we report it back.",
};

export default async function SponsorImpactPage() {
  const c = await getPageContent("/impact/sponsor-impact", "Sponsor Impact");

  const ALLOCATION = [
    {
      label: c.text("allocation.1.label", "Scholarships & student grants"),
      value: c.text("allocation.1.percent", "42"),
    },
    {
      label: c.text("allocation.2.label", "Global experiences & mission projects"),
      value: c.text("allocation.2.percent", "27"),
    },
    {
      label: c.text("allocation.3.label", "Community programs & events"),
      value: c.text("allocation.3.percent", "19"),
    },
    {
      label: c.text("allocation.4.label", "Operations & reporting"),
      value: c.text("allocation.4.percent", "12"),
    },
  ]
    .filter((item) => item.label)
    // The bar's width; "42", "42%" and " 42 " all read as 42.
    .map((item) => ({ ...item, width: Math.min(100, Math.max(0, parseFloat(item.value) || 0)) }));

  const REPORTING = [
    {
      icon: FileText,
      image: c.image("reporting.1.photo", PHOTOS.conferenceSession),
      title: c.text("reporting.1.title", "Quarterly Statements"),
      desc: c.text(
        "reporting.1.text",
        "A short written update showing exactly which programs your contribution funded that quarter.",
      ),
    },
    {
      icon: LineChart,
      image: c.image("reporting.2.photo", PHOTOS.conferenceRoomWide),
      title: c.text("reporting.2.title", "Annual Impact Report"),
      desc: c.text(
        "reporting.2.text",
        "Full-year financials, program outcomes, and an honest account of what fell short.",
      ),
    },
    {
      icon: BadgeCheck,
      image: c.image("reporting.3.photo", PHOTOS.conferenceGala),
      title: c.text("reporting.3.title", "Named Recognition"),
      desc: c.text(
        "reporting.3.text",
        "Recognition at the level of your sponsorship tier, across the conference, site, and report.",
      ),
    },
  ].filter((item) => item.title);

  /** Placeholder quotes, shown only until a Testimonial is published for this page. */
  const STORIES = [
    {
      quote: c.text(
        "stories.1.quote",
        "Placeholder testimonial — the client will supply a scholarship recipient story here.",
      ),
      name: c.text("stories.1.name", "Scholarship Recipient"),
      detail: c.text("stories.1.detail", "DPT Candidate — client to confirm"),
      image: c.image("stories.1.photo", PHOTOS.studentsAwards),
    },
    {
      quote: c.text(
        "stories.2.quote",
        "Placeholder testimonial — the client will supply a sponsor partner story here.",
      ),
      name: c.text("stories.2.name", "Sponsor Partner"),
      detail: c.text("stories.2.detail", "Corporate Partner — client to confirm"),
      image: c.image("stories.2.photo", PHOTOS.conferenceTableTalk),
    },
  ].filter((story) => story.quote);

  const COMMITMENTS = [
    c.text("commitments.1", "We will never claim an outcome we cannot document"),
    c.text("commitments.2", "Program spending is reported before administrative spending"),
    c.text("commitments.3", "Sponsor recognition never implies editorial control over our advocacy"),
    c.text("commitments.4", "You can end a sponsorship at any renewal point, no penalty"),
  ].filter(Boolean);

  const closingText = c.text(
    "closing.text",
    "Pick a tier, or tell us the outcome you want to fund and we will build the package around it.",
  );
  const closingButton = c.text("closing.button", "VIEW SPONSORSHIP TIERS");
  const closingSecondaryButton = c.text("closing.secondaryButton", "Talk to Our Team");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/impact/sponsor-impact"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "BIR CARES", href: "/impact" },
          { label: "Sponsor Impact" },
        ]}
        title="Sponsor"
        highlight="Impact"
        description="Where sponsorship dollars actually go, what they produced, and how we report it back. If you are considering sponsoring us, start here rather than with the brochure."
        image={PHOTOS.conferenceGroupBranded}
        cta={{ label: "VIEW SPONSORSHIP TIERS", href: "/support/sponsors" }}
      />

      {/* Allocation */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                eyebrow={c.text("allocation.eyebrow", "Allocation")}
                title={c.text("allocation.heading", "Where Every Dollar Went Last Year")}
                description={c.text(
                  "allocation.description",
                  "Percentages reflect fiscal year 2024 and are reconciled in the annual report.",
                )}
              />
              <div className="space-y-5 mt-10">
                {ALLOCATION.map((item) => (
                  <div key={item.label}>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-foreground text-sm font-medium">{item.label}</span>
                      <span className="text-primary font-bold text-sm">{item.width}%</span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-border overflow-hidden">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${item.width}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <Reveal direction="left">
              <FillerImage
                src={c.image("allocation.photo", PHOTOS.conferenceHug)}
                alt="Two members embracing at the annual conference"
                wrapperClassName="aspect-4/5 sm:aspect-4/3 lg:aspect-4/5 rounded-t-[999px] rounded-b-[var(--radius-panel)] shadow-float ring-1 ring-primary/30 group"
                zoomOnHover
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Reporting */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow={c.text("reporting.eyebrow", "Accountability")}
              title={c.text("reporting.heading", "What You Receive as a Sponsor")}
              className="mb-12"
            />
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {REPORTING.map((item) => (
              <StaggerItem key={item.title} className="flex">
                <PhotoCard image={item.image} icon={item.icon} title={item.title}>
                  {item.desc}
                </PhotoCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Stories — dashboard Testimonials placed on "Sponsor Impact page"
          replace these placeholders once any are published. */}
      <PageTestimonials
        placement="sponsor-impact"
        eyebrow={c.text("stories.eyebrow", "In Their Words")}
        title={c.text("stories.heading", "The People Behind the Numbers")}
        fallback={STORIES}
      />

      {/* Commitments */}
      <section className="section bg-surface border-t border-border">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <SectionHeading
              eyebrow={c.text("commitments.eyebrow", "Our Commitments")}
              title={c.text("commitments.heading", "What We Promise Sponsors")}
              className="mb-10"
            />
            <ul className="space-y-3">
              {COMMITMENTS.map((item) => (
                <li key={item} className="card card-sunken flex items-start gap-3 rounded-xl p-5">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <p className="text-sm text-foreground">{item}</p>
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal direction="left">
            <FillerImage
              src={c.image("commitments.photo", PHOTOS.conferenceAudience)}
              alt="The audience at the annual conference"
              wrapperClassName="aspect-4/3 rounded-[var(--radius-panel)] shadow-float group"
              zoomOnHover
            />
          </Reveal>
        </div>
      </section>

      <PhotoSplitBand image={c.image("closing.photo", PHOTOS.retreatGroupBlazers)} imageSide="left">
        <p className="eyebrow eyebrow-on-dark mb-5">{c.text("closing.eyebrow", "Sponsorship")}</p>
        <h2 className="display-2 text-white">{c.text("closing.heading", "Sponsor Something You Can Point To")}</h2>
        {closingText && <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">{closingText}</p>}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {closingButton && (
            <Link href={c.text("closing.buttonLink", "/support/sponsors")} className="btn btn-primary btn-lg group">
              {closingButton} <ArrowRight className="btn-arrow h-5 w-5" />
            </Link>
          )}
          {closingSecondaryButton && (
            <Link href={c.text("closing.secondaryButtonLink", "/contact")} className="btn btn-on-dark btn-lg">
              {closingSecondaryButton}
            </Link>
          )}
        </div>
      </PhotoSplitBand>
    </div>
  );
}
