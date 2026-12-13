import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle, GraduationCap, HeartHandshake } from "lucide-react";

import PageHero from "@/components/ui/PageHero";
import PageTestimonials from "@/components/sections/PageTestimonials";
import PhotoCard from "@/components/ui/PhotoCard";
import PhotoSplitBand from "@/components/ui/PhotoSplitBand";
import SectionHeading from "@/components/ui/SectionHeading";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";

export const metadata: Metadata = {
  title: "Scholarships | Black in Rehab Foundation",
  description:
    "Scholarships for Black students in accredited PT, OT, and SLP programs — what each award covers and what it takes to qualify.",
};

/**
 * Applications are closed, at the client's instruction in their revision
 * document. The page still describes each award and what it takes to qualify
 * — a student planning ahead needs that — but nothing here invites an
 * application that cannot be submitted.
 *
 * The 2025 deadlines the build shipped with are gone rather than rolled
 * forward: the client has not given the next round's dates. Put them back,
 * with `applicationsOpen` flipped to true, when they do.
 */
const APPLICATIONS_OPEN = false;

export default async function ScholarshipsPage() {
  const c = await getPageContent("/impact/scholarships", "Scholarships");

  const SCHOLARSHIPS = [
    {
      name: c.text("awards.1.name", "Black in Rehab General Scholarship"),
      amount: c.text("awards.1.amount", "$1,000 – $2,500"),
      eligibility: c.text(
        "awards.1.eligibility",
        "Black students enrolled in an accredited PT, OT, or SLP graduate program.",
      ),
      icon: GraduationCap,
      image: c.image("awards.1.photo", PHOTOS.studentsLectureHall),
    },
    {
      name: c.text("awards.2.name", "Leadership Excellence Award"),
      amount: c.text("awards.2.amount", "$2,500"),
      eligibility: c.text(
        "awards.2.eligibility",
        "Demonstrated leadership, community service, and academic excellence.",
      ),
      icon: Award,
      image: c.image("awards.2.photo", PHOTOS.studentsAwards),
    },
    {
      name: c.text("awards.3.name", "Community Impact Scholar"),
      amount: c.text("awards.3.amount", "$1,500"),
      eligibility: c.text(
        "awards.3.eligibility",
        "Students who have shown outstanding commitment to underserved communities.",
      ),
      icon: HeartHandshake,
      image: c.image("awards.3.photo", PHOTOS.impactVolunteersKids),
    },
  ].filter((s) => s.name);

  const REQUIREMENTS = [
    c.text("requirements.1", "Identify as Black/African American"),
    c.text("requirements.2", "Enrolled in an accredited PT, OT, or SLP graduate program"),
    c.text("requirements.3", "Minimum 3.0 GPA"),
    c.text("requirements.4", "Two letters of recommendation"),
    c.text("requirements.5", "Personal statement (500–750 words)"),
    c.text("requirements.6", "Proof of enrollment"),
  ].filter(Boolean);

  const applyLabel = c.text("buttons.apply", "START YOUR APPLICATION");
  const applyLink = c.text("buttons.applyLink", "/impact/scholarships/apply");
  const closedNote = c.text("awards.closedNote", "Applications closed");
  const closingText = APPLICATIONS_OPEN
    ? c.text("closing.textOpen", "One application covers every award you qualify for.")
    : c.text(
        "closing.textClosed",
        "The next round is not open yet. Students in the community hear about every award before it is announced anywhere else.",
      );

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/impact/scholarships"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "BIR CARES", href: "/impact" },
          { label: "Scholarships" },
        ]}
        title="Scholarships &"
        highlight="Financial Aid"
        description="We believe every qualified student deserves access to education. Our scholarship program breaks down financial barriers so the next generation of Black rehabilitation professionals can thrive."
        image={PHOTOS.ghanaCertificates}
        imagePosition="center 35%"
        meta={
          !APPLICATIONS_OPEN && (
            <span className="chip chip-dark">
              {c.text("hero.closedChip", "Applications closed for this round")}
            </span>
          )
        }
      />

      {/* Available scholarships */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow={c.text("awards.eyebrow", "The Awards")}
              title={c.text("awards.heading", "Available Scholarships")}
              description={
                APPLICATIONS_OPEN
                  ? undefined
                  : c.text(
                      "awards.descriptionClosed",
                      "Applications are closed for this round. Join the community and we will tell you the moment the next one opens.",
                    ) || undefined
              }
              className="mb-12"
            />
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {SCHOLARSHIPS.map((s) => (
              <StaggerItem key={s.name} className="flex">
                <PhotoCard
                  image={s.image}
                  icon={s.icon}
                  eyebrow={s.amount}
                  title={s.name}
                  href={APPLICATIONS_OPEN ? applyLink : undefined}
                  cta={c.text("awards.button", "Apply now")}
                >
                  {s.eligibility && <p>{s.eligibility}</p>}
                  {!APPLICATIONS_OPEN && closedNote && (
                    <p className="mt-5 text-xs font-bold uppercase tracking-[0.14em] text-muted">
                      {closedNote}
                    </p>
                  )}
                </PhotoCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Requirements, beside a large photo */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto grid grid-cols-1 items-center gap-12 px-4 md:px-6 lg:grid-cols-2 lg:gap-16">
          <Reveal direction="left">
            <div className="img-filler aspect-4/5 overflow-hidden rounded-t-[999px] rounded-b-[var(--radius-panel)] shadow-float ring-1 ring-primary/30 sm:aspect-4/3 lg:aspect-4/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image("requirements.photo", PHOTOS.ghanaBathOfReturn)}
                alt="Black in Rehab members together in Ghana"
                loading="lazy"
                className="photo h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal>
            <SectionHeading
              eyebrow={c.text("requirements.eyebrow", "Eligibility")}
              title={c.text("requirements.heading", "General Requirements")}
              description={c.text(
                "requirements.description",
                "What every applicant needs, whichever award they are applying for.",
              )}
            />
            <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {REQUIREMENTS.map((r) => (
                <li key={r} className="card card-sunken flex items-start gap-3 rounded-xl p-4">
                  <CheckCircle className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden="true" />
                  <p className="text-sm text-foreground">{r}</p>
                </li>
              ))}
            </ul>
            {APPLICATIONS_OPEN && applyLabel && (
              <Link href={applyLink} className="btn btn-primary btn-lg group mt-10">
                {applyLabel} <ArrowRight className="btn-arrow h-5 w-5" />
              </Link>
            )}
          </Reveal>
        </div>
      </section>

      {/* Dashboard Testimonials placed on this page; nothing until one is published. */}
      <PageTestimonials
        placement="scholarships"
        eyebrow={c.text("testimonials.eyebrow", "In Their Words")}
        title={c.text("testimonials.heading", "Student Stories")}
      />

      {/* Closing band */}
      <PhotoSplitBand image={c.image("closing.photo", PHOTOS.ghanaCastleGroup)} imageSide="left">
        <p className="eyebrow eyebrow-on-dark mb-5">{c.text("closing.eyebrow", "For Students")}</p>
        <h2 className="display-2 text-white">
          {APPLICATIONS_OPEN
            ? c.text("closing.headingOpen", "Ready to Apply?")
            : c.text("closing.headingClosed", "Be First to Hear")}
        </h2>
        {closingText && (
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">{closingText}</p>
        )}
        <div className="mt-9">
          {APPLICATIONS_OPEN ? (
            applyLabel && (
              <Link href={applyLink} className="btn btn-primary btn-lg group">
                {applyLabel} <ArrowRight className="btn-arrow h-5 w-5" />
              </Link>
            )
          ) : (
            <Link
              href={c.text("closing.joinButtonLink", "/community/students")}
              className="btn btn-primary btn-lg group"
            >
              {c.text("closing.joinButton", "JOIN BLACK IN REHAB UNIVERSITY")}{" "}
              <ArrowRight className="btn-arrow h-5 w-5" />
            </Link>
          )}
        </div>
      </PhotoSplitBand>
    </div>
  );
}
