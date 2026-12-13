import type { Metadata } from "next";

import TripDetail, { type TripDetailData } from "@/components/trips/TripDetail";
import { PHOTOS } from "@/lib/images";
import { payLaterHref } from "@/lib/pay-later";
import {
  GHANA_ACCRA_BOOKING_URL as ACCRA_BOOKING_URL,
  GHANA_BOOKING_URL as BOOKING_URL,
} from "@/lib/trips";

import { getEvent, getHero } from "@/lib/cms";
import { getPageContent, type PageContent } from "@/lib/page-content";
import { eventDescription, eventNights, formatEventDate } from "@/lib/events";
import type { Event } from "@/payload-types";

const SANKOFA_SLUG = "ghana-sankofa-return-2027";
const RETREAT_SLUG = "ghana-retreat-2";

export const revalidate = 3600;

/** "Ghana: Sankofa Return" is the card name; the page's big heading drops the country. */
const headline = (title: string) => title.replace(/^Ghana:\s*/i, "");

export async function generateMetadata(): Promise<Metadata> {
  const sankofa = await getEvent(SANKOFA_SLUG);
  const nights = eventNights(sankofa);
  return {
    title: `${sankofa.title} | Black In Rehab Foundation`,
    description: `SANKOFA Clinical & Cultural Exchange: Healing Beyond Borders — ${nights ? `${nights} nights in ` : ""}${sankofa.location}, ${formatEventDate(sankofa)}, alongside Nature Sprout Academy.`,
  };
}

/**
 * Ghana, on the shared trip-detail layout.
 *
 * Everything below is content. The layout, the motion and the section order
 * live in `components/trips/TripDetail.tsx`; a second trip is another file
 * shaped exactly like this one.
 *
 * ONE PAGE, TWO GATHERINGS. The client's calendar lists Ghana twice in 2027:
 * "Ghana: Sankofa Return" in March and "Ghana Retreat 2.0". They share this
 * page, and the `gatherings` block gives each its own anchor —
 * `#sankofa-return` and `#ghana-retreat-2` — which the calendar links to.
 * Ghana Retreat 2.0 has no confirmed details: the client asked for its date
 * and everything unconfirmed to come off and "Details Coming Soon" to show.
 *
 * SOURCE. The day-by-day is the client's own itinerary, published at the
 * "VIEW ITINERARY" link (`buttons.itineraryLink`), and replaces an eight-day
 * version that did not match it. Keep the two in step: if the itinerary
 * changes, change it here too.
 *
 * HEADLINES FROM THE DASHBOARD. The two gatherings' names, dates and places —
 * and the hero's title, dates and night count — come from the Sankofa Return
 * and Ghana Retreat 2.0 events (Content → Events). The day-by-day, the prose
 * and the booking links below are written here and do not follow a date change:
 * if Sankofa Return moves, update the itinerary too.
 *
 * THREE DESTINATIONS, KEPT APART. Applying (Cognito) and booking (TravelJoy)
 * are different steps on different platforms, and the client asked for them
 * to stay distinct, so they are laid out as numbered steps in `steps` rather
 * than as two buttons that look interchangeable.
 *
 * EDITABLE: every heading, paragraph, day, button and photo below is a row in
 * dashboard → Page Text & Photos → Ghana (the c.text / c.image calls); the
 * banner is Page Banners → /trips/ghana. The application link
 * (`buttons.applyLink`) is also where `/trips/ghana/register` redirects. The
 * two TravelJoy booking links stay in `lib/trips.ts`, because the Travel Now,
 * Pay Later selector shares them; `includes.11` and `pricing.2` ship empty as
 * spare slots and only show once filled in.
 */
