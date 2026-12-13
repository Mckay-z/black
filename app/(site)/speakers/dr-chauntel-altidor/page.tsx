import { getPersonByName, imageUrl } from "@/lib/cms";
import { hasRichText } from "@/lib/rich-text";
import SpeakerProfile, { type SpeakerProfileData } from "@/components/ui/SpeakerProfile";
import { CHAUNTEL_BIO, CHAUNTEL_CREDENTIALS, CHAUNTEL_OFFERINGS } from "@/lib/fallback-content";
import { PHOTOS } from "@/lib/images";
import { getPageContent, type PageContent } from "@/lib/page-content";

/**
 * Dr. Altidor's speaker profile.
 *
 * Every field here is the client's own copy from their revision document —
 * the title line, all four topic areas with the message she leads each with,
 * and all eight signature talks. It replaces the build's placeholder set,
 * which invented her topics and described her as a Doctor of Physical
 * Therapy; she is an occupational therapist.
 *
 * EDITABLE: every line below is a row in dashboard → Page Text & Photos →
 * Speakers / Dr. Chauntel Altidor (spare slots ship empty). The biography,
 * title line and programmes are shared copy from lib/fallback-content.ts,
 * overridden by the People record.
 */
function buildSpeaker(c: PageContent): SpeakerProfileData {
  return {
    name: c.text("speaker.name", "Dr. Chauntel Altidor"),
    credentials: c.text("speaker.credentials", "OTD, OTR/L"),
    role: c.text("speaker.role", "Co-Founder & Vice President, Black in Rehab"),
    tagline: CHAUNTEL_CREDENTIALS,
    // The hero is the wide-frame photo of Dr. Altidor (she stands ~70% across
    // it), so the banner shows the speaker it names.
    portrait: c.image("about.portrait", PHOTOS.teamChauntel),
    // The banner photo is edited in Page Banners, like every page banner.
    heroImage: PHOTOS.teamChauntel,
    heroImagePosition: "50% 20%",
    ctaImage: c.image("closing.photo", PHOTOS.conferenceGroupBranded),
    bio: CHAUNTEL_BIO,
    offerings: CHAUNTEL_OFFERINGS,
    offeringsIntro: c.text(
      "offerings.intro",
      "Dr. Altidor supports parents of neurodivergent children through OT with Faith, her own practice. Bookings and purchases are handled there and are separate from donations to the Foundation.",
    ),
    topicAreas: [
      {
        title: c.text("topicAreas.1.title", "Purpose, Identity & Courageous Leadership"),
        message: c.text(
          "topicAreas.1.message",
          "You don't have to wait for permission to become the leader, advocate, or visionary you were created to be.",
        ),
        topics: [
          c.text("topicAreas.1.topics.1", "Moving beyond fear, self-doubt, and imposter syndrome"),
          c.text("topicAreas.1.topics.2", "Purpose-driven leadership in healthcare"),
          c.text("topicAreas.1.topics.3", "Building confidence as a clinician and emerging leader"),
          c.text("topicAreas.1.topics.4", "Creating opportunities when traditional pathways were not built for you"),
          c.text("topicAreas.1.topics.5", "Using your voice and lived experience to lead change"),
          c.text("topicAreas.1.topics.6", "Turning an idea into a movement, community, or organization"),
          c.text("topicAreas.1.topics.7", "Leading without losing yourself in the process"),
          c.text("topicAreas.1.topics.8", "Faith, purpose, and alignment in professional growth"),
          c.text("topicAreas.1.topics.9", ""),
        ].filter(Boolean),
      },
      {
        title: c.text("topicAreas.2.title", "Neurodiversity, Parent Empowerment & Family-Centered Care"),
        message: c.text(
          "topicAreas.2.message",
          "When we stop asking how to control the behavior and start asking what the child is communicating, everything changes.",
        ),
        topics: [
          c.text("topicAreas.2.topics.1", "Understanding behavior through a sensory and neurodiversity-affirming lens"),
          c.text("topicAreas.2.topics.2", "Helping parents understand the “why” behind their child's behavior"),
          c.text("topicAreas.2.topics.3", "Autism and sensory processing in everyday life"),
          c.text("topicAreas.2.topics.4", "Moving beyond compliance-based approaches"),
          c.text("topicAreas.2.topics.5", "Empowering parents as essential members of the healthcare team"),
          c.text("topicAreas.2.topics.6", "Building stronger clinician-parent partnerships"),
          c.text("topicAreas.2.topics.7", "Making therapy strategies realistic for families outside the treatment room"),
          c.text("topicAreas.2.topics.8", "Supporting neurodivergent children while honoring regulation, autonomy, and individual differences"),
          c.text("topicAreas.2.topics.9", ""),
        ].filter(Boolean),
      },
      {
        title: c.text("topicAreas.3.title", "Representation, Belonging & the Future of Rehabilitation"),
        message: c.text(
          "topicAreas.3.message",
          "Representation is more than being in the room. It is having the community, confidence, resources, and opportunity to influence what happens inside it.",
        ),
        topics: [
          c.text("topicAreas.3.topics.1", "Black representation across OT, PT, and speech-language pathology"),
          c.text("topicAreas.3.topics.2", "Creating professional spaces where clinicians feel seen, heard, and empowered"),
          c.text("topicAreas.3.topics.3", "The power of community in professional development"),
          c.text("topicAreas.3.topics.4", "Mentorship, sponsorship, and access to opportunity"),
          c.text("topicAreas.3.topics.5", "Building the next generation of rehabilitation leaders"),
          c.text("topicAreas.3.topics.6", "Moving from representation to influence and ownership"),
          c.text("topicAreas.3.topics.7", "Creating culturally responsive professional communities"),
          c.text("topicAreas.3.topics.8", "Expanding what leadership can look like for rehabilitation professionals"),
          c.text("topicAreas.3.topics.9", ""),
        ].filter(Boolean),
      },
      {
        title: c.text("topicAreas.4.title", "Global Rehabilitation, Health Equity & the African Diaspora"),
        message: c.text(
          "topicAreas.4.message",
          "The future of global health should not be built around saving communities. It should be built through partnership, shared expertise, capacity-building, and mutual respect.",
        ),
        topics: [
          c.text("topicAreas.4.topics.1", "Reimagining traditional healthcare mission trips"),
          c.text("topicAreas.4.topics.2", "Rehabilitation across the African Diaspora"),
          c.text("topicAreas.4.topics.3", "Building sustainable international healthcare partnerships"),
          c.text("topicAreas.4.topics.4", "Diaspora professionals as partners in healthcare development"),
          c.text("topicAreas.4.topics.5", "Cultural exchange as a tool for professional and community transformation"),
          c.text("topicAreas.4.topics.6", "Strengthening rehabilitation systems through education and workforce development"),
          c.text("topicAreas.4.topics.7", "Global disability inclusion and rehabilitation access"),
          c.text("topicAreas.4.topics.8", "Creating ethical, sustainable pathways for clinicians to serve internationally"),
          c.text("topicAreas.4.topics.9", ""),
        ].filter(Boolean),
      },
    ].filter((area) => area.title),
    signatureTalks: [
      {
        title: c.text("talks.1.title", "You Don't Need Permission: Becoming the Leader You Were Created to Be"),
        description: c.text(
          "talks.1.text",
          "Moving beyond fear, titles, and traditional career pathways to build influence, lead boldly, and create opportunities that did not previously exist.",
        ),
      },
      {
        title: c.text("talks.2.title", "Beyond the Behavior: What Your Child Is Really Communicating"),
        description: c.text(
          "talks.2.text",
          "Helping parents, educators, and professionals understand autism, sensory processing, regulation, and behavior through a more compassionate and neurodiversity-affirming lens.",
        ),
      },
      {
        title: c.text("talks.3.title", "Parents Belong at the Table"),
        description: c.text(
          "talks.3.text",
          "Reimagining family-centered care by recognizing parents as experts, advocates, and essential members of the healthcare team.",
        ),
      },
      {
        title: c.text("talks.4.title", "Seen. Heard. Empowered."),
        description: c.text(
          "talks.4.text",
          "Why representation alone is not enough — and how belonging, community, mentorship, and access create the conditions for Black rehabilitation professionals to thrive.",
        ),
      },
      {
        title: c.text("talks.5.title", "From Clinician to Changemaker"),
        description: c.text(
          "talks.5.text",
          "How rehabilitation professionals can use their clinical expertise, voice, relationships, and lived experiences to create impact far beyond the treatment room.",
        ),
      },
      {
        title: c.text("talks.6.title", "Beyond the Mission Trip: Reimagining Global Rehabilitation"),
        description: c.text(
          "talks.6.text",
          "Moving global healthcare engagement from short-term service toward sustainable partnerships, workforce development, cultural exchange, and shared impact.",
        ),
      },
      {
        title: c.text("talks.7.title", "The Diaspora Advantage: Reconnecting Healthcare, Culture & Opportunity"),
        description: c.text(
          "talks.7.text",
          "The unique role Black healthcare professionals across the Diaspora can play in strengthening global rehabilitation, building cross-border partnerships, and creating new pathways for collaboration.",
        ),
      },
      {
        title: c.text("talks.8.title", "Build the Room You Needed"),
        description: c.text(
          "talks.8.text",
          "How personal experiences of exclusion, unmet needs, or lack of representation can become the blueprint for building communities, organizations, and movements that change an industry.",
        ),
      },
      {
        title: c.text("talks.9.title", ""),
        description: c.text("talks.9.text", ""),
      },
    ].filter((talk) => talk.title),
    // Kept for the shared type; the themed areas above are what render.
    topics: [],
    formats: [
      c.text("formats.1", "Keynote addresses, 45 to 60 minutes"),
      c.text("formats.2", "Moderated panels and fireside conversations"),
      c.text("formats.3", "Parent and family workshops"),
      c.text("formats.4", "Continuing-education sessions for clinicians"),
      c.text("formats.5", "University lectures and student panels"),
      c.text("formats.6", "Available in person and virtually"),
      c.text("formats.7", ""),
    ].filter(Boolean),
    highlights: [
      { value: c.text("highlights.1.value", "OTD, OTR/L"), label: c.text("highlights.1.label", "Doctor of Occupational Therapy") },
      { value: c.text("highlights.2.value", "Co-Founder"), label: c.text("highlights.2.label", "Black in Rehab Foundation") },
      { value: c.text("highlights.3.value", "OT with Faith"), label: c.text("highlights.3.label", "Founder & neurodiversity educator") },
      { value: c.text("highlights.4.value", "Global"), label: c.text("highlights.4.label", "Health & Diaspora advocate") },
      { value: c.text("highlights.5.value", ""), label: c.text("highlights.5.label", "") },
    ].filter((item) => item.value),
    gallery: [
      {
        src: c.image("gallery.1.photo", PHOTOS.conferenceAudience),
        alt: "Keynote at the annual conference",
      },
      {
        src: c.image("gallery.2.photo", PHOTOS.conferencePanel),
        alt: "Panel discussion",
      },
      {
        src: c.image("gallery.3.photo", PHOTOS.conferencePresentation),
        alt: "Leadership workshop",
      },
      {
        src: c.image("gallery.4.photo", PHOTOS.conferenceHug),
        alt: "Community celebration",
      },
      // Spare slots: empty until a photo is added in the dashboard.
      { src: c.image("gallery.5.photo", ""), alt: "Dr. Chauntel Altidor on stage" },
      { src: c.image("gallery.6.photo", ""), alt: "Dr. Chauntel Altidor on stage" },
    ].filter((item) => item.src),
  };
}

export const metadata = {
  title: "Dr. Chauntel Altidor, OTD, OTR/L | Black In Rehab Foundation",
  description:
    "Occupational therapist, neurodiversity educator and co-founder of Black in Rehab. Book Dr. Altidor to speak at your event.",
};

export default async function DrChauntelAltidorPage() {
  // A published People → Speaker record overrides the biography and portrait.
  const [person, c] = await Promise.all([
    getPersonByName("speaker", "Chauntel Altidor"),
    getPageContent("/speakers/dr-chauntel-altidor", "Speakers / Dr. Chauntel Altidor"),
  ]);
  const SPEAKER = buildSpeaker(c);
  const bio = person?.bio;
  return (
    <SpeakerProfile
      bannerPage="/speakers/dr-chauntel-altidor"
      speaker={{
        ...SPEAKER,
        portrait: imageUrl(person?.photo, SPEAKER.portrait),
        bioRich: hasRichText(bio) ? bio : undefined,
      }}
    />
  );
}
