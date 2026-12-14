import type { Metadata } from "next";
import type { ReactNode } from "react";

import TripDetail, { type TripDetailData } from "@/components/trips/TripDetail";
import { PHOTOS } from "@/lib/images";
import { getEvent, getHero } from "@/lib/cms";
import { getPageContent, type PageContent } from "@/lib/page-content";
import { eventDescription, formatEventDate } from "@/lib/events";
import { NOLA_BOOKING_URL } from "@/lib/trips";
import type { Event } from "@/payload-types";

const SLUG = "6th-annual-conference-and-retreat-2027";

/** Past events fall off, and edits made outside the dashboard appear, within the hour. */
export const revalidate = 3600;

/**
 * Where every registration button goes: the event's Registration URL in the
 * dashboard (Content → Events) when one is set, otherwise the TravelJoy form
 * from the client's NOLA 2027 document.
 */
function bookingUrlFor(event: Event): string {
  return event.registrationUrl?.trim() || NOLA_BOOKING_URL;
}

export async function generateMetadata(): Promise<Metadata> {
  const event = await getEvent(SLUG);
  const dates = formatEventDate(event);
  return {
    title: `${event.title} | Black In Rehab Foundation`,
    description: `The ${event.title} in ${event.location}, ${dates}. Four days to elevate your career, expand your circle, restore your energy and celebrate Black excellence in rehabilitation. Registration is open.`,
  };
}

/**
 * The 6th Annual Black in Rehab Juneteenth Conference & Retreat (New Orleans,
 * June 18–21, 2027), on the shared trip-detail layout.
 *
 * Copy is the client's "NOLA 2027: Sales Page Updates" document, section by
 * section: banner, Our Flagship Gathering, The Days Ahead (Thursday is an
 * optional early arrival, not a retreat day), the Black in Rehab LIVE summit
 * grid, What Makes It Worth the Trip (the four photos kept, the text
 * replaced), the gallery heading, Your Retreat Investment, the FAQs, Sponsor &
 * Book and the closing band. Registration is open, so the "Booking Coming
 * Soon" wording is gone and every registration button goes to TravelJoy
 * (`bookingUrlFor`); the sponsorship inquiry stays as the secondary action.
 *
 * The summit section in the document repeats its heading and gives the
 * closing line twice, once with a New Orleans-inspired brunch and once
 * without. The page uses the version without the brunch, which promises
 * nothing the rest of the copy does not; the editor can change it.
 *
 * The gallery shows past-event photos only. No testimonials or recap video
 * are added: the document asks for approved quotes and real footage, and we
 * have neither yet.
 *
 * EDITABLE: every heading, paragraph, button, FAQ and photo below is a row in
 * dashboard → Page Text & Photos → Conference (the c.text / c.rich / c.image
 * calls); the banner is Page Banners → /trips/conference. The day-by-day,
 * summit topics and FAQs each end with empty spare rows: fill one in to add
 * an item.
 *
 * BANNER uses the arch style of the Travel Now, Pay Later page. Its photo is
 * the `hero.photo` row (a portrait suits the arch), not the event's photo,
 * which is landscape and stays on the event cards.
 *
 * TITLE, DATES, LOCATION and BOOKING LINK come from the event in the
 * dashboard (Content → Events). The migration `20261214_120000_nola_2027_launch`
 * moves the hosted event to the launch title, June 18–21 and the TravelJoy
 * link; `npm run update:nola` does the same for the local database.
 */
