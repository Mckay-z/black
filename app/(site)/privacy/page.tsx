import Link from "next/link";

import { getHero } from "@/lib/cms";
import { getPageContent } from "@/lib/page-content";

export const metadata = {
  title: "Privacy Policy | Black In Rehab Foundation",
  description:
    "How Black in Rehab collects, uses and protects your information.",
};

const LINK = { linkClassName: "text-primary hover:text-primary-hover" };

export default async function PrivacyPage() {
  const [c, banner] = await Promise.all([
    getPageContent("/privacy", "Privacy Policy"),
    getHero("/privacy"),
  ]);

  const introduction = c.text("introduction.text", "Black in Rehab (\"we,\" \"our,\" or \"us\") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.");
  const collectIntro = c.text("collect.intro", "We may collect information that you provide directly to us, including:");
  const collectItems = [
    c.text("collect.1.item", "Name, email address, and contact information"),
    c.text("collect.2.item", "Membership and registration details"),
    c.text("collect.3.item", "Donation and payment information (processed securely by third-party providers)"),
    c.text("collect.4.item", "Communications you send to us"),
  ].filter(Boolean);
  const useItems = [
    c.text("use.1.item", "To process memberships, registrations, and donations"),
    c.text("use.2.item", "To send newsletters and updates (with your consent)"),
    c.text("use.3.item", "To respond to inquiries and provide customer support"),
    c.text("use.4.item", "To improve our website and services"),
    c.text("use.5.item", "To comply with legal obligations"),
  ].filter(Boolean);
  const sharing = c.text("sharing.text", "We do not sell your personal information. We may share data with trusted service providers who assist us in operating our website and conducting our business, subject to confidentiality agreements.");
  const rights = c.rich("rights.text", "You may request access to, correction of, or deletion of your personal data by contacting us at [info@blackinrehab.com](mailto:info@blackinrehab.com).", LINK);
  const contact = c.rich("contact.text", "For questions about this Privacy Policy, please contact us at [info@blackinrehab.com](mailto:info@blackinrehab.com) or visit our [contact page](/contact).", LINK);

  return (
    <div className="bg-background min-h-screen">
      <section className="pt-24 md:pt-32 pb-16 md:pb-20 bg-surface border-b border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl">
          <div className="flex items-center gap-2 text-sm font-medium text-primary mb-6">
            <Link href="/" className="hover:text-primary-hover">Home</Link>
            <span>/</span>
            <span className="text-foreground">Privacy Policy</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">{banner?.heading || "Privacy Policy"}</h1>
          {banner?.description && <p className="text-muted mb-4">{banner.description}</p>}
          <p className="text-muted">{c.text("hero.lastUpdated", "Last updated: August 10, 2026")}</p>
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-3xl prose prose-invert">
          <div className="space-y-8 text-muted leading-relaxed">
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("introduction.heading", "Introduction")}</h2>
              {introduction && <p>{introduction}</p>}
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("collect.heading", "Information We Collect")}</h2>
              {collectIntro && <p className="mb-4">{collectIntro}</p>}
              <ul className="list-disc pl-6 space-y-2">
                {collectItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("use.heading", "How We Use Your Information")}</h2>
              <ul className="list-disc pl-6 space-y-2">
                {useItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("sharing.heading", "Data Sharing")}</h2>
              {sharing && <p>{sharing}</p>}
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("rights.heading", "Your Rights")}</h2>
              {rights && <p>{rights}</p>}
            </div>
            <div>
              <h2 className="text-xl font-serif font-bold text-foreground mb-4">{c.text("contact.heading", "Contact Us")}</h2>
              {contact && <p>{contact}</p>}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
