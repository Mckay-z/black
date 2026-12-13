import InstagramIcon from "@/components/ui/InstagramIcon";
import type { Metadata } from "next";
import Link from "next/link";
import { Mail, ArrowRight } from "lucide-react";

import { getPeople, imageUrl } from "@/lib/cms";
import { FALLBACK_LEADERSHIP } from "@/lib/fallback-content";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";
import Reveal from "@/components/motion/Reveal";
import PageHero from "@/components/ui/PageHero";
import PhotoSplitBand from "@/components/ui/PhotoSplitBand";

export const metadata: Metadata = {
  title: "Leadership Team | Black in Rehab Foundation",
  description:
    "Meet the leadership team guiding the Black in Rehab Foundation's mission to empower Black rehabilitation professionals.",
};

function LinkedInIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

type Member = {
  id: string;
  name: string;
  role: string;
  credentials: string;
  image: string;
  bio: string;
  linkedin: string;
  instagram: string;
  email: string;
};

/**
 * Leadership profiles.
 *
 * Laid out as alternating full-width rows rather than the thin card grid this
 * page used to have: the client supplied a real paragraph for each person,
 * and a 3-up card had nowhere to put it. The portrait keeps its own column so
 * a tall image and a long bio do not fight each other.
 */
export default async function LeadershipPage() {
  const [people, c] = await Promise.all([
    getPeople("leadership"),
    getPageContent("/about/leadership", "About / Leadership"),
  ]);
  // Shown for a People record that has no photo yet.
  const placeholderPhoto = c.image("team.placeholderPhoto", PHOTOS.conferenceSpeakerMic);
  const linkedinLabel = c.text("team.linkedinLabel", "LinkedIn");
  const instagramLabel = c.text("team.instagramLabel", "Instagram");
  const emailLabel = c.text("team.emailLabel", "Contact");
  const ambassadorButton = c.text("ambassadors.button", "AMBASSADOR PROGRAM");

  const team: Member[] = people.length
    ? people.map((person) => ({
        id: String(person.id),
        name: person.name,
        role: person.role,
        credentials: "",
        image: imageUrl(person.photo, placeholderPhoto),
        bio: person.shortBio ?? "",
        linkedin: person.linkedin ?? "",
        instagram: person.instagram ?? "",
        email: person.email ?? "",
      }))
    : FALLBACK_LEADERSHIP.map((member) => ({
        ...member,
        linkedin: "",
        instagram: "",
        email: "",
      }));

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/about/leadership"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Leadership" },
        ]}
        title="Our"
        highlight="Leadership"
        description="The people guiding our mission, our programs, and our global community."
        image={PHOTOS.retreatGroupOutdoors}
        imagePosition="60% center"
      />

      {/* Profiles. `.section` sits in @layer components, so these paddings
          win — the shorthand's top value would otherwise reopen the gap. */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <Reveal className="mb-14 max-w-2xl">
            <p className="eyebrow mb-5">{c.text("team.eyebrow", "Meet the Team")}</p>
            <h2 className="display-2 text-foreground">{c.text("team.heading", "The People Behind the Work")}</h2>
          </Reveal>
          <div className="flex flex-col gap-16 md:gap-20">
            {team.map((member, index) => (
              <Reveal
                as="article"
                key={member.id}
                className="group grid grid-cols-1 items-center gap-8 md:grid-cols-12 md:gap-12"
              >
                <div
                  className={`md:col-span-5 ${
                    // Alternate which side the portrait falls on. Source order
                    // stays name-then-bio, so a screen reader and a narrow
                    // viewport both read each profile in the same order.
                    index % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <div className="img-filler relative aspect-4/5 overflow-hidden rounded-[var(--radius-panel)] shadow-float ring-1 ring-primary/25">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.image}
                      alt={member.name}
                      loading="lazy"
                      className="photo photo-hover-lift absolute inset-0 h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                    />
                  </div>
                </div>

                <div className="md:col-span-7">
                  <h2 className="font-serif text-3xl font-bold tracking-tight text-foreground md:text-4xl">
                    {member.name}
                  </h2>
                  <p className="mt-2 text-base font-semibold text-primary">
                    {member.role}
                  </p>
                  {member.credentials && (
                    <p className="mt-2 text-sm leading-relaxed text-muted/80">
                      {member.credentials}
                    </p>
                  )}

                  {member.bio && (
                    <p className="mt-6 text-lg leading-relaxed text-muted">
                      {member.bio}
                    </p>
                  )}

                  {/* Each link appears only when it has a real destination. */}
                  {(member.linkedin || member.instagram || member.email) && (
                    <div className="mt-7 flex gap-5">
                      {member.linkedin && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
                        >
                          <LinkedInIcon className="h-4 w-4" /> {linkedinLabel}
                        </a>
                      )}
                      {member.instagram && (
                        <a
                          href={member.instagram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
                        >
                          <InstagramIcon className="h-4 w-4" /> {instagramLabel}
                        </a>
                      )}
                      {member.email && (
                        <a
                          href={`mailto:${member.email}`}
                          className="inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-primary"
                        >
                          <Mail className="h-4 w-4" /> {emailLabel}
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <PhotoSplitBand image={c.image("ambassadors.photo", PHOTOS.ghanaJerseysGroup)} imageSide="left">
        <p className="eyebrow eyebrow-on-dark mb-5">{c.text("ambassadors.eyebrow", "Ambassadors")}</p>
        <h2 className="display-2 text-white">{c.text("ambassadors.heading", "Become a City Ambassador")}</h2>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/80">
          {c.text(
            "ambassadors.text",
            "Lead the movement in your city. Our Ambassador program empowers local leaders to represent Black in Rehab in communities across the globe.",
          )}
        </p>
        {ambassadorButton && (
          <Link
            href={c.text("ambassadors.buttonHref", "/about/ambassadors")}
            className="btn btn-primary btn-lg group mt-9"
          >
            {ambassadorButton} <ArrowRight className="btn-arrow h-5 w-5" />
          </Link>
        )}
      </PhotoSplitBand>
    </div>
  );
}