function buildConference(event: Event, c: PageContent): TripDetailData {
  const title = event.title;
  const dates = formatEventDate(event);
  const place = event.location;
  const vars = { title, place, dates };
  const bookingUrl = bookingUrlFor(event);
  const book = (label: string) => ({ label, href: bookingUrl });
  const SPONSOR_INQUIRY = {
    label: c.text("buttons.sponsor", "SPONSORSHIP INQUIRY"),
    href: c.text("buttons.sponsorLink", "/contact"),
  };
  // The FAQ answer with the accommodations address carries a link.
  const faqLink = "font-semibold text-primary underline-offset-4 hover:underline";

  const faq = (question: string, answer: ReactNode) => ({ question, answer });

  return {
    hero: {
      title,
      dates: c.text("hero.dateLine", "{dates} | {place}", vars),
      tagline: c.text(
        "hero.subheadline",
        "The experience your career needs. The community your soul deserves.",
      ),
      detail: c.text(
        "hero.lede",
        "Four days to elevate your career, expand your circle, restore your energy and celebrate Black excellence in rehabilitation.",
      ),
      note: c.text(
        "hero.earlyArrival",
        "Optional early arrival: Thursday, June 17, for Friday morning community service.",
      ),
      // The Travel Now, Pay Later banner: copy left, a portrait in an arch right.
      style: "arch",
      image: c.image("hero.photo", PHOTOS.conferenceGala),
      imageAlt: "A speaker addressing guests at a Black in Rehab gathering",
      imagePosition: "center 25%",
      cta: book(c.text("hero.button", "RESERVE MY EXPERIENCE")),
      secondaryCta: SPONSOR_INQUIRY,
    },

    intro: {
      heading: c.text("flagship.heading", "More Than a Conference."),
      accent: c.text("flagship.accent", "A Community That Moves With You."),
      paragraphs: [
        c.text(
          "flagship.paragraph1",
          "You spend your days helping others move forward. This Juneteenth weekend, invest in your own next chapter.",
        ),
        c.text(
          "flagship.paragraph2",
          "Join Black occupational therapists, physical therapists, speech-language pathologists, students and healthcare leaders for an experience where professional growth, genuine connection, cultural celebration and restoration meet.",
        ),
        c.text(
          "flagship.paragraph3",
          "From Miami to Atlanta, Houston, Washington, D.C., and Ghana, Black in Rehab has created spaces where our community can be seen, heard, empowered and transformed. New Orleans marks our sixth annual gathering — and there is a place for you in the room.",
        ),
        c.text(
          "flagship.paragraph4",
          "Whether you are finding your footing, navigating a career transition, building a business or seeking a community that understands you, come ready to grow and leave with new perspectives, meaningful connections and renewed purpose.",
        ),
        c.text("flagship.paragraph5", ""),
      ],
      description: eventDescription(event),
      image: c.image("intro.photo", PHOTOS.conferencePodium),
      imageAlt: "A speaker at the podium at a Black in Rehab conference",
    },

    itinerary: {
      // Three sharp portrait photos, one for each part of the weekend —
      // welcome, summit, wellness — stacked down the tall column. A single
      // landscape photo stretched over five days of notes was enlarged to
      // about twice its size and looked soft.
      image: c.image("days.photo", PHOTOS.retreatBanner),
      moreImages: [
        c.image("days.photo2", PHOTOS.conferenceRoomWide),
        c.image("days.photo3", PHOTOS.retreatMeditation),
      ],
      heading: c.text("days.heading", "The Days"),
      accent: c.text("days.accent", "Ahead"),
      description: c.text("overview.description", ""),
      cardTitle: c.text("days.cardTitle", "Daily Overview"),
      cardSubtitle: place,
      days: [
        {
          day: c.text("overview.1.day", "Thursday, June 17"),
          title: c.text("overview.1.title", "Optional Early Arrival"),
          note:
            c.text(
              "overview.1.note",
              "Arrive early if you plan to join our Friday morning community give-back experience.",
            ) || undefined,
          icon: "plane",
        },
        {
          day: c.text("overview.2.day", "Friday, June 18"),
          title: c.text("overview.2.title", "Give Back & Get Connected"),
          note:
            c.text(
              "overview.2.note",
              "Begin the weekend with an optional morning service opportunity supporting the local community (partner organization to be announced). Then connect with fellow attendees through our welcome reception, registration, meet-and-greet and night out in New Orleans.",
            ) || undefined,
          icon: "users",
        },
        {
          day: c.text("overview.3.day", "Saturday, June 19"),
          title: c.text("overview.3.title", "Black in Rehab LIVE: The Summit"),
          note:
            c.text(
              "overview.3.note",
              "Spend Juneteenth investing in your professional and personal growth. Explore career advancement, leadership, entrepreneurship, clinical excellence, wellness, financial empowerment and more through a shared summit experience with fellow rehabilitation professionals.",
            ) || undefined,
          icon: "compass",
        },
        {
          day: c.text("overview.4.day", "Sunday, June 20"),
          title: c.text("overview.4.title", "Restore & Celebrate"),
          note:
            c.text(
              "overview.4.note",
              "Make space for yourself during our wellness workshop, then celebrate the relationships and memories made throughout the weekend at our farewell dinner cruise on the Mississippi River.",
            ) || undefined,
          icon: "ship",
        },
        {
          day: c.text("overview.5.day", "Monday, June 21"),
          title: c.text("overview.5.title", "Departure"),
          note:
            c.text(
              "overview.5.note",
              "Head home with a fresh perspective, renewed energy and a community that extends beyond New Orleans.",
            ) || undefined,
          icon: "heart",
        },
        {
          // Spare slot: empty until the editor fills it in, so it does not show.
          day: c.text("overview.6.day", ""),
          title: c.text("overview.6.title", ""),
          note: c.text("overview.6.note", "") || undefined,
          icon: "calendar",
        },
      ],
      cta: book(c.text("overview.button", "SECURE MY SPOT")),
    },

    topics: {
      eyebrow: c.text("summit.eyebrow", "Black in Rehab LIVE: The Summit"),
      heading: c.text("summit.heading", "Your Next Chapter"),
      accent: c.text("summit.accent", "Starts Here"),
      description: c.text(
        "summit.description",
        "One room. Multiple perspectives. A full day dedicated to the possibilities within and beyond rehabilitation.",
      ),
      items: [
        {
          title: c.text("summit.1.title", "Career Advancement"),
          description: c.text(
            "summit.1.text",
            "Explore career transitions, executive pathways and professional positioning.",
          ),
        },
        {
          title: c.text("summit.2.title", "Leadership"),
          description: c.text("summit.2.text", "Develop your voice, influence and confidence as a leader."),
        },
        {
          title: c.text("summit.3.title", "Entrepreneurship & Innovation"),
          description: c.text(
            "summit.3.text",
            "Explore business ownership, creative opportunities and new ways to use your expertise.",
          ),
        },
        {
          title: c.text("summit.4.title", "Clinical Excellence"),
          description: c.text(
            "summit.4.text",
            "Exchange perspectives on advancing your practice across disciplines.",
          ),
        },
        {
          title: c.text("summit.5.title", "Wellness & Restoration"),
          description: c.text(
            "summit.5.text",
            "Explore sustainable ways to care for yourself while caring for others.",
          ),
        },
        {
          title: c.text("summit.6.title", "Students & Emerging Leaders"),
          description: c.text(
            "summit.6.text",
            "Gain insight into navigating the move from training to professional practice.",
          ),
        },
        {
          title: c.text("summit.7.title", "Legacy & Wealth"),
          description: c.text(
            "summit.7.text",
            "Explore financial wellness, long-term planning and building a meaningful legacy.",
          ),
        },
        {
          title: c.text("summit.8.title", "Founder Perspectives"),
          description: c.text(
            "summit.8.text",
            "Learn from the journey of building community, leading with purpose and creating impact.",
          ),
        },
        // Spare slots.
        { title: c.text("summit.9.title", ""), description: c.text("summit.9.text", "") },
        { title: c.text("summit.10.title", ""), description: c.text("summit.10.text", "") },
      ],
      closing: c.text(
        "summit.closing",
        "Come with questions. Leave with ideas, connections and a clearer vision for your next chapter.",
      ),
      cta: book(c.text("summit.button", "JOIN US IN NEW ORLEANS")),
    },

    highlights: {
      heading: c.text("highlights.heading", "What Makes It"),
      accent: c.text("highlights.accent", "Worth the Trip"),
      items: [
        {
          title: c.text("worthIt.1.title", "A Network That Goes Beyond the Weekend"),
          description: c.text(
            "worthIt.1.text",
            "Connect with people who understand your experience as a Black rehabilitation professional. Make room for mentorship, collaboration and friendships that can continue long after the retreat.",
          ),
          icon: "users",
          image: c.image("highlights.1.photo", PHOTOS.conferenceTableTalk),
        },
        {
          title: c.text("worthIt.2.title", "Invest in Your Next Career Move"),
          description: c.text(
            "worthIt.2.text",
            "Explore possibilities across OT, PT and SLP, from clinical practice to leadership, entrepreneurship and financial growth. Gain perspectives that help you think differently about your future.",
          ),
          icon: "compass",
          image: c.image("highlights.2.photo", PHOTOS.conferencePanel),
        },
        {
          title: c.text("worthIt.3.title", "Celebrate Juneteenth With Intention"),
          description: c.text(
            "worthIt.3.text",
            "Experience New Orleans through culture, community, service and celebration. Honor our history while investing in the legacy we are building together.",
          ),
          icon: "globe",
          image: c.image("highlights.3.photo", PHOTOS.retreatGroupColorful),
        },
        {
          title: c.text("worthIt.4.title", "Restore the Person Behind the Profession"),
          description: c.text(
            "worthIt.4.text",
            "Step away from the demands of healthcare and make time for wellness, laughter, reflection and connection. You deserve to be poured into, too.",
          ),
          icon: "heart",
          image: c.image("highlights.4.photo", PHOTOS.retreatBeachYogaGroup),
        },
      ],
    },

    galleryIntro: {
      heading: c.text("gallery.heading", "Five Destinations."),
      accent: c.text("gallery.accent", "Six Years of Community."),
      description: c.text(
        "gallery.description",
        "From our first gathering to our global experiences, every retreat has been an opportunity to build relationships, celebrate our profession and create memories together. New Orleans is our next chapter.",
      ),
    },

    // Past conferences and retreats — what the weekend looks like.
    gallery: [
      c.image("gallery.1", PHOTOS.conferenceSession),
      c.image("gallery.2", PHOTOS.conferenceNetworking),
      c.image("gallery.3", PHOTOS.conferenceSpeakerMic),
      c.image("gallery.4", PHOTOS.conferenceGroupBranded),
      // The gala speaker is the banner's arch photo now, so not repeated here.
      c.image("gallery.5", PHOTOS.conferenceHug),
      c.image("gallery.6", PHOTOS.retreatDinner),
      c.image("gallery.7", PHOTOS.conferencePresentation),
    ],

    pricing: {
      heading: c.text("investment.heading", "Invest in an Experience"),
      accent: c.text("investment.accent", "That Invests in You"),
      options: [
        {
          label: c.text("investment.1.label", "Early-bird retreat ticket"),
          price: c.text("investment.1.price", "$997"),
          unit: c.text("investment.1.unit", "through December 25, 2026"),
        },
        {
          label: c.text("investment.2.label", "Regular retreat ticket"),
          price: c.text("investment.2.price", "$1,047"),
          unit: c.text("investment.2.unit", "after the early-bird period"),
        },
        {
          label: c.text("investment.3.label", "Deposit to reserve"),
          price: c.text("investment.3.price", "$250"),
          unit: c.text("investment.3.unit", "final payment due April 1, 2027"),
        },
      ],
      paragraphs: [
        c.text(
          "investment.paragraph1",
          "Secure your registration with a $250 deposit and pay the remaining balance through flexible, interest-free in-house installments. Final retreat payment is due April 1, 2027.",
        ),
        c.text(
          "investment.paragraph2",
          "Your weekend brings together our welcome experience, Black in Rehab LIVE summit, wellness programming, community service opportunity and farewell celebration. All event meals, transportation and activities included.",
        ),
        c.text(
          "investment.paragraph3",
          "Hotel accommodations and flights are separate from your retreat ticket. Registered attendees will receive the official host-hotel booking information from Vakae Luxe.",
        ),
      ],
      cta: book(c.text("investment.button", "RESERVE MY EXPERIENCE — $250 DEPOSIT")),
    },

    faqs: {
      heading: c.text("faqs.heading", "Frequently Asked"),
      accent: c.text("faqs.accent", "Questions"),
      items: [
        faq(c.text("faqs.1.question", "Can I come alone?"), c.rich(
          "faqs.1.answer",
          "Absolutely. You do not need to know anyone beforehand. This experience is designed to help you meet and connect with fellow rehabilitation professionals.",
        )),
        faq(c.text("faqs.2.question", "Who should attend?"), c.rich(
          "faqs.2.answer",
          "OTs, PTs, SLPs, rehabilitation students, new graduates, clinicians, educators, entrepreneurs and healthcare leaders looking for growth and community.",
        )),
        faq(c.text("faqs.3.question", "When should I arrive?"), c.rich(
          "faqs.3.answer",
          "The official retreat is June 18–21. Arrive Thursday, June 17, if you wish to participate in Friday morning's optional give-back activity.",
        )),
        faq(c.text("faqs.4.question", "Can I pay over time?"), c.rich(
          "faqs.4.answer",
          "Yes. Reserve with a $250 deposit and make monthly payments toward your balance by April 1, 2027. In-house installments are interest-free. Third-party financing may be available subject to provider approval and terms.",
        )),
        faq(c.text("faqs.5.question", "Is my hotel included?"), c.rich(
          "faqs.5.answer",
          "No. Hotel reservations are separate. Vakae Luxe will provide the official booking information.",
        )),
        faq(c.text("faqs.6.question", "Can my employer help pay?"), c.rich(
          "faqs.6.answer",
          "An employer funding request letter, professional development justification and event overview are provided upon request.",
        )),
        faq(c.text("faqs.7.question", "Will I receive CE credits?"), c.rich(
          "faqs.7.answer",
          "Any approved continuing education credits and requirements will be announced separately. Do not assume credit is available until approval is published.",
        )),
        faq(c.text("faqs.8.question", "What is the cancellation policy?"), c.rich(
          "faqs.8.answer",
          "Review the full registration terms before paying. Attendee payments are generally nonrefundable and nontransferable, subject to the stated exceptions and applicable law.",
        )),
        faq(c.text("faqs.9.question", "How do I request accommodations?"), c.rich(
          "faqs.9.answer",
          "Contact [nicole@vakaeluxe.com](mailto:nicole@vakaeluxe.com) with accessibility or dietary requests.",
          { linkClassName: faqLink },
        )),
        // Spare slots.
        faq(c.text("faqs.10.question", ""), c.rich("faqs.10.answer", "")),
        faq(c.text("faqs.11.question", ""), c.rich("faqs.11.answer", "")),
      ],
    },

    info: {
      heading: c.text("info.heading", "Sponsor &"),
      accent: c.text("info.accent", "Book"),
      blocks: [
        {
          title: c.text("info.sponsor.title", "Sponsorship Opportunities"),
          tone: "primary",
          body: [
            c.text(
              "info.sponsor.paragraph1",
              "Interested in sponsoring the {title}? We would love to talk with your organization about being part of it.",
              vars,
            ),
            c.text(
              "info.sponsor.paragraph2",
              "Send us a sponsorship inquiry — choose “Partnership / Sponsorship” as the subject — and our team will follow up with the details.",
            ),
          ],
          cta: SPONSOR_INQUIRY,
        },
        {
          title: c.text("info.registration.title", "Registration Is Open"),
          tone: "dark",
          body: [
            c.text(
              "info.registration.paragraph1",
              "Your next chapter is waiting in New Orleans. Secure your retreat experience with a $250 deposit and take advantage of the $997 early-bird rate through December 25.",
            ),
          ],
          cta: book(c.text("info.registration.button", "RESERVE MY EXPERIENCE")),
        },
      ],
    },

    closing: {
      eyebrow: c.text("closing.eyebrow", "{dates} | New Orleans", vars),
      title: c.text(
        "closing.heading",
        "You’ve spent your career showing up for everyone else. This weekend is for you.",
      ),
      description: c.text(
        "closing.text",
        "Come for the growth. Stay for the connections. Leave with renewed purpose and a community that understands you.",
      ),
      more: [c.text("closing.line", "Six years of Black excellence. One unforgettable Juneteenth weekend.")],
      cta: book(c.text("closing.button", "SECURE MY SPOT")),
      secondaryCta: SPONSOR_INQUIRY,
      signoff: c.text("closing.signoff", "Seen. Heard. Empowered. Transformed."),
      image: c.image("closing.photo", PHOTOS.retreatGroupBlazers),
    },
  };
}

export default async function ConferencePage() {
  const [event, c, banner] = await Promise.all([
    getEvent(SLUG),
    getPageContent("/trips/conference", "Conference"),
    getHero("/trips/conference"),
  ]);
  return <TripDetail trip={buildConference(event, c)} banner={banner} />;
}
