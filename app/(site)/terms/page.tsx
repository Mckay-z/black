import Link from "next/link";

import { getHero } from "@/lib/cms";
import { getPageContent } from "@/lib/page-content";

export const metadata = {
  title: "Terms of Use | Black In Rehab Foundation",
  description:
    "The terms that apply when you use the Black in Rehab website and services.",
};

const LINK = { linkClassName: "text-primary hover:text-primary-hover" };

export default async function TermsPage() {
  const [c, banner] = await Promise.all([
    getPageContent("/terms", "Terms of Use"),
    getHero("/terms"),
  ]);

  const acceptance = c.text("acceptance.text", "By accessing and using the Black in Rehab website, you accept and agree to be bound by these Terms of Use. If you do not agree, please do not use our website or services.");
  const useIntro = c.text("use.intro", "You agree to use this website only for lawful purposes. You may not:");
  const useItems = [
    c.text("use.1.item", "Use the site in any way that violates applicable laws or regulations"),
    c.text("use.2.item", "Attempt to gain unauthorized access to our systems or data"),
    c.text("use.3.item", "Transmit harmful code, spam, or malicious content"),
    c.text("use.4.item", "Reproduce or distribute our content without written permission"),
  ].filter(Boolean);
  const membership = c.text("membership.text", "Membership, event registrations, and scholarship applications are subject to additional terms communicated at the time of enrollment. Black in Rehab reserves the right to approve or deny applications at its discretion.");
  const donations = c.text("donations.text", "All donations are final and non-refundable unless required by law. Donation receipts will be provided for tax purposes where applicable.");
  const property = c.text("property.text", "All content on this website — including text, graphics, logos, and images — is the property of Black in Rehab and protected by copyright and trademark laws.");
  const liability = c.text("liability.text", "Black in Rehab provides this website and its content on an \"as is\" basis. We make no warranties, express or implied, and shall not be liable for any damages arising from your use of the site.");
  const contact = c.rich("contact.text", "Questions about these terms? Contact us at [info@blackinrehab.com](mailto:info@blackinrehab.com).", LINK);

  return (
    <div className="bg-background min-h-screen">
      <section className="pt-24 md:pt-32 pb-16 md:pb-20 bg-surface border-b border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="flex items-center gap-2 text-sm font-medium text-primary mb-6">
            <Link href="/" className="hover:text-primary-hover">Home</Link>
            <span>/</span>
            <span className="text-foreground">Terms of Use</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">{banner?.heading || "Terms of Use"}</h1>
          {banner?.description && <p className="text-muted mb-4">{banner.description}</p>}
          <p className="text-muted">{c.text("hero.lastUpdated", "Last updated: August 10, 2026")}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="space-y-8 text-muted leading-relaxed">
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("acceptance.heading", "Acceptance of Terms")}</h2>
              {acceptance && <p>{acceptance}</p>}
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("use.heading", "Use of Website")}</h2>
              {useIntro && <p className="mb-4">{useIntro}</p>}
              <ul className="list-disc pl-6 space-y-2">
                {useItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("membership.heading", "Membership & Registrations")}</h2>
              {membership && <p>{membership}</p>}
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("donations.heading", "Donations")}</h2>
              {donations && <p>{donations}</p>}
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("property.heading", "Intellectual Property")}</h2>
              {property && <p>{property}</p>}
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("liability.heading", "Limitation of Liability")}</h2>
              {liability && <p>{liability}</p>}
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("contact.heading", "Contact")}</h2>
              {contact && <p>{contact}</p>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
