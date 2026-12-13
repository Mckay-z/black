import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  CheckCircle,
  MessagesSquare,
  Users,
  Video,
} from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABand from "@/components/ui/CTABand";
import FillerImage from "@/components/ui/FillerImage";
import { PHOTOS } from "@/lib/images";
import { unlistedMetadata } from "@/lib/seo";
import { getPageContent } from "@/lib/page-content";

// Unlisted: see UNLISTED in lib/navigation.ts for why this page is not
// in the menus. `noindex` keeps it out of search results too, so nobody
// lands on it cold.
export const metadata = unlistedMetadata({
  title: "Online Community | Black In Rehab Foundation",
});

export default async function OnlineCommunityPage() {
  const c = await getPageContent("/community/online", "Online Community");

  const CHANNELS = [
    {
      icon: <MessagesSquare className="w-6 h-6 text-primary" />,
      title: c.text("channels.1.title", "Discussion Channels"),
      desc: c.text(
        "channels.1.text",
        "Setting-specific rooms for acute care, outpatient, pediatrics, home health, school-based practice, and academia.",
      ),
    },
    {
      icon: <Video className="w-6 h-6 text-primary" />,
      title: c.text("channels.2.title", "Monthly Live Calls"),
      desc: c.text(
        "channels.2.text",
        "A members-only video call each month: a guest clinician, an open floor, and no recording so people speak freely.",
      ),
    },
    {
      icon: <Briefcase className="w-6 h-6 text-primary" />,
      title: c.text("channels.3.title", "Job & Opportunity Board"),
      desc: c.text(
        "channels.3.text",
        "Roles shared by members and partner employers, plus contract, PRN, and locum leads.",
      ),
    },
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: c.text("channels.4.title", "Mentorship Matching"),
      desc: c.text(
        "channels.4.text",
        "Twice-yearly pairing rounds connecting students and early-career clinicians with experienced mentors.",
      ),
    },
  ].filter((item) => item.title);

  const RULES = [
    c.text("rules.1", "What is said in the community stays in the community"),
    c.text("rules.2", "Clinical advice is peer discussion, never a substitute for supervision"),
    c.text("rules.3", "No recruiting spam — job posts go on the board"),
    c.text("rules.4", "Disagree with the argument, not the person"),
    c.text("rules.5", "Students are welcome everywhere, in every room"),
  ].filter(Boolean);

  const accessButton = c.text("access.button", "SEE MEMBERSHIP TIERS");
  const accessSecondaryButton = c.text("access.secondaryButton", "Explore the Community");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/community/online"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Online Community" },
        ]}
        title="The Online"
        highlight="Community"
        description="A private space for Black rehabilitation professionals and students. Ask the question you would not ask at work, find a mentor, and stop being the only one in the room."
        image={PHOTOS.conferenceSession}
        cta={{ label: "REQUEST AN INVITE", href: "/community/join" }}
      />

      {/* Channels */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("channels.eyebrow", "Inside the Community")}
            title={c.text("channels.heading", "What You Get Access To")}
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {CHANNELS.map((channel) => (
              <div
                key={channel.title}
                className="card p-8 flex gap-6 card-hover"
              >
                <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  {channel.icon}
                </div>
                <div>
                  <h3 className="font-bold text-foreground mb-3">{channel.title}</h3>
                  <p className="text-muted text-sm leading-relaxed">{channel.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Culture */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <FillerImage
              src={c.image("rules.photo", PHOTOS.conferenceCelebration)}
              alt="Members of the Black in Rehab community"
              wrapperClassName="aspect-4/3 rounded-3xl group"
              zoomOnHover
            />
            <div>
              <SectionHeading
                eyebrow={c.text("rules.eyebrow", "How We Keep It Good")}
                title={c.text("rules.heading", "A Small Set of Non-Negotiables")}
                description={c.text(
                  "rules.description",
                  "Online spaces go bad when nobody defines what they are for. Ours are simple and we enforce them.",
                )}
              />
              <div className="space-y-3 mt-8">
                {RULES.map((rule) => (
                  <div
                    key={rule}
                    className="flex items-start gap-3 card card-sunken rounded-xl p-4"
                  >
                    <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <p className="text-foreground text-sm">{rule}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Access */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center">
            <SectionHeading
              eyebrow={c.text("access.eyebrow", "Access")}
              title={c.text("access.heading", "Included With Membership")}
              description={c.text(
                "access.description",
                "The online community is part of every Black in Rehab membership tier, including the free student tier.",
              )}
              align="center"
            />
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              {accessButton && (
                <Link
                  href={c.text("access.buttonLink", "/community/join")}
                  className="btn btn-primary btn-lg group"
                >
                  {accessButton} <ArrowRight className="w-5 h-5" />
                </Link>
              )}
              {accessSecondaryButton && (
                <Link
                  href={c.text("access.secondaryButtonLink", "/get-involved")}
                  className="inline-flex items-center justify-center gap-2 border border-border hover:border-primary text-foreground font-semibold py-4 px-8 rounded-full transition-colors"
                >
                  {accessSecondaryButton}
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      <CTABand
        title={c.text("closing.heading", "You Should Not Have to Do This Alone")}
        description={c.text(
          "closing.text",
          "Join a few thousand people who understand exactly what your week looked like.",
        )}
        cta={{
          label: c.text("closing.button", "JOIN THE MOVEMENT"),
          href: c.text("closing.buttonLink", "/get-involved"),
        }}
      />
    </div>
  );
}
