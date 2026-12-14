import "server-only";
import { getPayload, type Where } from "payload";
import config from "@payload-config";
import { FALLBACK_EVENTS } from "@/lib/fallback-events";
import type {
  Post,
  Event,
  Person,
  Testimonial,
  Hero,
  ImpactStory,
} from "@/payload-types";

/**
 * Read side of the CMS, for server components.
 *
 * Uses Payload's Local API, so these run in-process against the database with
 * no HTTP round-trip — a page can call several of them without cost.
 *
 * Every helper returns empty/null rather than throwing when the CMS has no
 * content or the database is unreachable. That is deliberate: the site was
 * built with its content hardcoded, and each page keeps those values as a
 * fallback. An empty CMS renders exactly the site that exists today, so the
 * dashboard can be filled in gradually without the site ever going blank.
 */

async function client() {
  return getPayload({ config });
}

/** Swallow read failures so a CMS problem degrades to fallback content. */
async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (error) {
    console.error("[cms] read failed, using fallback content:", error);
    return fallback;
  }
}

// ── Blog ────────────────────────────────────────────────────────────────

export async function getPosts(limit = 50): Promise<Post[]> {
  return safe(async () => {
    const payload = await client();
    const { docs } = await payload.find({
      collection: "posts",
      where: { status: { equals: "published" } },
      sort: "-publishedDate",
      limit,
      depth: 1,
    });
    return docs;
  }, []);
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  return safe(async () => {
    const payload = await client();
    const { docs } = await payload.find({
      collection: "posts",
      where: { slug: { equals: slug }, status: { equals: "published" } },
      limit: 1,
      depth: 2,
    });
    return docs[0] ?? null;
  }, null);
}

// ── Events ──────────────────────────────────────────────────────────────

/**
 * Published events that have not finished yet, in display order.
 *
 * Order: an event ticked "pin first" leads; then dated events by start date;
 * then events with no date yet (Details Coming Soon, year-round programmes) by
 * their order number. An event with no date never expires. A dated one stays
 * until the end of its last day (its end date, or its start date if single-day).
 *
 * Filtering and sorting happen here rather than in the query because the rule
 * mixes dated and undated events, which a database sort cannot express.
 *
 * `upcomingOnly: false` returns past events too, newest last.
 *
 * Falls back to the shipped events (lib/fallback-events.ts) while the
 * dashboard has no upcoming event, and also if the database is unreachable.
 */
export async function getEvents({
  type,
  featuredOnly = false,
  upcomingOnly = true,
  limit = 50,
}: {
  type?: Event["type"];
  featuredOnly?: boolean;
  upcomingOnly?: boolean;
  limit?: number;
} = {}): Promise<Event[]> {
  return safe(async () => {
    const payload = await client();
    const { docs } = await payload.find({
      collection: "events",
      where: { status: { equals: "published" } },
      limit: 200,
      depth: 1,
      pagination: false,
    });

    // Start of today in UTC, to match how dates are read (lib/events.ts), so an
    // event running right now still counts as upcoming.
    const today = new Date();
    today.setUTCHours(0, 0, 0, 0);

    const time = (value?: string | null) => (value ? new Date(value).getTime() : null);

    const isUpcoming = (event: Event) => {
      const last = time(event.endDate) ?? time(event.startDate);
      return last === null || last >= today.getTime();
    };

    // The dashboard's events win as soon as it has one still to come. Until
    // then the events the site shipped with are shown, so the public pages are
    // never blank. The choice is made before `type` / `featuredOnly` narrow
    // the list, so an unfeatured dashboard does not swap in the fallback.
    const source = docs.some(isUpcoming) ? docs : FALLBACK_EVENTS;

    return source
      .filter((event) => event.status === "published")
      .filter((event) => (upcomingOnly ? isUpcoming(event) : true))
      .filter((event) => (type ? event.type === type : true))
      .filter((event) => (featuredOnly ? event.featured : true))
      .sort((a, b) => {
        if (!!a.pinFirst !== !!b.pinFirst) return a.pinFirst ? -1 : 1;
        const as = time(a.startDate);
        const bs = time(b.startDate);
        if (as !== null && bs !== null && as !== bs) return as - bs;
        if (as === null && bs !== null) return 1;
        if (as !== null && bs === null) return -1;
        return (a.order ?? 0) - (b.order ?? 0) || a.title.localeCompare(b.title);
      })
      .slice(0, limit);
  }, FALLBACK_EVENTS.filter((event) => event.status === "published" && (type ? event.type === type : true) && (featuredOnly ? event.featured : true)).slice(0, limit));
}

/**
 * One event by its slug, for an event's own page. Unlike `getEvents` it does
 * not drop an event that has finished: the page for a past event should still
 * load. Falls back to the shipped copy of the event (lib/fallback-events.ts)
 * if the dashboard has none under that slug or cannot be read, so the page
 * keeps its original headline either way.
 */
export async function getEvent(slug: string): Promise<Event> {
  const fallback = FALLBACK_EVENTS.find((event) => event.slug === slug);
  const found = await safe(async () => {
    const payload = await client();
    const { docs } = await payload.find({
      collection: "events",
      where: { slug: { equals: slug }, status: { equals: "published" } },
      limit: 1,
      depth: 1,
    });
    return docs[0] ?? null;
  }, null);
  const event = found ?? fallback;
  if (!event) throw new Error(`No event or fallback for slug "${slug}"`);
  return event;
}

// ── People ──────────────────────────────────────────────────────────────

