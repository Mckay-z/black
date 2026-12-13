import Link from "next/link";
import { ArrowRight, Users, Globe2, GraduationCap, BookOpen, CheckCircle } from "lucide-react";
import { getHero, imageUrl } from "@/lib/cms";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";
import { unlistedMetadata } from "@/lib/seo";

export const metadata = unlistedMetadata({
  title: "Become a Member | Black In Rehab Foundation",
});

export default async function JoinPage() {
  const [c, banner] = await Promise.all([
    getPageContent("/community/join", "Become a Member"),
    getHero("/community/join"),
  ]);

  // The hero is a Page Banner (dashboard → Page Banners → /community/join):
  // whatever is filled in there replaces the shipped copy, photo and button.
  const hero = {
    title: banner?.heading || "Join the",
    highlight: banner?.heading ? banner.highlight ?? undefined : "Movement",
    description:
      banner?.description ||
      "Become part of a global community of rehabilitation professionals who are leading with excellence, serving with purpose, and making a difference every day.",
    image: imageUrl(banner?.image, PHOTOS.retreatGroupColorful),
    cta:
      banner?.ctaLabel && banner?.ctaHref
        ? { label: banner.ctaLabel, href: banner.ctaHref }
        : { label: "SEE MEMBERSHIP OPTIONS", href: "#membership" },
  };

  const MEMBERSHIP_TIERS = [
    {
      name: c.text("tiers.1.name", "Student Member"),
      price: c.text("tiers.1.price", "FREE"),
      description: c.text("tiers.1.text", "For students enrolled in PT, OT, or SLP programs."),
      perks: [
        c.text("tiers.1.perks.1", "Access to the Student Hub"),
        c.text("tiers.1.perks.2", "Scholarship application eligibility"),
        c.text("tiers.1.perks.3", "Student networking events"),
        c.text("tiers.1.perks.4", "Mentorship matching"),
        c.text("tiers.1.perks.5", "Digital newsletter"),
      ].filter(Boolean),
      cta: c.text("tiers.1.button", "Join as Student"),
      highlighted: false,
    },
    {
      name: c.text("tiers.2.name", "Professional Member"),
      price: c.text("tiers.2.price", "$75 / year"),
      description: c.text("tiers.2.text", "For licensed rehabilitation professionals and allied health practitioners."),
      perks: [
        c.text("tiers.2.perks.1", "All Student Member perks"),
        c.text("tiers.2.perks.2", "Discounted conference registration"),
        c.text("tiers.2.perks.3", "Priority access to global experiences"),
        c.text("tiers.2.perks.4", "Exclusive professional development content"),
        c.text("tiers.2.perks.5", "Member directory listing"),
        c.text("tiers.2.perks.6", "Leadership opportunities"),
      ].filter(Boolean),
      cta: c.text("tiers.2.button", "Join as Professional"),
      highlighted: true,
    },
    {
      name: c.text("tiers.3.name", "Ally / Supporter"),
      price: c.text("tiers.3.price", "$50 / year"),
      description: c.text("tiers.3.text", "For those who champion the mission but are not rehabilitation professionals."),
      perks: [
        c.text("tiers.3.perks.1", "Community newsletter access"),
        c.text("tiers.3.perks.2", "Event invitations"),
        c.text("tiers.3.perks.3", "Donation recognition"),
        c.text("tiers.3.perks.4", "Impact reports"),
      ].filter(Boolean),
      cta: c.text("tiers.3.button", "Become an Ally"),
      highlighted: false,
    },
  ].filter((tier) => tier.name);

  const BENEFITS = [
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: c.text("benefits.1.title", "Community"),
      desc: c.text("benefits.1.text", "Connect with thousands of like-minded professionals across the globe."),
    },
    {
      icon: <Globe2 className="w-6 h-6 text-primary" />,
      title: c.text("benefits.2.title", "Global Access"),
      desc: c.text("benefits.2.text", "Priority registration for international experiences and retreats."),
    },
    {
      icon: <GraduationCap className="w-6 h-6 text-primary" />,
      title: c.text("benefits.3.title", "Development"),
      desc: c.text("benefits.3.text", "CEUs, workshops, mentorship, and continuing education resources."),
    },
    {
      icon: <BookOpen className="w-6 h-6 text-primary" />,
      title: c.text("benefits.4.title", "Resources"),
      desc: c.text("benefits.4.text", "Exclusive access to research, toolkits, and the resource library."),
    },
  ].filter((b) => b.title);

  const mostPopular = c.text("tiers.mostPopular", "Most Popular");

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="section-dark relative pt-24 md:pt-32 pb-16 md:pb-20 bg-secondary overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-15" style={{ backgroundImage: `url(${hero.image})` }}></div>
        <div className="container relative z-10 mx-auto px-4 md:px-6 text-center">
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-serif font-bold text-white mb-6">
            {hero.title}
            {hero.highlight && (
              <>
                {" "}
                <span className="text-primary">{hero.highlight}</span>
              </>
            )}
          </h1>
          {hero.description && (
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10">{hero.description}</p>
          )}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href={hero.cta.href} className="btn btn-primary btn-lg group">
              {hero.cta.label} <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="section pt-12 md:pt-16 bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="eyebrow mb-5">{c.text("benefits.eyebrow", "Why Join")}</h2>
            <h3 className="display-2 text-foreground">
              {c.text("benefits.heading", "Everything You Need to Grow & Lead")}
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {BENEFITS.map((b, idx) => (
              <div key={idx} className="card p-8 text-center card-hover">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">{b.icon}</div>
                <h3 className="font-bold text-foreground mb-3">{b.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Membership Tiers */}
      <section id="membership" className="section bg-surface border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            <h2 className="eyebrow mb-5">{c.text("tiers.eyebrow", "Membership")}</h2>
            <h3 className="display-2 text-foreground">{c.text("tiers.heading", "Choose Your Path")}</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {MEMBERSHIP_TIERS.map((tier, idx) => (
              <div
                key={idx}
                className={`rounded-2xl p-8 flex flex-col transition-all border-2 ${
                  tier.highlighted
                    ? "section-dark bg-secondary border-primary shadow-2xl shadow-primary/20 scale-105"
                    : "bg-background border-border hover:border-primary/50"
                }`}
              >
                {tier.highlighted && mostPopular && (
                  <span className="text-xs font-bold uppercase tracking-widest text-primary mb-4">{mostPopular}</span>
                )}
                <h3 className={`text-xl font-bold mb-2 ${tier.highlighted ? "text-white" : "text-foreground"}`}>{tier.name}</h3>
                <p className={`text-3xl font-serif font-bold mb-4 ${tier.highlighted ? "text-primary" : "text-primary"}`}>{tier.price}</p>
                <p className={`text-sm mb-8 leading-relaxed ${tier.highlighted ? "text-white/70" : "text-muted"}`}>{tier.description}</p>
                <ul className="space-y-3 flex-1 mb-8">
                  {tier.perks.map((perk, pidx) => (
                    <li key={pidx} className={`flex items-start gap-3 text-sm ${tier.highlighted ? "text-white/80" : "text-muted"}`}>
                      <CheckCircle className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      {perk}
                    </li>
                  ))}
                </ul>
                <Link
                  href={c.text("tiers.buttonLink", "/community/join/register")}
                  className={`w-full flex items-center justify-center gap-2 font-bold py-3 px-6 rounded-full transition-colors ${
                    tier.highlighted
                      ? "bg-primary hover:bg-primary-hover text-on-primary"
                      : "bg-surface border border-border hover:border-primary text-foreground"
                  }`}
                >
                  {tier.cta} <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
