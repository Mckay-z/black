import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle,
  FileText,
  MapPin,
  Users,
  Video,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABand from "@/components/ui/CTABand";
import FillerImage from "@/components/ui/FillerImage";
import { PHOTOS } from "@/lib/images";
import { unlistedMetadata } from "@/lib/seo";
import { getPageContent } from "@/lib/page-content";

// Unlisted: see UNLISTED in lib/navigation.ts for why this page is not
// in the menus. `noindex` keeps it out of search results too, so nobody
// lands on it cold.
export const metadata = unlistedMetadata({
  title: "Career Lounge | Black In Rehab Foundation",
});
export default async function CareerLoungePage() {
  const c = await getPageContent("/support/career-lounge", "Career Lounge");

  const SERVICES = [
    {
      icon: <Briefcase className="w-6 h-6 text-primary" />,
      title: c.text("services.1.title", "Live Job Board"),
      desc: c.text("services.1.text", "Roles from partner health systems, private practices, and school districts actively hiring rehabilitation staff."),
    },
    {
      icon: <FileText className="w-6 h-6 text-primary" />,
      title: c.text("services.2.title", "Resume Review"),
      desc: c.text("services.2.text", "A working clinician reads your resume and sends written feedback within a week. Free for members."),
    },
    {
      icon: <Video className="w-6 h-6 text-primary" />,
      title: c.text("services.3.title", "Mock Interviews"),
      desc: c.text("services.3.text", "Practice sessions with clinicians who have sat on the hiring side of the table."),
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: c.text("services.4.title", "Recruiter Office Hours"),
      desc: c.text("services.4.text", "Monthly drop-in sessions with recruiting partners — no application required to show up and ask questions."),
    },
  ].filter((service) => service.title);

  const OPENINGS = [
    { role: c.text("openings.1.role", "Outpatient Physical Therapist"), employer: c.text("openings.1.employer", "Partner employer — client to confirm"), location: c.text("openings.1.location", "Atlanta, GA"), type: c.text("openings.1.type", "Full time") },
    { role: c.text("openings.2.role", "Pediatric Occupational Therapist"), employer: c.text("openings.2.employer", "Partner employer — client to confirm"), location: c.text("openings.2.location", "Houston, TX"), type: c.text("openings.2.type", "Full time") },
    { role: c.text("openings.3.role", "School-Based SLP"), employer: c.text("openings.3.employer", "Partner employer — client to confirm"), location: c.text("openings.3.location", "Chicago, IL"), type: c.text("openings.3.type", "Contract") },
    { role: c.text("openings.4.role", "Acute Care Physical Therapist"), employer: c.text("openings.4.employer", "Partner employer — client to confirm"), location: c.text("openings.4.location", "Newark, NJ"), type: c.text("openings.4.type", "Full time") },
    { role: c.text("openings.5.role", "Rehabilitation Program Director"), employer: c.text("openings.5.employer", "Partner employer — client to confirm"), location: c.text("openings.5.location", "Remote / Hybrid"), type: c.text("openings.5.type", "Leadership") },
  ].filter((opening) => opening.role);

  const AT_CONFERENCE = [
    c.text("conference.1.item", "A dedicated lounge space on the exhibition floor"),
    c.text("conference.2.item", "On-site interviews with partner employers"),
    c.text("conference.3.item", "Headshot studio, free for all attendees"),
    c.text("conference.4.item", "Drop-in resume clinics throughout the three days"),
  ].filter(Boolean);

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/support/career-lounge"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Career Lounge" },
        ]}
        title="The Career"
        highlight="Lounge"
        description="Where our members and hiring partners actually meet. Job listings, resume reviews, mock interviews, and recruiter office hours — online year round and in person at the annual conference."
        image={PHOTOS.retreatDinner}
        cta={{ label: "BROWSE OPENINGS", href: "#openings" }}
        secondaryCta={{ label: "Recruit With Us", href: "/support/recruit" }}
      />

      {/* Services */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("services.eyebrow", "What Is Inside")}
            title={c.text("services.heading", "Four Services, One Membership")}
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="card p-8 card-hover"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="font-bold text-foreground mb-3">{service.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section id="openings" className="section bg-surface border-y border-border scroll-mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("openings.eyebrow", "Current Openings")}
            title={c.text("openings.heading", "Roles From Our Partners")}
            description={c.text("openings.description", "Listings shown are placeholders. Live roles are posted to the member job board as partners submit them.")}
            className="mb-16"
          />
          <div className="space-y-4">
            {OPENINGS.map((opening, idx) => (
              <div
                key={idx}
                className="card card-sunken p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 card-hover"
              >
                <div className="flex gap-5 items-start">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Briefcase className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-bold text-foreground mb-1">{opening.role}</h3>
                    <p className="text-muted text-sm mb-2">{opening.employer}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
                      <span className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-primary" /> {opening.location}
                      </span>
                      <span className="text-primary font-semibold uppercase tracking-wider">
                        {opening.type}
                      </span>
                    </div>
                  </div>
                </div>
                <Link
                  href={c.text("openings.linkHref", "/community/join")}
                  className="link-arrow shrink-0"
                >
                  {c.text("openings.linkLabel", "View on the member board")} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* At the conference */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FillerImage
              src={c.image("conference.photo", PHOTOS.conferenceAudience)}
              alt="Career lounge at the annual conference"
              wrapperClassName="aspect-4/3 rounded-3xl group"
              zoomOnHover
            />
            <div>
              <SectionHeading
                eyebrow={c.text("conference.eyebrow", "At the Conference")}
                title={c.text("conference.heading", "The Lounge Comes to Life in June")}
                description={c.text("conference.description", "At the annual conference, the career lounge becomes a physical space — and the fastest way to go from conversation to offer.")}
              />
              <div className="space-y-3 mt-8">
                {AT_CONFERENCE.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 card rounded-xl p-4"
                  >
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-foreground text-sm">{item}</p>
                  </div>
                ))}
              </div>
              <Link
                href={c.text("conference.buttonLink", "/trips/conference")}
                className="btn btn-primary btn-lg group mt-10"
              >
                {c.text("conference.button", "CONFERENCE DETAILS")} <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Employer strip */}
      <section className="section bg-surface border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="card card-sunken rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center justify-between gap-10">
            <div className="max-w-xl">
              <Users className="w-10 h-10 text-primary mb-5" />
              <h2 className="display-3 text-foreground mb-4">
                {c.text("employers.heading", "Hiring rehabilitation staff?")}
              </h2>
              <p className="text-muted leading-relaxed">
                {c.text("employers.text", "Post to our job board, take a table at the conference lounge, or build a longer pipeline partnership with us.")}
              </p>
            </div>
            <Link
              href={c.text("employers.buttonLink", "/support/recruit")}
              className="btn btn-primary btn-lg group shrink-0"
            >
              {c.text("employers.button", "RECRUIT WITH US")} <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <CTABand
        title={c.text("cta.heading", "Your Next Role Starts Here")}
        description={c.text("cta.description", "Career lounge access is included with every membership tier, including free student membership.")}
        cta={{ label: c.text("cta.button", "JOIN THE MOVEMENT"), href: c.text("cta.buttonLink", "/get-involved") }}
        secondaryCta={{ label: c.text("cta.secondaryButton", "Career Resources"), href: c.text("cta.secondaryButtonLink", "/resources/career") }}
      />
    </div>
  );
}
