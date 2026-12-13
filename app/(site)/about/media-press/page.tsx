import type { Metadata } from "next";

import ImpactGallery, {
  type GalleryCategory,
  type GalleryItem,
} from "@/components/impact/ImpactGallery";
import { PHOTOS } from "@/lib/images";
import { getPageContent } from "@/lib/page-content";
import PageHero from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "Media & Press | Black in Rehab Foundation",
  description:
    "Photographs from Black in Rehab's conferences, global trips, retreats, speaking engagements and community service.",
};

/**
 * Media & Press, as a photo gallery.
 *
 * The client's revision cut the Press Kit, Speaker Request and In the News
 * blocks and asked for this page to become a gallery. Adding a photo means
 * putting it in `public/photos/`, naming it in `lib/images.ts`, and adding a
 * line below — the filter tabs only show categories that have photos.
 *
 * Team portraits, ambassador cards and merchandise are left out on purpose:
 * each has its own page, and they are not event photography.
 *
 * EDITABLE: every photo, caption and filter label is a row in dashboard →
 * Page Text & Photos → About / Media & Press, so photos can also be swapped
 * or added (spare slots) there without a code change.
 */
export default async function MediaPressPage() {
  const c = await getPageContent("/about/media-press", "About / Media & Press");
  const CATEGORIES: GalleryCategory[] = [
    { value: "all", label: c.text("filters.all", "All") },
    { value: "press", label: c.text("filters.press", "In the Media") },
    { value: "conference", label: c.text("filters.conference", "Conference") },
    { value: "global", label: c.text("filters.global", "Ghana & Global") },
    { value: "retreats", label: c.text("filters.retreats", "Retreats") },
    { value: "speaking", label: c.text("filters.speaking", "Speaking") },
    { value: "community", label: c.text("filters.community", "Community") },
  ].filter((category) => category.value === "all" || category.label);

  // Each category ends with spare slots that ship empty: add a photo and a
  // caption in the dashboard to show one. Hiding a caption hides its photo.
  const PHOTOS_BY_CATEGORY: Record<string, { id: string; title: string; image: string }[]> = {
    press: [
      { id: "pressGhoneTv", title: c.text("press.1.caption", "On GHOne TV, discussing the neurodiversity and autism engagement workshop"), image: c.image("press.1.photo", PHOTOS.pressGhoneTv) },
      { id: "pressStarrFm", title: c.text("press.2.caption", "In studio at Starr 103.5 FM"), image: c.image("press.2.photo", PHOTOS.pressStarrFm) },
      { id: "pressWagmcStage", title: c.text("press.3.caption", "The founders at the West African Genetic Medicine Centre"), image: c.image("press.3.photo", PHOTOS.pressWagmcStage) },
      { id: "pressEveWomensForum", title: c.text("press.4.caption", "At the EVE Women's Forum USA"), image: c.image("press.4.photo", PHOTOS.pressEveWomensForum) },
      { id: "press-5", title: c.text("press.5.caption", ""), image: c.image("press.5.photo", "") },
      { id: "press-6", title: c.text("press.6.caption", ""), image: c.image("press.6.photo", "") },
    ],
    conference: [
      { id: "conferenceCelebration", title: c.text("conference.1.caption", "Conference group celebration"), image: c.image("conference.1.photo", PHOTOS.conferenceCelebration) },
      { id: "conferenceGroupBranded", title: c.text("conference.2.caption", "Attendees at the Black in Rehab conference"), image: c.image("conference.2.photo", PHOTOS.conferenceGroupBranded) },
      { id: "conferenceAudience", title: c.text("conference.3.caption", "Conference audience"), image: c.image("conference.3.photo", PHOTOS.conferenceAudience) },
      { id: "conferenceSession", title: c.text("conference.4.caption", "A conference session"), image: c.image("conference.4.photo", PHOTOS.conferenceSession) },
      { id: "conferencePodium", title: c.text("conference.5.caption", "Speaker at the podium"), image: c.image("conference.5.photo", PHOTOS.conferencePodium) },
      { id: "conferencePanel", title: c.text("conference.6.caption", "Conference panel"), image: c.image("conference.6.photo", PHOTOS.conferencePanel) },
      { id: "conferenceSpeakerMic", title: c.text("conference.7.caption", "Speaker addressing the room"), image: c.image("conference.7.photo", PHOTOS.conferenceSpeakerMic) },
      { id: "conferenceNetworking", title: c.text("conference.8.caption", "Networking between sessions"), image: c.image("conference.8.photo", PHOTOS.conferenceNetworking) },
      { id: "conferenceTableTalk", title: c.text("conference.9.caption", "Conversation at the table"), image: c.image("conference.9.photo", PHOTOS.conferenceTableTalk) },
      { id: "conferencePresentation", title: c.text("conference.10.caption", "Presentation"), image: c.image("conference.10.photo", PHOTOS.conferencePresentation) },
      { id: "conferenceGala", title: c.text("conference.11.caption", "Gala speaker"), image: c.image("conference.11.photo", PHOTOS.conferenceGala) },
      { id: "conferenceHug", title: c.text("conference.12.caption", "Celebrating together"), image: c.image("conference.12.photo", PHOTOS.conferenceHug) },
      { id: "conferenceSpeakerBw", title: c.text("conference.13.caption", "Conference speaker"), image: c.image("conference.13.photo", PHOTOS.conferenceSpeakerBw) },
      { id: "conferenceRoomWide", title: c.text("conference.14.caption", "The conference room"), image: c.image("conference.14.photo", PHOTOS.conferenceRoomWide) },
      { id: "conference-15", title: c.text("conference.15.caption", ""), image: c.image("conference.15.photo", "") },
      { id: "conference-16", title: c.text("conference.16.caption", ""), image: c.image("conference.16.photo", "") },
    ],
    global: [
      { id: "ghanaAirport", title: c.text("global.1.caption", "Welcome at the airport in Accra"), image: c.image("global.1.photo", PHOTOS.ghanaAirport) },
      { id: "ghanaCastleGroup", title: c.text("global.2.caption", "The group at the castle"), image: c.image("global.2.photo", PHOTOS.ghanaCastleGroup) },
      { id: "ghanaDoorOfReturn", title: c.text("global.3.caption", "The Door of Return"), image: c.image("global.3.photo", PHOTOS.ghanaDoorOfReturn) },
      { id: "ghanaBathOfReturn", title: c.text("global.4.caption", "Bath of Return ceremony"), image: c.image("global.4.photo", PHOTOS.ghanaBathOfReturn) },
      { id: "ghanaRiverCeremony", title: c.text("global.5.caption", "River ceremony"), image: c.image("global.5.photo", PHOTOS.ghanaRiverCeremony) },
      { id: "ghanaKente", title: c.text("global.6.caption", "The group in kente"), image: c.image("global.6.photo", PHOTOS.ghanaKente) },
      { id: "ghanaJerseysGroup", title: c.text("global.7.caption", "The group in Ghana jerseys"), image: c.image("global.7.photo", PHOTOS.ghanaJerseysGroup) },
      { id: "ghanaFreedomArch", title: c.text("global.8.caption", "Freedom Arch"), image: c.image("global.8.photo", PHOTOS.ghanaFreedomArch) },
      { id: "ghanaLawn", title: c.text("global.9.caption", "Group photo in Ghana"), image: c.image("global.9.photo", PHOTOS.ghanaLawn) },
      { id: "ghanaCertificates", title: c.text("global.10.caption", "Certificate presentation"), image: c.image("global.10.photo", PHOTOS.ghanaCertificates) },
      { id: "ghanaDrumming", title: c.text("global.11.caption", "Drumming"), image: c.image("global.11.photo", PHOTOS.ghanaDrumming) },
      { id: "ghanaCanopy", title: c.text("global.12.caption", "Canopy walkway"), image: c.image("global.12.photo", PHOTOS.ghanaCanopy) },
      { id: "ghanaMarket", title: c.text("global.13.caption", "At the market"), image: c.image("global.13.photo", PHOTOS.ghanaMarket) },
      { id: "ghanaCooking", title: c.text("global.14.caption", "Cooking class"), image: c.image("global.14.photo", PHOTOS.ghanaCooking) },
      { id: "ghanaFood", title: c.text("global.15.caption", "Ghanaian food"), image: c.image("global.15.photo", PHOTOS.ghanaFood) },
      { id: "ghanaBeach", title: c.text("global.16.caption", "Evening on the beach"), image: c.image("global.16.photo", PHOTOS.ghanaBeach) },
      { id: "ghanaQuoteWall", title: c.text("global.17.caption", "Quote wall"), image: c.image("global.17.photo", PHOTOS.ghanaQuoteWall) },
      { id: "ghanaNkrumahQuote", title: c.text("global.18.caption", "Kwame Nkrumah quote"), image: c.image("global.18.photo", PHOTOS.ghanaNkrumahQuote) },
      { id: "global-19", title: c.text("global.19.caption", ""), image: c.image("global.19.photo", "") },
      { id: "global-20", title: c.text("global.20.caption", ""), image: c.image("global.20.photo", "") },
    ],
    retreats: [
      { id: "retreatGroupBlazers", title: c.text("retreats.1.caption", "Retreat group"), image: c.image("retreats.1.photo", PHOTOS.retreatGroupBlazers) },
      { id: "retreatGroupColorful", title: c.text("retreats.2.caption", "Retreat group"), image: c.image("retreats.2.photo", PHOTOS.retreatGroupColorful) },
      { id: "retreatGroupFormal", title: c.text("retreats.3.caption", "Retreat dinner, dressed up"), image: c.image("retreats.3.photo", PHOTOS.retreatGroupFormal) },
      { id: "retreatGroupOutdoors", title: c.text("retreats.4.caption", "Retreat group outdoors"), image: c.image("retreats.4.photo", PHOTOS.retreatGroupOutdoors) },
      { id: "retreatBeachYogaGroup", title: c.text("retreats.5.caption", "Yoga on the beach"), image: c.image("retreats.5.photo", PHOTOS.retreatBeachYogaGroup) },
      { id: "retreatYogaClass", title: c.text("retreats.6.caption", "Yoga class"), image: c.image("retreats.6.photo", PHOTOS.retreatYogaClass) },
      { id: "retreatMeditation", title: c.text("retreats.7.caption", "Meditation circle"), image: c.image("retreats.7.photo", PHOTOS.retreatMeditation) },
      { id: "retreatSoundBowls", title: c.text("retreats.8.caption", "Sound bowls"), image: c.image("retreats.8.photo", PHOTOS.retreatSoundBowls) },
      { id: "retreatSingingBowl", title: c.text("retreats.9.caption", "Singing bowl"), image: c.image("retreats.9.photo", PHOTOS.retreatSingingBowl) },
      { id: "retreatDinner", title: c.text("retreats.10.caption", "Retreat dinner"), image: c.image("retreats.10.photo", PHOTOS.retreatDinner) },
      { id: "retreatBanner", title: c.text("retreats.11.caption", "Welcome banner"), image: c.image("retreats.11.photo", PHOTOS.retreatBanner) },
      { id: "retreats-12", title: c.text("retreats.12.caption", ""), image: c.image("retreats.12.photo", "") },
      { id: "retreats-13", title: c.text("retreats.13.caption", ""), image: c.image("retreats.13.photo", "") },
    ],
    speaking: [
      { id: "speakingAfricaSummit", title: c.text("speaking.1.caption", "The founders at the Africa Business Investment Summit"), image: c.image("speaking.1.photo", PHOTOS.speakingAfricaSummit) },
      { id: "speakingNancyWagmc", title: c.text("speaking.2.caption", "Nancy Yamoah at the West African Genetic Medicine Centre"), image: c.image("speaking.2.photo", PHOTOS.speakingNancyWagmc) },
      { id: "speakingTeamWagmc", title: c.text("speaking.3.caption", "The team on stage in Ghana"), image: c.image("speaking.3.photo", PHOTOS.speakingTeamWagmc) },
      { id: "speakingSummitFireside", title: c.text("speaking.4.caption", "Fireside conversation"), image: c.image("speaking.4.photo", PHOTOS.speakingSummitFireside) },
      { id: "speakingSummitPodium", title: c.text("speaking.5.caption", "At the summit podium"), image: c.image("speaking.5.photo", PHOTOS.speakingSummitPodium) },
      { id: "studentsLectureHall", title: c.text("speaking.6.caption", "Speaking to students"), image: c.image("speaking.6.photo", PHOTOS.studentsLectureHall) },
      { id: "speaking-7", title: c.text("speaking.7.caption", ""), image: c.image("speaking.7.photo", "") },
      { id: "speaking-8", title: c.text("speaking.8.caption", ""), image: c.image("speaking.8.photo", "") },
    ],
    community: [
      { id: "impactBackpacks", title: c.text("community.1.caption", "Backpack giveaway"), image: c.image("community.1.photo", PHOTOS.impactBackpacks) },
      { id: "impactVolunteerChildren", title: c.text("community.2.caption", "Volunteering with children"), image: c.image("community.2.photo", PHOTOS.impactVolunteerChildren) },
      { id: "impactVolunteersKids", title: c.text("community.3.caption", "Volunteers and kids"), image: c.image("community.3.photo", PHOTOS.impactVolunteersKids) },
      { id: "impactChildren", title: c.text("community.4.caption", "Community event"), image: c.image("community.4.photo", PHOTOS.impactChildren) },
      { id: "impactHandsUp", title: c.text("community.5.caption", "Hands up"), image: c.image("community.5.photo", PHOTOS.impactHandsUp) },
      { id: "impactNeurodiversity", title: c.text("community.6.caption", "Neurodiversity day"), image: c.image("community.6.photo", PHOTOS.impactNeurodiversity) },
      { id: "impactPediatric", title: c.text("community.7.caption", "Pediatric care"), image: c.image("community.7.photo", PHOTOS.impactPediatric) },
      { id: "impactAdvocacySpeaker", title: c.text("community.8.caption", "Advocacy"), image: c.image("community.8.photo", PHOTOS.impactAdvocacySpeaker) },
      { id: "studentsAwards", title: c.text("community.9.caption", "Student awards"), image: c.image("community.9.photo", PHOTOS.studentsAwards) },
      { id: "connectionTableFriends", title: c.text("community.10.caption", "The Connection Table"), image: c.image("community.10.photo", PHOTOS.connectionTableFriends) },
      { id: "connectionTableGroup", title: c.text("community.11.caption", "The Connection Table"), image: c.image("community.11.photo", PHOTOS.connectionTableGroup) },
      { id: "connectionTableEmbrace", title: c.text("community.12.caption", "The Connection Table"), image: c.image("community.12.photo", PHOTOS.connectionTableEmbrace) },
      { id: "community-13", title: c.text("community.13.caption", ""), image: c.image("community.13.photo", "") },
      { id: "community-14", title: c.text("community.14.caption", ""), image: c.image("community.14.photo", "") },
    ],
  };

  const ITEMS: GalleryItem[] = Object.entries(PHOTOS_BY_CATEGORY).flatMap(([category, photos]) =>
    photos
      .filter((photo) => photo.image && photo.title)
      .map((photo) => ({ ...photo, category })),
  );

  return (
    <div className="bg-background min-h-screen">
      <PageHero
        page="/about/media-press"
        crumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
          { label: "Media & Press" },
        ]}
        title="Media &"
        highlight="Press"
        description="Moments from our conferences, global trips, retreats, speaking engagements and community work."
        image={PHOTOS.pressWagmcStage}
        imagePosition="60% center"
      />

      {/* Gallery */}
      <section className="pt-12 md:pt-16 pb-24">
        <div className="container mx-auto px-4 md:px-6">
          <ImpactGallery
            items={ITEMS}
            categories={CATEGORIES}
            filterLabel="Filter photos"
          />
        </div>
      </section>
    </div>
  );
}
