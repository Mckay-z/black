import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle,
  Globe2,
  HandHeart,
  Megaphone,
  Mic,
  Stethoscope,
  Users,
} from "lucide-react";

import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import FillerImage from "@/components/ui/FillerImage";
import PhotoCard from "@/components/ui/PhotoCard";
import PhotoSplitBand from "@/components/ui/PhotoSplitBand";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";

export const metadata: Metadata = {
  title: "Service & Volunteering | Black In Rehab Foundation",
  description:
    "The community clinics, service trips and workshops we run — and the four ways you can give your time to them.",
};

/**
 * Service and volunteering, on one page.
 *
 * This was two: `/impact/service` described the programmes, `/impact/volunteer`
 * described how to help with them, and `/impact/community-service` redirected
 * to the first. Three URLs for one question — "what does the service work look
 * like and how do I join it?" — with each page's answer incomplete without the
 * other. Both old paths now redirect here.
 *
 * Order matters: the work first, then the roles, then how to sign up. Someone
 * deciding whether to give their evenings wants to know what the evenings are
 * for before being asked to commit to one.
 */

export default async function ServiceAndVolunteeringPage() {
  const c = await getPageContent("/impact/service", "Service & Volunteering");

  const PROGRAMS = [
    {
      icon: Stethoscope,
      title: c.text("programmes.1.title", "Local Community Clinics"),
      image: c.image("programmes.1.photo", PHOTOS.impactPediatric),
      description: c.text(
        "programmes.1.text",
        "Free rehabilitation screenings, wellness education, and follow-up care in underserved neighbourhoods.",
      ),
    },
    {
      icon: Globe2,
      title: c.text("programmes.2.title", "Global Service Trips"),
      image: c.image("programmes.2.photo", PHOTOS.ghanaAirport),
      description: c.text(
        "programmes.2.text",
        "Service journeys in Ghana, Jamaica, and beyond — providing care while building lasting partnerships.",
      ),
    },
    {
      icon: HandHeart,
      title: c.text("programmes.3.title", "Health Education Workshops"),
      image: c.image("programmes.3.photo", PHOTOS.pressWagmcStage),
      description: c.text(
        "programmes.3.text",
        "Community workshops on injury prevention, chronic disease management, and rehabilitation access.",
      ),
    },
  ].filter((item) => item.title);

  const ROLES = [
    {
      icon: HandHeart,
      title: c.text("roles.1.title", "Community Service"),
      image: c.image("roles.1.photo", PHOTOS.impactBackpacks),
      commitment: c.text("roles.1.commitment", "One day at a time"),
      description: c.text(
        "roles.1.text",
        "Health screenings, mobility clinics, and school-based events in underserved neighbourhoods.",
      ),
    },
    {
      icon: Users,
      title: c.text("roles.2.title", "Mentorship"),
      image: c.image("roles.2.photo", PHOTOS.conferenceTableTalk),
      commitment: c.text("roles.2.commitment", "One hour a month"),
      description: c.text(
        "roles.2.text",
        "Be matched with a student or early-career clinician who needs someone who has walked the path.",
      ),
    },
    {
      icon: Mic,
      title: c.text("roles.3.title", "Event Support"),
      image: c.image("roles.3.photo", PHOTOS.conferenceAudience),
      commitment: c.text("roles.3.commitment", "Per event"),
      description: c.text(
        "roles.3.text",
        "Help run registration, sessions, and logistics at the annual conference and regional gatherings.",
      ),
    },
    {
      icon: Megaphone,
      title: c.text("roles.4.title", "Advocacy & Outreach"),
      image: c.image("roles.4.photo", PHOTOS.impactAdvocacySpeaker),
      commitment: c.text("roles.4.commitment", "Ongoing"),
      description: c.text(
        "roles.4.text",
        "Represent the organization at career fairs, campus visits, and professional association meetings.",
      ),
    },
  ].filter((item) => item.title);

  const STEPS = [
    {
      step: c.text("steps.1.number", "01"),
      title: c.text("steps.1.title", "Tell us your interest"),
      description: c.text(
        "steps.1.text",
        "A five-minute form covering your discipline, city, and how much time you have.",
      ),
    },
    {
      step: c.text("steps.2.number", "02"),
      title: c.text("steps.2.title", "Short onboarding call"),
      description: c.text(
        "steps.2.text",
        "We match you to a role that fits your schedule rather than the other way around.",
      ),
    },
    {
      step: c.text("steps.3.number", "03"),
      title: c.text("steps.3.title", "Get placed"),
      description: c.text(
        "steps.3.text",
        "You are introduced to a team lead and added to the volunteer roster for your area.",
      ),
    },
  ].filter((item) => item.title);

  const REACH = [
    c.text("approach.reach.1", "Free rehabilitation services in 12+ cities"),
    c.text("approach.reach.2", "Student and professional volunteer roles"),
    c.text("approach.reach.3", "Documented hours for licensure and tenure"),
  ].filter(Boolean);

  const approachParagraph = c.text(
    "approach.paragraph",
    "From pop-up clinics in U.S. cities to international service trips, every programme is designed to leave communities stronger than we found them.",
  );
  const stepsNote = c.text(
    "steps.note",
    "Volunteer hours can be documented for licensure, tenure, and employer service requirements. Ask us for a letter any time.",
  );
  const closingText = c.text(
    "closing.text",
    "Tell us what you have time for and we will find the role where it counts most.",
  );
  const closingButton = c.text("closing.button", "SIGN UP TO VOLUNTEER");
  const closingSecondaryButton = c.text("closing.secondaryButton", "Other Ways to Help");

  return (
    <div className="min-h-screen bg-background">
      <PageHero
        page="/impact/service"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "BIR CARES", href: "/impact" },
          { label: "Service & Volunteering" },
        ]}
        title="Service &"
        highlight="Volunteering"
        description="We bring rehabilitation expertise directly to the communities that need it most — and every programme runs on clinicians who give their time. Whether you have one afternoon or one hour a month, there is a role that fits."
        image={PHOTOS.impactVolunteerChildren}
        cta={{ label: "SIGN UP TO VOLUNTEER", href: "/contact" }}
        secondaryCta={{ label: "Support Our Work", href: "/impact/donate" }}
      />

      {/* The work */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <Reveal>
              <SectionHeading
                eyebrow={c.text("approach.eyebrow", "Our Approach")}
                title={c.text("approach.heading", "Healing Where It Is Needed Most")}
                description={c.text(
                  "approach.description",
                  "Black in Rehab mobilises licensed professionals and students to deliver free rehabilitation services, health education, and wellness programming to underserved populations. The work is rooted in dignity, cultural competency, and sustainable community partnerships.",
                )}
              />
              {approachParagraph && (
                <p className="mt-5 text-lg leading-relaxed text-muted">{approachParagraph}</p>
              )}
            </Reveal>

            <div>
              <Reveal direction="left">
                <FillerImage
                  src={c.image("approach.photo", PHOTOS.impactTherapy)}
                  alt="A Black in Rehab therapist working with children"
                  wrapperClassName="aspect-4/3 rounded-[var(--radius-panel)] shadow-float group"
                  zoomOnHover
                />
              </Reveal>
              <Stagger className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {REACH.map((item) => (
                  <StaggerItem key={item} className="card flex items-start gap-3 rounded-xl p-4 sm:last:col-span-2">
                    <CheckCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <p className="text-sm font-medium text-foreground">{item}</p>
                  </StaggerItem>
                ))}
              </Stagger>
            </div>
          </div>
        </div>
      </section>

      {/* Programmes */}
      <section className="section border-y border-border bg-surface">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow={c.text("programmes.eyebrow", "What We Run")}
              title={c.text("programmes.heading", "Our Service Programmes")}
              className="mb-12"
            />
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {PROGRAMS.map(({ icon, title, description, image }) => (
              <StaggerItem key={title} className="flex">
                <PhotoCard image={image} icon={icon} title={title}>
                  {description}
                </PhotoCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Roles */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow={c.text("roles.eyebrow", "Volunteer Roles")}
              title={c.text("roles.heading", "Four Ways to Give Your Time")}
              description={c.text(
                "roles.description",
                "Pick the one that matches the season you are in. People move between roles all the time.",
              )}
              className="mb-12"
            />
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ROLES.map(({ icon, title, commitment, description, image }) => (
              <StaggerItem key={title} className="flex">
                <PhotoCard image={image} icon={icon} eyebrow={commitment} title={title} imageClassName="h-40">
                  {description}
                </PhotoCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Getting started */}
      <section className="section border-y border-border bg-surface">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <Reveal direction="right">
              <FillerImage
                src={c.image("steps.photo", PHOTOS.impactHandsUp)}
                alt="Volunteers at a community event"
                wrapperClassName="aspect-4/3 rounded-3xl group"
                zoomOnHover
              />
            </Reveal>

            <Reveal direction="left">
              <SectionHeading
                eyebrow={c.text("steps.eyebrow", "Getting Started")}
                title={c.text("steps.heading", "Three Steps, About a Week")}
              />

              <div className="mt-8 space-y-6">
                {STEPS.map((item) => (
                  <div key={item.step} className="flex gap-5">
                    <span className="shrink-0 font-serif text-2xl font-bold text-primary">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="mb-1 font-bold text-foreground">{item.title}</h3>
                      <p className="text-sm leading-relaxed text-muted">
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              {stepsNote && (
                <div className="card card-sunken mt-10 p-6">
                  <div className="flex items-start gap-3">
                    <CheckCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <p className="text-sm leading-relaxed text-muted">{stepsNote}</p>
                  </div>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <PhotoSplitBand image={c.image("closing.photo", PHOTOS.impactVolunteersKids)} imageSide="left">
        <p className="eyebrow eyebrow-on-dark mb-5">{c.text("closing.eyebrow", "Volunteer")}</p>
        <h2 className="display-2 text-white">{c.text("closing.heading", "Give an Hour. Change a Trajectory.")}</h2>
        {closingText && <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">{closingText}</p>}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {closingButton && (
            <Link href={c.text("closing.buttonLink", "/contact")} className="btn btn-primary btn-lg group">
              {closingButton} <ArrowRight className="btn-arrow h-5 w-5" />
            </Link>
          )}
          {closingSecondaryButton && (
            <Link href={c.text("closing.secondaryButtonLink", "/get-involved")} className="btn btn-on-dark btn-lg">
              {closingSecondaryButton}
            </Link>
          )}
        </div>
      </PhotoSplitBand>
    </div>
  );
}
