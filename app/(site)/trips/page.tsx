import type { Metadata } from "next";
import Link from "next/link";

import { ArrowRight } from "lucide-react";

import { NAV_ICONS } from "@/components/navigation/SectionHub";
import PhotoCard from "@/components/ui/PhotoCard";
import PhotoSplitBand from "@/components/ui/PhotoSplitBand";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import TripsHeroSlideshow from "@/components/trips/TripsHeroSlideshow";
import { getEvents } from "@/lib/cms";
import { eventToTrip } from "@/lib/events";
import { PHOTOS, photoPosition } from "@/lib/images";
import { NAV_SECTIONS } from "@/lib/navigation";
import { externalProps } from "@/lib/donate";
import { getPageContent } from "@/lib/page-content";

/** Past events fall off the list on their own; re-check at least hourly. */
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "All Trips | Black In Rehab Foundation",
  description:
    "Every Black In Rehab trip in one place — conferences, wellness and leadership retreats, global service journeys, and local gatherings.",
};

/**
 * The all-trips index.
 *
 * Laid out after the reference the client supplied: a full-bleed welcome
 * banner with the greeting set in a panel floating over the photograph, then
 * an even grid of trips where every card carries the same four things in the
 * same order — photo, name, dates, place — and nothing else. The discipline is
 * the point: the cards are scannable precisely because none of them is allowed
 * to say more than its neighbours.
 *
 * Two deliberate departures from the reference. The palette is the site's own
 * gold-on-beige rather than the reference's red, so the page belongs to this
 * brand and works in dark mode; and the place line is set in italic Playfair
 * rather than a script face, which is the nearest thing the site's two fonts
 * can do without loading a third.
 *
 * Card content comes from the Events collection (dashboard → Content → Events) — add a trip there, not here.
 *
 * EDITABLE: the section headings, intros, buttons and photos are rows in
 * dashboard → Page Text & Photos → All Trips. The "Also in Trips" cards take
 * their titles and descriptions from the menu (`lib/navigation.ts`).
 */
/*
  What the banner rotates through: the dated events, in the order they happen.

  "Year-Round" and "Coming Soon" are deliberately excluded. A rotation headed
  "Upcoming" that lands on a trip with no date, or one with no date yet, is
  answering a question nobody asked — those still appear in the grid below,
  which is where a visitor goes to see everything.
*/
/**
 * The section's pages as photo cards. Titles, descriptions and icons come
 * from `lib/navigation.ts` so they match the menu; the photos are chosen so
 * none repeats a card in the grid above.
 */
const SECTION = NAV_SECTIONS.find((section) => section.href === "/trips");

