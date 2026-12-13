import Link from "next/link";

import { getHero } from "@/lib/cms";
import { getPageContent } from "@/lib/page-content";

export const metadata = {
  title: "Accessibility Statement | Black In Rehab Foundation",
  description:
    "Black in Rehab's commitment to digital accessibility and how to reach us if you have trouble using our website.",
};

const LINK = { linkClassName: "text-primary hover:text-primary-hover" };

export default async function AccessibilityPage() {
  const [c, banner] = await Promise.all([
    getPageContent("/accessibility", "Accessibility Statement"),
    getHero("/accessibility"),
  ]);

  const features = [
    c.text("features.1.item", "Semantic HTML structure for screen reader compatibility"),
    c.text("features.2.item", "Keyboard navigable navigation and interactive elements"),
    c.text("features.3.item", "Sufficient color contrast between text and backgrounds"),
    c.text("features.4.item", "Descriptive alt text for meaningful images"),
    c.text("features.5.item", "Responsive design for various screen sizes and zoom levels"),
  ].filter(Boolean);

  const commitment = c.text("commitment.text", "Black in Rehab is committed to ensuring digital accessibility for people with disabilities. We continually improve the user experience for everyone and apply relevant accessibility standards to make our website usable by all visitors.");
  const conformance = c.text("conformance.text", "We aim to conform to the Web Content Accessibility Guidelines (WCAG) 2.1 Level AA. These guidelines explain how to make web content more accessible for people with disabilities and user-friendly for everyone.");
  const limitations = c.text("limitations.text", "Despite our efforts, some content may not yet be fully accessible. We are actively working to identify and resolve any accessibility barriers on our site.");
  const feedback = c.text("feedback.text", "If you encounter accessibility barriers on our website or need assistance accessing any content, please contact us. We welcome your feedback and will make every effort to accommodate your needs.");
  const feedbackEmail = c.rich("feedback.email", "Email: [info@blackinrehab.com](mailto:info@blackinrehab.com)", LINK);
  const feedbackContact = c.rich("feedback.contact", "Or visit our [contact page](/contact).", LINK);

  return (
    <div className="bg-background min-h-screen">
      <section className="pt-24 md:pt-32 pb-16 md:pb-20 bg-surface border-b border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="flex items-center gap-2 text-sm font-medium text-primary mb-6">
            <Link href="/" className="hover:text-primary-hover">Home</Link>
            <span>/</span>
            <span className="text-foreground">Accessibility</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">{banner?.heading || "Accessibility Statement"}</h1>
          {banner?.description && <p className="text-muted mb-4">{banner.description}</p>}
          <p className="text-muted">{c.text("hero.lastUpdated", "Last updated: August 10, 2026")}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="space-y-8 text-muted leading-relaxed">
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("commitment.heading", "Our Commitment")}</h2>
              {commitment && <p>{commitment}</p>}
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("conformance.heading", "Conformance Status")}</h2>
              {conformance && <p>{conformance}</p>}
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("features.heading", "Accessibility Features")}</h2>
              <ul className="list-disc pl-6 space-y-2">
                {features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("limitations.heading", "Known Limitations")}</h2>
              {limitations && <p>{limitations}</p>}
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("feedback.heading", "Feedback & Assistance")}</h2>
              {feedback && <p>{feedback}</p>}
              {(feedbackEmail || feedbackContact) && (
                <p className="mt-4">
                  {feedbackEmail}
                  {feedbackEmail && feedbackContact && <br />}
                  {feedbackContact}
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
