import type { Payload, PayloadRequest } from "payload";
import { NOLA_BOOKING_URL } from "../lib/trips";

/**
 * The data side of the "NOLA 2027: Sales Page Updates" document, for a
 * database that already holds the events:
 *
 *   - the conference event gets its launch title, the June 18–21 dates, the
 *     new card summary and the TravelJoy booking link, with registration open;
 *   - The Connection Table and Ghana Retreat 2.0 come off the event listings
 *     (status → draft). Their own pages still load, and an editor can publish
 *     either again from Content → Events.
 *
 * A conference field is only changed while it still holds the value it was
 * seeded with, so anything an editor already typed into Events is kept.
 *
 * Runs on the hosted database as the migration `20261214_120000_nola_2027_launch`
 * (once, on the next deploy) and on the local file with `npm run update:nola`.
 * Safe to run again: a second run finds nothing left to change.
 */

const CONFERENCE_SLUG = "6th-annual-conference-and-retreat-2027";
const DELISTED_SLUGS = ["the-connection-table", "ghana-retreat-2"];

const OLD = {
  title: "6th Annual Conference & Retreat",
  summary:
    "A welcome reception, a full conference day, and a wellness day — with Black rehabilitation professionals and students in New Orleans.",
  start: "2027-06-17",
  end: "2027-06-20",
};

const NEW = {
  title: "6th Annual Black in Rehab Juneteenth Conference & Retreat",
  summary:
    "Four days to elevate your career, expand your circle, restore your energy and celebrate Black excellence in rehabilitation.",
  startDate: "2027-06-18T12:00:00.000Z",
  endDate: "2027-06-21T12:00:00.000Z",
};

const day = (value?: string | null) => (value ? new Date(value).toISOString().slice(0, 10) : null);

export async function applyNola2027Launch(payload: Payload, req?: PayloadRequest): Promise<string[]> {
  const log: string[] = [];

  const { docs: conference } = await payload.find({
    collection: "events",
    where: { slug: { equals: CONFERENCE_SLUG } },
    limit: 1,
    depth: 0,
    req,
  });
  const event = conference[0];
  if (event) {
    const data: Record<string, unknown> = {};
    if (event.title === OLD.title) data.title = NEW.title;
    if (event.summary === OLD.summary) data.summary = NEW.summary;
    if (day(event.startDate) === OLD.start) data.startDate = NEW.startDate;
    if (day(event.endDate) === OLD.end) data.endDate = NEW.endDate;
    if (!event.registrationUrl?.trim()) {
      data.registrationUrl = NOLA_BOOKING_URL;
      data.registrationOpen = true;
    }
    if (Object.keys(data).length) {
      await payload.update({ collection: "events", id: event.id, data, req });
      log.push(`conference: updated ${Object.keys(data).join(", ")}`);
    } else {
      log.push("conference: nothing to change");
    }
  } else {
    log.push("conference: not in this database (the site uses its built-in copy)");
  }

  for (const slug of DELISTED_SLUGS) {
    const { docs } = await payload.find({
      collection: "events",
      where: { slug: { equals: slug }, status: { equals: "published" } },
      limit: 10,
      depth: 0,
      req,
    });
    for (const doc of docs) {
      await payload.update({ collection: "events", id: doc.id, data: { status: "draft" }, req });
      log.push(`${slug}: taken off the listings`);
    }
  }

  return log;
}
