import type { Metadata } from "next";

import TripDetail, { type TripDetailData } from "@/components/trips/TripDetail";
import { PHOTOS } from "@/lib/images";
import { getEvent, getHero } from "@/lib/cms";
import { getPageContent, type PageContent } from "@/lib/page-content";
import { eventBookingUrl, eventDescription, eventImage, formatEventDate } from "@/lib/events";
import type { Event } from "@/payload-types";

const SLUG = "6th-annual-conference-and-retreat-2027";

/** Past events fall off, and edits made outside the dashboard appear, within the hour. */
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const event = await getEvent(SLUG);
  const dates = formatEventDate(event);
  const booking = eventBookingUrl(event);
  return {
    title: `${event.title} | Black In Rehab Foundation`,
    description: `The ${event.title} in ${event.location} over Juneteenth weekend, ${dates}.${booking ? "" : " Booking coming soon."}`,
  };
}

/**
 * The 6th Annual Conference & Retreat, on the shared trip-detail layout.
 *
 * Copy follows the client's "Website Updates" revision document (section 5):
 * the event is named the 6th Annual Conference & Retreat, the daily overview
 * is their three days verbatim, and "What Makes It Worth the Trip" is their
 * four items verbatim. The earlier claims — 1,000+ attendees, CEU credits and
 * annual awards — were removed at their request: CEUs are being explored but
 * are not official, and there are no annual awards.
 *
 * BOOKING is not open. Every action that used to say "Register Now" now points
 * at something real (a sponsorship inquiry, the events calendar) and the page
 * says plainly that booking is coming soon. When the client supplies a booking
 * link, put it in `hero.cta` and `closing.cta` and drop the "Booking Coming
 * Soon" wording from `info` and `closing`.
 *
 * SPONSORSHIP has an inquiry action and nothing else. The tiers on
 * `/support/sponsors` are organisation-wide, not this event's, so the page
 * links to the contact form rather than to them — no tiers, prices or
 * benefits are stated here until the client provides them.
 *
 * There is still no `pricing` block: nobody has given us the figures.
 *
 * EDITABLE: every heading, paragraph, button and photo below is a row in
 * dashboard → Page Text & Photos → Conference (the c.text / c.image calls);
 * the banner is Page Banners → /trips/conference. The `days.4` slot ships
 * empty so the client can add a fourth day without a code change.
 *
 * TITLE, DATES, LOCATION, PHOTO and BOOKING LINK come from the event in the
 * dashboard (Content → Events), so renaming or re-dating it there changes this
 * page too. The wording around them — the intro, the three days, the four
 * highlights — is written here. With a registration URL set and registration
 * left open, the "Booking Coming Soon" wording becomes a Register button.
 *
 * DATES: "June 17–20, 2027" is from the client's calendar (year ours — see
 * `lib/trips.ts`). The overview is three days inside a four-day window; worth
 * confirming whether the window or the overview is the one to adjust.
 */
