import type { Metadata } from "next";
import Link from "next/link";
import fs from "fs";
import path from "path";
import {
  ArrowRight,
  CalendarDays,
  ChevronRight,
  Gift,
  HeartHandshake,
  Sparkles,
  UtensilsCrossed,
  Users,
} from "lucide-react";

import FillerImage from "@/components/ui/FillerImage";
import SocialLinks from "@/components/navigation/SocialLinks";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { getEvent, getHero, getSiteSettings, imageUrl } from "@/lib/cms";
import { externalProps } from "@/lib/donate";
import { PHOTOS } from "@/lib/images";
import { getPageContent, type PageContent } from "@/lib/page-content";
import { eventDescription } from "@/lib/events";
import EventDescription from "@/components/events/EventDescription";

/**
 * The Connection Table™: Indianapolis — the ASHA 2026 dinner sales page.
 *
 * Built from the client's creative brief, which asked for the AOTA dinner page
 * as a reference point and then for something deliberately unlike it: warm,
 * intimate and experience-led rather than a conference flyer. Two decisions
 * follow from that and are worth stating, because they are what makes this
 * page look different from every other interior page on the site.
 *
 *   1. It does NOT use `PageHero`. That component is the site's standard
 *      interior banner — left-aligned headline on a black ground — and it is
 *      right for `/trips/ghana`. This page opens like an invitation instead:
 *      centred, on a photograph, with the city set under a rule.
 *
 *      It still carries `PageHero`'s breadcrumb, in the same markup and the
 *      same colours, sitting left of the centred composition. Most of this
 *      page's traffic arrives cold from an Instagram link with no history to
 *      go back through, which is an argument for the trail rather than
 *      against it: it is the only route up into the rest of the site above
 *      the fold.
 *
 *   2. Every dark band is `.section-espresso`, not `.section-dark`. Same
 *      contract, brown ground instead of black — see the note beside it in
 *      `globals.css`. The brief asked for the brand's brown/cream side; the
 *      gold, the cream text and the card treatment are the site's own.
 *
 * ── The series ──────────────────────────────────────────────────────────
 *
 * The client wants The Connection Table to travel to other cities and
 * conferences, so the route is `/connection-table/<city>` rather than a
 * top-level `/asha-dinner`. A second city is a copy of this file with new
 * content constants, and `/connection-table` redirects here until there is
 * more than one to choose between (see `next.config.ts`).
 *
 * ── What still needs the client ─────────────────────────────────────────
 *
 * Both are one-line edits below, and both are marked at the constant:
 *
 *   MENU       The entrée options from Kountry Kitchen. The brief says these
 *              are coming in a separate email once confirmed. The section
 *              renders a holding line while the list is empty rather than
 *              inventing dishes for a real restaurant.
 *
 *   RESERVE_URL  The checkout link. Nothing on this site takes card payments
 *              itself — `/community/students` sells through Stripe payment
 *              links and that is the established route — so the buttons point
 *              at a hosted checkout. Until one exists they point at the ticket
 *              panel, which says when sales open instead of 404-ing.
 *
 * ── Checkout: what the payment link has to collect ──────────────────────
 *
 * The brief is specific that the entrée must be captured per ticket and must
 * be impossible to skip, so the restaurant can be given a final count. A
 * Stripe payment link collects name and email natively and allows three
 * custom fields, which is exactly the three the brief asks for:
 *
 *   1. Meal Selection ......... dropdown, REQUIRED, one option per entrée
 *   2. Profession ............. dropdown, REQUIRED — SLP / SLPA / Student
 *   3. Food Allergies or
 *      Dietary Restrictions ... text, optional
 *
 * Set "Limit the number of payments" to the seat count so the link closes
 * itself when the room is full, and leave quantity at one per checkout — a
 * guest buying two seats on one transaction can only answer the meal question
 * once, which loses the per-attendee count the whole requirement exists for.
 * Each answer then appears against its own line in the Stripe payments export.
 *
 * ── Editable in the dashboard ───────────────────────────────────────────
 *
 * Every heading, paragraph, list item, button label and fallback photo below
 * is a row in dashboard → Page Text & Photos → The Connection Table (the
 * c.text / c.image calls). The banner is Page Banners →
 * /connection-table/indianapolis: its description replaces the tagline, its
 * photo replaces the background clip, and its button (label + link) replaces
 * the hero's Reserve button. The event's title and Description come from
 * Content → Events. The `menu.N` rows ship empty so the client can list the
 * entrées without a code change.
 *
 * Not editable here: the checkout link and the "Coming Soon" switch
 * (`RESERVE_URL`, `POSTPONED`), and the dinner photographs read from
 * `public/photos/dinners`, which are files on disk rather than CMS photos.
 */

// ── The series ──────────────────────────────────────────────────────────
// The client's 2027 series copy, verbatim. Dates beyond the month, venues and
// prices are not confirmed, so none are shown. The list itself
// (`EXPERIENCES_2027`) is inside the page component, where each line is
// editable in the dashboard. SERIES_TAGLINE here is for the share card only;
// the copy on the page is the `hero.tagline` row.
const SERIES_TAGLINE =
  "Where Black rehabilitation professionals connect, celebrate, and build community beyond the conference floor";

/**
 * The hosted checkout. `null` until the client supplies it — see the block
 * comment above for what the link needs to collect.
 *
 * Read from the environment first so the link can be swapped on the host
 * without a deploy, which matters on a page whose seats can sell out mid-week.
 */
