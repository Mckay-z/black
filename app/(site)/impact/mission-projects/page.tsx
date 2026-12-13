import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Ear,
  Gift,
  HeartHandshake,
  MapPin,
  Repeat,
  Stethoscope,
} from "lucide-react";

import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import FillerImage from "@/components/ui/FillerImage";
import PhotoCard from "@/components/ui/PhotoCard";
import PhotoSplitBand from "@/components/ui/PhotoSplitBand";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { DONATE_URL } from "@/lib/donate";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";

export const metadata: Metadata = {
  title: "Global Partnerships & Service | Black in Rehab Foundation",
  description:
    "Black in Rehab connects rehabilitation professionals with opportunities to learn, share their expertise, and serve alongside local partners in Ghana.",
};

/**
 * Global Partnerships & Service (formerly Mission Projects).
 *
 * Every line of copy here is the client's, from the website-updates
 * document. That document replaced the old page outright: its four projects
 * (Accra, Saint Ann, Chicago, Nairobi), their outcome figures, the
 * "multi-year commitment" framing and the annual-report funding claim were
 * placeholders that never described real work, and they were removed rather
 * than reworded. Do not add figures, partner names or dates here that the
 * client has not supplied.
 *
 * The URL stays `/impact/mission-projects` so existing links keep working.
 */

const GHANA_URL = "/trips/ghana#sankofa-return";

type Initiative = {
  title: string;
  where: string;
  status: string;
  body: string[];
  image: string;
  logo?: { src: string; alt: string };
  action: { label: string; href: string; external?: boolean };
};

