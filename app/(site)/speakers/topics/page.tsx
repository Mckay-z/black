import Link from "next/link";
import { ArrowRight, Clock, Mic, Users, Video } from "lucide-react";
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
  title: "Speaking Topics | Black In Rehab Foundation",
});


export default async function SpeakingTopicsPage() {
  const c = await getPageContent("/speakers/topics", "Speakers / Topics");

  const TOPIC_GROUPS = [
    {
      id: "theme-1",
      theme: c.text("themes.1.title", "Representation & Equity"),
      topics: [
        {
          title: c.text("themes.1.topics.1.title", "Representation and Diversity in Rehabilitation"),
          desc: c.text("themes.1.topics.1.text", "Why a workforce that does not reflect its patients produces worse outcomes, and what institutions can actually do about it."),
          formats: c.text("themes.1.topics.1.formats", "Keynote · Panel"),
          length: c.text("themes.1.topics.1.length", "45–60 min"),
        },
        {
          title: c.text("themes.1.topics.2.title", "Health Equity and Disparities in Underserved Communities"),
          desc: c.text("themes.1.topics.2.text", "Access, referral patterns, and the rehabilitation outcomes gap — with evidence rather than anecdote."),
          formats: c.text("themes.1.topics.2.formats", "Keynote · Workshop"),
          length: c.text("themes.1.topics.2.length", "60–90 min"),
        },
        {
          title: c.text("themes.1.topics.3.title", "Cultural Competency in Clinical Practice"),
          desc: c.text("themes.1.topics.3.text", "Moving past the compliance module into clinical decisions that account for the patient in front of you."),
          formats: c.text("themes.1.topics.3.formats", "Workshop"),
          length: c.text("themes.1.topics.3.length", "90 min–half day"),
        },
        {
          title: c.text("themes.1.topics.4.title", ""),
          desc: c.text("themes.1.topics.4.text", ""),
          formats: c.text("themes.1.topics.4.formats", ""),
          length: c.text("themes.1.topics.4.length", ""),
        },
      ].filter((topic) => topic.title),
    },
    {
      id: "theme-2",
      theme: c.text("themes.2.title", "Leadership & Career"),
      topics: [
        {
          title: c.text("themes.2.topics.1.title", "Leadership Development for Healthcare Professionals"),
          desc: c.text("themes.2.topics.1.text", "Building influence, leading committees, and stepping into roles you were not invited to apply for."),
          formats: c.text("themes.2.topics.1.formats", "Keynote · Workshop"),
          length: c.text("themes.2.topics.1.length", "45–90 min"),
        },
        {
          title: c.text("themes.2.topics.2.title", "Student Success and Career Development in Rehab"),
          desc: c.text("themes.2.topics.2.text", "For campus audiences: navigating the program, boards, first jobs, and the mentorship that changes trajectories."),
          formats: c.text("themes.2.topics.2.formats", "Lecture · Panel"),
          length: c.text("themes.2.topics.2.length", "45–60 min"),
        },
        {
          title: c.text("themes.2.topics.3.title", "Entrepreneurship in Physical and Occupational Therapy"),
          desc: c.text("themes.2.topics.3.text", "What practice ownership requires financially and clinically, from people who have done it."),
          formats: c.text("themes.2.topics.3.formats", "Panel · Workshop"),
          length: c.text("themes.2.topics.3.length", "60 min"),
        },
        {
          title: c.text("themes.2.topics.4.title", ""),
          desc: c.text("themes.2.topics.4.text", ""),
          formats: c.text("themes.2.topics.4.formats", ""),
          length: c.text("themes.2.topics.4.length", ""),
        },
      ].filter((topic) => topic.title),
    },
    {
      id: "theme-3",
      theme: c.text("themes.3.title", "Community & Global"),
      topics: [
        {
          title: c.text("themes.3.topics.1.title", "Global Health and International Service"),
          desc: c.text("themes.3.topics.1.text", "Doing service work abroad without doing harm — partnership models, ethics, and honest measurement."),
          formats: c.text("themes.3.topics.1.formats", "Keynote · Panel"),
          length: c.text("themes.3.topics.1.length", "45–60 min"),
        },
        {
          title: c.text("themes.3.topics.2.title", "Building Community Through Professional Organizations"),
          desc: c.text("themes.3.topics.2.text", "How Black in Rehab was built, what worked, and how to organize a professional community from nothing."),
          formats: c.text("themes.3.topics.2.formats", "Keynote · Fireside"),
          length: c.text("themes.3.topics.2.length", "45 min"),
        },
        {
          title: c.text("themes.3.topics.3.title", ""),
          desc: c.text("themes.3.topics.3.text", ""),
          formats: c.text("themes.3.topics.3.formats", ""),
          length: c.text("themes.3.topics.3.length", ""),
        },
      ].filter((topic) => topic.title),
    },
  ].filter((group) => group.topics.length > 0);

  const FORMATS = [
    {
      icon: <Mic className="w-6 h-6 text-primary" />,
      title: c.text("formats.1.title", "Keynote"),
      desc: c.text("formats.1.text", "A single voice, a full room, 45 to 60 minutes."),
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: c.text("formats.2.title", "Panel"),
      desc: c.text("formats.2.text", "Moderated discussion, with or without our own moderator."),
    },
    {
      icon: <Clock className="w-6 h-6 text-primary" />,
      title: c.text("formats.3.title", "Workshop"),
      desc: c.text("formats.3.text", "Interactive sessions from 90 minutes to a full day."),
    },
    {
      icon: <Video className="w-6 h-6 text-primary" />,
      title: c.text("formats.4.title", "Virtual"),
      desc: c.text("formats.4.text", "Every topic is available for remote delivery and podcasts."),
    },
  ].filter((format) => format.title);
  const themeEyebrow = c.text("themes.eyebrow", "Theme");
  const bookButton = c.text("custom.button", "BOOK A SPEAKER");
  const speakersButton = c.text("custom.secondaryButton", "Meet the Speakers");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/speakers/topics"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Speakers", href: "/speakers" },
          { label: "Speaking Topics" },
        ]}
        title="Speaking"
        highlight="Topics"
        description="Eight core topics across representation, leadership, and global health — each available as a keynote, panel, or workshop, in person or virtually."
        image={PHOTOS.conferenceSession}
        cta={{ label: "BOOK A SPEAKER", href: "/speakers/book" }}
      />

      {/* Formats */}
      <section className="py-16 bg-surface border-b border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FORMATS.map((format) => (
              <div
                key={format.title}
                className="card card-sunken p-6 flex items-center gap-4"
              >
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  {format.icon}
                </div>
                <div>
                  <h3 className="font-bold text-foreground text-sm mb-1">{format.title}</h3>
                  <p className="text-muted text-xs leading-relaxed">{format.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Topic groups */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="space-y-20">
            {TOPIC_GROUPS.map((group) => (
              <div key={group.id}>
                <SectionHeading eyebrow={themeEyebrow} title={group.theme} className="mb-10" />
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                  {group.topics.map((topic) => (
                    <div
                      key={topic.title}
                      className="card p-8 flex flex-col card-hover"
                    >
                      <Mic className="w-8 h-8 text-primary mb-6" />
                      <h3 className="text-lg font-bold text-foreground mb-4">{topic.title}</h3>
                      <p className="text-muted text-sm leading-relaxed flex-1 mb-6">
                        {topic.desc}
                      </p>
                      <div className="flex flex-wrap gap-2 pt-5 border-t border-border">
                        {topic.formats && (
                          <span className="text-xs font-semibold text-primary bg-primary/10 px-3 py-1.5 rounded-full">
                            {topic.formats}
                          </span>
                        )}
                        {topic.length && (
                          <span className="text-xs font-semibold text-muted border border-border px-3 py-1.5 rounded-full">
                            {topic.length}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Custom */}
      <section className="section bg-surface border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FillerImage
              src={c.image("custom.photo", PHOTOS.conferencePresentation)}
              alt="Workshop session"
              wrapperClassName="aspect-4/3 rounded-3xl group"
              zoomOnHover
            />
            <div>
              <SectionHeading
                eyebrow={c.text("custom.eyebrow", "Not on the List?")}
                title={c.text("custom.heading", "We Will Build the Talk Around Your Audience")}
                description={c.text(
                  "custom.text",
                  "Most engagements end up being a blend. Tell us who is in the room and what you want them to leave with, and we will shape the session to match.",
                )}
              />
              <div className="flex flex-col sm:flex-row gap-4 mt-10">
                {bookButton && (
                  <Link
                    href={c.text("custom.buttonHref", "/speakers/book")}
                    className="btn btn-primary btn-lg group"
                  >
                    {bookButton} <ArrowRight className="w-5 h-5" />
                  </Link>
                )}
                {speakersButton && (
                  <Link
                    href={c.text("custom.secondaryButtonHref", "/speakers")}
                    className="inline-flex items-center justify-center gap-2 border border-border hover:border-primary text-foreground font-semibold py-4 px-8 rounded-full transition-colors"
                  >
                    {speakersButton}
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title={c.text("closing.heading", "Bring This to Your Audience")}
        description={c.text(
          "closing.text",
          "Submit your event details and we will come back within 48 hours with availability and a proposed session.",
        )}
        cta={{
          label: c.text("closing.button", "SUBMIT A SPEAKER REQUEST"),
          href: c.text("closing.buttonHref", "/speakers/book"),
        }}
      />
    </div>
  );
}
