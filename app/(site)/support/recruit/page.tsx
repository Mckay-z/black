import Link from "next/link";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  CheckCircle,
  Target,
  TrendingUp,
  Users,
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
  title: "Recruit With Us | Black In Rehab Foundation",
});


export default async function RecruitWithUsPage() {
  const c = await getPageContent("/support/recruit", "Recruit With Us");

  const PACKAGES = [
    {
      name: c.text("packages.1.name", "Job Board"),
      price: c.text("packages.1.price", "$350 / posting"),
      duration: c.text("packages.1.duration", "60 days"),
      highlighted: false,
      features: [
        c.text("packages.1.feature1", "One role on the member job board"),
        c.text("packages.1.feature2", "Included in the monthly opportunities email"),
        c.text("packages.1.feature3", "Applicant referrals from our team"),
        c.text("packages.1.feature4", "Basic performance report"),
      ].filter(Boolean),
    },
    {
      name: c.text("packages.2.name", "Recruiting Partner"),
      price: c.text("packages.2.price", "$4,500 / year"),
      duration: c.text("packages.2.duration", "Annual"),
      highlighted: true,
      features: [
        c.text("packages.2.feature1", "Unlimited job board postings"),
        c.text("packages.2.feature2", "A table in the conference career lounge"),
        c.text("packages.2.feature3", "Two recruiter office-hours sessions"),
        c.text("packages.2.feature4", "Featured employer profile"),
        c.text("packages.2.feature5", "Quarterly pipeline reporting"),
        c.text("packages.2.feature6", "Priority access to graduating cohorts"),
      ].filter(Boolean),
    },
    {
      name: c.text("packages.3.name", "Pipeline Partner"),
      price: c.text("packages.3.price", "Custom"),
      duration: c.text("packages.3.duration", "Multi-year"),
      highlighted: false,
      features: [
        c.text("packages.3.feature1", "Everything in Recruiting Partner"),
        c.text("packages.3.feature2", "Named student scholarship"),
        c.text("packages.3.feature3", "Campus event sponsorship"),
        c.text("packages.3.feature4", "Clinical rotation placement program"),
        c.text("packages.3.feature5", "Co-designed retention programming"),
      ].filter(Boolean),
    },
  ].filter((pkg) => pkg.name);

  const WHY = [
    {
      icon: <Target className="w-6 h-6 text-primary" />,
      title: c.text("why.1.title", "A Focused Audience"),
      desc: c.text("why.1.text", "Thousands of licensed PTs, OTs, and SLPs plus students across accredited programs nationwide."),
    },
    {
      icon: <BadgeCheck className="w-6 h-6 text-primary" />,
      title: c.text("why.2.title", "Credibility You Cannot Buy"),
      desc: c.text("why.2.text", "Members trust roles that come through us because they know we do not list employers we would not work for."),
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-primary" />,
      title: c.text("why.3.title", "Retention, Not Just Hiring"),
      desc: c.text("why.3.text", "Pipeline partners get support on the harder half of the problem: keeping the clinicians they hire."),
    },
  ].filter((item) => item.title);

  const EXPECTATIONS = [
    c.text("expectations.1.item", "Post salary ranges on every listing"),
    c.text("expectations.2.item", "Respond to applicants within two weeks"),
    c.text("expectations.3.item", "Name a real contact, not a generic inbox"),
    c.text("expectations.4.item", "Report back on outcomes so we can improve the match"),
  ].filter(Boolean);

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/support/recruit"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Recruit With Us" },
        ]}
        title="Recruit"
        highlight="With Us"
        description="Reach Black rehabilitation professionals directly — through our job board, the conference career lounge, or a long-term pipeline partnership."
        image={PHOTOS.conferenceGroupBranded}
        cta={{ label: "TALK TO OUR TEAM", href: "/contact" }}
      />

      {/* Why */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("why.eyebrow", "Why Recruit Here")}
            title={c.text("why.heading", "Three Reasons Employers Come Back")}
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WHY.map((item) => (
              <div
                key={item.title}
                className="card p-8 card-hover"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("packages.eyebrow", "Options")}
            title={c.text("packages.heading", "Three Ways to Work With Us")}
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PACKAGES.map((pkg) => (
              <div
                key={pkg.name}
                className={`rounded-2xl p-8 flex flex-col border-2 transition-all ${
                  pkg.highlighted
                    ? "section-dark bg-secondary border-primary shadow-2xl shadow-primary/20 md:scale-105"
                    : "bg-background border-border hover:border-primary/50"
                }`}
              >
                {pkg.highlighted && (
                  <span className="text-xs font-bold uppercase tracking-widest text-primary mb-4">
                    {c.text("packages.popularLabel", "Most Popular")}
                  </span>
                )}
                <h3
                  className={`text-xl font-bold mb-2 ${
                    pkg.highlighted ? "text-white" : "text-foreground"
                  }`}
                >
                  {pkg.name}
                </h3>
                <p className="text-3xl font-serif font-bold text-primary mb-1">{pkg.price}</p>
                <p
                  className={`text-sm mb-8 ${
                    pkg.highlighted ? "text-white/70" : "text-muted"
                  }`}
                >
                  {pkg.duration}
                </p>
                <ul className="space-y-3 flex-1 mb-8">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className={`flex items-start gap-3 text-sm ${
                        pkg.highlighted ? "text-white/80" : "text-muted"
                      }`}
                    >
                      <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Link
                  href={c.text("packages.buttonLink", "/contact")}
                  className={`inline-flex items-center justify-center gap-2 font-bold py-3.5 px-6 rounded-full transition-colors ${
                    pkg.highlighted
                      ? "bg-primary hover:bg-primary-hover text-on-primary"
                      : "border border-border hover:border-primary text-foreground"
                  }`}
                >
                  {c.text("packages.button", "Get started")} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Expectations */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                eyebrow={c.text("expectations.eyebrow", "What We Ask of Employers")}
                title={c.text("expectations.heading", "A Short List We Do Not Waive")}
                description={c.text("expectations.description", "Our members trust this board because we hold employers to a standard. These are the conditions of listing with us.")}
              />
              <div className="space-y-3 mt-8">
                {EXPECTATIONS.map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 card rounded-xl p-4"
                  >
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-foreground text-sm">{item}</p>
                  </div>
                ))}
              </div>
            </div>
            <FillerImage
              src={c.image("expectations.photo", PHOTOS.impactPediatric)}
              alt="Rehabilitation department"
              wrapperClassName="aspect-4/3 rounded-3xl group"
              zoomOnHover
            />
          </div>
        </div>
      </section>

      {/* Cross links */}
      <section className="section bg-surface border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: <Briefcase className="w-8 h-8 text-primary mb-5" />, title: c.text("links.1.title", "Career Lounge"), desc: c.text("links.1.text", "Where candidates and employers meet."), href: c.text("links.1.link", "/support/career-lounge") },
              { icon: <Users className="w-8 h-8 text-primary mb-5" />, title: c.text("links.2.title", "Healthcare Systems"), desc: c.text("links.2.text", "Department-level partnership options."), href: c.text("links.2.link", "/support/healthcare-systems") },
              { icon: <BadgeCheck className="w-8 h-8 text-primary mb-5" />, title: c.text("links.3.title", "Universities"), desc: c.text("links.3.text", "Build the pipeline earlier."), href: c.text("links.3.link", "/support/universities") },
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
        title={c.text("cta.heading", "Hire From a Community That Trusts You")}
        description={c.text("cta.description", "Tell us what you are hiring for and we will recommend the option that fits your timeline and budget.")}
        cta={{ label: c.text("cta.button", "TALK TO OUR TEAM"), href: c.text("cta.buttonLink", "/contact") }}
        secondaryCta={{ label: c.text("cta.secondaryButton", "See Sponsorship Tiers"), href: c.text("cta.secondaryButtonLink", "/support/sponsors") }}
      />
    </div>
  );
}
