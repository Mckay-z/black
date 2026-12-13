import { CheckCircle, Mic, Quote, Sparkles, Users } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABand from "@/components/ui/CTABand";
import CognitoForm from "@/components/ui/CognitoForm";
import FillerImage from "@/components/ui/FillerImage";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";

export const metadata = {
  title: "Share Your Story | Black In Rehab Foundation",
  description:
    "Tell us how Black in Rehab shaped your career, your practice, or your community. Your story helps the next clinician see what is possible.",
};

const SHARE_FORM = {
  key: "5ckq_K_M7kSerqR-u0pw5g",
  id: "7",
  url: "https://www.cognitoforms.com/BlackInRehab1/BlackInRehabShareYourStory",
};

export default async function ShareYourStoryPage() {
  const c = await getPageContent("/community/share-your-story", "Share Your Story");

  const WHY = [
    {
      icon: <Users className="w-6 h-6 text-primary" />,
      title: c.text("why.1.title", "Someone Needs to See It"),
      desc: c.text(
        "why.1.text",
        "A student deciding whether they belong in this profession is more convinced by your story than by any statistic we can publish.",
      ),
    },
    {
      icon: <Sparkles className="w-6 h-6 text-primary" />,
      title: c.text("why.2.title", "It Shapes What We Build"),
      desc: c.text(
        "why.2.text",
        "Scholarships, retreats and global trips all started because members told us what was missing.",
      ),
    },
    {
      icon: <Mic className="w-6 h-6 text-primary" />,
      title: c.text("why.3.title", "It May Reach Further"),
      desc: c.text(
        "why.3.text",
        "With your permission, stories appear on this site, in the annual report, at the conference, or on the podcast.",
      ),
    },
  ].filter((item) => item.title);

  const PROMPTS = [
    c.text("prompts.1", "How you found Black in Rehab, and what your career looked like before it"),
    c.text("prompts.2", "A conference, retreat, or global experience that changed something for you"),
    c.text("prompts.3", "A mentor, scholarship, or connection that arrived at the right moment"),
    c.text("prompts.4", "What you would say to a Black student starting a PT, OT, or SLP program"),
    c.text("prompts.5", "Something the profession still gets wrong that more people should hear"),
  ].filter(Boolean);

  const WHAT_HAPPENS = [
    c.text("next.1", "You submit the form — as long or as short as you like"),
    c.text("next.2", "Our team reads it and follows up within two weeks"),
    c.text("next.3", "We ask permission before publishing anything, every time"),
    c.text("next.4", "You approve the final wording before it goes anywhere"),
  ].filter(Boolean);

  const privacyNote = c.rich(
    "form.privacyNote",
    "Your submission goes directly to the Black in Rehab team. We will never publish your name, photo, or story without asking you first. [Read our privacy policy](/privacy).",
    { linkClassName: "text-primary font-semibold hover:text-primary-hover transition-colors" },
  );
  const closingSecondary = c.text("closing.secondaryButton", "Explore the Community");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/community/share-your-story"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Get Involved", href: "/get-involved" },
          { label: "Share Your Story" },
        ]}
        title="Share Your"
        highlight="Story"
        description="Every number in our annual report started as somebody's story. Tell us yours — how you found this community, what changed, and what you would want the next clinician to know."
        image={PHOTOS.conferenceCelebration}
        cta={{ label: "GO TO THE FORM", href: "#story-form" }}
      />

      {/* Why share */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6">
          <SectionHeading
            eyebrow={c.text("why.eyebrow", "Why It Matters")}
            title={c.text("why.heading", "Three Reasons We Ask")}
            align="center"
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {WHY.map((item) => (
              <div
                key={item.title}
                className="card p-8 card-hover"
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

      {/* Prompts + what happens */}
      <section className="section bg-surface border-y border-border">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <SectionHeading
                eyebrow={c.text("prompts.eyebrow", "Not Sure Where to Start")}
                title={c.text("prompts.heading", "Any of These Would Be a Great Story")}
              />
              <div className="space-y-3 mt-8">
                {PROMPTS.map((prompt) => (
                  <div
                    key={prompt}
                    className="flex items-start gap-3 card card-sunken rounded-xl p-4"
                  >
                    <Quote className="w-4 h-4 text-primary shrink-0 mt-1" />
                    <p className="text-foreground text-sm">{prompt}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <SectionHeading
                eyebrow={c.text("next.eyebrow", "After You Submit")}
                title={c.text("next.heading", "What Happens Next")}
              />
              <div className="space-y-3 mt-8">
                {WHAT_HAPPENS.map((step, idx) => (
                  <div
                    key={step}
                    className="flex items-start gap-4 card card-sunken rounded-xl p-5"
                  >
                    <span className="font-serif font-bold text-primary shrink-0">
                      0{idx + 1}
                    </span>
                    <p className="text-foreground text-sm">{step}</p>
                  </div>
                ))}
              </div>
              <FillerImage
                src={c.image("next.photo", PHOTOS.conferenceHug)}
                alt="Members of the Black in Rehab community"
                wrapperClassName="aspect-16/10 rounded-3xl mt-8 group"
                zoomOnHover
              />
            </div>
          </div>
        </div>
      </section>

      {/* The form */}
      <section id="story-form" className="section bg-background scroll-mt-24">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <SectionHeading
            eyebrow={c.text("form.eyebrow", "The Form")}
            title={c.text("form.heading", "Tell Us Your Story")}
            description={c.text("form.text", "There is no minimum length. A paragraph is plenty.")}
            align="center"
            className="mb-12"
          />

          {/*
            The embedded form carries its own light styling from Cognito, so it
            sits on a deliberately light card rather than inheriting the page
            surface — otherwise it would read as a stray white block in dark mode.
          */}
          <div className="bg-white border border-border rounded-3xl p-6 md:p-10 shadow-lg shadow-black/5">
            <CognitoForm
              formKey={SHARE_FORM.key}
              formId={SHARE_FORM.id}
              fallbackUrl={SHARE_FORM.url}
              title="Black in Rehab — Share Your Story"
            />
          </div>

          {privacyNote && (
            <div className="mt-10 flex items-start gap-3 card p-6">
              <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
              <p className="text-muted text-sm leading-relaxed">{privacyNote}</p>
            </div>
          )}
        </div>
      </section>

      <CTABand
        title={c.text("closing.heading", "Not Ready to Write? Come Say Hello.")}
        description={c.text(
          "closing.text",
          "Join the community first. Plenty of the stories we publish started as a conversation in a meetup.",
        )}
        cta={{
          label: c.text("closing.button", "JOIN THE MOVEMENT"),
          href: c.text("closing.buttonLink", "/get-involved"),
        }}
        secondaryCta={
          closingSecondary
            ? { label: closingSecondary, href: c.text("closing.secondaryButtonLink", "/get-involved") }
            : undefined
        }
      />
    </div>
  );
}
