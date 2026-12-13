import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";

import GhanaMap from "@/components/trips/GhanaMap";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";
import Reveal from "@/components/motion/Reveal";

/**
 * The Sankofa Return band on the home page: the map on the left, the
 * programme on the right.
 *
 * WHAT THIS REPLACED. It used to be a four-card grid of destinations — Ghana,
 * Jamaica, Kenya, Tanzania. Three of those are not in the client's calendar
 * and came out, which left one photograph stranded in a row built for four and
 * a half-empty section under a full-width heading. A single confirmed
 * destination does not want a grid; it wants to be shown where it is.
 *
 * The map earns the left half in a way a fourth photograph of the same trip
 * would not: the programme is named for a return to a specific place, and most
 * visitors cannot put Ghana on a map of Africa. Accra and Cape Coast are
 * marked because those are the two stops the March trip actually makes.
 *
 * The copy on the right is unchanged — it is the client's framing of the
 * programme, and only its position moved.
 *
 * Editable in Page Text & Photos → Homepage (the globalTrips.* rows).
 */
export default async function GlobalTrips() {
  const c = await getPageContent("/", "Homepage");
  const eyebrow = c.text("globalTrips.eyebrow", "Across the Diaspora");
  const subheading = c.text(
    "globalTrips.subheading",
    "Ghana 2027 · Advancing Health and Healing Across the African Diaspora",
  );
  const paragraph = c.text(
    "globalTrips.paragraph",
    "A global initiative connecting rehabilitation and wellness professionals of the African Diaspora through clinical education, community engagement, cultural exchange, and sustainable partnerships. Our journey begins in Ghana—building connections and a model for continued collaboration throughout Africa and across the Diaspora.",
  );
  const trips = [
    {
      name: c.text("globalTrips.1.name", "Sankofa Return"),
      detail: c.text("globalTrips.1.detail", "March 10–22, 2027 · Accra & Elmina"),
      href: c.text("globalTrips.1.link", "/trips/ghana#sankofa-return"),
    },
    {
      name: c.text("globalTrips.2.name", "Ghana Retreat 2.0"),
      detail: c.text("globalTrips.2.detail", "Details coming soon"),
      href: c.text("globalTrips.2.link", "/trips/ghana#ghana-retreat-2"),
    },
  ].filter((trip) => trip.name);
  const button = c.text("globalTrips.button", "EXPLORE THE PROGRAMME");

  return (
    <section className="section bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          {/* ---- The map ------------------------------------------------ */}
          <Reveal direction="right">
            {/*
              Allowed to fill the column from `lg` up. It was capped at
              `max-w-lg`, which on a wide screen left the country a stamp in
              the middle of half a page — and the drawing itself was mostly
              empty margin at the time. Both are fixed; the cap only remains
              on small screens, where the column is the whole width.
            */}
            <div className="mx-auto w-full max-w-md sm:max-w-lg lg:max-w-none">
              <GhanaMap image={c.image("globalTrips.mapPhoto", PHOTOS.ghanaFreedomArch)} />
            </div>
          </Reveal>

          {/* ---- The programme ------------------------------------------ */}
          <Reveal direction="left" delay={0.1}>
            {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}

            <h2 className="display-2 text-foreground">
              {c.text("globalTrips.heading", "Sankofa Return: Clinical & Cultural Exchange")}
            </h2>

            {subheading && (
              <p className="mt-4 font-serif text-lg font-semibold text-primary">{subheading}</p>
            )}

            {paragraph && <p className="mt-5 text-lg leading-relaxed text-muted">{paragraph}</p>}

            {/*
              Both 2027 gatherings, linked to their own anchors on the Ghana
              page — the same split the trips calendar makes, so a visitor who
              arrives from here lands on the one they picked.
            */}
            {trips.length > 0 && (
              <ul className="mt-8 space-y-3">
                {trips.map((trip) => (
                  <li key={trip.href + trip.name}>
                    <Link
                      href={trip.href}
                      className="group flex items-start gap-3 text-foreground transition-colors hover:text-primary"
                    >
                      <MapPin
                        className="mt-1 h-4 w-4 shrink-0 text-primary"
                        aria-hidden="true"
                      />
                      <span>
                        <span className="font-semibold">{trip.name}</span>
                        {trip.detail && <span className="text-muted"> · {trip.detail}</span>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}

            {button && (
              <Link
                href={c.text("globalTrips.buttonLink", "/trips/ghana")}
                className="btn btn-primary btn-lg group mt-10"
              >
                {button}
                <ArrowRight className="btn-arrow h-5 w-5" aria-hidden="true" />
              </Link>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
