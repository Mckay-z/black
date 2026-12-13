import { getPersonByName, imageUrl } from "@/lib/cms";
import { hasRichText } from "@/lib/rich-text";
import SpeakerProfile, { type SpeakerProfileData } from "@/components/ui/SpeakerProfile";
import { NANCY_BIO, NANCY_BOOK } from "@/lib/fallback-content";
import { PHOTOS, VIDEOS } from "@/lib/images";
import { getPageContent, type PageContent } from "@/lib/page-content";

/**
 * Nancy's speaker profile.
 *
 * Every field here is the client's own copy from their revision document —
 * the title line, both topic areas with the message she leads each with, and
 * all seven signature talks. It replaces the build's placeholder set, which
 * included two "[CLIENT TO PROVIDE: …]" paragraphs that were rendering on the
 * live page.
 *
 * EDITABLE: every line below is a row in dashboard → Page Text & Photos →
 * Speakers / Nancy Yamoah (spare slots ship empty). The biography and book are
 * shared copy from lib/fallback-content.ts, overridden by the People record.
 */
function buildSpeaker(c: PageContent): SpeakerProfileData {
  return {
    name: c.text("speaker.name", "Nancy Yamoah"),
    credentials: c.text("speaker.credentials", "MS OTR/L"),
    role: c.text("speaker.role", "Founder, CEO & President, Black in Rehab Foundation"),
    tagline: c.text(
      "speaker.tagline",
      "Occupational Therapist | Whole Health Doctoral Student | Healthcare Visionary | Founder & CEO | Clinician Wellness & Leadership Speaker",
    ),
    // The hero is the landscape portrait of Nancy so the banner shows the
    // speaker it names; the upright one sits beside the biography.
    portrait: c.image("about.portrait", PHOTOS.founderNancy),
    // The banner photo is edited in Page Banners, like every page banner.
    heroImage: PHOTOS.teamNancy,
    heroImagePosition: "75% 30%",
    ctaImage: c.image("closing.photo", PHOTOS.conferenceAudience),
    bio: NANCY_BIO,
    book: NANCY_BOOK,
    // "Nancy's other services" in the client's "Website Updates" document —
    // a link only; the services themselves are described on her own site.
    offerings: [
      {
        title: c.text("offerings.1.title", "You Can Therapy Services"),
        subtitle: c.text("offerings.1.subtitle", "Nancy's own practice"),
        description: c.text(
          "offerings.1.text",
          "Find out about the services Nancy offers through her own practice. Bookings and payments are handled on its site and are separate from donations to the Foundation.",
        ),
        cta: c.text("offerings.1.button", "Visit You Can Therapy Services"),
        url: c.text("offerings.1.buttonHref", "https://you-can-therapy-services.square.site/"),
        host: c.text("offerings.1.host", "Square"),
      },
      {
        title: c.text("offerings.2.title", ""),
        subtitle: c.text("offerings.2.subtitle", ""),
        description: c.text("offerings.2.text", ""),
        cta: c.text("offerings.2.button", ""),
        url: c.text("offerings.2.buttonHref", ""),
        host: c.text("offerings.2.host", ""),
      },
    ].filter((offering) => offering.title && offering.url),
    /*
      Supplied by the client as "Nancy on stage" — the Ghana session at the West
      African Genetic Medicine Centre. It replaces nothing: this band had no
      video before, only stock-feeling stills of other people's rooms.
    */
    video: {
      src: VIDEOS.speakingNancyWagmc,
      poster: c.image("video.poster", PHOTOS.speakingNancyWagmcPoster),
      caption: c.text("video.caption", "Speaking at the West African Genetic Medicine Centre, Accra.") || undefined,
    },
    topicAreas: [
      {
        title: c.text("topicAreas.1.title", "Clinician Wellness, Identity & Whole Health"),
        message: c.text(
          "topicAreas.1.message",
          "Healthcare professionals deserve to be whole, not just functional.",
        ),
        topics: [
          c.text("topicAreas.1.topics.1", "Who heals the healer?"),
          c.text("topicAreas.1.topics.2", "Clinician burnout and sustainable careers"),
          c.text("topicAreas.1.topics.3", "Identity beyond your professional title"),
          c.text("topicAreas.1.topics.4", "Whole-person wellness for clinicians"),
          c.text("topicAreas.1.topics.5", "Purpose, self-discovery, and personal transformation"),
          c.text("topicAreas.1.topics.6", "Reconnecting with yourself while caring for others"),
          c.text("topicAreas.1.topics.7", ""),
        ].filter(Boolean),
      },
      {
        title: c.text("topicAreas.2.title", "Rehabilitation Leadership, Representation & Global Impact"),
        message: c.text(
          "topicAreas.2.message",
          "Clinicians can be more than practitioners—they can be leaders, innovators, entrepreneurs, and change-makers.",
        ),
        topics: [
          c.text("topicAreas.2.topics.1", "The future of rehabilitation"),
          c.text("topicAreas.2.topics.2", "Black representation in healthcare"),
          c.text("topicAreas.2.topics.3", "Clinicians becoming leaders and visionaries"),
          c.text("topicAreas.2.topics.4", "Entrepreneurship beyond the treatment room"),
          c.text("topicAreas.2.topics.5", "Building your professional voice and platform"),
          c.text("topicAreas.2.topics.6", "Taking rehabilitation beyond borders"),
          c.text("topicAreas.2.topics.7", "Connecting the African Diaspora through healthcare and collaboration"),
          c.text("topicAreas.2.topics.8", ""),
        ].filter(Boolean),
      },
    ].filter((area) => area.title),
    signatureTalks: [
      {
        title: c.text("talks.1.title", "Beyond the Credentials: Who Are You Becoming?"),
        description: c.text(
          "talks.1.text",
          "Identity, purpose and the clinician's journey.",
        ),
      },
      {
        title: c.text("talks.2.title", "Who Heals the Healer?"),
        description: c.text(
          "talks.2.text",
          "Clinician wellness, whole health and sustainable healthcare careers.",
        ),
      },
      {
        title: c.text("talks.3.title", "From Clinician to Visionary"),
        description: c.text(
          "talks.3.text",
          "How healthcare professionals can expand their influence beyond the traditional clinical role.",
        ),
      },
      {
        title: c.text("talks.4.title", "Seen, Heard & Empowered"),
        description: c.text(
          "talks.4.text",
          "Building representation and belonging for Black rehabilitation professionals.",
        ),
      },
      {
        title: c.text("talks.5.title", "Revealed: Becoming the Clinician You Were Created to Be"),
        description: c.text(
          "talks.5.text",
          "Your personal story, purpose, identity and transformation.",
        ),
      },
      {
        title: c.text("talks.6.title", "Beyond Borders: Reimagining Rehabilitation Across the African Diaspora"),
        description: c.text(
          "talks.6.text",
          "Global rehabilitation, cultural exchange and collaboration.",
        ),
      },
      {
        title: c.text("talks.7.title", "The Clinician as a Creator"),
        description: c.text(
          "talks.7.text",
          "Building your voice, platform, brand and business from your clinical expertise.",
        ),
      },
      {
        title: c.text("talks.8.title", ""),
        description: c.text("talks.8.text", ""),
      },
    ].filter((talk) => talk.title),
    // Kept for the shared type; the themed areas above are what render.
    topics: [],
    formats: [
      c.text("formats.1", "Keynote addresses, 45 to 60 minutes"),
      c.text("formats.2", "Student and early-career panels"),
      c.text("formats.3", "Interactive workshops on mentorship and community building"),
      c.text("formats.4", "Campus lectures and student visits"),
      c.text("formats.5", "Podcast and media appearances"),
      c.text("formats.6", "Available in person and virtually"),
      c.text("formats.7", ""),
    ].filter(Boolean),
    highlights: [
      { value: c.text("highlights.1.value", "OTR/L"), label: c.text("highlights.1.label", "Occupational Therapist") },
      { value: c.text("highlights.2.value", "Founder"), label: c.text("highlights.2.label", "Black in Rehab Foundation") },
      { value: c.text("highlights.3.value", "Whole Health"), label: c.text("highlights.3.label", "Doctoral student") },
      { value: c.text("highlights.4.value", "LovelyyOT"), label: c.text("highlights.4.label", "Educator & content creator") },
      { value: c.text("highlights.5.value", ""), label: c.text("highlights.5.label", "") },
    ].filter((item) => item.value),
    /*
      Only photographs of this speaker actually on a stage.

      The band used to be padded out to four tiles with a lecture hall, a
      mentorship conversation and a conference session — none of them Nancy, and
      none of them on stage. All of these are from the client's own "on stage"
      set: two from the West African Genetic Medicine Centre in Accra, three from
      the Africa Business Investment Summit.
    */
    gallery: [
      {
        src: c.image("gallery.1.photo", PHOTOS.speakingNancyWagmc),
        alt: "Nancy Yamoah speaking at the West African Genetic Medicine Centre in Accra",
      },
      {
        src: c.image("gallery.2.photo", PHOTOS.speakingTeamWagmc),
        alt: "The Black in Rehab team on stage at the West African Genetic Medicine Centre in Accra",
      },
      {
        src: c.image("gallery.3.photo", PHOTOS.speakingSummitPodium),
        alt: "Nancy Yamoah at the podium at the Africa Business Investment Summit",
      },
      // Two people on stage and the client did not say who, so the caption
      // names the event rather than guessing at the second chair.
      {
        src: c.image("gallery.4.photo", PHOTOS.speakingSummitFireside),
        alt: "In conversation on stage at the Africa Business Investment Summit",
      },
      // Spare slots: empty until a photo is added in the dashboard.
      { src: c.image("gallery.5.photo", ""), alt: "Nancy Yamoah on stage" },
      { src: c.image("gallery.6.photo", ""), alt: "Nancy Yamoah on stage" },
    ].filter((item) => item.src),
  };
}

export const metadata = {
  title: "Nancy Yamoah, MS, OTR/L | Black In Rehab Foundation",
  description:
    "Occupational therapist, founder and clinician wellness and leadership speaker. Book Nancy Yamoah to speak at your event.",
};

export default async function NancyYamoahPage() {
  // A published People → Speaker record overrides the biography and portrait.
  const [person, c] = await Promise.all([
    getPersonByName("speaker", "Nancy Yamoah"),
    getPageContent("/speakers/nancy-yamoah", "Speakers / Nancy Yamoah"),
  ]);
  const SPEAKER = buildSpeaker(c);
  const bio = person?.bio;
  return (
    <SpeakerProfile
      bannerPage="/speakers/nancy-yamoah"
      speaker={{
        ...SPEAKER,
        portrait: imageUrl(person?.photo, SPEAKER.portrait),
        bioRich: hasRichText(bio) ? bio : undefined,
      }}
    />
  );
}
