import Link from "next/link";
import { ArrowRight, Calendar, Clock, Globe2, MapPin } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import PhotoSplitBand from "@/components/ui/PhotoSplitBand";
import FillerImage from "@/components/ui/FillerImage";
import { PHOTOS, photoPosition } from "@/lib/images";
import { externalProps } from "@/lib/donate";
import { getEvents } from "@/lib/cms";
import { getPageContent } from "@/lib/page-content";
import {
  eventCategory,
  eventFormat,
  eventHref,
  eventImage,
  formatEventDate,
  type EventFormat,
} from "@/lib/events";

/** Past events fall off the list on their own; re-check at least hourly. */
export const revalidate = 3600;

const FORMAT_STYLES: Record<EventFormat, string> = {
  "In Person": "bg-primary/10 text-primary",
  Virtual: "bg-secondary/10 text-secondary dark:bg-primary/10 dark:text-primary",
  Hybrid: "bg-accent/15 text-primary",
};

/**
 * A card is a link when the event has a page, and a plain container when it
 * does not. Two wrappers rather than one because the featured card and the
 * grid cards carry different classes; the bodies stay inline as they were.
 */
function FeaturedWrapper({
  href,
  children,
}: {
  href?: string;
  children: React.ReactNode;
}) {
  const className =
    "grid grid-cols-1 lg:grid-cols-2 card rounded-3xl overflow-hidden";

  return href ? (
    <Link href={href} {...externalProps(href)} className={`group ${className} card-hover`}>
      {children}
    </Link>
  ) : (
    <div className={className}>{children}</div>
  );
}

function CardWrapper({
  href,
  children,
}: {
  href?: string;
  children: React.ReactNode;
}) {
  const className = "card card-sunken overflow-hidden flex flex-col";

  return href ? (
    <Link href={href} {...externalProps(href)} className={`group ${className} card-hover`}>
      {children}
    </Link>
  ) : (
    <div className={className}>{children}</div>
  );
}

export const metadata = {
  title: "Upcoming Events | Black In Rehab Foundation",
  description:
    "Conferences, retreats, global experiences and local meetups: everything on the Black in Rehab calendar in one place.",
};

/**
 * The calendar, read from the Events collection (dashboard → Content → Events).
 * Published, not yet finished, the pinned or earliest event first.
 *
 * EDITABLE: the banner is Page Banners → /trips/upcoming-events; the section
 * headings, empty-calendar note, link labels and the closing band are rows in
 * dashboard → Page Text & Photos → Upcoming Events. The event cards come from
 * the events themselves.
 */
