import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerLink } from "@/components/motion/Stagger";

/**
 * Editable in Page Text & Photos → Homepage (the featuredTrips.* rows).
 */
export default async function FeaturedTrips() {
  const c = await getPageContent("/", "Homepage");
  const TRIPS = [
    {
      id: "conferences",
      title: c.text("featuredTrips.1.title", "Conferences"),
      description: c.text("featuredTrips.1.description", "Connect, learn, and grow with leaders in the field."),
      image: c.image("featuredTrips.1.photo", PHOTOS.conferenceSession),
      link: c.text("featuredTrips.1.link", "/trips/conference"),
    },
    {
      id: "global",
      title: c.text("featuredTrips.2.title", "Global Trips"),
      description: c.text("featuredTrips.2.description", "Serve, learn, and immerse yourself in new cultures."),
      image: c.image("featuredTrips.2.photo", PHOTOS.ghanaCastleGroup),
      link: c.text("featuredTrips.2.link", "/trips/global"),
    },
    {
      id: "community",
      title: c.text("featuredTrips.3.title", "Community Events"),
      description: c.text(
        "featuredTrips.3.description",
        "Local meetups, ambassador cities, and community gatherings.",
      ),
      image: c.image("featuredTrips.3.photo", PHOTOS.retreatGroupOutdoors),
      // Was /trips/community, which 404s — there has never been a page at
      // that path. Ambassador Meetups is what the card describes.
      link: c.text("featuredTrips.3.link", "/trips/ambassador-meetups"),
    },
  ].filter((trip) => trip.title);

  const eyebrow = c.text("featuredTrips.eyebrow", "What We Do");
  const explore = c.text("featuredTrips.explore", "Explore");
  const button = c.text("featuredTrips.button", "EXPLORE ALL TRIPS");

  return (
    <section className="section bg-surface">
      <div className="container mx-auto px-4 md:px-6">
        <Reveal className="mx-auto mb-14 max-w-3xl text-center">
          {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
          <h2 className="display-2 text-foreground">
            {c.text("featuredTrips.heading", "Trips & Programs That Create Lasting Impact")}
          </h2>
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {TRIPS.map(({ id, title, description, image, link }) => (
            <StaggerLink
              key={id}
              href={link}
              className="section-dark card card-hover group relative isolate flex min-h-[28rem] flex-col justify-end overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image}
                alt=""
                loading="lazy"
                className="photo absolute inset-0 -z-10 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
              />

              <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-linear-to-t from-black/90 via-black/45 via-45% to-black/5"
              />

              <div className="p-8">
                {/* The gold rule replaces the icon badge that used to straddle
                    the seam between photo and panel — there is no seam now. */}
                <span
                  aria-hidden="true"
                  className="mb-5 block h-0.5 w-10 rounded-full bg-primary transition-all duration-300 group-hover:w-16"
                />

                <h3 className="font-serif text-2xl font-bold leading-snug text-white">
                  {title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-white/75">
                  {description}
                </p>

                {explore && (
                  <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.14em] text-white transition-colors group-hover:text-primary">
                    {explore}
                    <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                  </span>
                )}
              </div>
            </StaggerLink>
          ))}
        </Stagger>

        {button && (
          <div className="mt-14 text-center">
            <Link
              href={c.text("featuredTrips.buttonLink", "/trips")}
              className="btn btn-outline btn-lg"
            >
              {button}
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
