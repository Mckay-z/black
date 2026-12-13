import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Download,
  FileText,
  Scale,
  TrendingUp,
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
  title: "Career Resources | Black In Rehab Foundation",
});

export default async function CareerResourcesPage() {
  const c = await getPageContent("/resources/career", "Career Resources");

  const GUIDES = [
    {
      icon: <FileText className="w-6 h-6 text-primary" />,
      title: c.text("guides.1.title", "Resume & CV Templates"),
      format: c.text("guides.1.format", "PDF + DOCX"),
      desc: c.text("guides.1.text", "Clinical resume templates for new graduates and CV formats for academic and leadership roles."),
    },
    {
      icon: <Scale className="w-6 h-6 text-primary" />,
      title: c.text("guides.2.title", "Salary Negotiation Guide"),
      format: c.text("guides.2.format", "PDF"),
      desc: c.text("guides.2.text", "Regional benchmarks, scripts for the first offer conversation, and what is genuinely negotiable beyond base pay."),
    },
    {
      icon: <Briefcase className="w-6 h-6 text-primary" />,
      title: c.text("guides.3.title", "Interview Preparation"),
      format: c.text("guides.3.format", "PDF"),
      desc: c.text("guides.3.text", "Common clinical interview questions, how to discuss caseload expectations, and questions to ask them."),
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-primary" />,
      title: c.text("guides.4.title", "Promotion Case Builder"),
      format: c.text("guides.4.format", "Worksheet"),
      desc: c.text("guides.4.text", "A structured way to document your contribution and build the case before the review cycle, not during it."),
    },
  ].filter((guide) => guide.title);

  const PATHWAYS = [
    {
      title: c.text("pathways.1.title", "Clinical Specialization"),
      desc: c.text("pathways.1.text", "Board certification routes across neurology, orthopedics, pediatrics, and geriatrics — with realistic timelines and costs."),
    },
    {
      title: c.text("pathways.2.title", "Academia & Teaching"),
      desc: c.text("pathways.2.text", "Moving from clinic to faculty: adjunct routes, terminal degree considerations, and what tenure tracks actually require."),
    },
    {
      title: c.text("pathways.3.title", "Leadership & Administration"),
      desc: c.text("pathways.3.text", "Department lead, rehab director, and executive roles — and the credentials that open each one."),
    },
    {
      title: c.text("pathways.4.title", "Practice Ownership"),
      desc: c.text("pathways.4.text", "Business formation, payer contracting, and the first eighteen months of running your own clinic."),
    },
  ].filter((pathway) => pathway.title);

  const STAGES = [
    {
      stage: c.text("stages.1.title", "Student"),
      focus: c.text("stages.1.text", "Clinical rotations, board prep, and first-job search"),
      href: c.text("stages.1.link", "/community/students"),
    },
    {
      stage: c.text("stages.2.title", "Early Career"),
      focus: c.text("stages.2.text", "Licensure, mentorship, and specialization decisions"),
      href: c.text("stages.2.link", "/community/join"),
    },
    {
      stage: c.text("stages.3.title", "Mid Career"),
      focus: c.text("stages.3.text", "Leadership readiness, teaching, and advanced certification"),
      href: c.text("stages.3.link", "/trips/leadership-retreats"),
    },
    {
      stage: c.text("stages.4.title", "Senior"),
      focus: c.text("stages.4.text", "Executive roles, ownership, and sponsoring the next generation"),
      href: c.text("stages.4.link", "/impact/service"),
    },
  ].filter((item) => item.stage);

  const closingSecondary = c.text("closing.secondaryButton", "Join as a Member");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/resources/career"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Career Resources" },
        ]}
        title="Career"
        highlight="Resources"
        description="Practical tools for every stage of a rehabilitation career — from your first clinical resume to the case for your first director role."
        image={PHOTOS.conferenceSession}
        cta={{ label: "BROWSE THE LIBRARY", href: "/resources/library" }}
        secondaryCta={{ label: "Career Lounge", href: "/support/career-lounge" }}
      />

      {/* Guides */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("guides.eyebrow", "Downloads")}
            title={c.text("guides.heading", "Tools You Can Use This Week")}
            description={c.text(
              "guides.text",
              "Free for members. Student membership is free, so these are free for students too.",
            )}
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {GUIDES.map((guide) => (
              <div
                key={guide.title}
                className="group card p-8 card-hover flex flex-col"
              >
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    {guide.icon}
                  </div>
                  <span className="text-xs font-bold uppercase tracking-wider text-muted">
                    {guide.format}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{guide.title}</h3>
                <p className="text-muted text-sm leading-relaxed flex-1 mb-6">{guide.desc}</p>
                <Link
                  href={c.text("guides.buttonLink", "/community/join")}
                  className="link-arrow"
                >
                  <Download className="w-4 h-4" /> {c.text("guides.button", "Get this resource")}
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pathways */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionHeading
                eyebrow={c.text("pathways.eyebrow", "Career Pathways")}
                title={c.text("pathways.heading", "Four Directions From the Clinic Floor")}
                description={c.text(
                  "pathways.text",
                  "Most rehabilitation careers branch at around year five. These guides lay out what each route asks of you.",
                )}
              />
              <FillerImage
                src={c.image("pathways.photo", PHOTOS.impactVolunteerChildren)}
                alt="Clinicians in discussion"
                wrapperClassName="aspect-16/10 rounded-3xl mt-10 group"
                zoomOnHover
              />
            </div>
            <div className="space-y-4">
              {PATHWAYS.map((pathway) => (
                <div
                  key={pathway.title}
                  className="card card-sunken p-7 card-hover"
                >
                  <h3 className="text-lg font-bold text-foreground mb-3">{pathway.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{pathway.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Stages */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("stages.eyebrow", "By Career Stage")}
            title={c.text("stages.heading", "Start Where You Are")}
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STAGES.map((item) => (
              <Link
                key={item.stage}
                href={item.href}
                className="group card p-8 card-hover flex flex-col"
              >
                <Users className="w-8 h-8 text-primary mb-5" />
                <h3 className="text-lg font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {item.stage}
                </h3>
                <p className="text-muted text-sm leading-relaxed flex-1 mb-5">{item.focus}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {c.text("stages.button", "Go")} <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title={c.text("closing.heading", "Your Next Role Is a Conversation Away")}
        description={c.text(
          "closing.text",
          "The career lounge connects members directly with recruiting partners who are actively hiring.",
        )}
        cta={{
          label: c.text("closing.button", "VISIT THE CAREER LOUNGE"),
          href: c.text("closing.buttonLink", "/support/career-lounge"),
        }}
        secondaryCta={
          closingSecondary
            ? { label: closingSecondary, href: c.text("closing.secondaryButtonLink", "/community/join") }
            : undefined
        }
      />
    </div>
  );
}