function buildGhana(sankofa: Event, retreat: Event, c: PageContent): TripDetailData {
  const nights = eventNights(sankofa);
  const place = sankofa.location;

  const APPLY = {
    label: c.text("buttons.apply", "APPLY NOW"),
    href: c.text(
      "buttons.applyLink",
      "https://www.cognitoforms.com/BlackInRehab1/SANKOFAMISSIONSHEALINGBEYONDBORDERSGHANA",
    ),
  };

  return {
  hero: {
    title: headline(sankofa.title),
    dates: formatEventDate(sankofa),
    tagline: c.text("hero.tagline", "Clinical & Cultural Exchange: Healing Beyond Borders"),
    detail: nights ? c.text("hero.detail", "{nights} nights · {place}", { nights, place }) : place,
    image: PHOTOS.ghanaFreedomArch,
    cta: APPLY,
  },

  intro: {
    heading: c.text("intro.heading", "This Journey Is"),
    accent: c.text("intro.accent", "Yours"),
    paragraphs: [
      c.text(
        "intro.paragraph1",
        "Journey to Ghana for a transformative experience rooted in service, culture, connection and shared learning.",
      ),
      c.text(
        "intro.paragraph2",
        "This is a reciprocal exchange between Black rehabilitation professionals and students from the diaspora and the therapists, educators, children and families of Nature’s Sprout Academy (NSA) in Accra.",
      ),
      c.text(
        "intro.paragraph3",
        "From arrival in Elmina to mission week in Accra, each day makes room for purpose and connection.",
      ),
    ],
    description: eventDescription(sankofa),
    closing: c.text("intro.closing", "Come home with your skills — and your whole self."),
    image: c.image("intro.photo", PHOTOS.ghanaRiverCeremony),
    imageAlt: "A river ceremony during a Black in Rehab trip to Ghana",
  },

  gatherings: {
    heading: c.text("gatherings.heading", "Two Ways to"),
    accent: c.text("gatherings.accent", "Return"),
    description: c.text(
      "gatherings.description",
      "Ghana runs twice under one programme. They are not the same trip — take either, or take both.",
    ),
    items: [
      {
        id: "sankofa-return",
        title: sankofa.title,
        dates: formatEventDate(sankofa),
        location: sankofa.location,
        summary: c.text(
          "gatherings.1.summary",
          "Clinical exchange, service and culture alongside Nature Sprout Academy. The day-by-day below is this trip.",
        ),
        image: c.image("gatherings.1.photo", PHOTOS.ghanaBathOfReturn),
      },
      {
        id: "ghana-retreat-2",
        title: retreat.title,
        dates: formatEventDate(retreat),
        location: retreat.location,
        // Once the dashboard has a description, its summary replaces the
        // "coming soon" line and the description follows it.
        summary: eventDescription(retreat)
          ? retreat.summary
          : c.text("gatherings.2.comingSoon", "Details coming soon. Stay tuned."),
        description: eventDescription(retreat),
        image: c.image("gatherings.2.photo", PHOTOS.ghanaBeach),
      },
    ],
  },

  itinerary: {
    image: c.image("days.photo", PHOTOS.ghanaCastleGroup),
    // In the order the trip meets them: Elmina, cooking, the market, drumming.
    // Kept out of the gallery below so no photograph shows twice.
    moreImages: [
      c.image("days.morePhotos.1", PHOTOS.ghanaDoorOfReturn),
      c.image("days.morePhotos.2", PHOTOS.ghanaCooking),
      c.image("days.morePhotos.3", PHOTOS.ghanaMarket),
      c.image("days.morePhotos.4", PHOTOS.ghanaDrumming),
    ],
    heading: c.text("days.heading", "The Journey"),
    accent: c.text("days.accent", "Day by Day"),
    description: c.text(
      "days.description",
      "Two days on the coast at Elmina, a weekend in Accra, a full mission week at Nature Sprout Academy, and a final weekend to celebrate, reflect and return.",
    ),
    cardTitle: c.text("days.cardTitle", "Accra & Elmina"),
    cardSubtitle: formatEventDate(sankofa).toUpperCase(),
    days: [
      {
        day: c.text("days.1.day", "Wed, Mar 10"),
        title: c.text("days.1.title", "Journey to Ghana"),
        note: c.text("days.1.note", "Depart the United States on an overnight international flight to Accra.") || undefined,
        icon: "plane",
      },
      {
        day: c.text("days.2.day", "Thu, Mar 11"),
        title: c.text("days.2.title", "Ancestral Welcome & Journey to Elmina"),
        note:
          c.text(
            "days.2.note",
            "Arrive at Kotoka International Airport, Accra, and depart directly for Elmina. Check in at Lemon Resort.",
          ) || undefined,
        icon: "pin",
      },
      {
        day: c.text("days.3.day", "Fri, Mar 12"),
        title: c.text("days.3.title", "History, Community Impact & Return to Accra"),
        note:
          c.text(
            "days.3.note",
            "Guided visit to Elmina Castle. Empower & Equip Community Impact Project: visit a local women's and children's community, donate books and school supplies for children, and provide hygiene and personal-care products for women. Depart Elmina and return to Accra, with a grocery store stop, and check in at NSA Villa.",
          ) || undefined,
        icon: "heart",
      },
      {
        // TODO(client): time, location and details for the naming ceremony.
        day: c.text("days.4.day", "Fri, Mar 12"),
        title: c.text("days.4.title", "Naming Ceremony"),
        note: c.text("days.4.note", "") || undefined,
        icon: "users",
      },
      {
        day: c.text("days.5.day", "Sat, Mar 13"),
        title: c.text("days.5.title", "Creativity, Culture & Accra"),
        note:
          c.text(
            "days.5.note",
            "Ghanaian batik-making experience, a guided Accra city tour, and an evening at leisure.",
          ) || undefined,
        icon: "compass",
      },
      {
        day: c.text("days.6.day", "Sun, Mar 14"),
        title: c.text("days.6.title", "NSA Orientation & Cook Like a Local"),
        note:
          c.text(
            "days.6.note",
            "Breakfast at NSA, a Cook Like a Local culinary experience, and a welcome dinner hosted by NSA at 5 PM. Breakfast, lunch and dinner included.",
          ) || undefined,
        icon: "food",
      },
      {
        day: c.text("days.7.day", "Mon, Mar 15"),
        title: c.text("days.7.title", "Mission Week — Orientation Day"),
        note:
          c.text(
            "days.7.note",
            "Orientation, with Black in Rehab observing NSA. 7:00 AM–4:30 PM. Breakfast at NSA included.",
          ) || undefined,
        icon: "users",
      },
      {
        day: c.text("days.8.day", "Tue, Mar 16"),
        title: c.text("days.8.title", "Mission Week — Exchange Day"),
        note:
          c.text(
            "days.8.note",
            "NSA observes Black in Rehab. 7:00 AM–4:30 PM. Breakfast (7–8 AM) included.",
          ) || undefined,
        icon: "users",
      },
      {
        day: c.text("days.9.day", "Wed, Mar 17"),
        title: c.text("days.9.title", "Mission Week — Melanin & Gold Poolside Social"),
        note:
          c.text(
            "days.9.note",
            "Work together during the day, then host the poolside social at the villa with our 16 NSA therapists. Attire: African and natural colors (white, brown, black or orange swimsuits). Catered food such as pizza, Ghana meat pies, puff puff, wings, Fanta, malt and Ghana ice cream. Breakfast and dinner included.",
          ) || undefined,
        icon: "sun",
      },
      {
        day: c.text("days.10.day", "Thu, Mar 18"),
        title: c.text("days.10.title", "Mission Week — Inservice Day with NSA"),
        note:
          c.text("days.10.note", "Training and feedback day, 8:00 AM–6:30 PM. Breakfast included.") ||
          undefined,
        icon: "calendar",
      },
      {
        day: c.text("days.11.day", "Fri, Mar 19"),
        title: c.text("days.11.title", "Final Mission Day & Meet and Greet"),
        note:
          c.text(
            "days.11.note",
            "Final mission day, with breakfast from 7–8 AM, followed by an evening meet and greet with the community and area therapists. Tickets are available for purchase. Breakfast and dinner included.",
          ) || undefined,
        icon: "heart",
      },
      {
        day: c.text("days.12.day", "Sat, Mar 20"),
        title: c.text("days.12.title", "Markets, Music & Ghanaian Nightlife"),
        note:
          c.text(
            "days.12.note",
            "Visit a local craft market and enjoy a Ghanaian drumming experience. Breakfast, lunch and dinner not included.",
          ) || undefined,
        icon: "globe",
      },
      {
        day: c.text("days.13.day", "Sun, Mar 21"),
        title: c.text("days.13.title", "Free Morning & Farewell Celebration"),
        note:
          c.text(
            "days.13.note",
            "Morning on your own, with optional experiences: a waterfall spa and wellness experience (drop-off and pick-up, lunch included), a shea butter experience, a Shai Hills safari, or a Ghana nightlife and nightclub experience (Cultured Ghana transportation, $200). Farewell dinner in African attire at Buka Restaurant or another family-style restaurant. Farewell dinner included; breakfast not included.",
          ) || undefined,
        icon: "food",
      },
      {
        day: c.text("days.14.day", "Mon, Mar 22"),
        title: c.text("days.14.title", "Departure"),
        note:
          c.text(
            "days.14.note",
            "NSA Villa check-out, transfer to Kotoka International Airport, and depart Ghana for the United States.",
          ) || undefined,
        icon: "plane",
      },
    ],
    cta: APPLY,
    secondaryCta: {
      label: c.text("buttons.itinerary", "VIEW ITINERARY"),
      href: c.text("buttons.itineraryLink", "https://blackinrehab.my.canva.site"),
    },
    footnote:
      c.text(
        "days.footnote",
        "This is a preliminary itinerary and is subject to change. Transportation note: Cultured Ghana is not available for transportation during mission week (March 15–19).",
      ) || undefined,
  },

  highlights: {
    heading: c.text("highlights.heading", "The Sankofa"),
    accent: c.text("highlights.accent", "Difference"),
    items: [
      {
        title: c.text("highlights.1.title", "An exchange, in both directions"),
        description: c.text(
          "highlights.1.text",
          "Mission week runs both ways: one day Black in Rehab observes NSA, the next NSA observes Black in Rehab, followed by a full inservice day of training and feedback together.",
        ),
        icon: "users",
        image: c.image("highlights.1.photo", PHOTOS.speakingTeamWagmc),
      },
      {
        title: c.text("highlights.2.title", "Service beyond the clinic"),
        description: c.text(
          "highlights.2.text",
          "The Empower & Equip Community Impact Project takes books and school supplies to children, and hygiene and personal-care products to women, in a local community near Elmina.",
        ),
        icon: "heart",
        image: c.image("highlights.2.photo", PHOTOS.impactVolunteerChildren),
      },
      {
        title: c.text("highlights.3.title", "Heritage is part of the programme"),
        description: c.text(
          "highlights.3.text",
          "A guided visit to Elmina Castle opens the journey, alongside batik-making, an Accra city tour, a cooking experience, a craft market and Ghanaian drumming.",
        ),
        icon: "pin",
        image: c.image("highlights.3.photo", PHOTOS.ghanaQuoteWall),
      },
      {
        title: c.text("highlights.4.title", "Connection that lasts"),
        description: c.text(
          "highlights.4.text",
          "A welcome dinner hosted by NSA, a poolside social with NSA therapists, a meet and greet with area therapists, and a farewell dinner in African attire.",
        ),
        icon: "sun",
        image: c.image("highlights.4.photo", PHOTOS.ghanaLawn),
      },
    ],
    panel: {
      image: c.image("highlights.panel.photo", PHOTOS.ghanaKente),
      heading: c.text("highlights.panel.heading", "Mission"),
      accent: c.text("highlights.panel.accent", "Culture · Connection"),
      description: c.text(
        "highlights.panel.description",
        "Clinical exchange, service and culture, across twelve nights in Elmina and Accra.",
      ),
      perks: [
        c.text("highlights.panel.perks.1", "Lodging"),
        c.text("highlights.panel.perks.2", "Airport transfers"),
        c.text("highlights.panel.perks.3", "Ground transport"),
        c.text("highlights.panel.perks.4", "Welcome & farewell dinners"),
        c.text("highlights.panel.perks.5", "Site fees"),
        c.text("highlights.panel.perks.6", "Local hosts"),
      ],
    },
  },

  gallery: [
    c.image("gallery.1", PHOTOS.ghanaAirport),
    c.image("gallery.2", PHOTOS.ghanaCertificates),
    c.image("gallery.3", PHOTOS.ghanaFood),
    c.image("gallery.4", PHOTOS.ghanaCeremonyDetail),
    c.image("gallery.5", PHOTOS.ghanaNkrumahQuote),
  ],

  includes: {
    heading: c.text("includes.heading", "What the Programme"),
    accent: c.text("includes.accent", "Covers"),
    items: [
      c.text("includes.1", "Twelve nights of lodging in Elmina and Accra"),
      c.text("includes.2", "All ground transport for the duration of the programme"),
      c.text("includes.3", "Airport transfers on arrival and departure"),
      c.text("includes.4", "Scheduled breakfasts, plus the welcome and farewell dinners"),
      c.text("includes.5", "Mission week at Nature Sprout Academy"),
      c.text("includes.6", "Elmina Castle entry and guided visit"),
      c.text("includes.7", "Craft market visit and Cook Like a Local culinary experience"),
      c.text("includes.8", "Meet and greet with area therapists"),
      c.text("includes.9", "A Black In Rehab departure gift"),
      c.text("includes.10", "Black In Rehab hosts with you for the full programme"),
      // Spare slot: empty until the editor fills it in, so it does not show.
      c.text("includes.11", ""),
    ],
    cta: APPLY,
  },

  pricing: {
    heading: c.text("pricing.heading", "Reserve Your"),
    accent: c.text("pricing.accent", "Place"),
    subtitle: c.text("pricing.subtitle", "Land package — international airfare not included"),
    roomLabel: c.text("pricing.roomLabel", "Per person, shared double occupancy"),
    options: [
      {
        label: c.text("pricing.1.label", "Double"),
        price: c.text("pricing.1.price", "$3,750"),
        unit: c.text("pricing.1.unit", "per person"),
      },
      {
        // Spare slot (e.g. a single-occupancy price): shows once it has a label.
        label: c.text("pricing.2.label", ""),
        price: c.text("pricing.2.price", ""),
        unit: c.text("pricing.2.unit", ""),
      },
    ],
    cta: APPLY,
    note:
      c.text(
        "pricing.note",
        "Application and approval required. Book your place once your application has been approved.",
      ) || undefined,
  },

  steps: {
    id: "how-to-join",
    heading: c.text("steps.heading", "How to"),
    accent: c.text("steps.accent", "Join"),
    description:
      c.text(
        "steps.description",
        "Applications are reviewed by Black in Rehab Foundation, and space is first come, first served. Applying and booking are two separate steps.",
      ) || undefined,
    items: [
      {
        label: c.text("steps.1.label", "Step 1"),
        title: c.text("steps.1.title", "Apply"),
        description: c.text(
          "steps.1.text",
          "Submit your application for SANKOFA Ghana 2027. Our team reviews every application before a place is offered.",
        ),
        cta: APPLY,
      },
      {
        label: c.text("steps.2.label", "Step 2"),
        title: c.text("steps.2.title", "Book Your Place"),
        description: c.text(
          "steps.2.text",
          "Once your application has been approved, complete your registration and booking through our travel booking page.",
        ),
        cta: { label: c.text("steps.2.button", "REGISTER & BOOK"), href: BOOKING_URL },
      },
      {
        label: c.text("steps.3.label", "Accra Only"),
        title: c.text("steps.3.title", "Accra Only Experience"),
        description: c.text(
          "steps.3.text",
          "Join us in Accra only, March 13–22, 2027. Register and book through our travel booking page.",
        ),
        cta: { label: c.text("steps.3.button", "BOOK ACCRA ONLY"), href: ACCRA_BOOKING_URL },
      },
    ],
  },

  payLater: payLaterHref("ghana"),
  payLaterLabel: c.text("payLater.label", "Explore Travel Now, Pay Later Options"),

  info: {
    heading: c.text("info.heading", "Additional"),
    accent: c.text("info.accent", "Information"),
    blocks: [
      {
        title: c.text("info.notIncluded.title", "What's Not Included"),
        tone: "primary",
        bullets: [
          c.text("info.notIncluded.1", "International airfare to and from Accra (ACC)"),
          c.text("info.notIncluded.2", "Ghana entry visa and any associated fees"),
          c.text("info.notIncluded.3", "Travel insurance"),
          c.text("info.notIncluded.4", "Required vaccinations and any travel medication"),
          c.text("info.notIncluded.5", "Meals not listed as included"),
          c.text("info.notIncluded.6", "Items of a personal nature"),
        ],
      },
      {
        title: c.text("info.documents.title", "Travel Documents & Health"),
        tone: "dark",
        body: [
          c.text(
            "info.documents.paragraph1",
            "A valid passport is required. It should remain valid for at least six months beyond the return date, and reservations must be made in your full name exactly as it appears on the passport.",
          ),
          c.text(
            "info.documents.paragraph2",
            "Ghana requires proof of yellow fever vaccination on entry. Check with a travel health clinic well ahead of departure — some recommended vaccinations need several weeks.",
          ),
        ],
      },
      {
        title: c.text("info.accessibility.title", "Accessibility & Mobility"),
        tone: "primary",
        body: [
          c.text(
            "info.accessibility.paragraph1",
            "Parts of the programme involve uneven ground, stairs without handrails, and extended standing. Elmina Castle is a historic building with limited accessibility.",
          ),
          c.text(
            "info.accessibility.paragraph2",
            "If you need mobility assistance or any other accommodation, tell us before you book so we can go through the options with you rather than after.",
          ),
        ],
      },
      {
        title: c.text("info.insurance.title", "Travel Insurance"),
        tone: "dark",
        body: [
          c.text(
            "info.insurance.paragraph1",
            "Travel insurance is strongly recommended and is not included in the programme cost. Cover for medical care abroad, evacuation, and trip cancellation is the part that matters most on a trip like this.",
          ),
          c.text(
            "info.insurance.paragraph2",
            "Read any policy's terms before your final payment — cover usually becomes effective on receipt of the premium and may not be available afterwards.",
          ),
        ],
      },
    ],
  },

  closing: {
    title: c.text("closing.title", "Ready to Heal Beyond Borders?"),
    description: c.text(
      "closing.text",
      "Apply to join the SANKOFA Clinical and Cultural Exchange in Ghana. Applications are reviewed by Black in Rehab Foundation, and space is first come, first served.",
    ),
    // Straight to the application — applying is the first step to joining.
    cta: {
      label: c.text("closing.button", "HOW TO JOIN"),
      href: c.text(
        "buttons.applyLink",
        "https://www.cognitoforms.com/BlackInRehab1/SANKOFAMISSIONSHEALINGBEYONDBORDERSGHANA",
      ),
    },
    secondaryCta: {
      label: c.text("closing.secondaryButton", "See All Trips"),
      href: c.text("closing.secondaryButtonLink", "/trips"),
    },
    image: c.image("closing.photo", PHOTOS.ghanaJerseysGroup),
    eyebrow: c.text("closing.eyebrow", "SANKOFA Ghana 2027") || undefined,
  },
  };
}

export default async function GhanaPage() {
  const [sankofa, retreat, c, banner] = await Promise.all([
    getEvent(SANKOFA_SLUG),
    getEvent(RETREAT_SLUG),
    getPageContent("/trips/ghana", "Ghana"),
    getHero("/trips/ghana"),
  ]);
  return <TripDetail trip={buildGhana(sankofa, retreat, c)} banner={banner} />;
}
