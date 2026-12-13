import type { CollectionConfig } from "payload";
import { adminOnly, anyone, signedIn } from "../access";

/**
 * The text and photos of every section on every page, below the banner.
 *
 * The pages are hand-built React, so their copy lives in the page files. Each
 * piece the client can change is written there as `c.text("key", "default")`,
 * `c.rich(...)` or `c.image(...)` (see lib/page-content.ts). At every build
 * `scripts/sync-page-content.ts` scans the code for those calls and makes sure
 * this collection has one record per page with one row per piece, filled in
 * with the wording the page ships with — so editors change existing text
 * rather than having to know what to create.
 *
 * Editors cannot add or remove pages or rows here: rows only exist because the
 * page reads them. Changing a row and saving updates the page; clearing it
 * brings the original back.
 */
export const PageContent: CollectionConfig = {
  slug: "page-content",
  labels: { singular: "Page Text & Photos", plural: "Page Text & Photos" },
  admin: {
    group: "Page Content",
    useAsTitle: "pageName",
    defaultColumns: ["pageName", "page", "updatedAt"],
    listSearchableFields: ["pageName", "page"],
    description:
      "Every heading, paragraph, button and photo below the banner, page by page. Open a page, change what you want and save. Clear a box to bring the original back.",
  },
  access: {
    read: anyone,
    create: adminOnly,
    update: signedIn,
    delete: adminOnly,
  },
  defaultSort: "page",
  fields: [
    {
      name: "pageName",
      type: "text",
      required: true,
      admin: { readOnly: true },
    },
    {
      name: "page",
      type: "text",
      required: true,
      unique: true,
      index: true,
      admin: {
        readOnly: true,
        position: "sidebar",
        description: "The page address these texts belong to.",
      },
    },
    {
      name: "items",
      type: "array",
      label: "Text & photos on this page",
      admin: {
        isSortable: false,
        initCollapsed: false,
        components: { RowLabel: "/cms/components/PageContentRowLabel#PageContentRowLabel" },
        description:
          "In page order. For a link write [the words](/page-or-https-address); for bold write **the words**.",
      },
      fields: [
        // Filled in by the build; editors never see or change these.
        { name: "key", type: "text", required: true, admin: { hidden: true } },
        { name: "label", type: "text", admin: { hidden: true } },
        { name: "kind", type: "text", admin: { hidden: true } },
        { name: "defaultText", type: "textarea", admin: { hidden: true } },
        { name: "defaultImage", type: "text", admin: { hidden: true } },
        {
          name: "text",
          type: "textarea",
          label: "Text",
          admin: {
            condition: (_, row) => row?.kind !== "image",
            description: "Clear it to bring back the original wording.",
          },
        },
        {
          name: "preview",
          type: "ui",
          admin: {
            condition: (_, row) => row?.kind === "image",
            components: { Field: "/cms/components/PageContentPhoto#PageContentPhoto" },
          },
        },
        {
          name: "image",
          type: "upload",
          relationTo: "media",
          label: "Replacement photo",
          admin: {
            condition: (_, row) => row?.kind === "image",
            description: "Remove it to go back to the original photo.",
          },
        },
        {
          name: "hidden",
          type: "checkbox",
          label: "Hide this on the page",
          defaultValue: false,
          admin: {
            condition: (_, row) => row?.kind !== "image",
            description:
              "Removes this text from the page. Best for list items and paragraphs you no longer need.",
          },
        },
      ],
    },
  ],
};
