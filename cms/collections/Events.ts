import type { CollectionConfig, Field } from "payload";
import { lexicalEditor } from "@payloadcms/richtext-lexical";
import { signedIn, publishedOrSignedIn } from "../access";
import { statusField, slugField, orderField } from "../fields";

/**
 * Conferences, retreats, global trips, local events and ambassador meetups.
 *
 * This is the one source for every event on the public site: the homepage
 * "Upcoming Events" cards, the Upcoming Events page and the All Trips page all
 * read it (see `getEvents` in lib/cms.ts). Past events stay here but drop off
 * those pages on their own.
 */
export const Events: CollectionConfig = {
  slug: "events",
  admin: {
    group: "Content",
    useAsTitle: "title",
    defaultColumns: ["title", "type", "startDate", "location", "status"],
    description:
      "Every event on the website. Edit one here and the homepage, Upcoming Events and All Trips pages update. Events whose dates have passed drop off the public pages by themselves.",
  },
  access: {
    read: publishedOrSignedIn,
    create: signedIn,
    update: signedIn,
    delete: signedIn,
  },
  versions: { drafts: true },
  fields: [
    { name: "title", type: "text", required: true },
    {
      ...slugField(),
      admin: {
        position: "sidebar",
        description:
          "The web address for this item. The conference, Ghana, Ambassador Meetups and Connection Table pages find their event by this, so do not change it on those.",
      },
    } as Field,
    statusField,
    {
      name: "type",
      type: "select",
      required: true,
      admin: {
        description:
          'Sets the label on the event card: Conference, Community, Retreat, Global Trip or Local.',
      },
      options: [
        { label: "Annual Conference", value: "conference" },
        { label: "Community Event (e.g. The Connection Table)", value: "community" },
        { label: "Wellness Retreat", value: "wellness-retreat" },
        { label: "Leadership Retreat", value: "leadership-retreat" },
        { label: "Global Experience (Ghana, Jamaica…)", value: "global" },
        { label: "Local Event", value: "local" },
        { label: "Ambassador Meetup", value: "meetup" },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "startDate",
          type: "date",
          admin: {
            width: "50%",
            date: { pickerAppearance: "dayOnly" },
            description:
              'Leave blank while the date is not confirmed. The event then shows "Details Coming Soon" (or the Date text below) and stays on the site until you add a date.',
          },
        },
        {
          name: "endDate",
          type: "date",
          admin: {
            width: "50%",
            date: { pickerAppearance: "dayOnly" },
            description: "Leave blank for a single-day event.",
          },
        },
      ],
    },
    {
      type: "row",
      fields: [
        {
          name: "location",
          type: "text",
          required: true,
          admin: { width: "50%", placeholder: "Atlanta, GA" },
        },
        {
          name: "price",
          type: "text",
          admin: {
            width: "50%",
            placeholder: "$299",
            description: 'Displayed as typed. Use "Free" where there is no cost.',
          },
        },
      ],
    },
    {
      name: "dateLabel",
      type: "text",
      admin: {
        placeholder: "Year-round, monthly",
        description:
          'Optional. Shown instead of the formatted dates, e.g. "2027 — Date TBA" or "Year-round, monthly". Leave blank to show the dates above. With no start date and no text here the card says "Details Coming Soon".',
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "format",
          type: "select",
          required: true,
          defaultValue: "in-person",
          options: [
            { label: "In Person", value: "in-person" },
            { label: "Virtual", value: "virtual" },
            { label: "Hybrid", value: "hybrid" },
          ],
          admin: { width: "50%" },
        },
        {
          name: "timeNote",
          type: "text",
          admin: {
            width: "50%",
            placeholder: "Full program",
            description: 'Shown as the time line on the Upcoming Events page, e.g. "Evenings" or "To be announced".',
          },
        },
      ],
    },
    {
      name: "pageLink",
      type: "text",
      admin: {
        placeholder: "/trips/conference",
        description:
          "The event's own page on this site (starting with /), or a full web address. The whole card links here. Leave blank and the card is not clickable.",
      },
    },
    {
      name: "summary",
      type: "textarea",
      required: true,
      maxLength: 300,
      admin: { description: "One or two lines shown on event cards." },
    },
    { name: "description", type: "richText", editor: lexicalEditor({}) },
    { name: "image", type: "upload", relationTo: "media" },
    {
      name: "registrationUrl",
      type: "text",
      admin: {
        description:
          "Where the Register button goes. Leave blank to use the built-in registration form.",
      },
    },
    {
      name: "registrationOpen",
      type: "checkbox",
      defaultValue: true,
      admin: { position: "sidebar" },
    },
    {
      name: "featured",
      type: "checkbox",
      defaultValue: false,
      admin: {
        position: "sidebar",
        description:
          "Show on the homepage Upcoming Events section (the first three upcoming featured events appear).",
      },
    },
    {
      name: "pinFirst",
      type: "checkbox",
      defaultValue: false,
      admin: {
        position: "sidebar",
        description:
          'Lead the Upcoming Events page under "First on the Calendar", even if it is not the earliest. Tick on one event only; with none ticked the earliest event leads.',
      },
    },
    orderField,
  ],
};
