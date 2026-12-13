import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";
import Reveal from "@/components/motion/Reveal";

/** Editable in Page Text & Photos → Homepage (the community.* rows). */
export default async function Community() {
  const c = await getPageContent("/", "Homepage");
  const BENEFITS = [
    c.text("community.benefits.1", "Access exclusive professional development resources"),
    c.text("community.benefits.2", "Connect with members and local ambassador cities worldwide"),
    c.text("community.benefits.3", "Participate in life-changing global experiences"),
  ].filter(Boolean);
  const eyebrow = c.text("community.eyebrow", "You Belong Here");
  const paragraph = c.text(
    "community.paragraph",
    "Black in Rehab is more than an organization—it's a movement of rehabilitation professionals, students, and allies committed to excellence, representation, and service. Whether you're looking for mentorship, continuing education, or a space to connect with like-minded peers, you'll find it here.",
  );
  const button = c.text("community.button", "JOIN OUR COMMUNITY");

  return (
    <section className="section bg-surface">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 items-center gap-16 lg:grid-cols-2">
          {/* Content */}
          <Reveal direction="right">
            {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
            <h2 className="display-2 text-foreground">
              {c.text(
                "community.heading",
                "Join a global community of rehabilitation professionals leading with purpose.",
              )}
            </h2>
            {paragraph && <p className="mt-5 text-lg leading-relaxed text-muted">{paragraph}</p>}

            <ul className="mt-9 space-y-3">
              {BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-3 rounded-xl border border-transparent p-2 transition-colors hover:border-border hover:bg-surface"
                >
                  <span className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                  <span className="font-medium text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>

            {button && (
              <Link
                href={c.text("community.buttonLink", "/get-involved")}
                className="btn btn-primary btn-lg group mt-10"
              >
                {button}
                <ArrowRight className="btn-arrow h-5 w-5" aria-hidden="true" />
              </Link>
            )}
          </Reveal>

          {/* Photograph, with the shop card overlapping its lower-left corner.
              The overlap is what stops the two halves reading as a plain
              two-column grid. */}
          <Reveal direction="left" className="relative">
            <div className="img-filler relative aspect-square overflow-hidden rounded-[var(--radius-panel)] shadow-float md:aspect-4/3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={c.image("community.photo", PHOTOS.conferenceCelebration)}
                alt="Members of the Black in Rehab community together at a conference"
                loading="lazy"
                className="photo photo-hover-lift h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/45 via-transparent to-transparent" />
            </div>

          </Reveal>
        </div>
      </div>
    </section>
  );
}
