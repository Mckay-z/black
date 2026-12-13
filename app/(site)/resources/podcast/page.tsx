import Link from "next/link";
import { ArrowRight, Clock, Headphones, Mic, PlayCircle, Rss } from "lucide-react";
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
  title: "Podcast | Black In Rehab Foundation",
});

export default async function PodcastPage() {
  const c = await getPageContent("/resources/podcast", "Podcast");

  const EPISODES = [
    {
      number: c.text("episodes.1.number", "Ep. 01"),
      title: c.text("episodes.1.title", "Why We Started Black in Rehab"),
      guest: c.text("episodes.1.guest", "Dr. Chauntel Altidor, OTD & Nancy Yamoah, OT"),
      duration: c.text("episodes.1.duration", "42 min"),
      date: c.text("episodes.1.date", "Coming soon"),
      summary: c.text(
        "episodes.1.summary",
        "The founders on the gap they kept running into, the first conference, and what they got wrong in year one.",
      ),
      image: c.image("episodes.1.photo", PHOTOS.conferenceSpeakerMic),
    },
    {
      number: c.text("episodes.2.number", "Ep. 02"),
      title: c.text("episodes.2.title", "Being the Only One in the Department"),
      guest: c.text("episodes.2.guest", "Guest — client to confirm"),
      duration: c.text("episodes.2.duration", "38 min"),
      date: c.text("episodes.2.date", "Coming soon"),
      summary: c.text(
        "episodes.2.summary",
        "What isolation costs clinically, and practical strategies from therapists who have navigated it for a decade.",
      ),
      image: c.image("episodes.2.photo", PHOTOS.conferencePanel),
    },
    {
      number: c.text("episodes.3.number", "Ep. 03"),
      title: c.text("episodes.3.title", "Negotiating Your First Offer"),
      guest: c.text("episodes.3.guest", "Guest — client to confirm"),
      duration: c.text("episodes.3.duration", "35 min"),
      date: c.text("episodes.3.date", "Coming soon"),
      summary: c.text(
        "episodes.3.summary",
        "Line by line through a real new-graduate offer: base, productivity expectations, CE budget, and what to push on.",
      ),
      image: c.image("episodes.3.photo", PHOTOS.conferenceRoomWide),
    },
    {
      number: c.text("episodes.4.number", "Ep. 04"),
      title: c.text("episodes.4.title", "Rehab Beyond Borders"),
      guest: c.text("episodes.4.guest", "Guest — client to confirm"),
      duration: c.text("episodes.4.duration", "45 min"),
      date: c.text("episodes.4.date", "Coming soon"),
      summary: c.text(
        "episodes.4.summary",
        "Honest talk about global service work — what helps, what harms, and how to tell the difference before you book.",
      ),
      image: c.image("episodes.4.photo", PHOTOS.ghanaFreedomArch),
    },
  ].filter((episode) => episode.title);

  const TOPICS = [
    c.text("topics.1", "Representation and the clinical workforce"),
    c.text("topics.2", "Career transitions and specialization"),
    c.text("topics.3", "Health equity in rehabilitation"),
    c.text("topics.4", "Practice ownership and entrepreneurship"),
    c.text("topics.5", "Student life and board exams"),
    c.text("topics.6", "Global health and service work"),
  ].filter(Boolean);

  const guestNote = c.rich(
    "guest.smallPrint",
    "Prefer to speak at an event instead? See our [speakers bureau](/speakers).",
    { linkClassName: "text-primary font-semibold hover:text-primary-hover transition-colors" },
  );
  const closingSecondary = c.text("closing.secondaryButton", "Read the Blog");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/resources/podcast"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "Podcast" },
        ]}
        title="The Black in Rehab"
        highlight="Podcast"
        description="Conversations with the clinicians, students, and leaders changing rehabilitation. Launching soon — join the list and you will hear the first episode the day it drops."
        image={PHOTOS.conferenceCelebration}
        cta={{ label: "GET LAUNCH ALERTS", href: "/contact" }}
      />

      {/* Launch notice */}
      <section className="py-16 bg-surface border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8 bg-background border border-primary/40 border-dashed rounded-3xl p-8 md:p-10">
            <div className="flex items-center gap-5">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                <Headphones className="w-6 h-6 text-primary" />
              </div>
              <div>
                <p className="text-primary text-xs font-bold uppercase tracking-widest mb-1">
                  {c.text("launch.eyebrow", "Launching Soon")}
                </p>
                <h2 className="text-xl font-bold text-foreground">
                  {c.text("launch.heading", "Season one is in production now")}
                </h2>
              </div>
            </div>
            <Link
              href={c.text("launch.buttonLink", "/contact")}
              className="btn btn-primary group shrink-0"
            >
              {c.text("launch.button", "NOTIFY ME")} <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Episodes */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("episodes.eyebrow", "Season One")}
            title={c.text("episodes.heading", "What Is Coming")}
            description={c.text(
              "episodes.text",
              "Episode artwork and audio are placeholders until the client supplies final assets.",
            )}
            className="mb-16"
          />
          <div className="space-y-6">
            {EPISODES.map((episode) => (
              <div
                key={episode.number}
                className="group grid grid-cols-1 md:grid-cols-4 card rounded-3xl overflow-hidden card-hover"
              >
                <FillerImage
                  src={episode.image}
                  alt={episode.title}
                  wrapperClassName="h-44 md:h-full md:min-h-44"
                  zoomOnHover
                  overlay="soft"
                />
                <div className="md:col-span-3 p-8 flex flex-col sm:flex-row sm:items-center gap-6 justify-between">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-3">
                      <span className="text-primary text-xs font-bold uppercase tracking-widest">
                        {episode.number}
                      </span>
                      <span className="text-muted text-xs flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5" /> {episode.duration}
                      </span>
                      <span className="text-muted text-xs">{episode.date}</span>
                    </div>
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-foreground mb-2">
                      {episode.title}
                    </h3>
                    <p className="text-primary text-sm font-medium mb-3">{episode.guest}</p>
                    <p className="text-muted text-sm leading-relaxed max-w-2xl">
                      {episode.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    disabled
                    aria-label={`${episode.title} — not yet available`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-muted border border-border rounded-full px-6 py-3 shrink-0 cursor-not-allowed"
                  >
                    <PlayCircle className="w-5 h-5" /> {c.text("episodes.button", "Coming soon")}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topics + guest pitch */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionHeading
                eyebrow={c.text("topics.eyebrow", "What We Cover")}
                title={c.text("topics.heading", "The Conversations Nobody Else Is Having")}
              />
              <div className="grid grid-cols-1 gap-3 mt-8">
                {TOPICS.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-center gap-3 card card-sunken rounded-xl p-4 card-hover"
                  >
                    <Mic className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-foreground text-sm font-medium">{topic}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="card card-sunken rounded-3xl p-10">
              <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                <Rss className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                {c.text("guest.heading", "Want to be a guest?")}
              </h3>
              <p className="text-muted leading-relaxed mb-8">
                {c.text(
                  "guest.text",
                  "We are booking season one now. If you are a rehabilitation professional with a story, a specialty, or a strong opinion worth arguing, send us a note. You do not need to be famous — you need to have something to say.",
                )}
              </p>
              <Link
                href={c.text("guest.buttonLink", "/contact")}
                className="btn btn-primary btn-lg group"
              >
                {c.text("guest.button", "PITCH AN EPISODE")} <ArrowRight className="w-5 h-5" />
              </Link>
              {guestNote && <p className="text-muted text-xs mt-6">{guestNote}</p>}
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title={c.text("closing.heading", "Be There for Episode One")}
        description={c.text(
          "closing.text",
          "Members get every episode a week early, plus the full interview transcripts.",
        )}
        cta={{
          label: c.text("closing.button", "JOIN THE MOVEMENT"),
          href: c.text("closing.buttonLink", "/get-involved"),
        }}
        secondaryCta={
          closingSecondary
            ? { label: closingSecondary, href: c.text("closing.secondaryButtonLink", "/resources/blog") }
            : undefined
        }
      />
    </div>
  );
}