const RESERVE_URL: string | null =
  process.env.NEXT_PUBLIC_CONNECTION_TABLE_URL || null;

/**
 * Registration stays closed until the 2027 dates are confirmed. While this is
 * true every Reserve button reads "Coming Soon" and does nothing — even if
 * `RESERVE_URL` is set on the host. To open sales: set this to false and set
 * the checkout link.
 */
const POSTPONED = true;

// The entrées (MENU), the ticket inclusions (INCLUDES), the word wall
// (THE_ROOM) and the breadcrumb trail (BREADCRUMBS) live inside the page
// component, so each line can be read from the dashboard.

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.blackinrehab.com"
).replace(/\/$/, "");

const EVENT_SLUG = "the-connection-table";

export const revalidate = 3600;

/** The page's name comes from the event in the dashboard (Content → Events). */
export async function generateMetadata(): Promise<Metadata> {
  const event = await getEvent(EVENT_SLUG);
  return {
    title: `${event.title} | Black In Rehab Foundation`,
    description: `${SERIES_TAGLINE}.`,
    // Most of this page's traffic arrives from an Instagram link, where the
    // share card is the first impression rather than the page itself.
    openGraph: {
      title: event.title,
      description: `${SERIES_TAGLINE}.`,
      url: `${SITE_URL}/connection-table/indianapolis`,
      type: "website",
      images: [{ url: `${SITE_URL}${PHOTOS.connectionTableFriends}` }],
    },
  };
}

/**
 * The registration button.
 *
 * One component for all four placements so the copy can differ while the
 * destination cannot drift between them. With a checkout configured it is an
 * external `<a>` — the destination is off-site, so a `next/link` would only
 * prefetch a route that does not exist. Without one it drops the visitor at
 * the ticket panel, which tells them when sales open.
 */
