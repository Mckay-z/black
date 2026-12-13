import Link from "next/link";
import { ArrowRight, ChevronDown, Mail } from "lucide-react";
import PageHero from "@/components/ui/PageHero";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABand from "@/components/ui/CTABand";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";
import { unlistedMetadata } from "@/lib/seo";

// Unlisted: see UNLISTED in lib/navigation.ts for why this page is not
// in the menus. `noindex` keeps it out of search results too, so nobody
// lands on it cold.
export const metadata = unlistedMetadata({
  title: "FAQs | Black In Rehab Foundation",
});

type FaqGroup = {
  id: string;
  category: string;
  items: { q: string; a: string }[];
};

export default async function FaqsPage() {
  const c = await getPageContent("/resources/faqs", "FAQs");

  const FAQ_GROUPS: FaqGroup[] = [
    {
      id: "membership",
      category: c.text("membership.category", "Membership"),
      items: [
        {
          q: c.text("membership.1.question", "Who can join Black in Rehab?"),
          a: c.text("membership.1.answer", "Membership is open to physical therapists, occupational therapists, speech-language pathologists, assistants, and students in accredited programs. Allied professionals and supporters are welcome in our supporter tier."),
        },
        {
          q: c.text("membership.2.question", "Is student membership really free?"),
          a: c.text("membership.2.answer", "Yes. Student membership costs nothing and includes the online community, mentorship matching, and priority access to scholarships. It is not a trial period."),
        },
        {
          q: c.text("membership.3.question", "Can I join if I am not based in the United States?"),
          a: c.text("membership.3.answer", "Absolutely. We have members across the Caribbean, the UK, Canada, and West Africa, and our online programming runs on times that account for that."),
        },
        {
          q: c.text("membership.4.question", "How do I cancel or change my membership?"),
          a: c.text("membership.4.answer", "Email us and we will handle it the same week. There is no cancellation fee and no minimum term."),
        },
      ].filter((item) => item.q),
    },
    {
      id: "experiences",
      category: c.text("experiences.category", "Trips & Travel"),
      items: [
        {
          q: c.text("experiences.1.question", "Do I need to be licensed to join a global experience?"),
          a: c.text("experiences.1.answer", "No. Students, assistants, and licensed clinicians all travel with us. Clinical responsibilities are assigned according to your training and the host country's requirements."),
        },
        {
          q: c.text("experiences.2.question", "Is airfare included in the trip cost?"),
          a: c.text("experiences.2.answer", "Airfare is not included. Trip pricing covers accommodation, ground transport, group meals, clinic supplies, and cultural excursions."),
        },
        {
          q: c.text("experiences.3.question", "Are payment plans available?"),
          a: c.text("experiences.3.answer", "Yes. Most participants pay across three to five installments. Students can also apply for travel scholarship support."),
        },
        {
          q: c.text("experiences.4.question", "What happens if I need to cancel?"),
          a: c.text("experiences.4.answer", "Deposits are non-refundable but transferable to a future trip within 24 months. Full terms are provided in your registration packet."),
        },
      ].filter((item) => item.q),
    },
    {
      id: "scholarships",
      category: c.text("scholarships.category", "Scholarships & Support"),
      items: [
        {
          q: c.text("scholarships.1.question", "When do scholarship applications open?"),
          a: c.text("scholarships.1.answer", "Our main cycle opens in January and closes March 31 each year. Emergency grants are reviewed on a rolling basis throughout the year."),
        },
        {
          q: c.text("scholarships.2.question", "Can I apply for more than one scholarship?"),
          a: c.text("scholarships.2.answer", "One application covers every award you are eligible for. There is no advantage to submitting more than once."),
        },
        {
          q: c.text("scholarships.3.question", "How are recipients selected?"),
          a: c.text("scholarships.3.answer", "A review committee of clinicians and faculty scores applications on academic standing, financial need, community service, and the personal statement."),
        },
      ].filter((item) => item.q),
    },
    {
      id: "giving",
      category: c.text("giving.category", "Giving & Sponsorship"),
      items: [
        {
          q: c.text("giving.1.question", "Are donations tax deductible?"),
          a: c.text("giving.1.answer", "Yes, for US donors. Black in Rehab Foundation is a registered nonprofit and a receipt is issued for every gift."),
        },
        {
          q: c.text("giving.2.question", "Can I direct my gift to a specific program?"),
          a: c.text("giving.2.answer", "You can restrict a gift to scholarships, mission projects, or student support. Unrestricted gifts are the most useful, but restricted giving is always honored."),
        },
        {
          q: c.text("giving.3.question", "How do sponsorships differ from donations?"),
          a: c.text("giving.3.answer", "Sponsorships are organizational partnerships with defined benefits and recognition. Donations are individual gifts. Both fund the same programs."),
        },
      ].filter((item) => item.q),
    },
  ].filter((group) => group.category && group.items.length);

  const closingSecondary = c.text("closing.secondaryButton", "Browse Resources");

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/resources/faqs"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Resources", href: "/resources" },
          { label: "FAQs" },
        ]}
        title="Frequently Asked"
        highlight="Questions"
        description="Membership, travel, scholarships, and giving — the questions we get most, answered plainly."
        image={PHOTOS.conferenceAudience}
      />

      {/* Jump links */}
      <section className="py-6 bg-surface/90 border-b border-border sticky top-0 z-30 backdrop-blur-md">
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex flex-wrap gap-3">
            {FAQ_GROUPS.map((group) => (
              <a
                key={group.id}
                href={`#${group.id}`}
                className="text-sm font-medium text-muted hover:text-primary border border-border hover:border-primary/60 rounded-full px-5 py-2 transition-colors"
              >
                {group.category}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ groups */}
      <section className="section bg-background">
        <div className="container mx-auto px-4 md:px-6 max-w-4xl">
          <div className="space-y-20">
            {FAQ_GROUPS.map((group) => (
              <div key={group.id} id={group.id} className="scroll-mt-40">
                <SectionHeading
                  eyebrow={group.category}
                  title={c.text("groups.heading", "{category} Questions", { category: group.category })}
                  className="mb-10"
                />
                <div className="space-y-4">
                  {group.items.map((item) => (
                    <details
                      key={item.q}
                      className="group card overflow-hidden transition-colors hover:border-primary/50 open:border-primary/50"
                    >
                      <summary className="flex items-center justify-between gap-6 cursor-pointer list-none p-6 md:p-7">
                        <h3 className="font-bold text-foreground text-base md:text-lg">
                          {item.q}
                        </h3>
                        <ChevronDown className="w-5 h-5 text-primary shrink-0 transition-transform duration-300 group-open:rotate-180" />
                      </summary>
                      <div className="px-6 md:px-7 pb-6 md:pb-7 -mt-1">
                        <p className="text-muted leading-relaxed">{item.a}</p>
                      </div>
                    </details>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Still stuck */}
          <div className="mt-20 card rounded-3xl p-10 md:p-12 text-center">
            <div className="w-14 h-14 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-6">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <h2 className="display-3 text-foreground mb-4">
              {c.text("contact.heading", "Still have a question?")}
            </h2>
            <p className="text-muted leading-relaxed mb-8 max-w-lg mx-auto">
              {c.text(
                "contact.text",
                "Send it over. A real person on our team reads every message and we usually reply within two business days.",
              )}
            </p>
            <Link
              href={c.text("contact.buttonLink", "/contact")}
              className="btn btn-primary btn-lg group"
            >
              {c.text("contact.button", "CONTACT US")} <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      <CTABand
        title={c.text("closing.heading", "Ready When You Are")}
        description={c.text(
          "closing.text",
          "Membership takes about three minutes and opens every program on this site.",
        )}
        cta={{
          label: c.text("closing.button", "JOIN THE MOVEMENT"),
          href: c.text("closing.buttonLink", "/get-involved"),
        }}
        secondaryCta={
          closingSecondary
            ? { label: closingSecondary, href: c.text("closing.secondaryButtonLink", "/resources") }
            : undefined
        }
      />
    </div>
  );
}