function ActionLink({
  action,
  className,
}: {
  action: { label: string; href: string; external?: boolean };
  className: string;
}) {
  const Icon = action.external ? ArrowUpRight : ArrowRight;
  return (
    <Link
      href={action.href}
      className={className}
      {...(action.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {action.label} <Icon className="h-4 w-4" aria-hidden="true" />
    </Link>
  );
}

export default async function GlobalPartnershipsPage() {
  const c = await getPageContent("/impact/mission-projects", "Global Partnerships & Service");

  const APPROACH = [
    {
      icon: Ear,
      title: c.text("approach.1.title", "Start With Our Partners"),
      image: c.image("approach.1.photo", PHOTOS.pressWagmcStage),
      desc: c.text(
        "approach.1.text",
        "We listen to local organizations to understand their goals, existing strengths, and areas where our support can be useful.",
      ),
    },
    {
      icon: Repeat,
      title: c.text("approach.2.title", "Learn While We Serve"),
      image: c.image("approach.2.photo", PHOTOS.impactPediatric),
      desc: c.text(
        "approach.2.text",
        "Clinical exchange goes both ways. Our therapists bring experience while learning from Ghanaian practitioners, staff, and communities.",
      ),
    },
    {
      icon: Stethoscope,
      title: c.text("approach.3.title", "Build Beyond the Visit"),
      image: c.image("approach.3.photo", PHOTOS.ghanaCertificates),
      desc: c.text(
        "approach.3.text",
        "We support practical training, tools, and systems that local teams can continue using after a session or visit ends.",
      ),
    },
  ].filter((item) => item.title);

  /** An action is external when its link leaves the site (as the shipped ones did). */
  const action = (label: string, href: string) => ({
    label,
    href,
    external: /^https?:\/\//.test(href),
  });

  const INITIATIVES: Initiative[] = [
    {
      title: c.text("initiatives.1.title", "Nature Sprouts Academy Partnership"),
      where: c.text("initiatives.1.where", "Accra, Ghana"),
      image: c.image("initiatives.1.photo", PHOTOS.impactChildren),
      status: c.text("initiatives.1.status", "Current Partnership"),
      body: [
        c.text(
          "initiatives.1.paragraph1",
          "Through our partnership with Nature Sprouts Academy, we support staff training and the development of practical clinical systems—from individualized planning and functional goals to documentation and progress review. The focus is helping staff strengthen their skills and support children’s participation in everyday life.",
        ),
      ].filter(Boolean),
      logo: { src: "/logos/nature-sprouts-academy.png", alt: "Nature Sprouts Academy" },
      action: action(
        c.text("initiatives.1.button", "Support Our Ghana Initiatives"),
        c.text("initiatives.1.buttonLink", "https://www.zeffy.com/en-US/donation-form/donate-to-change-lives-20883"),
      ),
    },
    {
      title: c.text("initiatives.2.title", "Sensory Room Development"),
      where: c.text("initiatives.2.where", "Nature Sprouts Academy"),
      image: c.image("initiatives.2.photo", PHOTOS.impactNeurodiversity),
      status: c.text("initiatives.2.status", "In Development"),
      body: [
        c.text(
          "initiatives.2.paragraph1",
          "We are supporting the planning and development of NSA’s sensory room, including recommendations for resources, organization, safety, and meaningful use. Sponsors and resource partners can help support this initiative as needs are identified and confirmed.",
        ),
      ].filter(Boolean),
      action: action(
        c.text("initiatives.2.button", "Support NSA’s Sensory Room"),
        c.text("initiatives.2.buttonLink", "https://www.amazon.com/hz/wishlist/ls/92BW299GGA5Z/ref=hz_ls_biz_ex"),
      ),
    },
    {
      title: c.text("initiatives.3.title", "SANKOFA Clinical & Cultural Experience"),
      where: c.text("initiatives.3.where", "Ghana"),
      image: c.image("initiatives.3.photo", PHOTOS.ghanaAirport),
      status: c.text("initiatives.3.status", "March 10–22, 2027"),
      body: [
        c.text(
          "initiatives.3.paragraph1",
          "Our upcoming experience brings Black OT, PT, and SLP professionals to Ghana for cultural exploration, clinical exchange, and service. Participants will share their expertise and learn alongside staff at Nature Sprouts Academy, connecting professional purpose with a deeper experience of Ghana.",
        ),
        c.text("initiatives.3.paragraph2", "Application and approval required."),
      ].filter(Boolean),
      action: action(
        c.text("initiatives.3.button", "Explore SANKOFA"),
        c.text("initiatives.3.buttonLink", "/trips/ghana#sankofa-return"),
      ),
    },
  ].filter((item) => item.title);

  const WAYS_TO_HELP = [
    {
      icon: HeartHandshake,
      title: c.text("help.1.title", "Become a Sponsor"),
      image: c.image("help.1.photo", PHOTOS.conferenceGroupBranded),
      desc: c.text(
        "help.1.text",
        "Help support the resources and coordination needed to bring these initiatives to life.",
      ),
      action: {
        label: c.text("help.1.button", "Become a Sponsor"),
        href: c.text("help.1.buttonLink", "/support/sponsors"),
      },
    },
    {
      icon: Stethoscope,
      title: c.text("help.2.title", "Share Your Expertise"),
      image: c.image("help.2.photo", PHOTOS.impactVolunteerChildren),
      desc: c.text(
        "help.2.text",
        "Express interest in contributing your rehabilitation skills to future training and service opportunities.",
      ),
      action: {
        label: c.text("help.2.button", "Express Interest in Serving"),
        href: c.text("help.2.buttonLink", "/contact"),
      },
    },
    {
      icon: Gift,
      title: c.text("help.3.title", "Give What’s Needed"),
      image: c.image("help.3.photo", PHOTOS.impactBackpacks),
      desc: c.text(
        "help.3.text",
        "Connect with us before donating supplies or equipment so your contribution aligns with confirmed partner needs.",
      ),
      action: {
        label: c.text("help.3.button", "Discuss a Resource Donation"),
        href: c.text("help.3.buttonLink", "/contact"),
      },
    },
  ].filter((item) => item.title);

  const exchangesParagraph1 = c.text(
    "exchanges.paragraph1",
    "Black in Rehab connects rehabilitation professionals with opportunities to learn, share their expertise, and serve alongside local partners.",
  );
  const exchangesParagraph2 = c.text(
    "exchanges.paragraph2",
    "Our current work in Ghana focuses on staff training, rehabilitation program development, and supporting resources that reflect our partners’ priorities.",
  );
  const exchangesButton = c.text("exchanges.button", "SUPPORT OUR GHANA INITIATIVES");
  const exchangesSecondaryButton = c.text("exchanges.secondaryButton", "EXPLORE THE GHANA EXPERIENCE");
  const partnerText = c.text(
    "partner.text",
    "Are you a Ghanaian organization seeking rehabilitation training or program development support? We welcome conversations about your needs, goals, and opportunities for collaboration.",
  );
  const partnerButton = c.text("partner.button", "CONNECT WITH OUR TEAM");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/impact/mission-projects"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "BIR CARES", href: "/impact" },
          { label: "Global Partnerships & Service" },
        ]}
        title="Global Partnerships"
        highlight="& Service"
        description="Black in Rehab connects rehabilitation professionals with opportunities to learn, share their expertise, and serve alongside local partners."
        image={PHOTOS.speakingTeamWagmc}
        cta={{ label: "SUPPORT OUR GHANA INITIATIVES", href: DONATE_URL }}
        secondaryCta={{ label: "Explore the Ghana Experience", href: GHANA_URL }}
      />

      {/* Clinical & Cultural Exchanges */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
            <div>
              <SectionHeading
                eyebrow={c.text("exchanges.eyebrow", "Global Partnerships & Service")}
                title={c.text("exchanges.heading", "Clinical & Cultural Exchanges")}
              />
              {exchangesParagraph1 && (
                <p className="mt-6 text-lg leading-relaxed text-muted">{exchangesParagraph1}</p>
              )}
              {exchangesParagraph2 && (
                <p className="mt-4 text-lg leading-relaxed text-muted">{exchangesParagraph2}</p>
              )}
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {exchangesButton && (
                  <Link
                    href={c.text(
                      "exchanges.buttonLink",
                      "https://www.zeffy.com/en-US/donation-form/donate-to-change-lives-20883",
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary group"
                  >
                    {exchangesButton}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
                {exchangesSecondaryButton && (
                  <Link
                    href={c.text("exchanges.secondaryButtonLink", "/trips/ghana#sankofa-return")}
                    className="btn btn-outline group"
                  >
                    {exchangesSecondaryButton}
                    <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                  </Link>
                )}
              </div>
            </div>
            <Reveal direction="left">
              <FillerImage
                src={c.image("exchanges.photo", PHOTOS.impactTherapy)}
                alt="A therapy session"
                wrapperClassName="aspect-4/5 sm:aspect-4/3 lg:aspect-4/5 rounded-t-[999px] rounded-b-[var(--radius-panel)] shadow-float ring-1 ring-primary/30 group"
                zoomOnHover
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* How We Approach the Work */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow={c.text("approach.eyebrow", "Our Approach")}
              title={c.text("approach.heading", "How We Approach the Work")}
              className="mb-12"
            />
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {APPROACH.map(({ icon, title, desc, image }) => (
              <StaggerItem key={title} className="flex">
                <PhotoCard image={image} icon={icon} title={title}>
                  {desc}
                </PhotoCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Our Current Ghana Initiatives */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow={c.text("initiatives.eyebrow", "In Ghana")}
              title={c.text("initiatives.heading", "Our Current Ghana Initiatives")}
              className="mb-12"
            />
          </Reveal>
          <div className="space-y-6">
            {INITIATIVES.map((initiative) => (
              <article
                key={initiative.title}
                className="card grid grid-cols-1 overflow-hidden md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
              >
                <div className="img-filler relative min-h-56">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={initiative.image}
                    alt=""
                    loading="lazy"
                    className="photo absolute inset-0 h-full w-full object-cover"
                  />
                  {initiative.logo && (
                    <div className="absolute bottom-4 left-4 rounded-xl bg-white p-3 shadow-soft">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={initiative.logo.src}
                        alt={initiative.logo.alt}
                        loading="lazy"
                        className="h-7 w-auto"
                      />
                    </div>
                  )}
                </div>
                <div className="p-8 md:p-10">
                  <div className="mb-4 flex flex-wrap items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary">
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" /> {initiative.where}
                    </span>
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-bold uppercase tracking-wider text-primary">
                      {initiative.status}
                    </span>
                  </div>
                  <h3 className="mb-4 font-serif text-2xl font-bold text-foreground">
                    {initiative.title}
                  </h3>
                  {initiative.body.map((paragraph) => (
                    <p key={paragraph} className="mb-4 leading-relaxed text-muted">
                      {paragraph}
                    </p>
                  ))}
                  {initiative.action.label && (
                    <ActionLink action={initiative.action} className="link-arrow mt-2" />
                  )}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Help Move the Work Forward */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal>
            <SectionHeading
              eyebrow={c.text("help.eyebrow", "BIR CARES")}
              title={c.text("help.heading", "Help Move the Work Forward")}
              description={c.text(
                "help.description",
                "Through BIR CARES, sponsors, volunteers, and community partners can support therapist participation, training initiatives, sensory room resources, and professional service.",
              )}
              className="mb-12"
            />
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {WAYS_TO_HELP.map(({ icon, title, desc, action, image }) => (
              <StaggerItem key={title} className="flex">
                <PhotoCard image={image} icon={icon} title={title} href={action.href} cta={action.label}>
                  {desc}
                </PhotoCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Partner With Black in Rehab */}
      <PhotoSplitBand
        image={c.image("partner.photo", PHOTOS.ghanaKente)}
        imageSide="right"
        imagePosition="center 30%"
      >
        <p className="eyebrow eyebrow-on-dark mb-5">{c.text("partner.eyebrow", "For Ghanaian Organizations")}</p>
        <h2 className="display-2 text-white">{c.text("partner.heading", "Partner With Black in Rehab")}</h2>
        {partnerText && <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">{partnerText}</p>}
        {partnerButton && (
          <Link href={c.text("partner.buttonLink", "/contact")} className="btn btn-primary btn-lg group mt-9">
            {partnerButton}
            <ArrowRight className="btn-arrow h-5 w-5" aria-hidden="true" />
          </Link>
        )}
      </PhotoSplitBand>
    </div>
  );
}