function buildConference(event: Event, c: PageContent): TripDetailData {
  const title = event.title;
  const dates = formatEventDate(event);
  const place = event.location;
  const vars = { title, place, dates };
  const bookingUrl = eventBookingUrl(event);
  const REGISTER = bookingUrl
    ? { label: c.text("buttons.register", "REGISTER NOW"), href: bookingUrl }
    : null;
  const SPONSOR_INQUIRY = {
    label: c.text("buttons.sponsor", "SPONSORSHIP INQUIRY"),
    href: c.text("buttons.sponsorLink", "/contact"),
  };
  const UPCOMING = {
    label: c.text("buttons.upcoming", "SEE UPCOMING EVENTS"),
    href: c.text("buttons.upcomingLink", "/trips/upcoming-events"),
  };

  return {
  hero: {
    title,
    dates,
    tagline: c.text("hero.tagline", "Juneteenth Weekend in New Orleans"),
    detail: bookingUrl
      ? c.text("hero.detailOpen", "Registration open")
      : c.text("hero.detailSoon", "Booking coming soon"),
    image: eventImage(event),
    cta: REGISTER ?? SPONSOR_INQUIRY,
  },

  intro: {
    heading: c.text("intro.heading", "Our Flagship"),
    accent: c.text("intro.accent", "Gathering"),
    paragraphs: [
      c.text(
        "intro.paragraph1",
        "The {title} brings Black rehabilitation professionals and students together in {place} over Juneteenth weekend.",
        vars,
      ),
      c.text(
        "intro.paragraph2",
        "Days of connection, learning, culture, and rest — time with people who understand the work you do and the experiences you bring to it.",
      ),
    ],
    description: eventDescription(event),
    closing: c.text("intro.closing", "Join us in New Orleans for an unforgettable experience."),
    image: c.image("intro.photo", PHOTOS.conferencePodium),
    imageAlt: "A speaker at the podium at a Black in Rehab conference",
  },

  itinerary: {
    // Stand-in group photo until the client's Dropbox selection arrives.
    image: c.image("days.photo", PHOTOS.conferenceCelebration),
    heading: c.text("days.heading", "The Days"),
    accent: c.text("days.accent", "Ahead"),
    description: c.text(
      "days.description",
      "Three days that move from meeting each other, to learning together, to resting and celebrating together.",
    ),
    cardTitle: c.text("days.cardTitle", "Daily Overview"),
    cardSubtitle: place,
    days: [
      {
        day: c.text("days.1.day", "Day 1"),
        title: c.text("days.1.title", "Welcome"),
        note: c.text("days.1.note", "Welcome reception, registration, meet & greet, and night out"),
        icon: "users",
      },
      {
        day: c.text("days.2.day", "Day 2"),
        title: c.text("days.2.title", "Conference"),
        note: c.text("days.2.note", "") || undefined,
        icon: "compass",
      },
      {
        day: c.text("days.3.day", "Day 3"),
        title: c.text("days.3.title", "Wellness & Farewell"),
        note: c.text("days.3.note", "Wellness Day Workshop and farewell dinner celebration"),
        icon: "heart",
      },
      {
        day: c.text("days.4.day", "Day 4"),
        // Spare slot: empty until the editor fills it in, so it does not show.
        title: c.text("days.4.title", ""),
        note: c.text("days.4.note", "") || undefined,
        icon: "calendar",
      },
    ],
    cta: UPCOMING,
  },

  highlights: {
    heading: c.text("highlights.heading", "What Makes It"),
    accent: c.text("highlights.accent", "Worth the Trip"),
    items: [
      {
        title: c.text("highlights.1.title", "Community That Gets You"),
        description: c.text(
          "highlights.1.text",
          "Meet Black rehabilitation professionals and students who understand your experiences. Build connections that go beyond exchanging social handles.",
        ),
        icon: "users",
        image: c.image("highlights.1.photo", PHOTOS.conferenceTableTalk),
      },
      {
        title: c.text("highlights.2.title", "Connection Across Professions"),
        description: c.text(
          "highlights.2.text",
          "Bring OT, PT, and SLP perspectives into the same space. Share ideas, learn from each other, and expand your professional circle.",
        ),
        icon: "compass",
        image: c.image("highlights.2.photo", PHOTOS.conferencePanel),
      },
      {
        title: c.text("highlights.3.title", "Culture & Shared Experiences"),
        description: c.text(
          "highlights.3.text",
          "Explore together, celebrate our culture, and make memories with people who share your passion for rehabilitation and community.",
        ),
        icon: "globe",
        image: c.image("highlights.3.photo", PHOTOS.retreatGroupColorful),
      },
      {
        title: c.text("highlights.4.title", "Time to Enjoy Yourself"),
        description: c.text(
          "highlights.4.text",
          "Make room for rest, laughter, and life beyond your professional role. You spend so much time showing up for others—this is time for you.",
        ),
        icon: "heart",
        image: c.image("highlights.4.photo", PHOTOS.retreatBeachYogaGroup),
      },
    ],
  },

  // Past conferences and retreats — what the weekend looks like.
  gallery: [
    c.image("gallery.1", PHOTOS.conferenceSession),
    c.image("gallery.2", PHOTOS.conferenceNetworking),
    c.image("gallery.3", PHOTOS.conferenceSpeakerMic),
    c.image("gallery.4", PHOTOS.conferenceGroupBranded),
    c.image("gallery.5", PHOTOS.conferenceGala),
    c.image("gallery.6", PHOTOS.retreatDinner),
    c.image("gallery.7", PHOTOS.conferencePresentation),
  ],

  info: {
    heading: c.text("info.heading", "Sponsor &"),
    accent: c.text("info.accent", "Book"),
    blocks: [
      {
        title: c.text("info.sponsor.title", "Sponsorship Opportunities"),
        tone: "primary",
        body: [
          c.text(
            "info.sponsor.paragraph1",
            "Interested in sponsoring the {title}? We would love to talk with your organization about being part of it.",
            vars,
          ),
          c.text(
            "info.sponsor.paragraph2",
            "Send us a sponsorship inquiry — choose “Partnership / Sponsorship” as the subject — and our team will follow up with the details.",
          ),
        ],
      },
      bookingUrl
        ? {
            title: c.text("info.open.title", "Register Now"),
            tone: "dark" as const,
            body: [
              c.text("info.open.paragraph1", "Registration for the {title} is open.", vars),
              c.text("info.open.paragraph2", "Use the Register Now button to book your place."),
            ],
          }
        : {
            title: c.text("info.soon.title", "Booking Coming Soon"),
            tone: "dark" as const,
            body: [
              c.text("info.soon.paragraph1", "Booking for the {title} is not open yet.", vars),
              c.text(
                "info.soon.paragraph2",
                "Booking details will be shared here as soon as they are available. In the meantime, keep an eye on our upcoming events.",
              ),
            ],
          },
    ],
  },

  closing: {
    title: bookingUrl
      ? c.text("closing.titleOpen", "Registration Open")
      : c.text("closing.titleSoon", "Booking Coming Soon"),
    description: bookingUrl
      ? c.text(
          "closing.textOpen",
          "Registration for the {title} is open. Interested in sponsoring? Send us an inquiry today.",
          vars,
        )
      : c.text(
          "closing.textSoon",
          "Booking for the {title} will open soon. Interested in sponsoring? Send us an inquiry today.",
          vars,
        ),
    cta: REGISTER ?? SPONSOR_INQUIRY,
    secondaryCta: bookingUrl
      ? SPONSOR_INQUIRY
      : {
          label: c.text("closing.upcoming", "See Upcoming Events"),
          href: c.text("buttons.upcomingLink", "/trips/upcoming-events"),
        },
    image: c.image("closing.photo", PHOTOS.retreatGroupBlazers),
    eyebrow: `${dates} · ${place}`,
  },
  };
}

export default async function ConferencePage() {
  const [event, c, banner] = await Promise.all([
    getEvent(SLUG),
    getPageContent("/trips/conference", "Conference"),
    getHero("/trips/conference"),
  ]);
  return <TripDetail trip={buildConference(event, c)} banner={banner} />;
}
