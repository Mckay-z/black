import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle,
  Compass,
  MapPin,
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

/*
  Unlisted: this trip is not in the client's "Events updates" calendar, so
  it is no longer in `lib/trips.ts` or the menus. The page is kept and still
  resolves — see `UNLISTED` in `lib/navigation.ts` for the reason — but it
  should not be a search result, because nobody has confirmed the trip.

  EDITABLE: every heading, paragraph, list item, button and photo below the
  banner is a row in dashboard → Page Text & Photos → Leadership Retreats (the
  c.text / c.image calls); the banner is Page Banners → /trips/leadership-retreats.
*/
export const metadata = unlistedMetadata({
  title: "Leadership Retreat | Black In Rehab Foundation",
});

export default async function LeadershipRetreatsPage() {
  const c = await getPageContent("/trips/leadership-retreats", "Leadership Retreats");

  const TRACKS = [
    {
      icon: <Target className="w-6 h-6 text-primary" />,
      title: c.text("tracks.1.title", "Clarity"),
      desc: c.text(
        "tracks.1.text",
        "Define the leader you are becoming, the work you will say no to, and the impact you are aiming at.",
      ),
    },
    {
      icon: <TrendingUp className="w-6 h-6 text-primary" />,
      title: c.text("tracks.2.title", "Advancement"),
      desc: c.text(
        "tracks.2.text",
        "Negotiation, promotion cases, and building the record that gets you into the room.",
      ),
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: c.text("tracks.3.title", "Influence"),
      desc: c.text(
        "tracks.3.text",
        "Leading teams and committees where you may be the only Black clinician at the table.",
      ),
    },
    {
      icon: <Compass className="w-6 h-6 text-primary" />,
      title: c.text("tracks.4.title", "Legacy"),
      desc: c.text(
        "tracks.4.text",
        "Mentorship, sponsorship, and opening the doors you had to push through yourself.",
      ),
    },
  ].filter((track) => track.title);

  const WHO_ITS_FOR = [
    c.text("fit.1", "Clinicians five or more years into practice"),
    c.text("fit.2", "Department leads, supervisors, and clinical educators"),
    c.text("fit.3", "Practice owners and rehabilitation entrepreneurs"),
    c.text("fit.4", "Faculty and program directors"),
    c.text("fit.5", "Anyone preparing for a first leadership role"),
  ].filter(Boolean);

  const AGENDA = [
    {
      time: c.text("agenda.1.day", "Day One"),
      title: c.text("agenda.1.title", "Where You Actually Are"),
      desc: c.text(
        "agenda.1.text",
        "Leadership assessment, peer interviews, and an honest audit of your current position.",
      ),
    },
    {
      time: c.text("agenda.2.day", "Day Two"),
      title: c.text("agenda.2.title", "Building the Case"),
      desc: c.text(
        "agenda.2.text",
        "Executive presence, negotiation labs, and constructing a promotion or funding case.",
      ),
    },
    {
      time: c.text("agenda.3.day", "Day Three"),
      title: c.text("agenda.3.title", "Leading Others"),
      desc: c.text(
        "agenda.3.text",
        "Difficult conversations, team design, and navigating institutions that were not built for you.",
      ),
    },
    {
      time: c.text("agenda.4.day", "Day Four"),
      title: c.text("agenda.4.title", "The Next Twelve Months"),
      desc: c.text(
        "agenda.4.text",
        "A written plan, an accountability pod, and quarterly follow-up sessions.",
      ),
    },
    {
      // Spare slot: empty until the editor fills it in, so it does not show.
      time: c.text("agenda.5.day", ""),
      title: c.text("agenda.5.title", ""),
      desc: c.text("agenda.5.text", ""),
    },
  ].filter((item) => item.title);

  const intro1 = c.text(
    "intro.paragraph1",
    "Black rehabilitation professionals are well represented in clinical roles and thinly represented in the roles that set budgets, hiring, and policy. That gap is not a talent problem. It is an access and preparation problem.",
  );
  const intro2 = c.text(
    "intro.paragraph2",
    "This retreat is built to close it: four days of concentrated coaching, peer pressure-testing, and practical tools, followed by a year of structured accountability with your cohort.",
  );
  const wellnessLabel = c.text("intro.linkLabel", "Looking for our wellness retreats?");
  const fitNote = c.text(
    "fit.note",
    "Applications are reviewed on a rolling basis. Cohorts are intentionally small, so we look for readiness rather than seniority.",
  );
  const secondaryLabel = c.text("closing.secondaryButton", "All Trips");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/trips/leadership-retreats"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Upcoming Events & Trips", href: "/trips" },
          { label: "Leadership Retreats" },
        ]}
        title="Leadership"
        highlight="Retreats"
        description="A four-day intensive for rehabilitation professionals ready to lead. Small cohorts, direct coaching, and a plan you leave with in writing."
        image={PHOTOS.retreatGroupFormal}
        meta={
          <>
            {c.text("hero.dates", "October 9–12, 2025") && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" /> {c.text("hero.dates", "October 9–12, 2025")}
              </div>
            )}
            {c.text("hero.location", "Atlanta, Georgia") && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" /> {c.text("hero.location", "Atlanta, Georgia")}
              </div>
            )}
            {c.text("hero.participants", "20 participants") && (
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" /> {c.text("hero.participants", "20 participants")}
              </div>
            )}
          </>
        }
        cta={{ label: "APPLY FOR A SEAT", href: "/contact" }}
        size="tall"
      />

      {/* Intro */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FillerImage
              src={c.image("intro.photo", PHOTOS.conferencePresentation)}
              alt="Leadership session in progress"
              wrapperClassName="aspect-4/3 rounded-3xl group"
              zoomOnHover
            />
            <div>
              <SectionHeading
                eyebrow={c.text("intro.eyebrow", "Why This Retreat")}
                title={c.text(
                  "intro.heading",
                  "Wellness Retreats Restore You. This One Positions You.",
                )}
              />
              {intro1 && (
                <p className="text-muted text-lg leading-relaxed mb-6">{intro1}</p>
              )}
              {intro2 && <p className="text-muted text-lg leading-relaxed">{intro2}</p>}
              {wellnessLabel && (
                <Link
                  href={c.text("intro.link", "/trips/retreats")}
                  className="link-arrow mt-8"
                >
                  {wellnessLabel} <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Tracks */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("tracks.eyebrow", "The Curriculum")}
            title={c.text("tracks.heading", "Four Tracks, One Cohort")}
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {TRACKS.map((track) => (
              <div
                key={track.title}
                className="card card-sunken p-8 card-hover"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  {track.icon}
                </div>
                <h3 className="font-bold text-foreground mb-3">{track.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{track.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Agenda + who it is for */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <SectionHeading
                eyebrow={c.text("agenda.eyebrow", "Agenda")}
                title={c.text("agenda.heading", "How the Four Days Run")}
                className="mb-10"
              />
              <div className="space-y-4">
                {AGENDA.map((item) => (
                  <div
                    key={`${item.time} ${item.title}`}
                    className="card p-6 flex flex-col sm:flex-row gap-4 sm:items-center card-hover"
                  >
                    <p className="text-primary text-xs font-bold uppercase tracking-widest sm:w-28 shrink-0">
                      {item.time}
                    </p>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                      <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow={c.text("fit.eyebrow", "Fit")}
                title={c.text("fit.heading", "Who It Is For")}
                className="mb-10"
              />
              <div className="card p-8 space-y-4">
                {WHO_ITS_FOR.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-foreground text-sm">{item}</p>
                  </div>
                ))}
                {fitNote && (
                  <p className="text-muted text-xs leading-relaxed pt-4 border-t border-border">
                    {fitNote}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title={c.text("closing.heading", "Twenty Seats. One Cohort a Year.")}
        description={c.text(
          "closing.text",
          "Tell us where you are and where you are trying to go. We will let you know within two weeks whether this cohort is the right fit.",
        )}
        cta={{
          label: c.text("closing.button", "APPLY FOR A SEAT"),
          href: c.text("closing.buttonLink", "/contact"),
        }}
        secondaryCta={
          secondaryLabel
            ? { label: secondaryLabel, href: c.text("closing.secondaryButtonLink", "/trips") }
            : undefined
        }
      />
    </div>
  );
}
