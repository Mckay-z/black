import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { getPeople, imageUrl } from "@/lib/cms";
import { FALLBACK_LEADERSHIP } from "@/lib/fallback-content";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerLink } from "@/components/motion/Stagger";

/** How many of the team to show before sending people to the full page. */
const SHOWN = 4;

/** Photos framed too wide; zoomed in slightly so the face reads at card size. */
const ZOOMED = /taylor/i;

/**
 * The leadership section on the homepage.
 *
 * Reads the same `people` records as /about/leadership rather than keeping its
 * own hardcoded pair, which had drifted: it still showed Nancy as
 * "Co-Founder & Strategic Leader" after the client restyled her as Founder,
 * CEO & President, and used a portrait she has since replaced.
 *
 * The copy is team-wide rather than founder-specific — the client asked for
 * this section to be reworded once the wider team was supplied.
 *
 * The section copy is editable in Page Text & Photos → Homepage (the
 * leadership.* rows); the people themselves are Content → People.
 */
export default async function Leadership() {
  const people = await getPeople("leadership");
  const c = await getPageContent("/", "Homepage");
  const eyebrow = c.text("leadership.eyebrow", "Our Leadership");
  const intro = c.text(
    "leadership.intro",
    "The people guiding our mission, our programs, and our global community — clinicians, strategists, and ambassadors who believe rehabilitation professionals can be leaders, mentors, and global citizens.",
  );
  const profileLink = c.text("leadership.profileLink", "/about/leadership");
  const button = c.text("leadership.button", "MEET THE FULL TEAM");
  const viewProfile = c.text("leadership.viewProfile", "View Profile");

  const team = (
    people.length
      ? people.map((person) => ({
          id: String(person.id),
          name: person.name,
          role: person.role,
          image: imageUrl(person.photo, PHOTOS.conferenceSpeakerMic),
          description: person.shortBio ?? "",
        }))
      : FALLBACK_LEADERSHIP.map((member) => ({
          id: member.id,
          name: member.name,
          role: member.role,
          image: member.image,
          description: member.bio,
        }))
  ).slice(0, SHOWN);

  return (
    <section className="section bg-glow bg-surface border-y border-border">
      <div className="container mx-auto px-4 md:px-6">
        <Reveal className="mb-14 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
            <h2 className="display-2 text-foreground">
              {c.text("leadership.heading", "Meet the Team")}
            </h2>
            {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
          </div>

          {button && (
            <Link
              href={c.text("leadership.buttonLink", "/about/leadership")}
              className="link-arrow group shrink-0"
            >
              {button}
              <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
            </Link>
          )}
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {team.map((leader) => (
            <StaggerLink
              key={leader.id}
              href={profileLink}
              className="card card-hover group flex flex-col overflow-hidden sm:flex-row"
            >
              {/* Square on mobile rather than a fixed h-64. A fixed height
                  showed a smaller share of a tall portrait the wider the
                  phone, and on a large handset that crop landed across
                  Nicole's chin. An aspect ratio scales with the card, so every
                  portrait keeps the same top-two-thirds framing at any width. */}
              <div className="img-filler relative overflow-hidden aspect-square w-full sm:aspect-auto sm:h-auto sm:w-2/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={leader.image}
                  alt={leader.name}
                  loading="lazy"
                  className={`photo photo-hover-lift absolute inset-0 h-full w-full object-cover object-top grayscale transition-all duration-500 group-hover:grayscale-0${ZOOMED.test(leader.name) ? " scale-[1.45] origin-[50%_55%]" : ""}`}
                />
              </div>

              <div className="flex flex-col justify-center p-8 sm:w-3/5">
                <h3 className="mb-2 font-serif text-2xl font-bold tracking-tight text-foreground transition-colors group-hover:text-primary">
                  {leader.name}
                </h3>
                <p className="mb-4 text-sm font-medium text-primary">{leader.role}</p>
                {leader.description && (
                  <p className="mb-6 line-clamp-4 text-sm leading-relaxed text-muted">
                    {leader.description}
                  </p>
                )}

                {viewProfile && (
                  <span className="link-arrow mt-auto text-foreground group-hover:text-primary">
                    {viewProfile}
                    <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
                  </span>
                )}
              </div>
            </StaggerLink>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
