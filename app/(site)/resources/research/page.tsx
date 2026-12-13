import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  Download,
  FlaskConical,
  Microscope,
  Users,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABand from "@/components/ui/CTABand";
import FillerImage from "@/components/ui/FillerImage";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";
import { unlistedMetadata } from "@/lib/seo";

// Unlisted: see UNLISTED in lib/navigation.ts for why this page is not
// in the menus. `noindex` keeps it out of search results too, so nobody
// lands on it cold.
export const metadata = unlistedMetadata({
  title: "Research | Black In Rehab Foundation",
});

export default async function ResearchPage() {
  const c = await getPageContent("/resources/research", "Research");

  // `status` is not editable copy: "Available" shows the Download button,
  // anything else shows the "In production" label.
  const PUBLICATIONS = [
    {
      type: c.text("publications.1.type", "Workforce Report"),
      year: c.text("publications.1.year", "2025"),
      title: c.text("publications.1.title", "Representation in the Rehabilitation Workforce"),
      summary: c.text(
        "publications.1.summary",
        "Our annual analysis of demographic data across PT, OT, and SLP education and practice, with state-level breakdowns.",
      ),
      status: "In production",
    },
    {
      type: c.text("publications.2.type", "Member Survey"),
      year: c.text("publications.2.year", "2024"),
      title: c.text("publications.2.title", "Belonging, Burnout, and Retention"),
      summary: c.text(
        "publications.2.summary",
        "Survey findings from 1,180 Black rehabilitation professionals on workplace climate and intent to leave the profession.",
      ),
      status: "Available",
    },
    {
      type: c.text("publications.3.type", "White Paper"),
      year: c.text("publications.3.year", "2024"),
      title: c.text("publications.3.title", "Cultural Responsiveness in Clinical Education"),
      summary: c.text(
        "publications.3.summary",
        "A review of how accredited programs teach cultural responsiveness, and recommendations for curriculum change.",
      ),
      status: "Available",
    },
    {
      type: c.text("publications.4.type", "Brief"),
      year: c.text("publications.4.year", "2023"),
      title: c.text("publications.4.title", "The Cost of Licensure"),
      summary: c.text(
        "publications.4.summary",
        "How exam, application, and relocation costs create a financial barrier that falls unevenly across graduates.",
      ),
      status: "Available",
    },
  ].filter((pub) => pub.title);

  const AREAS = [
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: c.text("areas.1.title", "Workforce & Pipeline"),
      desc: c.text("areas.1.text", "Who enters rehabilitation education, who completes it, and where the pipeline leaks."),
    },
    {
      icon: <BarChart3 className="w-6 h-6 text-primary" />,
      title: c.text("areas.2.title", "Health Equity Outcomes"),
      desc: c.text("areas.2.text", "Differences in access, referral patterns, and rehabilitation outcomes across patient populations."),
    },
    {
      icon: <BookOpen className="w-6 h-6 text-primary" />,
      title: c.text("areas.3.title", "Clinical Education"),
      desc: c.text("areas.3.text", "How programs prepare clinicians to serve communities unlike the ones they trained in."),
    },
    {
      icon: <FlaskConical className="w-6 h-6 text-primary" />,
      title: c.text("areas.4.title", "Practice & Retention"),
      desc: c.text("areas.4.text", "Workplace climate, mentorship, and what actually keeps clinicians in the profession."),
    },
  ].filter((area) => area.title);

  const COLLABORATE = [
    c.text("collaborate.1", "Access to our member panel for survey recruitment"),
    c.text("collaborate.2", "Co-authorship on jointly designed studies"),
    c.text("collaborate.3", "Community review of study design before data collection"),
    c.text("collaborate.4", "Dissemination through our conference and publications"),
  ].filter(Boolean);

  const closingSecondary = c.text("closing.secondaryButton", "See Our Advocacy Work");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/resources/research"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Research" },
        ]}
        title="Research &"
        highlight="Evidence"
        description="We publish data on the rehabilitation workforce and partner with researchers studying equity in rehabilitation. Advocacy without evidence is just noise."
        image={PHOTOS.conferenceSession}
        cta={{ label: "BROWSE PUBLICATIONS", href: "#publications" }}
        secondaryCta={{ label: "Propose a Collaboration", href: "/contact" }}
      />

      {/* Areas */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("areas.eyebrow", "Focus Areas")}
            title={c.text("areas.heading", "What We Study")}
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {AREAS.map((area) => (
              <div
                key={area.title}
                className="card p-8 card-hover"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  {area.icon}
                </div>
                <h3 className="font-bold text-foreground mb-3">{area.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{area.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publications */}
      <section id="publications" className="section bg-surface border-y border-border scroll-mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("publications.eyebrow", "Publications")}
            title={c.text("publications.heading", "Our Reports and Briefs")}
            description={c.text(
              "publications.text",
              "All publications are free to read and cite. Titles and findings shown here are placeholders pending client review.",
            )}
            className="mb-16"
          />
          <div className="space-y-6">
            {PUBLICATIONS.map((pub) => (
              <div
                key={pub.title}
                className="card card-sunken p-8 flex flex-col md:flex-row md:items-center justify-between gap-6 card-hover"
              >
                <div className="flex gap-6 items-start">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <Microscope className="w-7 h-7 text-primary" />
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="text-primary text-xs font-bold uppercase tracking-widest">
                        {pub.type}
                      </span>
                      <span className="text-muted text-xs">{pub.year}</span>
                    </div>
                    <h3 className="text-xl font-bold text-foreground mb-2">{pub.title}</h3>
                    <p className="text-muted text-sm leading-relaxed max-w-2xl">
                      {pub.summary}
                    </p>
                  </div>
                </div>
                {pub.status === "Available" ? (
                  <Link
                    href={c.text("publications.downloadLink", "/resources/library")}
                    className="btn btn-primary group shrink-0"
                  >
                    <Download className="w-4 h-4" /> {c.text("publications.download", "Download")}
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-muted border border-border rounded-full px-6 py-3 shrink-0">
                    {c.text("publications.inProduction", "In production")}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Collaborate */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FillerImage
              src={c.image("collaborate.photo", PHOTOS.conferenceRoomWide)}
              alt="Researchers reviewing data"
              wrapperClassName="aspect-4/3 rounded-3xl group"
              zoomOnHover
            />
            <div>
              <SectionHeading
                eyebrow={c.text("collaborate.eyebrow", "For Researchers")}
                title={c.text("collaborate.heading", "Work With Our Community, Not On It")}
                description={c.text(
                  "collaborate.text",
                  "We partner with academic teams studying rehabilitation equity — on the condition that the community shapes the questions, not just the sample.",
                )}
              />
              <div className="space-y-3 mt-8">
                {COLLABORATE.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 card rounded-xl p-4"
                  >
                    <FlaskConical className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-foreground text-sm">{item}</p>
                  </div>
                ))}
              </div>
              <Link
                href={c.text("collaborate.buttonLink", "/contact")}
                className="btn btn-primary btn-lg group mt-10"
              >
                {c.text("collaborate.button", "PROPOSE A COLLABORATION")} <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title={c.text("closing.heading", "Help Us Build the Evidence Base")}
        description={c.text(
          "closing.text",
          "Members are invited to our research panel and hear about every survey before it closes.",
        )}
        cta={{
          label: c.text("closing.button", "JOIN THE MOVEMENT"),
          href: c.text("closing.buttonLink", "/get-involved"),
        }}
        secondaryCta={
          closingSecondary
            ? { label: closingSecondary, href: c.text("closing.secondaryButtonLink", "/impact/advocacy") }
            : undefined
        }
      />
    </div>
  );
}
