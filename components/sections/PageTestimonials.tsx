import { Quote } from "lucide-react";

import SectionHeading from "@/components/ui/SectionHeading";
import FillerImage from "@/components/ui/FillerImage";
import { getTestimonials, imageUrl } from "@/lib/cms";
import { PHOTOS } from "@/lib/images";

export type StoryCard = { quote: string; name: string; detail: string; image: string };

/**
 * Quotes for an interior page, from dashboard → Testimonials with this page
 * ticked under Placement.
 *
 * Published testimonials replace `fallback` entirely. With none, the page
 * shows `fallback` if it has one, and otherwise renders nothing — so adding
 * this to a page changes nothing until the client publishes a quote for it.
 */
export default async function PageTestimonials({
  placement,
  eyebrow,
  title,
  fallback = [],
  className = "section bg-background",
}: {
  placement: "sponsor-impact" | "student-support" | "scholarships";
  eyebrow: string;
  title: string;
  fallback?: StoryCard[];
  className?: string;
}) {
  const fromCms = await getTestimonials(placement);
  const stories: StoryCard[] = fromCms.length
    ? fromCms.map((t) => ({
        quote: t.quote,
        name: t.author,
        detail: t.role ?? "",
        image: imageUrl(t.photo, PHOTOS.conferenceAudience),
      }))
    : fallback;

  if (!stories.length) return null;

  return (
    <section className={className}>
      <div className="container mx-auto px-4 md:px-6">
        <SectionHeading eyebrow={eyebrow} title={title} className="mb-12" />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {stories.map((story) => (
            <div key={`${story.name}-${story.quote.slice(0, 24)}`} className="card p-8 md:p-10">
              <Quote className="w-8 h-8 text-primary mb-6" />
              <p className="text-foreground text-lg leading-relaxed mb-8">{story.quote}</p>
              <div className="flex items-center gap-4">
                <FillerImage
                  src={story.image}
                  alt={story.name}
                  wrapperClassName="w-14 h-14 rounded-full shrink-0"
                />
                <div>
                  <p className="font-bold text-foreground">{story.name}</p>
                  {story.detail && <p className="text-muted text-sm">{story.detail}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
