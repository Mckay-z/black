import "server-only";
import { getPageContent } from "@/lib/page-content";
import { PHOTOS } from "@/lib/images";

/**
 * The ambassador roster, editable in dashboard → Page Text & Photos →
 * About / Ambassadors (rows "Roster — Item N — …").
 *
 * Each ambassador is a finished square card graphic that already prints their
 * name, title and city; the text fields feed the alt text and the city lists.
 * The Ambassadors page and Ambassador Meetups both read this, so a city
 * appears in both exactly when it has an ambassador.
 *
 * The last 4 slots ship empty: fill in a name, city and card to add an
 * ambassador; tick "Hide" on a name to take one off. An entry needs a name and
 * a card to show.
 *
 * This replaces FALLBACK_AMBASSADORS as the source (it stays in
 * lib/fallback-content.ts only as the record of the client's original cards).
 */
export type Ambassador = { id: string; name: string; role: string; city: string; card: string };

export async function getAmbassadors(): Promise<Ambassador[]> {
  const c = await getPageContent("/about/ambassadors", "About / Ambassadors");
  const roster: Ambassador[] = [
    {
      id: "marcella-price",
      name: c.text("roster.1.name", "Dr. Marcella Price, OTD"),
      role: c.text("roster.1.role", "Occupational Therapist"),
      city: c.text("roster.1.city", "New Orleans, Louisiana"),
      card: c.image("roster.1.card", PHOTOS.ambassadorMarcellaPrice),
    },
    {
      id: "chanelle-miller",
      name: c.text("roster.2.name", "Chanelle Miller"),
      role: c.text("roster.2.role", "OT Clinician"),
      city: c.text("roster.2.city", "Jacksonville, Florida"),
      card: c.image("roster.2.card", PHOTOS.ambassadorChanelleMiller),
    },
    {
      id: "akor-faith-ene",
      name: c.text("roster.3.name", "Akor Faith Ene"),
      role: c.text("roster.3.role", "Occupational Therapist"),
      city: c.text("roster.3.city", "Accra, Ghana"),
      card: c.image("roster.3.card", PHOTOS.ambassadorAkorFaithEne),
    },
    {
      id: "brittney-harvey",
      name: c.text("roster.4.name", "Brittney (Bri) Harvey"),
      role: c.text("roster.4.role", "Pediatric Occupational Therapist"),
      city: c.text("roster.4.city", "Oklahoma City, Oklahoma"),
      card: c.image("roster.4.card", PHOTOS.ambassadorBrittneyHarvey),
    },
    {
      id: "akida-greene",
      name: c.text("roster.5.name", "Akida Greene"),
      role: c.text("roster.5.role", "Occupational Therapist"),
      city: c.text("roster.5.city", "Miami, Florida"),
      card: c.image("roster.5.card", PHOTOS.ambassadorAkidaGreene),
    },
    {
      id: "imani-johnson",
      name: c.text("roster.6.name", "Imani Johnson"),
      role: c.text("roster.6.role", "Occupational Therapist"),
      city: c.text("roster.6.city", "Los Angeles, California"),
      card: c.image("roster.6.card", PHOTOS.ambassadorImaniJohnson),
    },
    {
      id: "yamilette-baez",
      name: c.text("roster.7.name", "Yamilette Baez"),
      role: c.text("roster.7.role", "Occupational Therapist Supervisor"),
      city: c.text("roster.7.city", "Long Island, New York"),
      card: c.image("roster.7.card", PHOTOS.ambassadorYamiletteBaez),
    },
    {
      id: "kourtney-new",
      name: c.text("roster.8.name", "Kourtney New"),
      role: c.text("roster.8.role", "Speech Therapist"),
      city: c.text("roster.8.city", "Chicago, Illinois"),
      card: c.image("roster.8.card", PHOTOS.ambassadorKourtneyNew),
    },
    {
      id: "jasmin-seaberry",
      name: c.text("roster.9.name", "Dr. Jasmin Seaberry"),
      role: c.text("roster.9.role", "Occupational Therapist"),
      city: c.text("roster.9.city", "Chesapeake, Virginia"),
      card: c.image("roster.9.card", PHOTOS.ambassadorJasminSeaberry),
    },
    {
      id: "kanosha-grady",
      name: c.text("roster.10.name", "Kanosha Grady"),
      role: c.text("roster.10.role", "DPT"),
      city: c.text("roster.10.city", "Los Angeles, California"),
      card: c.image("roster.10.card", PHOTOS.ambassadorKanoshaGrady),
    },
    {
      id: "chantia-tankou",
      name: c.text("roster.11.name", "Chantia Tankou"),
      role: c.text("roster.11.role", "COTA Student"),
      city: c.text("roster.11.city", "Dallas, Texas"),
      card: c.image("roster.11.card", PHOTOS.ambassadorChantiaTankou),
    },
    {
      id: "amanda-pericles",
      name: c.text("roster.12.name", "Amanda Pericles"),
      role: c.text("roster.12.role", "Speech-Language Pathologist"),
      city: c.text("roster.12.city", "Charlotte, North Carolina"),
      card: c.image("roster.12.card", PHOTOS.ambassadorAmandaPericles),
    },
    {
      id: "jalisa-mosley",
      name: c.text("roster.13.name", "Jalisa Mosley"),
      role: c.text("roster.13.role", "Occupational Therapist"),
      city: c.text("roster.13.city", "Gary, Indiana"),
      card: c.image("roster.13.card", PHOTOS.ambassadorJalisaMosley),
    },
    {
      id: "spare-14",
      name: c.text("roster.14.name", ""),
      role: c.text("roster.14.role", ""),
      city: c.text("roster.14.city", ""),
      card: c.image("roster.14.card", ""),
    },
    {
      id: "spare-15",
      name: c.text("roster.15.name", ""),
      role: c.text("roster.15.role", ""),
      city: c.text("roster.15.city", ""),
      card: c.image("roster.15.card", ""),
    },
    {
      id: "spare-16",
      name: c.text("roster.16.name", ""),
      role: c.text("roster.16.role", ""),
      city: c.text("roster.16.city", ""),
      card: c.image("roster.16.card", ""),
    },
    {
      id: "spare-17",
      name: c.text("roster.17.name", ""),
      role: c.text("roster.17.role", ""),
      city: c.text("roster.17.city", ""),
      card: c.image("roster.17.card", ""),
    },
  ];
  return roster.filter((person) => person.name.trim() && person.card);
}
