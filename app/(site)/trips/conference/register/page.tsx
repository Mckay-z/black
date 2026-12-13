import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { ArrowRight, CalendarClock } from "lucide-react";
import { getEvent } from "@/lib/cms";
import { eventBookingUrl, formatEventDate } from "@/lib/events";
import { getPageContent } from "@/lib/page-content";

const SLUG = "6th-annual-conference-and-retreat-2027";

export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const event = await getEvent(SLUG);
  return {
    title: `Booking Coming Soon | ${event.title} | Black in Rehab Foundation`,
    description: `Booking for the ${event.title} in ${event.location} is coming soon.`,
    robots: { index: false },
  };
}

/**
 * Booking is not open for the 6th Annual Conference & Retreat.
 *
 * This route used to hold a live registration form with ticket prices nobody
 * had confirmed. The client's revision asks for "Booking Coming Soon" and no
 * active booking link until one is supplied, so the form is gone rather than
 * left taking submissions for an event that cannot yet be booked. The URL
 * still resolves — an old link lands on an honest notice instead of a 404 —
 * and is kept out of search results.
 *
 * When booking opens, point the conference page's actions at the supplied
 * booking link; this route can then redirect there or be removed.
 *
 * EDITABLE: the notice's wording and buttons are rows in dashboard → Page
 * Text & Photos → Conference Booking. The event's name, dates and place come
 * from the event (Content → Events).
 */
export default async function ConferenceRegisterPage() {
  const [event, c] = await Promise.all([
    getEvent(SLUG),
    getPageContent("/trips/conference/register", "Conference Booking"),
  ]);
  // Once the dashboard has a booking link and registration is open, this page
  // is no longer needed: send anyone with the old link straight to booking.
  const bookingUrl = eventBookingUrl(event);
  if (bookingUrl) redirect(bookingUrl);

  const noticeTitle = c.text("notice.title", "Booking is not open yet");
  const noticeText = c.text(
    "notice.text",
    "Booking for the {title} will be shared on the event page as soon as it is available.",
    { title: event.title },
  );
  const detailsButton = c.text("buttons.details", "View Event Details");
  const detailsLink = c.text("buttons.detailsLink", "/trips/conference");
  const sponsorButton = c.text("buttons.sponsor", "Sponsorship Inquiry");
  const sponsorLink = c.text("buttons.sponsorLink", "/contact");

  return (
    <div className="bg-background min-h-screen">
      <section className="section bg-surface border-b border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl">
          <div className="flex items-center gap-2 text-sm font-medium text-primary mb-6">
            <Link href="/trips/conference" className="hover:text-primary-hover">
              {event.title}
            </Link>
            <span>/</span>
            <span className="text-foreground">{c.text("header.crumb", "Booking")}</span>
          </div>
          <h1 className="display-2 text-foreground mb-4">
            {c.text("header.heading", "Booking Coming Soon")}
          </h1>
          <p className="text-muted">{formatEventDate(event)} · {event.location}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl">
          <div className="card p-10 text-center">
            <CalendarClock className="w-10 h-10 text-primary mx-auto mb-5" aria-hidden="true" />
            {noticeTitle && <p className="text-foreground font-bold mb-2">{noticeTitle}</p>}
            {noticeText && (
              <p className="text-muted text-sm leading-relaxed max-w-md mx-auto">
                {noticeText}
              </p>
            )}
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              {detailsButton && (
                <Link href={detailsLink} className="btn btn-primary group">
                  {detailsButton} <ArrowRight className="btn-arrow w-4 h-4" />
                </Link>
              )}
              {sponsorButton && (
                <Link href={sponsorLink} className="btn btn-outline">
                  {sponsorButton}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
