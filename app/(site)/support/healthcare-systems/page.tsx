import Link from "next/link";
import {
  ArrowRight,
  Activity,
  CheckCircle,
  LineChart,
  Stethoscope,
  Users,
  Wrench,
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
  title: "For Healthcare Systems | Black In Rehab Foundation",
});
export default async function HealthcareSystemsPage() {
  const c = await getPageContent("/support/healthcare-systems", "Healthcare Systems");

  const SERVICES = [
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: c.text("services.1.title", "Recruitment Pipeline"),
      desc: c.text("services.1.text", "Direct access to licensed clinicians and graduating cohorts through our job board and conference career lounge."),
    },
    {
      icon: <Activity className="w-6 h-6 text-primary" />,
      title: c.text("services.2.title", "Retention Programs"),
      desc: c.text("services.2.text", "Mentorship, affinity support, and exit-interview analysis for the clinicians you have already hired."),
    },
    {
      icon: <Wrench className="w-6 h-6 text-primary" />,
      title: c.text("services.3.title", "Clinical Training"),
      desc: c.text("services.3.text", "Cultural responsiveness and health equity training built for rehabilitation departments, not generic HR modules."),
    },
    {
      icon: <LineChart className="w-6 h-6 text-primary" />,
      title: c.text("services.4.title", "Workforce Assessment"),
      desc: c.text("services.4.text", "A confidential review of your rehabilitation department's demographics, climate, and retention data."),
    },
  ].filter((service) => service.title);

  const PROBLEM = [
    { stat: c.text("problem.1.stat", "1 in 20"), label: c.text("problem.1.label", "US physical therapists who identify as Black") },
    { stat: c.text("problem.2.stat", "2.4x"), label: c.text("problem.2.label", "Higher reported isolation among sole Black clinicians") },
    { stat: c.text("problem.3.stat", "18 mo"), label: c.text("problem.3.label", "Median tenure when no mentorship is in place") },
  ].filter((item) => item.stat);

  const ENGAGEMENT = [
    { step: "01", title: c.text("engagement.1.title", "Assessment"), desc: c.text("engagement.1.text", "Six weeks reviewing your department's data, climate survey results, and exit interviews.") },
    { step: "02", title: c.text("engagement.2.title", "Findings"), desc: c.text("engagement.2.text", "A written report with what we found and what we would prioritize, delivered to your leadership.") },
    { step: "03", title: c.text("engagement.3.title", "Implementation"), desc: c.text("engagement.3.text", "Training, mentorship structures, and recruitment support rolled out over two to four quarters.") },
    { step: "04", title: c.text("engagement.4.title", "Measurement"), desc: c.text("engagement.4.text", "Follow-up assessment at twelve months against your baseline numbers.") },
  ].filter((phase) => phase.title);

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/support/healthcare-systems"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Healthcare Systems" },
        ]}
        title="For Healthcare"
        highlight="Systems"
        description="Recruiting Black rehabilitation clinicians is one problem. Keeping them is a different one. We work with health systems on both, with measurement attached."
        image={PHOTOS.impactVolunteersKids}
        cta={{ label: "REQUEST AN ASSESSMENT", href: "/contact" }}
        secondaryCta={{ label: "Recruit With Us", href: "/support/recruit" }}
      />

      {/* Problem */}
      <section className="section bg-surface border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("problem.eyebrow", "The Problem")}
            title={c.text("problem.heading", "Why Departments Call Us")}
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {PROBLEM.map((item) => (
              <div
                key={item.label}
                className="card card-sunken p-10 text-center"
              >
                <p className="text-4xl md:text-5xl font-serif font-bold text-primary mb-3">
                  {item.stat}
                </p>
                <p className="text-muted text-sm leading-relaxed">{item.label}</p>
              </div>
            ))}
          </div>
          <p className="text-muted text-xs text-center mt-8">
            {c.text("problem.note", "Figures shown are placeholders for the client to confirm against current sources.")}
          </p>
        </div>
      </section>

      {/* Services */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("services.eyebrow", "What We Provide")}
            title={c.text("services.heading", "Four Services for Rehabilitation Departments")}
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {SERVICES.map((service) => (
              <div
                key={service.title}
                className="card p-8 flex gap-6 card-hover"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  {service.icon}
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{service.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Engagement */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("engagement.eyebrow", "How an Engagement Runs")}
            title={c.text("engagement.heading", "Four Phases, Roughly Eighteen Months")}
            description={c.text("engagement.description", "We will not sell you a one-day training and call it a strategy. Engagements are structured to produce a measurable change against a baseline.")}
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {ENGAGEMENT.map((phase) => (
              <div
                key={phase.step}
                className="card card-sunken p-8 card-hover"
              >
                <span className="text-3xl font-serif font-bold text-primary block mb-5">
                  {phase.step}
                </span>
                <h3 className="font-bold text-foreground mb-3">{phase.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{phase.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Commitments */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FillerImage
              src={c.image("commitments.photo", PHOTOS.impactTherapy)}
              alt="Rehabilitation clinicians at work"
              wrapperClassName="aspect-4/3 rounded-3xl group"
              zoomOnHover
            />
            <div>
              <SectionHeading
                eyebrow={c.text("commitments.eyebrow", "How We Work")}
                title={c.text("commitments.heading", "What You Can Expect From Us")}
              />
              <div className="space-y-3 mt-8">
                {[
                  c.text("commitments.1.item", "Assessment findings go to leadership unedited, including the uncomfortable parts"),
                  c.text("commitments.2.item", "We talk to your clinicians directly, and their responses stay confidential"),
                  c.text("commitments.3.item", "Recommendations come with cost estimates and a realistic sequence"),
                  c.text("commitments.4.item", "We will tell you if we are not the right fit for the problem you have"),
                ].filter(Boolean).map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 card rounded-xl p-4"
                  >
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-foreground text-sm">{item}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-col sm:flex-row gap-4 mt-10">
                <Link
                  href={c.text("commitments.buttonLink", "/contact")}
                  className="btn btn-primary btn-lg group"
                >
                  {c.text("commitments.button", "REQUEST AN ASSESSMENT")} <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  href={c.text("commitments.secondaryButtonLink", "/resources/research")}
                  className="inline-flex items-center justify-center gap-2 border border-border hover:border-primary text-foreground font-semibold py-4 px-8 rounded-full transition-colors"
                >
                  {c.text("commitments.secondaryButton", "Read Our Research")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Cross-links */}
      <section className="section bg-surface border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Stethoscope className="w-8 h-8 text-primary mb-5" />, title: c.text("links.1.title", "Recruit With Us"), desc: c.text("links.1.text", "Job board and career lounge access."), href: c.text("links.1.link", "/support/recruit") },
              { icon: <Users className="w-8 h-8 text-primary mb-5" />, title: c.text("links.2.title", "Corporate Partnership"), desc: c.text("links.2.text", "Multi-year program underwriting."), href: c.text("links.2.link", "/support/corporate") },
              { icon: <LineChart className="w-8 h-8 text-primary mb-5" />, title: c.text("links.3.title", "Sponsor Impact"), desc: c.text("links.3.text", "Where partnership dollars go."), href: c.text("links.3.link", "/impact/sponsor-impact") },
            ].filter((item) => item.title).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="group card card-sunken p-8 card-hover flex flex-col"
              >
                {item.icon}
                <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>
                <p className="text-muted text-sm leading-relaxed flex-1 mb-5">{item.desc}</p>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {c.text("links.learnMore", "Learn more")} <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTABand
        title={c.text("cta.heading", "Start With the Data You Already Have")}
        description={c.text("cta.description", "Most departments know something is wrong but cannot name it. The assessment is where that gets specific.")}
        cta={{ label: c.text("cta.button", "REQUEST AN ASSESSMENT"), href: c.text("cta.buttonLink", "/contact") }}
        secondaryCta={{ label: c.text("cta.secondaryButton", "All Ways to Get Involved"), href: c.text("cta.secondaryButtonLink", "/get-involved") }}
      />
    </div>
  );
}
