import Link from "next/link";
import { ArrowRight, Globe2, Sparkles, HeartHandshake, Zap, Target } from "lucide-react";

import PageHero from "@/components/ui/PageHero";
import PhotoCard from "@/components/ui/PhotoCard";
import PhotoSplitBand from "@/components/ui/PhotoSplitBand";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";

export const metadata = {
  title: "Mission, Vision & Values | Black In Rehab Foundation",
  description:
    "The beliefs that guide every Black in Rehab program, partnership and experience.",
};

export default async function MissionVisionValuesPage() {
  const c = await getPageContent("/about/mission-vision-values", "About / Mission, Vision & Values");

  const VALUES = [
    {
      icon: Globe2,
      title: c.text("beliefs.1.title", "We Believe"),
      description: c.text("beliefs.1.text", "the greatest impact is never created alone."),
      image: c.image("beliefs.1.photo", PHOTOS.conferenceGroupBranded),
    },
    {
      icon: Sparkles,
      title: c.text("beliefs.2.title", "We Dream"),
      description: c.text("beliefs.2.text", "boldly and build community intentionally."),
      image: c.image("beliefs.2.photo", PHOTOS.retreatBeachYogaGroup),
    },
    {
      icon: HeartHandshake,
      title: c.text("beliefs.3.title", "We Serve"),
      description: c.text("beliefs.3.text", "with excellence through rehabilitation, service, and purpose."),
      image: c.image("beliefs.3.photo", PHOTOS.impactTherapy),
    },
    {
      icon: Zap,
      title: c.text("beliefs.4.title", "We Empower"),
      description: c.text("beliefs.4.text", "the next generation of rehabilitation professionals."),
      image: c.image("beliefs.4.photo", PHOTOS.studentsLectureHall),
    },
    {
      icon: Target,
      title: c.text("beliefs.5.title", "We Leave"),
      description: c.text("beliefs.5.text", "every community better than we found it."),
      image: c.image("beliefs.5.photo", PHOTOS.impactBackpacks),
    },
  ].filter((value) => value.title);

  const STATEMENTS = [
    {
      label: c.text("statements.1.label", "Our Mission"),
      text: c.text(
        "statements.1.text",
        "Black in Rehab equips rehabilitation professionals to lead with excellence, serve with purpose, and create lasting impact worldwide.",
      ),
      image: c.image("statements.1.photo", PHOTOS.retreatGroupBlazers),
    },
    {
      label: c.text("statements.2.label", "Our Vision"),
      text: c.text(
        "statements.2.text",
        "We envision a global community where rehabilitation professionals discover purpose, develop as leaders, serve with excellence, and leave every community better than they found it.",
      ),
      image: c.image("statements.2.photo", PHOTOS.ghanaKente),
    },
  ].filter((statement) => statement.text);
  const beliefsIntro = c.text(
    "beliefs.intro",
    "These beliefs guide every program, every partnership, and every experience we create.",
  );
  const foundersButton = c.text("founders.button", "MEET THE FOUNDERS");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/about/mission-vision-values"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Mission, Vision & Values" },
        ]}
        title="Mission, Vision"
        highlight="& Values"
        description="These beliefs guide every program, every partnership, and every experience we create."
        image={PHOTOS.ghanaCertificates}
      />

      {/* Mission and vision, each over a photograph. */}
      <section className="section bg-background">
        <div className="container mx-auto grid grid-cols-1 gap-8 px-4 md:px-6 lg:grid-cols-2">
          {STATEMENTS.map((statement) => (
            <Reveal key={statement.label || statement.text} className="card flex h-full flex-col overflow-hidden">
              <div className="img-filler h-56 overflow-hidden md:h-64">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={statement.image}
                  alt=""
                  loading="lazy"
                  className="photo h-full w-full object-cover"
                />
              </div>
              <div className="flex-1 p-8 md:p-12">
                <h2 className="eyebrow mb-6">{statement.label}</h2>
                <p className="font-serif text-2xl font-bold leading-tight text-foreground md:text-3xl">
                  {statement.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Core beliefs */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="mb-12 max-w-2xl">
            <p className="eyebrow mb-5">{c.text("beliefs.eyebrow", "What Drives Us")}</p>
            <h2 className="display-2 text-foreground">{c.text("beliefs.heading", "Our Core Beliefs")}</h2>
            {beliefsIntro && (
              <p className="mt-5 text-lg leading-relaxed text-muted">{beliefsIntro}</p>
            )}
          </Reveal>

          <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((value) => (
              <StaggerItem key={value.title} className="flex">
                <PhotoCard image={value.image} icon={value.icon} title={value.title}>
                  <span className="text-base">{value.description}</span>
                </PhotoCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <PhotoSplitBand
        image={c.image("founders.photo", PHOTOS.foundersStanding)}
        imagePosition="center 20%"
        imageSide="right"
      >
        <p className="eyebrow eyebrow-on-dark mb-5">{c.text("founders.eyebrow", "The People Behind It")}</p>
        <h2 className="display-2 text-white">{c.text("founders.heading", "Meet the Visionaries")}</h2>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">
          {c.text(
            "founders.text",
            "Nancy Yamoah and Dr. Chauntel Altidor — two friends who believed in the power of community, representation, and service.",
          )}
        </p>
        {foundersButton && (
          <Link href={c.text("founders.buttonHref", "/about/founders")} className="btn btn-primary btn-lg group mt-9">
            {foundersButton} <ArrowRight className="btn-arrow h-5 w-5" />
          </Link>
        )}
      </PhotoSplitBand>
    </div>
  );
}
