import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  Coffee,
  MapPin,
  MessagesSquare,
  Users,
  UserPlus,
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
  title: "Local Events | Black In Rehab Foundation",
});

// EDITABLE: every heading, paragraph, list item, button and photo below the
// banner is a row in dashboard → Page Text & Photos → Local Events (the
// c.text / c.rich / c.image calls); the banner is Page Banners → /trips/local-events.
export default async function LocalEventsPage() {
  const c = await getPageContent("/trips/local-events", "Local Events");

  const EVENT_TYPES = [
    {
      icon: <Coffee className="w-6 h-6 text-primary" />,
      title: c.text("types.1.title", "Coffee & Connection"),
      desc: c.text(
        "types.1.text",
        "Low-key morning meetups for clinicians in the same city. No agenda beyond good conversation.",
      ),
    },
    {
      icon: <MessagesSquare className="w-6 h-6 text-primary" />,
      title: c.text("types.2.title", "Clinical Roundtables"),
      desc: c.text(
        "types.2.text",
        "Case discussions and practice-sharing among therapists working in the same setting.",
      ),
    },
    {
      icon: <UserPlus className="w-6 h-6 text-primary" />,
      title: c.text("types.3.title", "Student Mixers"),
      desc: c.text(
        "types.3.text",
        "Local programs and working clinicians in one room, so students meet mentors early.",
      ),
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: c.text("types.4.title", "Service Days"),
      desc: c.text(
        "types.4.text",
        "Half-day community screenings and health fairs organised by local ambassadors.",
      ),
    },
  ].filter((type) => type.title);

  const UPCOMING = [
    {
      city: c.text("upcoming.1.city", "Houston, TX"),
      event: c.text("upcoming.1.event", "Ambassador Meetup"),
      date: c.text("upcoming.1.date", "July 26, 2025"),
      image: c.image("upcoming.1.photo", PHOTOS.conferenceTableTalk),
    },
    {
      city: c.text("upcoming.2.city", "Atlanta, GA"),
      event: c.text("upcoming.2.event", "Clinical Roundtable"),
      date: c.text("upcoming.2.date", "August 9, 2025"),
      image: c.image("upcoming.2.photo", PHOTOS.conferencePanel),
    },
    {
      city: c.text("upcoming.3.city", "Chicago, IL"),
      event: c.text("upcoming.3.event", "Student Mixer"),
      date: c.text("upcoming.3.date", "August 23, 2025"),
      image: c.image("upcoming.3.photo", PHOTOS.studentsLectureHall),
    },
    {
      city: c.text("upcoming.4.city", "New York, NY"),
      event: c.text("upcoming.4.event", "Coffee & Connection"),
      date: c.text("upcoming.4.date", "September 6, 2025"),
      image: c.image("upcoming.4.photo", PHOTOS.conferenceNetworking),
    },
    {
      city: c.text("upcoming.5.city", "Los Angeles, CA"),
      event: c.text("upcoming.5.event", "Community Service Day"),
      date: c.text("upcoming.5.date", "September 13, 2025"),
      image: c.image("upcoming.5.photo", PHOTOS.impactVolunteerChildren),
    },
    {
      city: c.text("upcoming.6.city", "Washington, DC"),
      event: c.text("upcoming.6.event", "Clinical Roundtable"),
      date: c.text("upcoming.6.date", "September 27, 2025"),
      image: c.image("upcoming.6.photo", PHOTOS.conferencePresentation),
    },
  ].filter((item) => item.city);

  const HOST_STEPS = [
    {
      step: c.text("host.1.number", "01"),
      title: c.text("host.1.title", "Tell us your city"),
      desc: c.text(
        "host.1.text",
        "Send a short note about where you are and the kind of gathering you have in mind.",
      ),
    },
    {
      step: c.text("host.2.number", "02"),
      title: c.text("host.2.title", "We help you plan"),
      desc: c.text(
        "host.2.text",
        "You get a host guide, a budget contribution, and help finding a venue.",
      ),
    },
    {
      step: c.text("host.3.number", "03"),
      title: c.text("host.3.title", "We spread the word"),
      desc: c.text(
        "host.3.text",
        "Your event goes on our calendar and out to every member in your metro area.",
      ),
    },
  ].filter((item) => item.title);

  const upcomingNote = c.rich(
    "upcoming.note",
    "Not seeing your city? [Tell us where you are](/contact) and we will work on it.",
    { linkClassName: "text-primary font-semibold hover:text-primary-hover transition-colors" },
  );
  const hostText = c.text(
    "host.paragraph",
    "Most of our city gatherings started because one member decided to invite five people to dinner. If you are willing to host, we will back you with a guide, a budget, and our whole mailing list.",
  );
  const ambassadorLabel = c.text("host.linkLabel", "Learn about becoming an ambassador");
  const secondaryLabel = c.text("closing.secondaryButton", "See All Events");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/trips/local-events"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Upcoming Events & Trips", href: "/trips" },
          { label: "Local Events" },
        ]}
        title="Local"
        highlight="Events"
        description="The movement lives in cities. Meetups, roundtables, student mixers, and service days hosted by members and ambassadors across the country."
        image={PHOTOS.retreatGroupOutdoors}
        cta={{ label: "HOST AN EVENT", href: "/contact" }}
      />

      {/* Types */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("types.eyebrow", "What We Run")}
            title={c.text("types.heading", "Four Kinds of Gathering")}
            description={c.text(
              "types.description",
              "Local events are deliberately small and easy to say yes to. Most take under three hours.",
            )}
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {EVENT_TYPES.map((type) => (
              <div
                key={type.title}
                className="card p-8 card-hover"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  {type.icon}
                </div>
                <h3 className="font-bold text-foreground mb-3">{type.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{type.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Upcoming */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("upcoming.eyebrow", "On the Calendar")}
            title={c.text("upcoming.heading", "Coming to a City Near You")}
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {UPCOMING.map((item) => (
              <div
                key={`${item.city}-${item.date}`}
                className="group card card-sunken overflow-hidden card-hover"
              >
                <FillerImage
                  src={item.image}
                  alt={`${item.event} in ${item.city}`}
                  wrapperClassName="h-40"
                  zoomOnHover
                  overlay="soft"
                />
                <div className="p-7">
                  <p className="text-primary text-xs font-bold uppercase tracking-widest mb-3">
                    {item.event}
                  </p>
                  <h3 className="text-xl font-bold text-foreground mb-4 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-primary shrink-0" />
                    {item.city}
                  </h3>
                  <p className="text-muted text-sm flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-primary shrink-0" />
                    {item.date}
                  </p>
                </div>
              </div>
            ))}
          </div>
          {upcomingNote && <p className="text-muted text-sm mt-10">{upcomingNote}</p>}
        </div>
      </section>

      {/* Host */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                eyebrow={c.text("host.eyebrow", "Host One Yourself")}
                title={c.text("host.heading", "You Do Not Need Permission to Start Something")}
              />
              {hostText && (
                <p className="text-muted text-lg leading-relaxed mb-10">{hostText}</p>
              )}
              <div className="space-y-6">
                {HOST_STEPS.map((item) => (
                  <div key={`${item.step} ${item.title}`} className="flex gap-5">
                    <span className="text-2xl font-serif font-bold text-primary shrink-0">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-bold text-foreground mb-1">{item.title}</h3>
                      <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              {ambassadorLabel && (
                <Link
                  href={c.text("host.link", "/about/ambassadors")}
                  className="link-arrow mt-10"
                >
                  {ambassadorLabel} <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
            <FillerImage
              src={c.image("host.photo", PHOTOS.conferenceHug)}
              alt="Members gathered at a local event"
              wrapperClassName="aspect-4/3 rounded-3xl group"
              zoomOnHover
            />
          </div>
        </div>
      </section>

      <CTABand
        title={c.text("closing.heading", "Bring Us to Your City")}
        description={c.text(
          "closing.text",
          "Whether you want to host, help, or just show up, we would like to hear from you.",
        )}
        cta={{
          label: c.text("closing.button", "GET IN TOUCH"),
          href: c.text("closing.buttonLink", "/contact"),
        }}
        secondaryCta={
          secondaryLabel
            ? {
                label: secondaryLabel,
                href: c.text("closing.secondaryButtonLink", "/trips/upcoming-events"),
              }
            : undefined
        }
      />
    </div>
  );
}
