import {
  ArrowRight,
  BookOpen,
  Headphones,
  Library,
  GraduationCap,
  type LucideIcon,
} from "lucide-react";
import { getPageContent } from "@/lib/page-content";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem, StaggerLink } from "@/components/motion/Stagger";

type Resource = {
  icon: LucideIcon;
  title: string;
  description: string;
  action: string;
  href: string;
  comingSoon?: boolean;
};

type Labels = { comingSoon: string; availableSoon: string };

/**
 * Card body, shared by both branches below so the two treatments cannot drift
 * apart. A "Coming Soon" card shows the badge and drops the call to action —
 * there is nothing to act on yet.
 */
function CardBody({ resource, labels }: { resource: Resource; labels: Labels }) {
  const { title, description, action } = resource;
  const comingSoon = resource.comingSoon;

  return (
    <>
      {comingSoon && labels.comingSoon && (
        <span className="chip absolute right-4 top-4 text-[0.6875rem] uppercase tracking-[0.1em] text-muted">
          {labels.comingSoon}
        </span>
      )}

      <span
        aria-hidden="true"
        className="mb-6 block h-0.5 w-10 rounded-full bg-primary"
      />

      <h3
        className={`mb-3 font-serif text-xl font-bold text-foreground ${
          comingSoon ? "" : "transition-colors group-hover:text-primary"
        }`}
      >
        {title}
      </h3>

      <p className="mb-8 flex-1 text-sm leading-relaxed text-muted">{description}</p>

      {comingSoon ? (
        <span className="mt-auto text-sm font-semibold text-muted/70">
          {labels.availableSoon}
        </span>
      ) : (
        <span className="link-arrow mt-auto">
          {action}
          <ArrowRight className="btn-arrow h-4 w-4" aria-hidden="true" />
        </span>
      )}
    </>
  );
}

/** Editable in Page Text & Photos → Homepage (the resources.* rows). */
export default async function ResourcesSection() {
  const c = await getPageContent("/", "Homepage");
  const RESOURCES: Resource[] = [
    {
      icon: BookOpen,
      title: c.text("resources.1.title", "The Blog"),
      description: c.text(
        "resources.1.description",
        "Articles, insights, and stories from leaders in rehabilitation and health equity.",
      ),
      action: c.text("resources.1.action", "Read Articles"),
      href: c.text("resources.1.link", "/resources/blog"),
      comingSoon: true,
    },
    {
      icon: Headphones,
      title: c.text("resources.2.title", "The Podcast"),
      description: c.text(
        "resources.2.description",
        "Conversations on purpose, community, and impact in the healthcare space.",
      ),
      action: c.text("resources.2.action", "Tune In"),
      href: c.text("resources.2.link", "/resources/podcast"),
      comingSoon: true,
    },
    {
      icon: Library,
      title: c.text("resources.3.title", "Resource Library"),
      description: c.text(
        "resources.3.description",
        "Downloadable guides, research papers, and toolkits for professional growth.",
      ),
      action: c.text("resources.3.action", "Access Library"),
      href: c.text("resources.3.link", "/resources/library"),
    },
    {
      icon: GraduationCap,
      title: c.text("resources.4.title", "Student Hub"),
      description: c.text(
        "resources.4.description",
        "Career advice, exam prep resources, and mentorship connections for students.",
      ),
      action: c.text("resources.4.action", "Explore Resources"),
      href: c.text("resources.4.link", "/community/students"),
      comingSoon: true,
    },
  ].filter((resource) => resource.title);

  const labels: Labels = {
    comingSoon: c.text("resources.comingSoon", "Coming Soon"),
    availableSoon: c.text("resources.availableSoon", "Available soon"),
  };
  const eyebrow = c.text("resources.eyebrow", "Empowering Your Journey");
  const intro = c.text(
    "resources.intro",
    "Equipping rehabilitation professionals and students with the knowledge, research, and tools they need to succeed and lead.",
  );

  return (
    <section className="section bg-surface">
      <div className="container mx-auto px-4 md:px-6">
        <Reveal className="mb-14 max-w-3xl">
          {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
          <h2 className="display-2 text-foreground">
            {c.text("resources.heading", "Resources & Insights")}
          </h2>
          {intro && <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>}
        </Reveal>

        <Stagger className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {RESOURCES.map((resource) => {
            const comingSoon = resource.comingSoon;
            // A card marked "Coming Soon" is not a link. It previously
            // navigated to a placeholder page, which is the more annoying of
            // the two failures — the badge said one thing and the click did
            // another.
            const shared =
              "card group relative flex h-full flex-col overflow-hidden p-8";

            return comingSoon ? (
              <StaggerItem
                key={resource.title}
                className={shared}
              >
                <CardBody resource={resource} labels={labels} />
              </StaggerItem>
            ) : (
              <StaggerLink
                key={resource.title}
                href={resource.href}
                className={`${shared} card-hover`}
              >
                <CardBody resource={resource} labels={labels} />
              </StaggerLink>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
