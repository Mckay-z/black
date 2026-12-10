import "dotenv/config";
import path from "path";
import { getPayload } from "payload";
import config from "../payload.config";
import { DEFAULT_PHOTOS } from "../lib/images";

/**
 * Puts the events that are live on the public site into the Events collection,
 * so the dashboard (Content → Events) is where they are edited.
 *
 *   npm run seed:events
 *
 * Runs against whichever database the environment points at (DATABASE_URI /
 * DATABASE_URL / POSTGRES_URL, else the local SQLite file) — the local file and
 * the hosted database are separate, so run it for each. Photos are uploaded to
 * Media, which goes to Vercel Blob when BLOB_READ_WRITE_TOKEN is set.
 *
 * Safe to re-run: an event is created only if its slug is absent, so nothing
 * an editor has changed is ever overwritten. The 2025 entries from the first
 * seed are not touched.
 *
 * Dates are the next occurrence of each day in the client's revision document
 * (see lib/trips.ts history); confirm the years. They are stored at noon UTC,
 * which is how the dashboard's date picker saves a day.
 */

type Seed = {
  title: string;
  slug: string;
  type: "conference" | "community" | "wellness-retreat" | "global" | "meetup";
  startDate?: string;
  endDate?: string;
  dateLabel?: string;
  location: string;
  timeNote: string;
  pageLink: string;
  photo: keyof typeof DEFAULT_PHOTOS;
  imageAlt: string;
  summary: string;
  featured: boolean;
  pinFirst?: boolean;
  /** Registration is closed until there is something to register for. */
  registrationOpen: boolean;
  order: number;
};

const EVENTS: Seed[] = [
  {
    title: "The Connection Table™",
    slug: "the-connection-table",
    type: "community",
    dateLabel: "2027 — Date TBA",
    location: "Location to be announced",
    timeNote: "To be announced",
    pageLink: "/connection-table/indianapolis",
    photo: "connectionTableFriends",
    imageAlt: "Four friends sharing dinner at a Connection Table gathering",
    summary:
      "An elevated dinner experience for Black SLPs and SLP students attending the ASHA Convention. Registration opens once the date and location are confirmed.",
    // Kept off the homepage at the client's request.
    featured: false,
    pinFirst: true,
    registrationOpen: false,
    order: 0,
  },
  {
    title: "Ghana: Sankofa Return",
    slug: "ghana-sankofa-return-2027",
    type: "global",
    startDate: "2027-03-10T12:00:00.000Z",
    endDate: "2027-03-22T12:00:00.000Z",
    location: "Accra & Elmina, Ghana",
    timeNote: "Full program",
    pageLink: "/trips/ghana#sankofa-return",
    photo: "ghanaAirport",
    imageAlt: "Travelers welcomed on arrival at the airport in Accra, Ghana",
    summary:
      "Clinical education, community engagement, and cultural exchange alongside our partners in West Africa.",
    featured: true,
    registrationOpen: true,
    order: 1,
  },
  {
    title: "6th Annual Conference & Retreat",
    slug: "6th-annual-conference-and-retreat-2027",
    type: "conference",
    startDate: "2027-06-17T12:00:00.000Z",
    endDate: "2027-06-20T12:00:00.000Z",
    location: "New Orleans, Louisiana",
    timeNote: "Full program",
    pageLink: "/trips/conference",
    photo: "conferenceAudience",
    imageAlt: "An audience of Black rehabilitation professionals at the annual conference",
    summary:
      "A welcome reception, a full conference day, and a wellness day — with Black rehabilitation professionals and students in New Orleans.",
    featured: true,
    registrationOpen: true,
    order: 2,
  },
  {
    title: "Ghana Retreat 2.0",
    slug: "ghana-retreat-2",
    type: "wellness-retreat",
    // No date yet: the site shows "Details Coming Soon".
    location: "Ghana",
    timeNote: "Stay tuned",
    pageLink: "/trips/ghana#ghana-retreat-2",
    photo: "ghanaBeach",
    imageAlt: "A beach in Ghana at sunset",
    summary: "A second Ghana gathering. Details coming soon — stay tuned.",
    featured: true,
    registrationOpen: false,
    order: 3,
  },
  {
    title: "Ambassador Meetups",
    slug: "ambassador-meetups",
    type: "meetup",
    dateLabel: "Year-round, monthly",
    location: "Cities across the U.S.",
    timeNote: "Evenings",
    pageLink: "/trips/ambassador-meetups",
    photo: "conferenceTableTalk",
    imageAlt: "Rehabilitation professionals in conversation around a table",
    summary:
      "An evening of food, conversation, and connection with the rehabilitation community nearest you.",
    featured: false,
    registrationOpen: true,
    order: 4,
  },
];

async function main() {
  const payload = await getPayload({ config });
  let created = 0;
  let skipped = 0;

  for (const event of EVENTS) {
    const existing = await payload.find({
      collection: "events",
      where: { slug: { equals: event.slug } },
      limit: 1,
      draft: true,
    });
    if (existing.docs.length) {
      skipped += 1;
      console.log(`= ${event.title} (already there)`);
      continue;
    }

    // Upload the photo once; match on filename so re-runs reuse it.
    const file = DEFAULT_PHOTOS[event.photo];
    const filePath = path.resolve("public", file.replace(/^\//, ""));
    const filename = path.basename(filePath);
    const found = await payload.find({
      collection: "media",
      where: { filename: { equals: filename } },
      limit: 1,
    });
    const media =
      found.docs[0] ??
      (await payload.create({
        collection: "media",
        filePath,
        data: { alt: event.imageAlt },
      }));

    const { photo, imageAlt, ...fields } = event;
    void photo;
    void imageAlt;
    await payload.create({
      collection: "events",
      data: {
        ...fields,
        format: "in-person",
        image: media.id,
        status: "published",
        // Drafts are on for this collection: without this the entry shows as
        // a draft in the dashboard and "Save draft" would not touch the live copy.
        _status: "published",
      },
    });
    created += 1;
    console.log(`+ ${event.title}`);
  }

  console.log(`\nDone: ${created} created, ${skipped} already present.`);
  process.exit(0);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