export default async function TripsPage() {
  const [events, c] = await Promise.all([
    getEvents(),
    getPageContent("/trips", "All Trips"),
  ]);
  // Read from the Events collection; see `eventToTrip` in lib/events.ts.
  const TRIPS = events.map(eventToTrip);
  const UPCOMING = TRIPS.filter((trip) => trip.status === "Open");

  const SECTION_PHOTOS: Record<string, string> = {
    "/trips/upcoming-events": c.image("beyond.upcomingEventsPhoto", PHOTOS.conferenceGroupBranded),
    "/trips/global": c.image("beyond.globalPhoto", PHOTOS.ghanaFreedomArch),
    "/trips/ambassador-meetups": c.image("beyond.ambassadorMeetupsPhoto", PHOTOS.retreatDinner),
  };
  const cardButton = c.text("trips.cardButton", "LEARN MORE");
  const tripsEyebrow = c.text("trips.eyebrow", "Every Trip");
  const tripsIntro = c.text(
    "trips.intro",
    "Conferences, retreats, global experiences, and local gatherings — in the order they happen.",
  );
  const beyondEyebrow = c.text("beyond.eyebrow", "Also in Trips");
  const beyondIntro = c.text(
    "beyond.intro",
    "The calendar, the global programme, and the gatherings that happen closer to home.",
  );
  const closingEyebrow = c.text("closing.eyebrow", "Find Your Trip");
  const closingText = c.text(
    "closing.text",
    "Tell us what you are hoping to get out of a trip — rest, service, leadership, or simply a room full of people who understand the work — and we will point you to the right one.",
  );
  const closingButton = c.text("closing.button", "TALK TO US");
  const closingButtonLink = c.text("closing.buttonLink", "/contact");
  const closingSecondary = c.text("closing.secondaryButton", "See What's Next");
  const closingSecondaryLink = c.text("closing.secondaryButtonLink", "/trips/upcoming-events");

  return (
    <div className="min-h-screen bg-background">
      {/* ---- Upcoming events ------------------------------------------- */}
      {UPCOMING.length > 0 && (
        <TripsHeroSlideshow
          trips={UPCOMING}
          labels={{
            eyebrow: c.text("slideshow.eyebrow", "Upcoming Events"),
            viewDetails: c.text("slideshow.viewDetails", "View details"),
          }}
        />
      )}

      {/* ---- The grid --------------------------------------------------- */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="mb-12 max-w-2xl">
            {tripsEyebrow && <p className="eyebrow mb-5">{tripsEyebrow}</p>}
            <h2 className="display-2 text-foreground">{c.text("trips.heading", "Upcoming Events & Trips")}</h2>
            {tripsIntro && (
              <p className="mt-5 text-lg leading-relaxed text-muted">
                {tripsIntro}
              </p>
            )}
          </Reveal>
          <Stagger className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
            {TRIPS.map((trip) => (
              <StaggerItem key={trip.slug} className="flex">
                <Link
                  href={trip.href}
                  {...externalProps(trip.href)}
                  className="card card-hover group flex w-full flex-col overflow-hidden text-center"
                >
                  <div className="relative h-52 overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={trip.image}
                      alt={trip.blurb}
                      loading="lazy"
                      className={`photo photo-hover-lift h-full w-full object-cover ${photoPosition(trip.image)} transition-transform duration-700 group-hover:scale-[1.07]`}
                    />

                    {trip.status !== "Open" && (
                      <span className="chip chip-dark absolute right-4 top-4 uppercase tracking-wider">
                        {trip.status}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-1 flex-col items-center px-7 pb-8 pt-7">
                    <h2 className="font-serif text-xl font-bold uppercase leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary">
                      {trip.title}
                    </h2>

                    <p className="mt-3 text-sm text-muted">{trip.dates}</p>

                    <p className="mt-2 font-serif text-lg italic text-primary">
                      {trip.location}
                    </p>

                    {/* A span, not a nested <a> — the whole card is already
                        the link. It carries the button styling so the grid
                        keeps the reference layout's rhythm. */}
                    {cardButton && (
                      <span className="btn btn-primary mt-6 min-h-0! px-6 py-2.5 text-xs tracking-[0.12em]">
                        {cardButton}
                      </span>
                    )}
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ---- The rest of the section, as photo cards ----------------------- */}
      {SECTION && (
        <section className="section border-t border-border bg-surface">
          <div className="container mx-auto px-4 md:px-6">
            <Reveal className="mb-12 max-w-2xl">
              {beyondEyebrow && <p className="eyebrow mb-5">{beyondEyebrow}</p>}
              <h2 className="display-2 text-foreground">{c.text("beyond.heading", "Beyond the Trip List")}</h2>
              {beyondIntro && (
                <p className="mt-5 text-lg leading-relaxed text-muted">
                  {beyondIntro}
                </p>
              )}
            </Reveal>
            <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {SECTION.children.map((child) => (
                <StaggerItem key={child.href} className="flex">
                  <PhotoCard
                    image={SECTION_PHOTOS[child.href] ?? c.image("beyond.otherPhoto", PHOTOS.conferenceCelebration)}
                    icon={NAV_ICONS[child.icon]}
                    title={child.label}
                    href={child.href}
                  >
                    {child.description}
                  </PhotoCard>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      )}

      <PhotoSplitBand image={c.image("closing.photo", PHOTOS.retreatGroupOutdoors)} imageSide="left">
        {closingEyebrow && <p className="eyebrow eyebrow-on-dark mb-5">{closingEyebrow}</p>}
        <h2 className="display-2 text-white">{c.text("closing.heading", "Not Sure Where to Start?")}</h2>
        {closingText && (
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">
            {closingText}
          </p>
        )}
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          {closingButton && (
            <Link href={closingButtonLink} {...externalProps(closingButtonLink)} className="btn btn-primary btn-lg group">
              {closingButton} <ArrowRight className="btn-arrow h-5 w-5" />
            </Link>
          )}
          {closingSecondary && (
            <Link href={closingSecondaryLink} {...externalProps(closingSecondaryLink)} className="btn btn-on-dark btn-lg">
              {closingSecondary}
            </Link>
          )}
        </div>
      </PhotoSplitBand>
    </div>
  );
}
