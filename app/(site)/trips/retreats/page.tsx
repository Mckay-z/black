import Link from "next/link";
import { Calendar, MapPin, ArrowRight, Waves, Leaf, HeartPulse, Moon } from "lucide-react";
import { getHero, imageUrl } from "@/lib/cms";
import { externalProps } from "@/lib/donate";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";
import { unlistedMetadata } from "@/lib/seo";

/*
  Unlisted: this trip is not in the client's "Events updates" calendar, so
  it is no longer in `lib/trips.ts` or the menus. The page is kept and still
  resolves — see `UNLISTED` in `lib/navigation.ts` for the reason — but it
  should not be a search result, because nobody has confirmed the trip.
*/
export const metadata = unlistedMetadata({
  title: "Wellness Retreat | Black In Rehab Foundation",
});

/*
  EDITABLE: the banner is Page Banners → /trips/retreats (heading, lede,
  photo and button); everything else is dashboard → Page Text & Photos →
  Wellness Retreat (the c.text / c.image calls).
*/
export default async function RetreatsPage() {
  const [c, banner] = await Promise.all([
    getPageContent("/trips/retreats", "Wellness Retreat"),
    getHero("/trips/retreats"),
  ]);

  const PILLARS = [
    { icon: <HeartPulse className="w-6 h-6 text-primary" />, title: c.text("pillars.1.title", "Physical Restoration"), desc: c.text("pillars.1.text", "Movement, breathwork, and body-based healing practices.") },
    { icon: <Moon className="w-6 h-6 text-primary" />, title: c.text("pillars.2.title", "Mental Clarity"), desc: c.text("pillars.2.text", "Mindfulness, journaling, and reflection sessions.") },
    { icon: <Leaf className="w-6 h-6 text-primary" />, title: c.text("pillars.3.title", "Spiritual Grounding"), desc: c.text("pillars.3.text", "Faith, purpose, and values-aligned wellness practices.") },
    { icon: <Waves className="w-6 h-6 text-primary" />, title: c.text("pillars.4.title", "Community Connection"), desc: c.text("pillars.4.text", "Sisterhood & brotherhood circles, group experiences, and bonding.") },
  ].filter((pillar) => pillar.title);

  // The Page Banner overrides the shipped hero field by field, as PageHero does.
  const hero = {
    title: banner?.heading || "Wellness",
    highlight: banner?.heading ? banner.highlight ?? undefined : "Retreats",
    description:
      banner?.description ||
      "Rest, renew, and reconnect. Our retreats are designed to restore your mind, body, and purpose so you can lead with your whole self.",
    image: imageUrl(banner?.image, PHOTOS.retreatBeachYogaGroup),
    cta:
      banner?.ctaLabel && banner?.ctaHref
        ? { label: banner.ctaLabel, href: banner.ctaHref }
        : {
            label: c.text("hero.button", "REGISTER NOW"),
            href: c.text("hero.buttonLink", "/trips/retreats/register"),
          },
  };
  const dates = c.text("hero.dates", "August 15–18, 2025");
  const location = c.text("hero.location", "Jamaica");

  const gallery = [
    c.image("gallery.1", PHOTOS.retreatMeditation),
    c.image("gallery.2", PHOTOS.retreatSoundBowls),
    c.image("gallery.3", PHOTOS.retreatSavasana),
    c.image("gallery.4", PHOTOS.retreatMats),
  ];

  const pillarsHeading = c.text("pillars.heading", "The Four Pillars of Our Retreat");
  const pillarsIntro = c.text("pillars.intro", "Each retreat is intentionally designed around four core areas of whole-person wellness.");
  const galleryHeading = c.text("gallery.heading", "A Taste of the Experience");
  const closingHeading = c.text("closing.heading", "Your Renewal Awaits");
  const closingText = c.text("closing.text", "Limited spots available. Reserve your place at our next wellness retreat.");
  const closingButton = c.text("closing.button", "RESERVE MY SPOT");
  const closingButtonLink = c.text("closing.buttonLink", "/trips/retreats/register");

  return (
    <div className="bg-background min-h-screen">
      {/* Hero */}
      <section className="section-dark relative py-32 md:py-40 overflow-hidden bg-secondary">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: `url(${hero.image})` }}></div>
        <div className="container relative z-10 mx-auto px-4 md:px-6">
          <div className="flex items-center gap-2 text-sm font-medium text-primary mb-6">
            <Link href="/" className="hover:text-primary-hover">Home</Link>
            <span className="text-white/40">/</span>
            <Link href="/trips" className="hover:text-primary-hover">Upcoming Events &amp; Trips</Link>
            <span className="text-white/40">/</span>
            <span className="text-white/70">Retreats</span>
          </div>
          <h1 className="text-4xl md:text-6xl lg:text-8xl font-serif font-bold text-white mb-6">
            {hero.title}
            {hero.highlight && (
              <>
                {" "}
                <span className="text-primary">{hero.highlight}</span>
              </>
            )}
          </h1>
          <p className="text-lg md:text-xl text-white/80 max-w-2xl mb-10">
            {hero.description}
          </p>
          <div className="flex flex-wrap gap-6 mb-10 text-white/70 text-sm font-medium">
            {dates && <div className="flex items-center gap-2"><Calendar className="w-4 h-4 text-primary" /> {dates}</div>}
            {location && <div className="flex items-center gap-2"><MapPin className="w-4 h-4 text-primary" /> {location}</div>}
          </div>
          {hero.cta.label && (
            <Link href={hero.cta.href} {...externalProps(hero.cta.href)} className="btn btn-primary btn-lg group">
              {hero.cta.label} <ArrowRight className="w-5 h-5" />
            </Link>
          )}
        </div>
      </section>

      {/* Pillars */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-16">
            {pillarsHeading && <h2 className="display-2 text-foreground mb-4">{pillarsHeading}</h2>}
            {pillarsIntro && <p className="text-muted text-lg max-w-2xl mx-auto">{pillarsIntro}</p>}
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {PILLARS.map((p, idx) => (
              <div key={idx} className="card p-8 text-center card-hover">
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">{p.icon}</div>
                <h3 className="font-bold text-foreground mb-3">{p.title}</h3>
                <p className="text-muted text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery teaser */}
      <section className="section bg-surface border-t border-border">
        <div className="container mx-auto px-4 md:px-6">
          {galleryHeading && <h2 className="display-2 text-foreground mb-12 text-center">{galleryHeading}</h2>}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {gallery.map((src, idx) => (
              <div key={idx} className="aspect-square rounded-2xl overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={src} alt="Retreat experience" className="photo photo-hover-lift w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-dark py-24 bg-secondary border-y border-border">
        <div className="container mx-auto px-4 md:px-6 text-center">
          {closingHeading && <h2 className="display-2 text-white mb-6">{closingHeading}</h2>}
          {closingText && <p className="text-white/80 text-lg mb-10 max-w-xl mx-auto">{closingText}</p>}
          {closingButton && (
            <Link href={closingButtonLink} {...externalProps(closingButtonLink)} className="btn btn-primary btn-lg group">
              {closingButton} <ArrowRight className="w-5 h-5" />
            </Link>
          )}
        </div>
      </section>
    </div>
  );
}
