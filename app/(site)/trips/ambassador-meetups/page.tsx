import type { Metadata } from "next";

import TripDetail, { type TripDetailData } from "@/components/trips/TripDetail";
import { getAmbassadors, type Ambassador } from "@/components/about/ambassador-roster";
import { PHOTOS } from "@/lib/images";

import { getEvent, getHero } from "@/lib/cms";
import { getPageContent, type PageContent } from "@/lib/page-content";
import type { Event } from "@/payload-types";
import { eventDescription } from "@/lib/events";

const SLUG = "ambassador-meetups";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const event = await getEvent(SLUG);
  return {
    title: `${event.title} | Black In Rehab Foundation`,
    description:
      "Our ambassadors bring Black in Rehab into their local communities through meetups, wellness experiences, school outreach, donation drives, and community service.",
  };
}

/**
 * Ambassador Meetups, on the shared trip-detail layout.
 *
 * Moved onto `components/trips/TripDetail.tsx` alongside Sankofa Return and
 * the annual retreat, so the three pages a visitor is most likely to open in
 * sequence read as one publication.
 *
 * The intro is the client's copy from the website-updates document, verbatim.
 * The same document removed the old "Two Hours, Twenty People" framing, the
 * "What Actually Happens" list, the hosting stipend (not something we offer)
 * and the "Find Your People" closing band — so there is no `includes` and no
 * `closing` here.
 *
 * Where We Gather is built from the ambassador roster in
 * `getAmbassadors()` — the same editable list the ambassadors page renders
 * (Page Text & Photos → About / Ambassadors) — so a
 * city appears here exactly when it has an ambassador and the two pages
 * cannot drift apart. Two ambassadors in one city share a card.
 *
 * EDITABLE: the headings, paragraphs, panel, button and photos are rows in
 * dashboard → Page Text & Photos → Ambassador Meetups; the banner is Page
 * Banners → /trips/ambassador-meetups. The city cards stay generated from the
 * roster (edit it on the About / Ambassadors record), apart from the
 * "Ambassador:" / "Ambassadors:" prefix.
 */
const citiesOf = (roster: Ambassador[]) => Array.from(
  roster.reduce((byCity, ambassador) => {
    const names = byCity.get(ambassador.city) ?? [];
    names.push(ambassador.name);
    return byCity.set(ambassador.city, names);
  }, new Map<string, string[]>()),
);

/** The page's name comes from the event in the dashboard (Content → Events); the rest is written here. */
function buildMeetups(event: Event, c: PageContent, roster: Ambassador[]): TripDetailData {
  return {
  hero: {
    title: event.title,
    dates: c.text("hero.dates", "Year-round"),
    tagline: c.text("hero.tagline", "Connect, Prioritize Wellness & Give Back"),
    detail: c.text("hero.detail", "Cities across the U.S. and Ghana") || undefined,
    image: PHOTOS.retreatDinner,
    cta: {
      label: c.text("hero.button", "MEET OUR AMBASSADORS"),
      href: c.text("hero.buttonLink", "/about/ambassadors"),
    },
  },

  intro: {
    heading: c.text("intro.heading", "Black in Rehab,"),
    accent: c.text("intro.accent", "Close to Home"),
    paragraphs: [
      c.text(
        "intro.paragraph1",
        "Our ambassadors bring Black in Rehab into their local communities—creating opportunities for rehabilitation professionals, students, and allies to connect, prioritize wellness, and give back.",
      ),
      c.text(
        "intro.paragraph2",
        "Through local meetups, wellness experiences, school outreach, donation drives, and community service, our city chapters help build relationships and respond to needs close to home.",
      ),
      c.text(
        "intro.paragraph3",
        "Whether you’re meeting fellow therapists, introducing students to rehabilitation careers, or supporting a local drive, there’s a place for you to get involved. Activities vary by city and reflect the interests and needs of each community.",
      ),
    ],
    description: eventDescription(event),
    image: c.image("intro.photo", PHOTOS.conferenceTableTalk),
    imageAlt: "Black in Rehab members in conversation around a table",
  },

  highlights: {
    heading: c.text("cities.heading", "Where We"),
    accent: c.text("cities.accent", "Gather"),
    items: citiesOf(roster).map(([city, names]) => ({
      title: city,
      description:
        names.length > 1
          ? c.text("cities.ambassadorsLabel", "Ambassadors: {names}", { names: names.join(" & ") })
          : c.text("cities.ambassadorLabel", "Ambassador: {names}", { names: names.join(" & ") }),
      icon: city.endsWith("Ghana") ? "globe" : "pin",
    })),
    panel: {
      image: c.image("recruiting.photo", PHOTOS.conferenceNetworking),
      heading: c.text("recruiting.heading", "We Are Recruiting"),
      accent: c.text("recruiting.accent", "Ambassadors"),
      description: c.text(
        "recruiting.description",
        "Ambassadors are the reason this organization exists in more than one place. They host the meetups, welcome new members, and represent Black in Rehab in their local professional community. It is a volunteer role with real support behind it.",
      ),
      perks: [
        c.text("recruiting.perks.1", "National network"),
        c.text("recruiting.perks.2", "Access to leadership"),
        // Spare slot: empty until the editor fills it in, so it does not show.
        c.text("recruiting.perks.3", ""),
      ],
    },
  },

  // Community moments — meetups, service and time together.
  gallery: [
    c.image("gallery.1", PHOTOS.conferenceGroupBranded),
    c.image("gallery.2", PHOTOS.retreatGroupOutdoors),
    c.image("gallery.3", PHOTOS.impactVolunteersKids),
    c.image("gallery.4", PHOTOS.conferenceCelebration),
    c.image("gallery.5", PHOTOS.retreatGroupBlazers),
    c.image("gallery.6", PHOTOS.conferenceHug),
  ],
  };
}

export default async function AmbassadorMeetupsPage() {
  const [event, c, banner, roster] = await Promise.all([
    getEvent(SLUG),
    getPageContent("/trips/ambassador-meetups", "Ambassador Meetups"),
    getHero("/trips/ambassador-meetups"),
    getAmbassadors(),
  ]);
  return <TripDetail trip={buildMeetups(event, c, roster)} banner={banner} />;
}
