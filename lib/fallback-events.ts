import type { Event } from "@/payload-types";
import { PHOTOS } from "@/lib/images";

/**
 * The events the site shipped with, shown only while the Events collection has
 * no upcoming event of its own (an empty or not-yet-seeded dashboard), so the
 * public pages are never blank. As soon as the dashboard has an upcoming
 * event, this list is ignored. Keep it in step with `cms/seed-events.ts`.
 */
const base = {
  updatedAt: "",
  createdAt: "",
  status: "published" as const,
  format: "in-person" as const,
  registrationOpen: true,
  order: 0,
};

const photo = (url: string) => ({ url }) as unknown as Event["image"];

export const FALLBACK_EVENTS: Event[] = [
  {
    ...base,
    id: -1,
    title: "The Connection Table™",
    slug: "the-connection-table",
    type: "community",
    dateLabel: "2027 — Date TBA",
    location: "Location to be announced",
    timeNote: "To be announced",
    pageLink: "/connection-table/indianapolis",
    image: photo(PHOTOS.connectionTableFriends),
    summary:
      "An elevated dinner experience for Black SLPs and SLP students attending the ASHA Convention. Registration opens once the date and location are confirmed.",
    featured: false,
    pinFirst: true,
    registrationOpen: false,
    order: 0,
  },
  {
    ...base,
    id: -2,
    title: "Ghana: Sankofa Return",
    slug: "ghana-sankofa-return-2027",
    type: "global",
    startDate: "2027-03-10T12:00:00.000Z",
    endDate: "2027-03-22T12:00:00.000Z",
    location: "Accra & Elmina, Ghana",
    timeNote: "Full program",
    pageLink: "/trips/ghana#sankofa-return",
    image: photo(PHOTOS.ghanaAirport),
    summary:
      "Clinical education, community engagement, and cultural exchange alongside our partners in West Africa.",
    featured: true,
    order: 1,
  },
  {
    ...base,
    id: -3,
    title: "6th Annual Conference & Retreat",
    slug: "6th-annual-conference-and-retreat-2027",
    type: "conference",
    startDate: "2027-06-17T12:00:00.000Z",
    endDate: "2027-06-20T12:00:00.000Z",
    location: "New Orleans, Louisiana",
    timeNote: "Full program",
    pageLink: "/trips/conference",
    image: photo(PHOTOS.conferenceAudience),
    summary:
      "A welcome reception, a full conference day, and a wellness day — with Black rehabilitation professionals and students in New Orleans.",
    featured: true,
    order: 2,
  },
  {
    ...base,
    id: -4,
    title: "Ghana Retreat 2.0",
    slug: "ghana-retreat-2",
    type: "wellness-retreat",
    location: "Ghana",
    timeNote: "Stay tuned",
    pageLink: "/trips/ghana#ghana-retreat-2",
    image: photo(PHOTOS.ghanaBeach),
    summary: "A second Ghana gathering. Details coming soon — stay tuned.",
    featured: true,
    registrationOpen: false,
    order: 3,
  },
  {
    ...base,
    id: -5,
    title: "Ambassador Meetups",
    slug: "ambassador-meetups",
    type: "meetup",
    dateLabel: "Year-round, monthly",
    location: "Cities across the U.S.",
    timeNote: "Evenings",
    pageLink: "/trips/ambassador-meetups",
    image: photo(PHOTOS.conferenceTableTalk),
    summary:
      "An evening of food, conversation, and connection with the rehabilitation community nearest you.",
    featured: false,
    order: 4,
  },
];