export async function getPeople(
  group?: "founder" | "leadership" | "speaker" | "ambassador",
): Promise<Person[]> {
  return safe(async () => {
    const payload = await client();
    const where: Where = { status: { equals: "published" } };
    if (group) where.groups = { contains: group };
    const { docs } = await payload.find({
      collection: "people",
      where,
      sort: "order",
      limit: 100,
      depth: 1,
    });
    return docs;
  }, []);
}

/**
 * One published person in a group, matched loosely by name ("Nancy Yamoah"
 * matches "Nancy Yamoah, OT"), for pages that are about a named person.
 */
export async function getPersonByName(
  group: "founder" | "leadership" | "speaker" | "ambassador",
  name: string,
): Promise<Person | null> {
  const key = name.toLowerCase().replace(/[^a-z]/g, "");
  const people = await getPeople(group);
  return (
    people.find((person) => {
      const candidate = person.name.toLowerCase().replace(/[^a-z]/g, "");
      return candidate.startsWith(key) || key.startsWith(candidate);
    }) ?? null
  );
}

// ── Testimonials ───────────────────────────────────────────

export async function getTestimonials(placement = "homepage"): Promise<Testimonial[]> {
  return safe(async () => {
    const payload = await client();
    const { docs } = await payload.find({
      collection: "testimonials",
      where: {
        status: { equals: "published" },
        placement: { contains: placement },
      },
      sort: "order",
      limit: 20,
      depth: 1,
    });
    return docs;
  }, []);
}

// ── Impact gallery ──────────────────────────────────────────────────────

/**
 * Photos and videos for the Impact page.
 *
 * `category` narrows to one of the three filters; `featuredOnly` is what the
 * homepage section asks for, so the client controls which handful of items
 * gets the prime slot without needing a second collection.
 */
export async function getImpactStories({
  category,
  featuredOnly = false,
  limit = 60,
}: {
  category?: ImpactStory["category"];
  featuredOnly?: boolean;
  limit?: number;
} = {}): Promise<ImpactStory[]> {
  return safe(async () => {
    const payload = await client();
    const where: Where = { status: { equals: "published" } };
    if (category) where.category = { equals: category };
    if (featuredOnly) where.featured = { equals: true };
    const { docs } = await payload.find({
      collection: "impact-stories",
      where,
      sort: "order",
      limit,
      depth: 1,
    });
    return docs;
  }, []);
}

// ── Page banners ────────────────────────────────────────────────────────

export async function getHero(page: string): Promise<Hero | null> {
  return safe(async () => {
    const payload = await client();
    const { docs } = await payload.find({
      collection: "heroes",
      where: { page: { equals: page }, status: { equals: "published" } },
      limit: 1,
      depth: 1,
    });
    return docs[0] ?? null;
  }, null);
}

// ── Site settings ───────────────────────────────────────────────────────

export async function getSiteSettings() {
  return safe(async () => {
    const payload = await client();
    return await payload.findGlobal({ slug: "site-settings", depth: 0 });
  }, null);
}

/**
 * Black in Rehab University's monthly session, from Site Settings → BIR
 * University. The registration URL changes every month, so every button on
 * the student page reads it from here; the session fields are optional.
 */
export const BIR_UNIVERSITY_DEFAULTS = {
  registrationUrl: "https://forms.gle/KQydD2QaPNkJxc3o8",
};

export async function getBirUniversity() {
  const settings = await getSiteSettings();
  const u = settings?.birUniversity;
  return {
    registrationUrl: u?.registrationUrl || BIR_UNIVERSITY_DEFAULTS.registrationUrl,
    sessionTitle: u?.sessionTitle || null,
    sessionDate: u?.sessionDate || null,
    sessionTime: u?.sessionTime || null,
    sessionDescription: u?.sessionDescription || null,
  };
}

/**
 * Accountability Lab cohort details, from Site Settings → Accountability Lab.
 * The defaults are the launch copy from the client's revision document.
 */
export const ACCOUNTABILITY_LAB_DEFAULTS = {
  enrollmentStatus:
    "Our current cohort has already started. We are accepting inquiries for the next cohort; the start date has not yet been announced.",
  monthlyPrice: "$97 per month, month to month, plus processing fees.",
  fullPrice: "$279 paid in full for the 12-week experience, plus processing fees.",
  advisoryPrice: "$130",
  waitlistUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSf0cn7pHpKCy2QhPM98s6PR8CvURMbwJ3Ro-covmxBPOtnhJA/viewform?usp=header",
  waitlistLabel: "Join the Next Cohort Waitlist",
};

export async function getAccountabilityLab() {
  const settings = await getSiteSettings();
  const lab = settings?.accountabilityLab;
  const d = ACCOUNTABILITY_LAB_DEFAULTS;
  return {
    enrollmentStatus: lab?.enrollmentStatus || d.enrollmentStatus,
    nextCohortDates: lab?.nextCohortDates || null,
    schedule: lab?.schedule || null,
    monthlyPrice: lab?.monthlyPrice || d.monthlyPrice,
    fullPrice: lab?.fullPrice || d.fullPrice,
    advisoryPrice: lab?.advisoryPrice || d.advisoryPrice,
    waitlistUrl: lab?.waitlistUrl || d.waitlistUrl,
    waitlistLabel: lab?.waitlistLabel || d.waitlistLabel,
  };
}

/**
 * Resolve an uploaded image to a URL, falling back to the hardcoded photo the
 * page already used. Payload returns either an id or the populated document
 * depending on query depth, so both shapes are handled.
 */
export function imageUrl(
  image: unknown,
  fallback: string,
): string {
  if (!image) return fallback;
  if (typeof image === "object" && image !== null && "url" in image) {
    const url = (image as { url?: string | null }).url;
    if (url) return url;
  }
  return fallback;
}
