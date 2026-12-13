import type { Event } from "@/payload-types";
import { PHOTOS } from "@/lib/images";
import type { Trip, TripStatus } from "@/lib/trips";
import { hasRichText } from "@/lib/rich-text";

/**
 * Pure helpers for turning an Events-collection entry into what the public
 * pages show. No CMS access here — `getEvents` in `lib/cms.ts` fetches, these
 * format — so they are safe to import from any component.
 */

/** The label on an event card, taken from the event's type. */
const CATEGORY: Record<Event["type"], string> = {
  conference: "Conference",
  community: "Community",
  "wellness-retreat": "Retreat",
  "leadership-retreat": "Retreat",
  global: "Global Trip",
  local: "Local",
  meetup: "Local",
};

export type EventFormat = "In Person" | "Virtual" | "Hybrid";

const FORMAT: Record<NonNullable<Event["format"]>, EventFormat> = {
  "in-person": "In Person",
  virtual: "Virtual",
  hybrid: "Hybrid",
};

export const DETAILS_COMING_SOON = "Details Coming Soon";

/**
 * Used when an event has no photo yet, so a card is never an empty box. Not a
 * claim about the event: any editor-chosen image replaces it.
 */
const FALLBACK_IMAGE = PHOTOS.conferenceAudience;

const MONTHS_LONG = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];
const MONTHS_SHORT = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
];

export function eventCategory(event: Event): string {
  return CATEGORY[event.type] ?? "Event";
}

export function eventFormat(event: Event): EventFormat {
  return FORMAT[event.format ?? "in-person"] ?? "In Person";
}

export function eventHref(event: Event): string | undefined {
  const link = event.pageLink?.trim();
  return link ? link : undefined;
}

/** Event.image is an id when unpopulated and the media document when populated. */
export function eventImage(event: Event): string {
  const image = event.image;
  if (image && typeof image === "object" && image.url) return image.url;
  return FALLBACK_IMAGE;
}

/**
 * The date as shown on a card.
 *
 * `dateLabel` wins when the editor typed one ("2027 — Date TBA"). Otherwise the
 * dates are formatted from the pickers, and an event with neither reads
 * "Details Coming Soon". `short` is the homepage form: "Mar 10-22, 2027".
 *
 * Dates are read in UTC. The picker stores a day, not a moment, and reading it
 * in the visitor's zone would show the day before for anyone west of Greenwich.
 */
export function formatEventDate(event: Event, { short = false } = {}): string {
  const label = event.dateLabel?.trim();
  if (label) return label;
  if (!event.startDate) return DETAILS_COMING_SOON;

  const months = short ? MONTHS_SHORT : MONTHS_LONG;
  const range = short ? "-" : "–";
  const start = new Date(event.startDate);
  const end = event.endDate ? new Date(event.endDate) : null;

  const sy = start.getUTCFullYear();
  const sm = start.getUTCMonth();
  const sd = start.getUTCDate();
  const first = `${months[sm]} ${sd}`;

  if (!end || end.getTime() === start.getTime()) return `${first}, ${sy}`;

  const ey = end.getUTCFullYear();
  const em = end.getUTCMonth();
  const ed = end.getUTCDate();

  if (ey === sy && em === sm) return `${first}${range}${ed}, ${sy}`;
  if (ey === sy) return `${first} – ${months[em]} ${ed}, ${sy}`;
  return `${first}, ${sy} – ${months[em]} ${ed}, ${ey}`;
}

/** What the All Trips page calls an event's state. */
function tripStatus(event: Event): TripStatus {
  if (event.startDate) return "Open";
  return event.type === "meetup" || event.type === "local" ? "Year-Round" : "Coming Soon";
}

/** An event in the shape the All Trips cards and slideshow already take. */
export function eventToTrip(event: Event): Trip {
  return {
    slug: event.slug,
    title: event.title,
    dates: formatEventDate(event),
    location: event.location,
    image: eventImage(event),
    href: eventHref(event) ?? "/trips/upcoming-events",
    status: tripStatus(event),
    blurb: event.summary,
  };
}

/** Nights between the start and end date, or null for a single day or no dates. */
export function eventNights(event: Event): number | null {
  if (!event.startDate || !event.endDate) return null;
  const days = Math.round(
    (new Date(event.endDate).getTime() - new Date(event.startDate).getTime()) / 86_400_000,
  );
  return days > 0 ? days : null;
}

/**
 * The booking link, when registration is open and the editor supplied one.
 * Until then event pages keep their "booking coming soon" wording.
 */
export function eventBookingUrl(event: Event): string | null {
  const url = event.registrationUrl?.trim();
  return event.registrationOpen && url ? url : null;
}

/**
 * The event's long description from the dashboard, or null when the editor
 * left it empty (see `hasRichText`), so a page keeps its own copy.
 */
export function eventDescription(event: Event): NonNullable<Event["description"]> | null {
  return event.description && hasRichText(event.description) ? event.description : null;
}