function ReserveButton({
  c,
  label,
  variant = "primary",
  className = "",
}: {
  c: PageContent;
  label: string;
  variant?: "primary" | "on-dark";
  className?: string;
}) {
  const classes = `btn btn-${variant} btn-lg group ${className}`;

  if (POSTPONED) {
    const comingSoon = c.text("buttons.comingSoon", "REGISTRATION COMING SOON");
    if (!comingSoon) return null;
    return (
      <span aria-disabled="true" className={`${classes} pointer-events-none opacity-60`}>
        {comingSoon}
      </span>
    );
  }

  if (!label) return null;

  if (!RESERVE_URL) {
    return (
      <Link href="#tickets" className={classes}>
        {label}
        <ArrowRight className="btn-arrow w-5 h-5" />
      </Link>
    );
  }

  return (
    <a
      href={RESERVE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={classes}
    >
      {label}
      <ArrowRight className="btn-arrow w-5 h-5" />
    </a>
  );
}

/**
 * "Limited seats", said once per band at most and never with a countdown.
 *
 * The brief wanted the scarcity felt without the page turning salesy, so it is
 * a quiet line of small caps with a gold dot rather than a banner.
 */
function SeatsNote({ c, className = "" }: { c: PageContent; className?: string }) {
  const note = c.text("buttons.seatsNote", "Limited seats available");
  if (!note) return null;
  return (
    <p
      className={`inline-flex items-center gap-2.5 text-[0.8125rem] font-semibold uppercase tracking-[0.18em] text-primary ${className}`}
    >
      <span
        aria-hidden="true"
        className="h-1.5 w-1.5 rounded-full bg-primary"
      />
      {note}
    </p>
  );
}

/**
 * The photographs either side of the "Come alone" clip, named rather than
 * taken by index: the folder also holds 50 MB PNG exports, and these four are
 * not used anywhere else on the page.
 */
const EMBRACE_SIDE_PHOTOS = [
  ["Photo Jun 23 2025, 5 03 07 PM.jpg", "Photo Jun 23 2025, 5 41 51 PM.jpg"],
  ["Photo Jun 23 2025, 5 36 24 PM.jpg", "Photo Jun 23 2025, 5 09 32 PM.jpg"],
];

export default async function ConnectionTableIndianapolisPage() {
  const [settings, event, c, banner] = await Promise.all([
    getSiteSettings(),
    getEvent(EVENT_SLUG),
    getPageContent("/connection-table/indianapolis", "The Connection Table"),
    getHero("/connection-table/indianapolis"),
  ]);
  // The ™ is set small and raised, so it is split off the stored title.
  const eventName = event.title.replace(/™\s*$/, "").trim();
  const description = eventDescription(event);

  const dinnersDir = path.join(process.cwd(), "public", "photos", "dinners");
  let dinnerMedia: string[] = [];
  try {
    dinnerMedia = fs.readdirSync(dinnersDir).filter((f) => !f.startsWith("."));
  } catch {}

  const vids = dinnerMedia.filter((f) => f.toLowerCase().endsWith(".mp4") || f.toLowerCase().endsWith(".mov"));
  const imgs = dinnerMedia.filter((f) => f.toLowerCase().match(/\.(jpg|jpeg|png|webp)$/));

  const heroVideo = vids.find(v => v.toLowerCase().includes('mp4'));
  const embraceVideo = vids.find(v => v.toLowerCase().includes('mov'));

  // ── Hero (Page Banner overrides) ──────────────────────────────────────
  // Most visuals here come from public/photos/dinners (files on disk). A photo
  // the editor picks in the dashboard — the banner photo, or any of the
  // "… photo" rows — is an explicit choice, so it wins over the clip or folder
  // photo in that spot. Unedited rows return their default, which is how an
  // edit is told apart (`picked`).
  const picked = (value: string, shipped: string) => (value && value !== shipped ? value : "");
  const bannerPhoto = imageUrl(banner?.image, "");
  const heroRow = c.image("hero.photo", PHOTOS.connectionTableFriends);
  const heroOverride = bannerPhoto || picked(heroRow, PHOTOS.connectionTableFriends);
  const heroPhoto = heroOverride || heroRow;
  const invitationRow = c.image("invitation.photo", PHOTOS.connectionTableGroup);
  const invitationPick = picked(invitationRow, PHOTOS.connectionTableGroup);
  const invitationPhoto2 = c.image("invitation.photo2", "");
  const invitationPhoto3 = c.image("invitation.photo3", "");
  const invitationPhoto4 = c.image("invitation.photo4", "");
  const includesPhoto = c.image("includes.photo", "");
  const menuPhoto = c.image("menu.photo", "");
  const embraceRow = c.image("embrace.photo", PHOTOS.connectionTableEmbrace);
  const embracePick = picked(embraceRow, PHOTOS.connectionTableEmbrace);
  const aboutRow = c.image("about.photo", PHOTOS.connectionTableChampagne);
  const aboutPick = picked(aboutRow, PHOTOS.connectionTableChampagne);
  const aboutPhoto2 = c.image("about.photo2", "");
  const heroTagline =
    banner?.description ||
    c.text(
      "hero.tagline",
      "Where Black rehabilitation professionals connect, celebrate, and build community beyond the conference floor",
    );
  // The banner's button replaces the hero's Reserve button only when both a
  // label and a link are filled in — the other three Reserve buttons keep the
  // checkout / "Coming Soon" behaviour above.
  const bannerCta =
    banner?.ctaLabel && banner?.ctaHref
      ? { label: banner.ctaLabel, href: banner.ctaHref }
      : null;
  const heroParagraph1 = c.text(
    "hero.paragraph1",
    "The Connection Table is Black in Rehab’s signature networking dinner series, with separate experiences hosted during the national conferences of the American Physical Therapy Association (APTA CSM), American Occupational Therapy Association (AOTA), and American Speech-Language-Hearing Association (ASHA).",
  );
  const heroParagraph2 = c.text(
    "hero.paragraph2",
    "Each experience brings together Black rehabilitation professionals, assistants, and students for an elevated evening of meaningful connections, celebration, and community with others who understand their journeys.",
  );
  const refrain = [
    c.text("refrain.1", "Dinner"),
    c.text("refrain.2", "Conversation"),
    c.text("refrain.3", "Community"),
    c.text("refrain.4", "Connection"),
  ].filter(Boolean);

  /**
   * Breadcrumb trail.
   *
   * Trips, not Get Involved: the evening is already listed in `lib/trips.ts`
   * and on `/trips/upcoming-events`, so this is the section a visitor lands
   * back in if they follow the trail up. The last crumb drops the city — the
   * headline two lines below it says Indianapolis in 40px, and repeating it
   * here only makes the trail wrap on a phone.
   */
  const BREADCRUMBS: { label: string; href?: string }[] = [
    { label: c.text("breadcrumbs.1", "Home"), href: "/" },
    { label: c.text("breadcrumbs.2", "Upcoming Events & Trips"), href: "/trips" },
    { label: c.text("breadcrumbs.3", "The Connection Table") },
  ].filter((crumb) => crumb.label);

  // ── The invitation ────────────────────────────────────────────────────
  const invitationParagraphs = [
    c.text(
      "invitation.paragraph1",
      "Some of the best connections at a conference don’t happen during the sessions.",
    ),
    c.text(
      "invitation.paragraph2",
      "The Connection Table brings Black SLPs and future SLPs from across the country together for an intimate evening of great food, genuine conversation, and relationships that can continue long after ASHA ends.",
    ),
  ].filter(Boolean);
  const invitationQuote = c.text(
    "invitation.quote",
    "Whether you’re coming alone or already know half the room, there’s a seat for you at this table.",
  );

  // ── What your ticket includes ─────────────────────────────────────────
  const INCLUDES = [
    {
      icon: UtensilsCrossed,
      title: c.text("includes.1.title", "A Curated Dinner"),
      description: c.text(
        "includes.1.text",
        "A thoughtfully selected dinner, chosen for the room rather than assembled from a banquet sheet.",
      ),
    },
    {
      icon: Users,
      title: c.text("includes.2.title", "Intentional Connection"),
      description: c.text(
        "includes.2.text",
        "Black SLPs and students across specialties, settings, cities, and career stages — in one room, on purpose.",
      ),
    },
    {
      icon: Gift,
      title: c.text("includes.3.title", "The Gift Experience"),
      description: c.text(
        "includes.3.text",
        "Thoughtfully curated gifts and resources from Black in Rehab and our event partners.",
      ),
    },
    {
      icon: Sparkles,
      title: c.text("includes.4.title", "An Intimate Setting"),
      description: c.text(
        "includes.4.text",
        "Small enough for a real conversation, rather than another crowded conference mixer.",
      ),
    },
    {
      icon: HeartHandshake,
      title: c.text("includes.5.title", "The BIR Community"),
      description: c.text(
        "includes.5.text",
        "A way to stay connected after the dinner — professional development, travel, service, and community.",
      ),
    },
  ].filter((item) => item.title);

  /** Set as a word wall in "Who's at the table?" — order is the rhythm. */
  const THE_ROOM = [
    c.text("room.1", "Practicing SLPs"),
    c.text("room.2", "Graduate Students"),
    c.text("room.3", "New Grads"),
    c.text("room.4", "Seasoned Clinicians"),
    c.text("room.5", "Educators"),
    c.text("room.6", "Entrepreneurs"),
    c.text("room.7", "Future Collaborators"),
    c.text("room.8", "Maybe even your next friend"),
  ].filter(Boolean);
  const roomText = c.text(
    "room.text",
    "You don’t need a certain title or number of years behind your name. If you’re a Black SLP or SLP student attending ASHA and looking for genuine community, this table was created with you in mind.",
  );

  // ── The 2027 series ───────────────────────────────────────────────────
  // The client's 2027 series copy, verbatim (see the note at the top).
  const EXPERIENCES_2027 = [
    {
      when: c.text("experiences.1.when", "FEBRUARY 2027"),
      conference: c.text("experiences.1.conference", "APTA CSM"),
      edition: c.text("experiences.1.edition", "The Connection Table™ — Physical Therapy Edition"),
    },
    {
      when: c.text("experiences.2.when", "APRIL 2027"),
      conference: c.text("experiences.2.conference", "AOTA Annual Conference"),
      edition: c.text("experiences.2.edition", "The Connection Table™ — Occupational Therapy Edition"),
    },
    {
      when: c.text("experiences.3.when", "NOVEMBER 2027"),
      conference: c.text("experiences.3.conference", "ASHA Convention"),
      edition: c.text(
        "experiences.3.edition",
        "The Connection Table™ — Speech-Language Pathology Edition",
      ),
    },
  ].filter((item) => item.conference || item.edition);
  const ticketsStatus = c.text("tickets.status", "Registration Opening Soon!");
  const ticketsMotto = c.text("tickets.motto", "Seen. Heard. Empowered. Transformed.");

  /**
   * Entrées, for the "What's for Dinner?" section.
   *
   * Empty until the client sends the confirmed menu. Kountry Kitchen is a real
   * restaurant and this is a page people pay $125 from, so the list stays empty
   * rather than being filled with plausible-sounding dishes.
   *
   * Adding them is filling in the `menu.N` rows in the dashboard (six slots,
   * all empty by default); the section and the note below it already handle
   * any number. A dish shows once its name is filled in.
   */
  const MENU: { name: string; description: string }[] = [
    { name: c.text("menu.1.name", ""), description: c.text("menu.1.description", "") },
    { name: c.text("menu.2.name", ""), description: c.text("menu.2.description", "") },
    { name: c.text("menu.3.name", ""), description: c.text("menu.3.description", "") },
    { name: c.text("menu.4.name", ""), description: c.text("menu.4.description", "") },
    { name: c.text("menu.5.name", ""), description: c.text("menu.5.description", "") },
    { name: c.text("menu.6.name", ""), description: c.text("menu.6.description", "") },
  ].filter((item) => item.name);
  const menuIntro = c.text(
    "menu.intro",
    "The venue will be announced with the date. Here is what will be waiting at your place setting.",
  );
  const menuEmpty = c.text(
    "menu.empty",
    "The entrée selections will be listed here before reservations open.",
  );
  const menuNote = c.text(
    "menu.note",
    "Your meal is included with your ticket. You’ll select your entrée when reserving your seat.",
  );

  // ── Come alone. Leave connected. ──────────────────────────────────────
  const embraceParagraphs = [
    c.text("embrace.paragraph1", "You do not need to already know someone. That’s kind of the point."),
    c.text(
      "embrace.paragraph2",
      "We’ll intentionally create opportunities for guests to meet the people around them, so no one is left wondering where to sit or who to talk to.",
    ),
  ].filter(Boolean);
  const embraceQuote = c.text(
    "embrace.quote",
    "Come as you are. Take your seat. Leave with community.",
  );

  // ── You belong in this room ───────────────────────────────────────────
  const belongParagraphs = [
    c.text(
      "belong.paragraph1",
      "Not because of your title. Not because of where you work. Not because of how many years you’ve been practicing.",
    ),
    c.text(
      "belong.paragraph2",
      "Because there should be spaces in this profession where being seen, heard, and connected isn’t something you have to earn. And we’re creating one at The Connection Table.",
    ),
  ].filter(Boolean);
  const belongTagline = c.text("belong.tagline", "One table. A room full of possibility.");

  // ── About Black in Rehab ──────────────────────────────────────────────
  const brandWords = [
    c.text("about.word1", "Seen"),
    c.text("about.word2", "Heard"),
    c.text("about.word3", "Empowered"),
    c.text("about.word4", "Transformed"),
  ].filter(Boolean);
  const aboutText = c.text(
    "about.text",
    "Black in Rehab is a 501(c)(3) nonprofit creating community, professional development, mentorship, service, and global opportunities for Black OT, PT, and SLP professionals and students.",
  );
  const aboutButtons = [
    {
      label: c.text("about.button1", "About the Foundation"),
      href: c.text("about.button1Link", "/about"),
    },
    {
      label: c.text("about.button2", "Join the Community"),
      href: c.text("about.button2Link", "/community/join"),
    },
  ].filter((button) => button.label && button.href);

  return (
    <div className="bg-background">
      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="section-espresso relative isolate overflow-hidden bg-background pt-32 pb-20 md:pt-44 md:pb-28">
        <div className="absolute inset-0 -z-20 overflow-hidden">
           {heroVideo && !heroOverride ? (
             <video
               src={`/photos/dinners/${encodeURIComponent(heroVideo)}`}
               autoPlay muted loop playsInline
               className="w-full h-full object-cover scale-105 opacity-45"
             />
           ) : (
             <div
               className="w-full h-full scale-105 bg-cover bg-center opacity-45"
               style={{ backgroundImage: `url('${heroPhoto}')` }}
             />
           )}
        </div>
        {/* Two scrims: one grounding the whole frame, one weighting the
            bottom edge so the fact line stays legible over the photograph. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[#1a1310]/80"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-[#1a1310] via-[#1a1310]/45 to-[#1a1310]/75"
        />
        <div
          aria-hidden="true"
          className="absolute -z-10 left-1/2 top-1/4 h-136 w-136 max-w-full -translate-x-1/2 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="container relative mx-auto px-4 md:px-6">
          {/*
            Breadcrumb, matching `PageHero`'s exactly — same markup, same
            chevrons, same colours — so it reads as the site's chrome rather
            than as part of this page's composition. Left-aligned for that
            reason, while everything below it is centred: it is navigation,
            not the invitation.
          */}
          <nav
            aria-label="Breadcrumb"
            className="mb-10 flex flex-wrap items-center gap-1 text-sm font-medium md:mb-12"
          >
            {BREADCRUMBS.map((crumb, idx) => (
              <span key={crumb.label} className="flex items-center gap-1">
                {crumb.href ? (
                  <Link
                    href={crumb.href}
                    className="rounded-md px-1 py-0.5 text-primary transition-colors hover:text-accent"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="px-1 py-0.5 text-white/60">{crumb.label}</span>
                )}
                {idx < BREADCRUMBS.length - 1 && (
                  <ChevronRight
                    className="h-3.5 w-3.5 text-white/30"
                    aria-hidden="true"
                  />
                )}
              </span>
            ))}
          </nav>

          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-primary sm:text-sm">
              {c.text("hero.eyebrow", "Black in Rehab Presents")}
            </p>

            <h1 className="display-1 mt-7 text-white">
              {eventName}
              <span className="align-super text-[0.4em] tracking-normal">™</span>
            </h1>

            <div className="mt-6 flex items-center justify-center gap-4">
              <span
                aria-hidden="true"
                className="h-px w-10 bg-linear-to-r from-transparent to-primary/70 sm:w-16"
              />
              <span className="font-serif text-xl italic text-primary sm:text-2xl">
                {c.text("hero.year", "2027")}
              </span>
              <span
                aria-hidden="true"
                className="h-px w-10 bg-linear-to-l from-transparent to-primary/70 sm:w-16"
              />
            </div>

            {heroTagline && (
              <p className="mx-auto mt-8 max-w-xl text-lg leading-relaxed text-white/85 sm:text-xl">
                {heroTagline}
              </p>
            )}

            {(heroParagraph1 || heroParagraph2) && (
              <div className="mx-auto mt-6 max-w-xl space-y-4 text-base leading-relaxed text-white/70">
                {heroParagraph1 && <p>{heroParagraph1}</p>}
                {heroParagraph2 && <p>{heroParagraph2}</p>}
              </div>
            )}

            {/* The four-word refrain, set as four beats rather than a
                sentence — it is the line the whole page is built around. */}
            {refrain.length > 0 && (
              <p className="mt-10 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 font-serif text-lg text-white sm:gap-x-5 sm:text-xl">
                {refrain.map(
                  (word, idx) => (
                    <span key={`${word}-${idx}`} className="flex items-center gap-x-3 sm:gap-x-5">
                      {idx > 0 && (
                        <span
                          aria-hidden="true"
                          className="h-1 w-1 rounded-full bg-primary/70"
                        />
                      )}
                      {word}
                    </span>
                  ),
                )}
              </p>
            )}

            <div className="mt-11 flex flex-col items-center gap-5">
              {bannerCta ? (
                <Link
                  href={bannerCta.href}
                  {...externalProps(bannerCta.href)}
                  className="btn btn-primary btn-lg group w-full sm:w-auto"
                >
                  {bannerCta.label}
                  <ArrowRight className="btn-arrow w-5 h-5" />
                </Link>
              ) : (
                <ReserveButton
                  c={c}
                  label={c.text("hero.button", "RESERVE MY SEAT")}
                  className="w-full sm:w-auto"
                />
              )}
              <SeatsNote c={c} />
            </div>
          </div>
        </div>
      </section>

      {/* ── About this event (dashboard → Events → Description) ───────── */}
      {description && (
        <section className="section-sm border-b border-border bg-background">
          <div className="container mx-auto px-4 md:px-6">
            <Reveal className="mx-auto max-w-3xl">
              <EventDescription data={description} className="text-lg" />
            </Reveal>
          </div>
        </section>
      )}

      {/* ── This isn't just dinner ────────────────────────────────────── */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-20">
            <Reveal>
              <p className="eyebrow mb-6">{c.text("invitation.eyebrow", "The Invitation")}</p>

              <h2 className="display-2 text-foreground">
                {c.text("invitation.heading", "This isn’t just dinner.")}
              </h2>

              <div className="mt-7 space-y-6 text-lg leading-relaxed text-muted">
                {invitationParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
                {invitationQuote && (
                  <p className="font-serif text-xl italic text-foreground sm:text-2xl">
                    {invitationQuote}
                  </p>
                )}
              </div>
            </Reveal>

            <Reveal direction="left" delay={0.1} className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-4 mt-8">
                {invitationPick || imgs[0] ? (
                  <img src={invitationPick || `/photos/dinners/${encodeURIComponent(imgs[0])}`} alt="Dinner guest" className="rounded-(--radius-panel) shadow-float object-cover aspect-4/5" />
                ) : (
                  <FillerImage src={invitationRow} alt="Guests" wrapperClassName="aspect-4/5 rounded-(--radius-panel) shadow-float" />
                )}
                {(invitationPhoto2 || imgs[1]) && <img src={invitationPhoto2 || `/photos/dinners/${encodeURIComponent(imgs[1])}`} alt="Dinner setup" className="rounded-(--radius-panel) shadow-float object-cover aspect-square" />}
              </div>
              <div className="flex flex-col gap-4">
                {(invitationPhoto3 || imgs[2]) && <img src={invitationPhoto3 || `/photos/dinners/${encodeURIComponent(imgs[2])}`} alt="Dinner conversation" className="rounded-(--radius-panel) shadow-float object-cover aspect-square" />}
                {(invitationPhoto4 || imgs[3]) && <img src={invitationPhoto4 || `/photos/dinners/${encodeURIComponent(imgs[3])}`} alt="Dinner guests" className="rounded-(--radius-panel) shadow-float object-cover aspect-4/5" />}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── What your ticket includes ─────────────────────────────────── */}
      <section className="section bg-surface">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="mx-auto mb-14 max-w-2xl text-center">
            <p className="eyebrow mb-5">{c.text("includes.eyebrow", "What Your Ticket Includes")}</p>
            <h2 className="display-2 text-foreground">
              {c.text("includes.heading", "Everything the evening is made of")}
            </h2>
          </Reveal>

          {/* Five items on a three-column grid: the last two centre
              themselves on the final row rather than hanging left. */}
          <Stagger className="mx-auto grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-6">
            {INCLUDES.map(({ icon: Icon, title, description }, idx) => (
              <StaggerItem
                key={title}
                className={`card group p-8 lg:col-span-2 ${
                  idx === 3 ? "lg:col-start-2" : ""
                }`}
              >
                <span className="icon-tile">
                  <Icon className="h-6 w-6" aria-hidden="true" />
                </span>
                <h3 className="mt-6 font-serif text-xl font-bold text-foreground">
                  {title}
                </h3>
                {description && (
                  <p className="mt-3 leading-relaxed text-muted">{description}</p>
                )}
              </StaggerItem>
            ))}
          </Stagger>
          <Reveal className="mt-16 mx-auto max-w-5xl">
            {(includesPhoto || imgs[8]) && (
              <img
                src={includesPhoto || `/photos/dinners/${encodeURIComponent(imgs[8])}`}
                alt="Community dinner"
                className="w-full h-87.5 sm:h-112.5 lg:h-125 object-cover object-[center_25%] rounded-(--radius-panel) shadow-lift"
              />
            )}
          </Reveal>
        </div>
      </section>

      {/* ── Who's at the table ────────────────────────────────────────── */}
      <section className="section-espresso section-lg relative isolate overflow-hidden bg-background">
        <div
          aria-hidden="true"
          className="absolute -z-10 -right-32 top-0 h-120 w-120 rounded-full bg-primary/10 blur-3xl"
        />

        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="eyebrow eyebrow-on-dark mb-6">{c.text("room.eyebrow", "Who’s at the table?")}</p>

            {/* The word wall. Deliberately typeset as one run of display text
                rather than a list of cards — the brief asked for this to be
                the visually bold moment, and a grid of eight boxes reads as
                an org chart. */}
            <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-3 font-serif text-[1.375rem] font-bold leading-tight text-white sm:gap-x-6 sm:text-4xl lg:text-5xl">
              {THE_ROOM.map((role, idx) => (
                <span key={`${role}-${idx}`} className="flex items-center gap-x-4 sm:gap-x-6">
                  {idx > 0 && (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-primary/60"
                    />
                  )}
                  <span className={idx === THE_ROOM.length - 1 ? "italic text-primary" : ""}>
                    {role}
                  </span>
                </span>
              ))}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="mx-auto mt-12 mb-10 flex max-w-5xl flex-wrap items-center justify-center gap-4 px-4 sm:gap-6">
            {imgs.slice(5, 8).map((img, i) => (
              img && (
                <img
                  key={img}
                  src={`/photos/dinners/${encodeURIComponent(img)}`}
                  alt="Connection table guests"
                  className={`object-cover rounded-(--radius-panel) shadow-float ${i === 1 ? 'w-full sm:w-5/12 aspect-4/3' : 'w-[45%] sm:w-1/4 aspect-square opacity-80'}`}
                />
              )
            ))}
          </Reveal>

          {roomText && (
            <Reveal delay={0.15} className="mx-auto mt-6 max-w-2xl text-center">
              <p className="text-lg leading-relaxed text-white/75">
                {roomText}
              </p>
            </Reveal>
          )}
        </div>
      </section>

      {/* ── Event details & tickets ───────────────────────────────────── */}
      <section id="tickets" className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="mx-auto max-w-3xl">
            <div className="card overflow-hidden p-0 shadow-lift">
              <div className="border-b border-border px-5 py-9 text-center sm:px-12">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.24em] text-primary sm:text-xs">
                  {c.text("tickets.eyebrow", "The Connection Table™")}
                </p>
                <h2 className="display-3 mt-4 text-foreground">
                  {c.text("tickets.heading", "Upcoming 2027 Experiences")}
                </h2>
              </div>

              <ul className="divide-y divide-border">
                {EXPERIENCES_2027.map(({ when, conference, edition }, idx) => (
                  <li
                    key={`${when}-${idx}`}
                    className="flex items-start gap-4 px-5 py-5 sm:items-center sm:px-12"
                  >
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary"
                    >
                      <CalendarDays className="h-[1.15rem] w-[1.15rem]" />
                    </span>
                    <div>
                      {when && (
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
                          {when}
                        </p>
                      )}
                      <p className="mt-1 text-base font-semibold text-foreground sm:text-lg">
                        {[conference, edition].filter(Boolean).join(": ")}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {(ticketsStatus || ticketsMotto) && (
                <div className="border-t border-border bg-primary/5 px-5 py-9 text-center sm:px-12">
                  {ticketsStatus && (
                    <p className="font-serif text-xl font-bold text-foreground sm:text-2xl">
                      {ticketsStatus}
                    </p>
                  )}
                  {ticketsMotto && (
                    <p className="mt-4 font-serif text-lg italic text-primary">
                      {ticketsMotto}
                    </p>
                  )}
                </div>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── What's for dinner ─────────────────────────────────────────── */}
      <section className="section bg-surface">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="mx-auto mb-12 max-w-2xl text-center">
            <p className="eyebrow mb-5">{c.text("menu.eyebrow", "The Menu")}</p>
            <h2 className="display-2 text-foreground">{c.text("menu.heading", "What’s for dinner?")}</h2>
            {menuIntro && (
              <p className="mt-5 text-lg leading-relaxed text-muted">
                {menuIntro}
              </p>
            )}
          </Reveal>

          <div className="mx-auto max-w-4xl">
            {(menuPhoto || imgs[4]) && (
              <Reveal className="mb-12">
                <img
                  src={menuPhoto || `/photos/dinners/${encodeURIComponent(imgs[4])}`}
                  alt="Dinner plates"
                  className="w-full h-100 object-cover rounded-(--radius-panel) shadow-lift"
                />
              </Reveal>
            )}
            {MENU.length > 0 ? (
              <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {MENU.map((item, idx) => (
                  <StaggerItem key={`${item.name}-${idx}`} className="card p-8">
                    <h3 className="font-serif text-xl font-bold text-foreground">
                      {item.name}
                    </h3>
                    {item.description && (
                      <p className="mt-3 leading-relaxed text-muted">
                        {item.description}
                      </p>
                    )}
                  </StaggerItem>
                ))}
              </Stagger>
            ) : (
              menuEmpty && (
                <Reveal className="card card-sunken px-5 py-12 text-center sm:px-12">
                  <span className="icon-tile mx-auto">
                    <UtensilsCrossed className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-muted">
                    {menuEmpty}
                  </p>
                </Reveal>
              )
            )}

            <Reveal
              delay={0.1}
              className="mt-12 flex flex-col items-center gap-6 text-center"
            >
              {menuNote && (
                <p className="max-w-xl font-serif text-lg italic text-foreground sm:text-xl">
                  {menuNote}
                </p>
              )}
              <ReserveButton
                c={c}
                label={c.text("menu.button", "SAVE MY SEAT")}
                className="w-full sm:w-auto"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ── Come alone. Leave connected. ──────────────────────────────── */}
      <section className="section-espresso relative isolate flex min-h-152 items-center overflow-hidden bg-background py-24 md:min-h-176">
        <div className="absolute inset-0 -z-20 overflow-hidden">
          {embraceVideo && !embracePick ? (
            // The clip is portrait (9:16). Covering a wide band with it zoomed
            // in to a sliver of the top, so on desktop the whole frame sits in
            // the open left half between two columns of dinner photographs.
            // On a phone the band is itself tall, so the clip simply covers it.
            <div className="absolute inset-0 flex gap-1.5 opacity-70 lg:right-1/2">
              {EMBRACE_SIDE_PHOTOS.map((column, i) => (
                <div
                  key={i}
                  className={`hidden min-w-0 flex-1 flex-col gap-1.5 lg:flex ${i === 0 ? "order-first" : "order-last"}`}
                >
                  {column.map((img) => (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      key={img}
                      src={`/photos/dinners/${encodeURIComponent(img)}`}
                      alt=""
                      loading="lazy"
                      className="min-h-0 w-full flex-1 object-cover"
                    />
                  ))}
                </div>
              ))}
              <video
                src={`/photos/dinners/${encodeURIComponent(embraceVideo)}`}
                autoPlay muted loop playsInline
                className="h-full w-full object-cover object-center lg:aspect-9/16 lg:w-auto lg:shrink-0"
              />
            </div>
          ) : (
            <div
              className="w-full h-full scale-105 bg-cover opacity-55"
              style={{ backgroundImage: `url('${embraceRow}')`, backgroundPosition: '50% 30%' }}
            />
          )}
        </div>
        {/* Copy sits right of the photograph's subject on desktop and over the
            foot of it on mobile, so the gradient runs both ways. */}
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-linear-to-t from-[#1a1310] via-[#1a1310]/70 to-[#1a1310]/30 lg:bg-linear-to-l lg:from-[#1a1310] lg:via-[#1a1310]/80 lg:to-[#1a1310]/20"
        />

        <div className="container relative mx-auto px-4 md:px-6">
          <Reveal className="ml-auto max-w-xl lg:w-1/2">
            <p className="eyebrow eyebrow-on-dark mb-6">{c.text("embrace.eyebrow", "The Point of It")}</p>

            <h2 className="display-2 text-white">
              {c.text("embrace.heading", "Come alone.")}
              <span className="block text-gold-gradient">{c.text("embrace.headingAccent", "Leave connected.")}</span>
            </h2>

            <div className="mt-7 space-y-5 text-lg leading-relaxed text-white/80">
              {embraceParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {embraceQuote && (
                <p className="font-serif text-xl italic text-white">
                  {embraceQuote}
                </p>
              )}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── You belong in this room ───────────────────────────────────── */}
      <section className="section-lg bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="section-espresso relative isolate overflow-hidden rounded-(--radius-panel) border border-white/10 bg-background px-6 py-16 text-center shadow-float md:px-16 md:py-24">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-px bg-linear-to-r from-transparent via-primary/70 to-transparent"
            />
            <div
              aria-hidden="true"
              className="absolute -z-10 left-1/2 top-0 h-96 w-2xl max-w-full -translate-x-1/2 -translate-y-1/3 rounded-full bg-primary/15 blur-3xl"
            />

            <h2 className="display-2 mx-auto max-w-3xl text-white">
              {c.text("belong.heading", "You belong in this room.")}
            </h2>

            <div className="mx-auto mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-white/75">
              {belongParagraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            {belongTagline && (
              <p className="mt-10 font-serif text-2xl italic text-primary sm:text-3xl">
                {belongTagline}
              </p>
            )}

            <div className="mt-11 flex flex-col items-center gap-5">
              <ReserveButton
                c={c}
                label={c.text("belong.button", "I WANT A SEAT AT THE TABLE")}
                className="w-full sm:w-auto"
              />
              <SeatsNote c={c} />
            </div>

            <div className="mt-16 flex flex-wrap justify-center gap-4">
              {imgs.slice(11, 15).map((img, i) => (
                <Reveal key={img} delay={i * 0.1}>
                  <img
                    src={`/photos/dinners/${encodeURIComponent(img)}`}
                    alt="Community member"
                    className="h-20 w-20 sm:h-24 sm:w-24 object-cover object-[center_25%] rounded-full border-2 border-white/20 shadow-float"
                  />
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── About Black in Rehab ──────────────────────────────────────── */}
      <section className="section bg-surface">
        <div className="container mx-auto px-4 md:px-6">
          <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
            <Reveal className="grid grid-cols-2 gap-4">
              <div className="flex flex-col justify-center">
                {aboutPick || imgs[9] ? (
                  <img src={aboutPick || `/photos/dinners/${encodeURIComponent(imgs[9])}`} alt="Black in Rehab" className="aspect-square w-full rounded-(--radius-card) object-cover shadow-lift" />
                ) : (
                  <FillerImage src={aboutRow} alt="A welcome pour at a Black in Rehab evening" wrapperClassName="aspect-square rounded-(--radius-card) shadow-lift" />
                )}
              </div>
              <div className="flex flex-col gap-4 mt-8">
                {(aboutPhoto2 || imgs[10]) && (
                  <img src={aboutPhoto2 || `/photos/dinners/${encodeURIComponent(imgs[10])}`} alt="Community" className="aspect-3/4 w-full rounded-(--radius-card) object-cover shadow-lift" />
                )}
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <p className="eyebrow mb-5">{c.text("about.eyebrow", "About Black in Rehab")}</p>

              <h2 className="display-3 text-foreground">
                {c.text("about.heading", "Presented by the Black in Rehab Foundation")}
              </h2>

              {/* The brand's four words, set as the mark they are. */}
              {brandWords.length > 0 && (
                <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
                  {brandWords.map(
                    (word, idx) => (
                      <span key={`${word}-${idx}`} className="flex items-center gap-x-3">
                        {idx > 0 && (
                          <span
                            aria-hidden="true"
                            className="h-1 w-1 rounded-full bg-primary/60"
                          />
                        )}
                        {word}
                      </span>
                    ),
                  )}
                </p>
              )}

              {aboutText && (
                <p className="mt-6 text-lg leading-relaxed text-muted">
                  {aboutText}
                </p>
              )}

              {aboutButtons.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {aboutButtons.map((button) => (
                    <Link
                      key={button.href}
                      href={button.href}
                      {...externalProps(button.href)}
                      className="btn btn-outline"
                    >
                      {button.label}
                    </Link>
                  ))}
                </div>
              )}

              <SocialLinks urls={settings} />
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