export default async function UpcomingEventsPage() {
  const [events, c] = await Promise.all([
    getEvents(),
    getPageContent("/trips/upcoming-events", "Upcoming Events"),
  ]);
  const toBeAnnounced = c.text("events.timeTba", "To be announced");
  const viewDetails = c.text("featured.viewDetails", "View event details");
  const emptyText = c.rich(
    "empty.text",
    "New dates are added regularly. [Contact our events team](/contact) to be told first.",
    { linkClassName: "text-primary font-semibold" },
  );
  const closingEyebrow = c.text("closing.eyebrow", "Stay in the Loop");
  const closingText = c.text(
    "closing.text",
    "Members hear about new events, early-bird pricing, and travel deposits before anyone else.",
  );
  const closingButton = c.text("closing.button", "JOIN THE MOVEMENT");
  const closingButtonLink = c.text("closing.buttonLink", "/get-involved");
  const closingSecondary = c.text("closing.secondaryButton", "Contact Our Events Team");
  const closingSecondaryLink = c.text("closing.secondaryButtonLink", "/contact");

  const [featured, ...rest] = events.map((event) => ({
    id: event.id,
    title: event.title,
    category: eventCategory(event),
    date: formatEventDate(event),
    time: event.timeNote?.trim() || toBeAnnounced,
    location: event.location,
    format: eventFormat(event),
    image: eventImage(event),
    href: eventHref(event),
    description: event.summary,
  }));

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/trips/upcoming-events"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Upcoming Events & Trips", href: "/trips" },
          { label: "Upcoming Events" },
        ]}
        title="Upcoming"
        highlight="Events"
        description="Conferences, retreats, global experiences, and local meetups. Everything on the Black in Rehab calendar, in one place."
        image={PHOTOS.conferenceSession}
      />

      {!featured && (
        <section className="section bg-background">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <SectionHeading
              eyebrow={c.text("empty.eyebrow", "Next Up")}
              title={c.text("empty.heading", "No Events on the Calendar Yet")}
              className="mb-6"
            />
            {emptyText && <p className="text-muted">{emptyText}</p>}
          </div>
        </section>
      )}

      {/* Featured */}
      {featured && (
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("featured.eyebrow", "Next Up")}
            title={c.text("featured.heading", "First on the Calendar")}
            className="mb-12"
          />
          {/* An event with no page of its own renders as a plain container.
              A card that looks clickable and goes nowhere is the worse of the
              two failures, so both branches share `FeaturedBody` below. */}
          <FeaturedWrapper href={featured.href}>
            <FillerImage
              src={featured.image}
              alt={featured.title}
              className={photoPosition(featured.image)}
              wrapperClassName="h-64 lg:h-full min-h-72"
              zoomOnHover
            />
            <div className="p-10 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span className="text-primary text-xs font-bold uppercase tracking-widest">
                  {featured.category}
                </span>
                <span
                  className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${FORMAT_STYLES[featured.format]}`}
                >
                  {featured.format}
                </span>
              </div>
              <h3 className="display-2 text-foreground mb-4 group-hover:text-primary transition-colors">
                {featured.title}
              </h3>
              <p className="text-muted leading-relaxed mb-8">{featured.description}</p>
              <div className="flex flex-wrap gap-6 text-sm text-muted mb-8">
                <span className="flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-primary" /> {featured.date}
                </span>
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" /> {featured.location}
                </span>
              </div>
              {featured.href && viewDetails && (
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-primary">
                  {viewDetails} <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </div>
          </FeaturedWrapper>
        </div>
      </section>
      )}

      {/* The rest */}
      {rest.length > 0 && (
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("calendar.eyebrow", "The Calendar")}
            title={c.text("calendar.heading", "Everything Else on the Books")}
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {rest.map((event) => (
              <CardWrapper key={event.id} href={event.href}>
                <FillerImage
                  src={event.image}
                  alt={event.title}
                  className={photoPosition(event.image)}
                  wrapperClassName="h-44"
                  zoomOnHover
                  overlay="soft"
                />
                <div className="p-7 flex-1 flex flex-col">
                  <div className="flex flex-wrap items-center gap-2 mb-4">
                    <span className="text-primary text-xs font-bold uppercase tracking-widest">
                      {event.category}
                    </span>
                    <span
                      className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${FORMAT_STYLES[event.format]}`}
                    >
                      {event.format}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-muted text-sm leading-relaxed flex-1 mb-6">
                    {event.description}
                  </p>
                  <div className="space-y-2 text-xs text-muted">
                    <span className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-primary" /> {event.date}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-primary" /> {event.time}
                    </span>
                    <span className="flex items-center gap-2">
                      {event.format === "Virtual" ? (
                        <Globe2 className="w-3.5 h-3.5 text-primary" />
                      ) : (
                        <MapPin className="w-3.5 h-3.5 text-primary" />
                      )}
                      {event.location}
                    </span>
                  </div>
                </div>
              </CardWrapper>
            ))}
          </div>
        </div>
      </section>
      )}

      <PhotoSplitBand image={c.image("closing.photo", PHOTOS.retreatGroupOutdoors)} imageSide="left">
        {closingEyebrow && <p className="eyebrow eyebrow-on-dark mb-5">{closingEyebrow}</p>}
        <h2 className="display-2 text-white">{c.text("closing.heading", "Never Miss a Date")}</h2>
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
