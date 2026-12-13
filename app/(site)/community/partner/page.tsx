import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle,
  GraduationCap,
  Handshake,
  Landmark,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import PhotoCard from "@/components/ui/PhotoCard";
import PhotoSplitBand from "@/components/ui/PhotoSplitBand";
import FeatureSplit from "@/components/get-involved/FeatureSplit";
import ProcessSteps from "@/components/get-involved/ProcessSteps";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";
import PartnersStrip from "@/components/sections/PartnersStrip";

export const metadata = {
  title: "Partner With Us | Black In Rehab Foundation",
  description:
    "Partner with Black in Rehab on shared work and measurable outcomes: health systems, universities, companies and nonprofits.",
};

export default async function PartnerWithUsPage() {
  const c = await getPageContent("/community/partner", "Partner With Us");

  /*
    Healthcare Systems used to lead this list. It is gone at the client's
    request — the same revision that took Healthcare Systems, the Career Lounge
    and Recruit With Us out of the Support menu — and the card was the last
    live link into a page nobody is meant to land on.
  */
  const PARTNER_TYPES = [
    {
      icon: GraduationCap,
      title: c.text("types.1.title", "Universities & Programs"),
      desc: c.text("types.1.text", "Campus speaking visits and admissions outreach with PT, OT, and SLP programs."),
      // Was /support/universities, the Mentorship Placement page — hidden at the
      // client's request, so this card starts a conversation instead.
      href: c.text("types.1.link", "/contact"),
      image: c.image("types.1.photo", PHOTOS.studentsLectureHall),
    },
    {
      icon: Building2,
      title: c.text("types.2.title", "Corporate Partners"),
      desc: c.text("types.2.text", "Multi-year partnerships that fund scholarships, global experiences, and community programs."),
      href: c.text("types.2.link", "/support/corporate"),
      image: c.image("types.2.photo", PHOTOS.conferenceGroupBranded),
    },
    {
      icon: Landmark,
      title: c.text("types.3.title", "Nonprofits & Associations"),
      desc: c.text("types.3.text", "Joint advocacy, shared research, and co-hosted programming with aligned organizations."),
      href: c.text("types.3.link", "/support/sponsors"),
      image: c.image("types.3.photo", PHOTOS.speakingTeamWagmc),
    },
  ].filter((type) => type.title);

  const WHAT_WE_BRING = [
    c.text("bring.1", "Direct access to a national community of Black rehabilitation professionals"),
    c.text("bring.2", "A conference audience of clinicians, students, and faculty"),
    c.text("bring.3", "Credible, community-led outreach rather than a logo placement"),
    c.text("bring.4", "Program design informed by clinicians who do the work"),
    c.text("bring.5", "Transparent reporting on where partnership dollars go"),
  ].filter(Boolean);

  const PROCESS = [
    {
      step: "01",
      title: c.text("process.1.title", "Introduction Call"),
      desc: c.text("process.1.text", "Thirty minutes to understand your goals and whether we are the right fit."),
    },
    {
      step: "02",
      title: c.text("process.2.title", "Proposal"),
      desc: c.text("process.2.text", "A written scope with specific deliverables, timelines, and investment levels."),
    },
    {
      step: "03",
      title: c.text("process.3.title", "Agreement"),
      desc: c.text("process.3.text", "A signed partnership agreement with named contacts on both sides."),
    },
    {
      step: "04",
      title: c.text("process.4.title", "Launch & Report"),
      desc: c.text("process.4.text", "Quarterly check-ins and an annual impact report on what the partnership produced."),
    },
  ].filter((step) => step.title);

  const closingSecondary = c.text("closing.secondaryButton", "See Current Partners");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/community/partner"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Partner With Us" },
        ]}
        title="Partner"
        highlight="With Us"
        description="We work with health systems, universities, companies, and nonprofits that want to do more than issue a statement. Partnership here means shared work and measurable outcomes."
        image={PHOTOS.ghanaCertificates}
        cta={{ label: "START A CONVERSATION", href: "/contact" }}
      />

      {/* Partner types */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow={c.text("types.eyebrow", "Who We Work With")}
              title={c.text("types.heading", "Three Kinds of Partnership")}
              className="mb-12"
            />
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PARTNER_TYPES.map(({ icon, title, desc, href, image }) => (
              <StaggerItem key={title} className="flex">
                <PhotoCard image={image} icon={icon} title={title} href={href}>
                  {desc}
                </PhotoCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <PartnersStrip
        eyebrow={c.text("partners.eyebrow", "Current Partners")}
        title={c.text("partners.heading", "Who We Work With")}
        cta={null}
      />

      {/* What we bring */}
      <FeatureSplit
        image={c.image("bring.photo", PHOTOS.conferencePresentation)}
        imageAlt="A Black in Rehab session"
        imagePosition="center 40%"
        arch
        className="section bg-surface border-y border-border"
      >
        <SectionHeading
          eyebrow={c.text("bring.eyebrow", "The Exchange")}
          title={c.text("bring.heading", "What We Bring to the Table")}
          description={c.text(
            "bring.text",
            "Partnership is not sponsorship with extra steps. Here is what a partner actually gets access to.",
          )}
        />
        <ul className="mt-8 space-y-3">
          {WHAT_WE_BRING.map((item) => (
            <li
              key={item}
              className="flex items-start gap-3 card card-sunken rounded-xl p-4"
            >
              <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-foreground text-sm">{item}</p>
            </li>
          ))}
        </ul>
      </FeatureSplit>

      {/* Process */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow={c.text("process.eyebrow", "How It Works")}
              title={c.text("process.heading", "From First Call to Signed Agreement")}
              className="mb-14"
            />
          </Reveal>
          <ProcessSteps steps={PROCESS} />
        </div>
      </section>

      {/* Sponsor cross-link */}
      <section className="section-sm bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="card grid grid-cols-1 overflow-hidden md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
            <div className="img-filler relative min-h-56">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image("sponsors.photo", PHOTOS.retreatGroupFormal)}
                alt=""
                loading="lazy"
                className="photo absolute inset-0 h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col items-start justify-center gap-6 p-8 md:p-12">
              <Handshake className="w-10 h-10 text-primary" aria-hidden="true" />
              <div>
                <h2 className="display-3 text-foreground mb-4">
                  {c.text("sponsors.heading", "Looking for sponsorship tiers instead?")}
                </h2>
                <p className="text-muted leading-relaxed">
                  {c.text(
                    "sponsors.text",
                    "If you want a defined package with published benefits and pricing, our sponsorship tiers are probably the faster route.",
                  )}
                </p>
              </div>
              <Link
                href={c.text("sponsors.buttonLink", "/support/sponsors")}
                className="btn btn-primary btn-lg group"
              >
                {c.text("sponsors.button", "VIEW SPONSORSHIP TIERS")} <ArrowRight className="btn-arrow w-5 h-5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <PhotoSplitBand image={c.image("closing.photo", PHOTOS.ghanaLawn)} imageSide="left">
        <p className="eyebrow eyebrow-on-dark mb-5">{c.text("closing.eyebrow", "Partnerships")}</p>
        <h2 className="display-2 text-white">{c.text("closing.heading", "Let Us Build Something Real")}</h2>
        <p className="mt-5 mb-9 max-w-lg text-lg leading-relaxed text-white/80">
          {c.text(
            "closing.text",
            "Send us a short note about your organization and what you are trying to change. We will get back to you within three business days.",
          )}
        </p>
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={c.text("closing.buttonLink", "/contact")} className="btn btn-primary btn-lg group">
            {c.text("closing.button", "CONTACT OUR PARTNERSHIPS TEAM")} <ArrowRight className="btn-arrow w-5 h-5" />
          </Link>
          {closingSecondary && (
            <Link href={c.text("closing.secondaryButtonLink", "/support/sponsors")} className="btn btn-on-dark btn-lg">
              {closingSecondary}
            </Link>
          )}
        </div>
      </PhotoSplitBand>
    </div>
  );
}
