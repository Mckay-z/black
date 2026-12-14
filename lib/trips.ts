import { PHOTOS } from "@/lib/images";

/**
 * Every trip the foundation runs, in one place.
 *
 * The `/trips` index renders straight from this list, so adding a trip is one
 * object here rather than an edit to the page. Each entry's `href` points at
 * that trip's own page — the detail pages still own their long-form copy;
 * this is only what a card needs.
 *
 * Ordering is deliberate and manual: dated trips first in calendar order,
 * then the year-round programmes, then destinations still in planning. The
 * reference layout this page is built from lists alphabetically, which is the
 * right call at sixty trips and the wrong one at nine — a visitor scanning
 * this page wants to know what is next, not what starts with A.
 *
 * SOURCE: this list is the client's "Events updates" calendar from their
 * revision document, and only that. The build previously carried five further
 * trips — a Montego Bay wellness retreat, an Atlanta leadership retreat,
 * Jamaica, Kenya and Tanzania — which appear nowhere in the client's material.
 * They were removed rather than left showing dates and destinations nobody had
 * committed to. Their pages still resolve and are listed in `UNLISTED` in
 * `lib/navigation.ts`; restoring one is adding its object back here.
 *
 * DATES: the years are ours — the document gives day and month only — and are
 * the next occurrence of each date, which also matches "Ghana 2027" in the
 * same document. Worth one confirmation before launch.
 */

/**
 * Ghana's TravelJoy booking form, run by Vakae Luxe. Shared by the Ghana page
 * and the Travel Now, Pay Later trip selector (`lib/pay-later.ts`).
 */
export const GHANA_BOOKING_URL =
  "https://traveljoy.com/bookings/6vW6cHjmvfSXecTczjskN4At";

/**
 * The Accra Only Experience (March 13–22, 2027) — its own TravelJoy booking
 * form. Shared by the Ghana page and the Travel Now, Pay Later trip selector.
 */
export const GHANA_ACCRA_BOOKING_URL =
  "https://traveljoy.com/bookings/27fAoL8Ak4mXyCLFoKDLdLoj";

/**
 * The New Orleans 2027 conference & retreat's TravelJoy booking form ("NOLA
 * 2027: Sales Page Updates" — the link for every registration button). The
 * conference page uses the event's Registration URL from the dashboard when
 * one is set, and this when it is not.
 */
export const NOLA_BOOKING_URL =
  "https://traveljoy.com/bookings/V6ijRG1nfUUj8sh6zkGYC6jv";

export type TripStatus = "Open" | "Year-Round" | "Coming Soon";

export type Trip = {
  /** Stable key. Matches the route segment where there is one. */
  slug: string;
  title: string;
  /** Human date range, or the cadence for a year-round programme. */
  dates: string;
  /** Set in italic serif on the card, echoing the reference layout's script line. */
  location: string;
  image: string;
  href: string;
  status: TripStatus;
  /** One line, used for the card's alt text and the listing's structured data. */
  blurb: string;
};

export const TRIPS: Trip[] = [
  {
    slug: "ghana",
    title: "Ghana: Sankofa Return",
    dates: "March 10–22, 2027",
    location: "Accra & Elmina, Ghana",
    image: PHOTOS.ghanaAirport,
    // Both Ghana entries share one page — see the note at the top of
    // `app/(site)/trips/ghana/page.tsx` — so each links to its own gathering
    // rather than dropping the visitor on a banner that names both.
    href: "/trips/ghana#sankofa-return",
    status: "Open",
    blurb:
      "Clinical education, community engagement, and cultural exchange alongside our partners in West Africa.",
  },
  {
    slug: "conference",
    title: "6th Annual Black in Rehab Juneteenth Conference & Retreat",
    dates: "June 18–21, 2027",
    location: "New Orleans, Louisiana",
    image: PHOTOS.conferenceAudience,
    href: "/trips/conference",
    status: "Open",
    blurb:
      "Four days to elevate your career, expand your circle, restore your energy and celebrate Black excellence in rehabilitation.",
  },
  {
    slug: "ambassador-meetups",
    title: "Ambassador Meetups",
    dates: "Year-round, monthly",
    location: "Cities across the U.S.",
    image: PHOTOS.conferenceTableTalk,
    href: "/trips/ambassador-meetups",
    status: "Year-Round",
    blurb:
      "Small, regular gatherings hosted by our ambassadors — food, conversation, and the people nearest you.",
  },
];
