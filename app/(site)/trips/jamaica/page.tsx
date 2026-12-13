import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle,
  Globe2,
  HandHeart,
  MapPin,
  Waves,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABand from "@/components/ui/CTABand";
import FillerImage from "@/components/ui/FillerImage";
import { PHOTOS } from "@/lib/images";
import { unlistedMetadata } from "@/lib/seo";
import { getPageContent } from "@/lib/page-content";

/*
  Unlisted: this trip is not in the client's "Events updates" calendar, so
  it is no longer in `lib/trips.ts` or the menus. The page is kept and still
  resolves — see `UNLISTED` in `lib/navigation.ts` for the reason — but it
  should not be a search result, because nobody has confirmed the trip.

  EDITABLE: every heading, paragraph, list item, button and photo below the
  banner is a row in dashboard → Page Text & Photos → Jamaica (the c.text /
  c.image calls); the banner is Page Banners → /trips/jamaica.
*/
export const metadata = unlistedMetadata({
  title: "Jamaica | Black In Rehab Foundation",
});

export default async function JamaicaPage() {
  const c = await getPageContent("/trips/jamaica", "Jamaica");

  const WHAT_TO_EXPECT = [
    {
      icon: <HandHeart className="w-6 h-6 text-primary" />,
      title: c.text("expect.1.title", "Community Clinics"),
      desc: c.text(
        "expect.1.text",
        "Mobile rehabilitation clinics in partnership with local health centres in Ocho Rios and Saint Ann.",
      ),
    },
    {
      icon: <Globe2 className="w-6 h-6 text-primary" />,
      title: c.text("expect.2.title", "Cultural Immersion"),
      desc: c.text(
        "expect.2.text",
        "Local hosts, food, music, and history — the island as Jamaicans live it, not as a resort sells it.",
      ),
    },
    {
      icon: <BookOpen className="w-6 h-6 text-primary" />,
      title: c.text("expect.3.title", "Professional Exchange"),
      desc: c.text(
        "expect.3.text",
        "Joint case rounds and continuing-education sessions with Jamaican therapists and students.",
      ),
    },
    {
      icon: <Waves className="w-6 h-6 text-primary" />,
      title: c.text("expect.4.title", "Rest & Renewal"),
      desc: c.text(
        "expect.4.text",
        "Two closing days of guided wellness so you return restored rather than depleted.",
      ),
    },
  ].filter((item) => item.title);

  const ITINERARY = [
    {
      day: c.text("itinerary.1.day", "Days 1–2"),
      title: c.text("itinerary.1.title", "Arrival & Orientation"),
      desc: c.text(
        "itinerary.1.text",
        "Welcome dinner, partner introductions, and cultural orientation with our host team.",
      ),
    },
    {
      day: c.text("itinerary.2.day", "Days 3–5"),
      title: c.text("itinerary.2.title", "Clinical Service"),
      desc: c.text(
        "itinerary.2.text",
        "Mobile clinics across three parishes, working alongside local rehabilitation staff.",
      ),
    },
    {
      day: c.text("itinerary.3.day", "Day 6"),
      title: c.text("itinerary.3.title", "Professional Exchange"),
      desc: c.text(
        "itinerary.3.text",
        "A full-day shared workshop with Jamaican clinicians and therapy students.",
      ),
    },
    {
      day: c.text("itinerary.4.day", "Days 7–8"),
      title: c.text("itinerary.4.title", "Renewal & Reflection"),
      desc: c.text(
        "itinerary.4.text",
        "Guided wellness sessions, debrief circles, and a closing celebration.",
      ),
    },
    {
      // Spare slot: empty until the editor fills it in, so it does not show.
      day: c.text("itinerary.5.day", ""),
      title: c.text("itinerary.5.title", ""),
      desc: c.text("itinerary.5.text", ""),
    },
  ].filter((item) => item.title);

  const INCLUDED = [
    c.text("included.1", "Shared accommodation for eight nights"),
    c.text("included.2", "All ground transportation on the island"),
    c.text("included.3", "Daily breakfast and group meals"),
    c.text("included.4", "Clinic supplies and site coordination"),
    c.text("included.5", "Cultural excursions and host-led tours"),
    c.text("included.6", "Continuing-education certificate of participation"),
  ].filter(Boolean);

  const intro1 = c.text(
    "intro.paragraph1",
    "Jamaica has a deep rehabilitation community and a shortage of hands. Our experience pairs meaningful clinical service with the professional exchange our partners actually ask for — shared learning, not one-way charity.",
  );
  const intro2 = c.text(
    "intro.paragraph2",
    "The final two days are deliberately unscheduled work. Service without rest is how good clinicians burn out, so we build recovery into the itinerary.",
  );
  const price = c.text("investment.price", "$2,850");
  const priceNote = c.text(
    "investment.note",
    "Per participant, excluding airfare. Payment plans and scholarship support are available for students.",
  );
  const scholarshipLabel = c.text("investment.linkLabel", "See scholarship options");
  const secondaryLabel = c.text("closing.secondaryButton", "All Global Trips");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/trips/jamaica"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Upcoming Events & Trips", href: "/trips" },
          { label: "Jamaica Global Experience" },
        ]}
        title="Jamaica"
        highlight="Experience"
        description="Eight days of community rehabilitation, professional exchange, and genuine rest on the island's north coast. Serve with purpose, learn from local practitioners, and return renewed."
        image={PHOTOS.retreatBeachYogaGroup}
        meta={
          <>
            {c.text("hero.dates", "August 15–23, 2025") && (
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-primary" /> {c.text("hero.dates", "August 15–23, 2025")}
              </div>
            )}
            {c.text("hero.location", "Ocho Rios, Jamaica") && (
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" /> {c.text("hero.location", "Ocho Rios, Jamaica")}
              </div>
            )}
          </>
        }
        cta={{ label: "APPLY NOW", href: "/contact" }}
        secondaryCta={{ label: "Learn More", href: "#experience" }}
        size="tall"
      />

      {/* Intro */}
      <section id="experience" className="section bg-background scroll-mt-24">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <SectionHeading
                eyebrow={c.text("intro.eyebrow", "The Experience")}
                title={c.text("intro.heading", "Service and Restoration, In One Trip")}
              />
              {intro1 && (
                <p className="text-muted text-lg leading-relaxed mb-6">{intro1}</p>
              )}
              {intro2 && <p className="text-muted text-lg leading-relaxed">{intro2}</p>}
            </div>
            <div className="grid grid-cols-2 gap-4">
              <FillerImage
                src={c.image("intro.photo1", PHOTOS.retreatBeachYogaGroup)}
                alt="Jamaica coastline"
                wrapperClassName="aspect-4/5 rounded-2xl group"
                zoomOnHover
              />
              <FillerImage
                src={c.image("intro.photo2", PHOTOS.impactTherapy)}
                alt="Rehabilitation care in a community clinic"
                wrapperClassName="aspect-4/5 rounded-2xl mt-8 group"
                zoomOnHover
              />
            </div>
          </div>
        </div>
      </section>

      {/* What to expect */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("expect.eyebrow", "What to Expect")}
            title={c.text("expect.heading", "Four Parts of the Week")}
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHAT_TO_EXPECT.map((item) => (
              <div
                key={item.title}
                className="card card-sunken p-8 card-hover"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mb-6">
                  {item.icon}
                </div>
                <h3 className="font-bold text-foreground mb-3">{item.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Itinerary */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <SectionHeading
                eyebrow={c.text("itinerary.eyebrow", "Itinerary")}
                title={c.text("itinerary.heading", "How the Eight Days Run")}
                className="mb-10"
              />
              <div className="space-y-4">
                {ITINERARY.map((item) => (
                  <div
                    key={`${item.day} ${item.title}`}
                    className="card p-6 card-hover"
                  >
                    <p className="text-primary text-xs font-bold uppercase tracking-widest mb-2">
                      {item.day}
                    </p>
                    <h3 className="font-bold text-foreground mb-2">{item.title}</h3>
                    <p className="text-muted text-sm leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow={c.text("investment.eyebrow", "Your Investment")}
                title={c.text("investment.heading", "What Is Included")}
                className="mb-10"
              />
              <div className="card p-8">
                {price && (
                  <p className="text-3xl font-serif font-bold text-primary mb-2">{price}</p>
                )}
                {priceNote && <p className="text-muted text-sm mb-8">{priceNote}</p>}
                <div className="space-y-3">
                  {INCLUDED.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                      <p className="text-foreground text-sm">{item}</p>
                    </div>
                  ))}
                </div>
                {scholarshipLabel && (
                  <Link
                    href={c.text("investment.link", "/impact/scholarships")}
                    className="link-arrow mt-8"
                  >
                    {scholarshipLabel} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title={c.text("closing.heading", "Reserve Your Place in Jamaica")}
        description={c.text(
          "closing.text",
          "Cohorts are capped at 24 participants so every clinic stays manageable and every partnership stays personal.",
        )}
        cta={{
          label: c.text("closing.button", "APPLY NOW"),
          href: c.text("closing.buttonLink", "/contact"),
        }}
        secondaryCta={
          secondaryLabel
            ? {
                label: secondaryLabel,
                href: c.text("closing.secondaryButtonLink", "/trips/global"),
              }
            : undefined
        }
      />
    </div>
  );
}
