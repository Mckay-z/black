import { GHANA_ACCRA_BOOKING_URL, GHANA_BOOKING_URL, NOLA_BOOKING_URL } from "@/lib/trips";

/**
 * Content for the Travel Now, Pay Later page (`/travel-now-pay-later`).
 *
 * Kept as data so the page, the trip selector and the trip pages that link
 * here all agree on the same provider list and the same packages.
 *
 * WORDING. The client asked that nothing here imply a partnership with any
 * provider or guarantee that a provider's card will be accepted. Vakae Luxe
 * handles bookings and payments through TravelJoy, and the client is still
 * confirming which methods that checkout accepts — so every provider step
 * ends in "confirm with Vakae Luxe", never "pay with". Flex Pay was left off
 * at the client's request.
 */

export const PAY_LATER_PATH = "/travel-now-pay-later";

/** Vakae Luxe — the foundation's booking team. */
export const BOOKING_TEAM = {
  name: "Vakae Luxe",
  email: "hello@vakaeluxe.com",
};

/** A link from a trip page to this one, keeping the trip it came from. */
export function payLaterHref(packageOrTrip: string) {
  return `${PAY_LATER_PATH}?trip=${encodeURIComponent(packageOrTrip)}#return-to-trip`;
}

export type FinancingProvider = {
  name: string;
  /** The short label under the name — "Virtual Card" for all three. */
  label: string;
  /** Official site. Opens in a new tab. */
  url: string;
  /**
   * The provider's logo in `public/logos/`, with its alt text. Unset, the card
   * shows the generic card icon instead.
   */
  logo?: { src: string; alt: string };
  summary: string;
  steps: string[];
  /** The short disclosure beside the button. */
  disclosure: string;
};

export const PROVIDERS: FinancingProvider[] = [
  {
    name: "Affirm",
    label: "Virtual Card",
    logo: { src: "/logos/affirm.png", alt: "Affirm logo" },
    url: "https://www.affirm.com",
    summary: "Explore payment plans for eligible purchases.",
    steps: [
      "Visit Affirm or open the Affirm app.",
      "Review your eligibility and the terms on offer.",
      "If approved, use only a payment method Vakae Luxe has confirmed works with your booking.",
    ],
    disclosure: "Interest or a down payment may apply.",
  },
  {
    name: "Klarna",
    label: "Virtual Card",
    logo: { src: "/logos/klarna.png", alt: "Klarna logo" },
    url: "https://www.klarna.com/us/",
    summary: "Review current payment options directly with Klarna.",
    steps: [
      "Visit Klarna or open the Klarna app.",
      "Check whether the purchase is eligible and review the terms.",
      "Confirm your payment method with both Klarna and Vakae Luxe before booking.",
    ],
    disclosure: "Availability and booking acceptance vary.",
  },
  {
    name: "Zip",
    label: "Virtual Card",
    logo: { src: "/logos/zip.png", alt: "Zip logo" },
    url: "https://zip.co/us",
    summary: "Explore app-based installments for eligible purchases.",
    steps: [
      "Open the Zip app.",
      "Review eligibility, fees and the terms available to you.",
      "Use an approved virtual card only if your booking checkout accepts it.",
    ],
    disclosure: "Each purchase is subject to approval.",
  },
];

export type TripPackage = {
  /** Used in `?trip=` — see `payLaterHref`. */
  id: string;
  /** The `lib/trips.ts` slug, so `?trip=ghana` finds the Ghana packages. */
  trip: string;
  label: string;
  /** The trip's page on this site. */
  tripHref: string;
  /**
   * The TravelJoy booking form. Absent where Vakae Luxe has not supplied one
   * yet — the selector then offers an email to the booking team instead of
   * guessing at a link.
   */
  bookingUrl?: string;
};

/**
 * Packages a traveller can return to. Only trips with booking open belong
 * here.
 */
export const TRIP_PACKAGES: TripPackage[] = [
  {
    id: "ghana-full",
    trip: "ghana",
    label: "Ghana: Sankofa Return — Full retreat",
    tripHref: "/trips/ghana",
    bookingUrl: GHANA_BOOKING_URL,
  },
  {
    id: "ghana-accra",
    trip: "ghana",
    label: "Ghana: Sankofa Return — Accra Only Experience (March 13–22)",
    tripHref: "/trips/ghana",
    bookingUrl: GHANA_ACCRA_BOOKING_URL,
  },
  {
    id: "conference-2027",
    trip: "conference",
    label: "6th Annual Juneteenth Conference & Retreat — New Orleans (June 18–21, 2027)",
    tripHref: "/trips/conference",
    bookingUrl: NOLA_BOOKING_URL,
  },
];

/** The package a `?trip=` value names — by package id, or a trip's first. */
export function findPackage(value: string | null | undefined) {
  if (!value) return undefined;
  return (
    TRIP_PACKAGES.find((pkg) => pkg.id === value) ??
    TRIP_PACKAGES.find((pkg) => pkg.trip === value)
  );
}
