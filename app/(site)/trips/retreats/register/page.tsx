import type { Metadata } from "next";
import Link from "next/link";

import SiteForm from "@/components/forms/SiteForm";
import { getPageContent } from "@/lib/page-content";

export const metadata: Metadata = {
  title: "Retreat Registration | Black in Rehab Foundation",
  description:
    "Register for a Black in Rehab wellness retreat — rest, restoration and community for rehabilitation professionals.",
};

/*
  EDITABLE: the heading, subline and the form's button and thank-you message
  are rows in dashboard → Page Text & Photos → Retreat Registration. The form
  fields themselves are not: their labels match what the submission records.
*/
export default async function RetreatsRegisterPage() {
  const c = await getPageContent("/trips/retreats/register", "Retreat Registration");
  const subline = c.text("header.subline", "Wellness Retreat · Aug 15–18, 2025 · Jamaica");
  // Hiding the back button's label drops the button from the thank-you message.
  const backLabel = c.text("success.backButton", "Back to Retreat Details");
  const backHref = c.text("success.backLink", "/trips/retreats");

  return (
    <div className="bg-background min-h-screen">
      <section className="section bg-surface border-b border-border">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl">
          <div className="flex items-center gap-2 text-sm font-medium text-primary mb-6">
            <Link href="/trips/retreats" className="hover:text-primary-hover">Retreats</Link>
            <span>/</span>
            <span className="text-foreground">Register</span>
          </div>
          <h1 className="display-2 text-foreground mb-4">
            {c.text("header.heading", "Retreat Registration")}
          </h1>
          {subline && <p className="text-muted">{subline}</p>}
        </div>
      </section>

      <section className="py-16">
        <div className="container mx-auto px-4 md:px-6 max-w-2xl">
          <SiteForm
            formType="retreat"
            submitLabel={c.text("form.submitButton", "SUBMIT REGISTRATION") || "SUBMIT REGISTRATION"}
            success={{
              title: c.text("success.title", "Registration Received!"),
              message: c.text(
                "success.message",
                "Thank you for your interest in our Wellness Retreat. Our team will contact you with payment details and preparation information.",
              ),
              backHref: backLabel && backHref ? backHref : undefined,
              backLabel,
            }}
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-sm font-semibold text-foreground mb-2">First Name *</label>
                <input id="firstName" name="firstName" type="text" required autoComplete="given-name" className="contact-input w-full bg-surface rounded-xl px-4 py-3" />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-sm font-semibold text-foreground mb-2">Last Name *</label>
                <input id="lastName" name="lastName" type="text" required autoComplete="family-name" className="contact-input w-full bg-surface rounded-xl px-4 py-3" />
              </div>
            </div>
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-foreground mb-2">Email Address *</label>
              <input id="email" name="email" type="email" required autoComplete="email" className="contact-input w-full bg-surface rounded-xl px-4 py-3" />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-semibold text-foreground mb-2">Phone Number *</label>
              <input id="phone" name="phone" type="tel" required autoComplete="tel" className="contact-input w-full bg-surface rounded-xl px-4 py-3" />
            </div>
            <div>
              <label htmlFor="emergencyContact" className="block text-sm font-semibold text-foreground mb-2">Emergency Contact Name &amp; Phone *</label>
              <input id="emergencyContact" name="emergencyContact" type="text" required className="contact-input w-full bg-surface rounded-xl px-4 py-3" />
            </div>
            <div>
              <label htmlFor="roomPreference" className="block text-sm font-semibold text-foreground mb-2">Room Preference</label>
              <select id="roomPreference" name="roomPreference" className="contact-input w-full bg-surface rounded-xl px-4 py-3">
                <option value="">Select preference</option>
                <option value="single">Single Occupancy (+$400)</option>
                <option value="double">Double Occupancy (Shared)</option>
              </select>
            </div>
            <div>
              <label htmlFor="medicalNotes" className="block text-sm font-semibold text-foreground mb-2">Medical Conditions or Dietary Restrictions</label>
              <textarea id="medicalNotes" name="medicalNotes" rows={4} className="contact-input w-full bg-surface rounded-xl px-4 py-3 resize-none" />
            </div>
          </SiteForm>
        </div>
      </section>
    </div>
  );
}
