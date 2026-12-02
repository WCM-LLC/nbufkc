import { defineConfig } from "tinacms";

// Branch resolution: explicit env var wins, then Vercel's git ref, then a default.
const branch =
  process.env.NEXT_PUBLIC_TINA_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  "main";

/** Banner at the top of a list page (Updates, Partners, Resources, Contact). */
const pageBanner = (name: string, label: string) => ({
  type: "object" as const,
  name,
  label,
  description:
    "The photo banner at the top of this page. The dark fade is added automatically.",
  fields: [
    {
      type: "string" as const,
      name: "scriptLine",
      label: "Script Accent Line",
    },
    { type: "string" as const, name: "heading", label: "Heading" },
    {
      type: "string" as const,
      name: "subheading",
      label: "Subheading",
      ui: { component: "textarea" },
    },
    { type: "image" as const, name: "bannerImage", label: "Banner Photo" },
  ],
});

export default defineConfig({
  branch,
  // These read from env vars and are only required for live editing via Tina Cloud.
  // Local production builds (build:local) work without them via the local datalayer.
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID ?? "",
  token: process.env.TINA_TOKEN ?? "",
  build: {
    outputFolder: "admin",
    publicFolder: "public",
  },
  media: {
    // Git-based media: uploads are committed to /public/uploads, no external store needed.
    tina: {
      mediaRoot: "uploads",
      publicFolder: "public",
    },
  },
  schema: {
    collections: [
      // ───────────────────────────────────────────────────────────────
      // 1. SITE SETTINGS — single document, edited by staff (no create/delete)
      // ───────────────────────────────────────────────────────────────
      {
        name: "siteSettings",
        label: "Site Settings",
        path: "content/settings",
        format: "json",
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => "/",
        },
        fields: [
          {
            type: "string",
            name: "orgName",
            label: "Organization Name",
            required: true,
          },
          {
            type: "string",
            name: "tagline",
            label: "Tagline / Short Description",
          },
          {
            type: "image",
            name: "logo",
            label: "Logo",
            description:
              "Upload the NBUF-KC logo. Leave empty to show the text name.",
          },
          {
            type: "object",
            name: "address",
            label: "Office Address",
            fields: [
              { type: "string", name: "line1", label: "Street Address" },
              {
                type: "string",
                name: "line2",
                label: "City, State, ZIP",
              },
              {
                type: "string",
                name: "mapEmbedUrl",
                label: "Google Maps Embed URL",
                description:
                  'Optional. In Google Maps: Share → Embed a map → copy the src="..." URL only.',
              },
            ],
          },
          {
            type: "string",
            name: "email",
            label: "Contact Email",
            description: "PLACEHOLDER — replace with the real address.",
          },
          {
            type: "string",
            name: "phone",
            label: "Phone Number",
            description: "PLACEHOLDER — replace with the real number.",
          },
          {
            type: "string",
            name: "hours",
            label: "Office Hours",
            description: "PLACEHOLDER — e.g. 'Mon–Fri, 10am–4pm'.",
          },
          {
            type: "string",
            name: "nextForumDate",
            label: "Next Liberation Forum Date",
            description: "PLACEHOLDER — e.g. 'Saturday, July 19, 2026 · 2pm'.",
          },
          {
            type: "object",
            name: "social",
            label: "Social Links",
            fields: [
              { type: "string", name: "facebook", label: "Facebook URL" },
              { type: "string", name: "instagram", label: "Instagram URL" },
            ],
          },
          {
            type: "string",
            name: "donationLink",
            label: "Donation Link (optional)",
            description:
              "Optional. If set, a 'Donate' button appears. Leave empty to hide it.",
          },
          pageBanner("updatesPage", "Updates Page Banner"),
          pageBanner("partnersPage", "Partners Page Banner"),
          pageBanner("resourcesPage", "Resources Page Banner"),
          pageBanner("contactPage", "Contact Page Banner"),
        ],
      },

      // ───────────────────────────────────────────────────────────────
      // 2a. HOME PAGE — single document
      // ───────────────────────────────────────────────────────────────
      {
        name: "home",
        label: "Home Page",
        path: "content/home",
        format: "json",
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => "/",
        },
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Hero",
            fields: [
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "subheading",
                label: "Subheading",
                ui: { component: "textarea" },
              },
              {
                type: "string",
                name: "primaryCtaLabel",
                label: "Primary Button Label",
              },
              {
                type: "string",
                name: "primaryCtaHref",
                label: "Primary Button Link",
              },
              {
                type: "string",
                name: "secondaryCtaLabel",
                label: "Secondary Button Label",
              },
              {
                type: "string",
                name: "secondaryCtaHref",
                label: "Secondary Button Link",
              },
              {
                type: "string",
                name: "scriptLine",
                label: "Script Accent Line",
                description:
                  "Short handwritten-style line above the heading, e.g. 'Unity & Power'. Leave empty to hide.",
              },
              {
                type: "object",
                name: "images",
                label: "Photo Banner (6 photos)",
                description:
                  "Order: 1 left top · 2 left bottom · 3 large center left · 4 large center right · 5 right top · 6 right bottom. The dark fade behind the heading is added automatically.",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.alt || "Photo" }),
                },
                fields: [
                  { type: "image", name: "src", label: "Photo" },
                  {
                    type: "string",
                    name: "alt",
                    label: "Description (for screen readers)",
                  },
                ],
              },
              {
                type: "string",
                name: "badgeText",
                label: "Circle Badge Text",
                description:
                  "Text around the spinning badge. Leave empty to hide the badge.",
              },
              {
                type: "string",
                name: "stripText",
                label: "Info Strip (under the banner)",
                description:
                  "One short line, e.g. 'Liberation Forum · Monthly · Free & open to the public'.",
              },
            ],
          },
          {
            type: "object",
            name: "mission",
            label: "Mission Snapshot",
            fields: [
              {
                type: "string",
                name: "kicker",
                label: "Small Label Above Heading",
              },
              { type: "string", name: "heading", label: "Heading" },
              { type: "rich-text", name: "body", label: "Body" },
              { type: "image", name: "image", label: "Photo" },
              { type: "string", name: "imageAlt", label: "Photo Description" },
              { type: "string", name: "buttonLabel", label: "Button Label" },
              { type: "string", name: "buttonHref", label: "Button Link" },
            ],
          },
          {
            type: "object",
            name: "actionCards",
            label: "Action Cards",
            list: true,
            ui: {
              itemProps: (item) => ({ label: item?.title ?? "Card" }),
            },
            fields: [
              { type: "string", name: "title", label: "Title" },
              {
                type: "string",
                name: "description",
                label: "Description",
                ui: { component: "textarea" },
              },
              { type: "string", name: "href", label: "Link" },
              { type: "string", name: "ctaLabel", label: "Link Label" },
              {
                type: "string",
                name: "icon",
                label: "Icon",
                options: ["calendar", "book", "handshake"],
              },
            ],
          },
          {
            type: "object",
            name: "ourWork",
            label: "Our Work",
            fields: [
              {
                type: "string",
                name: "kicker",
                label: "Small Label Above Heading",
              },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "intro",
                label: "Intro",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "focusAreas",
                label: "Focus Areas",
                list: true,
                ui: {
                  itemProps: (item) => ({ label: item?.title ?? "Focus Area" }),
                },
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  { type: "image", name: "image", label: "Photo" },
                  {
                    type: "string",
                    name: "imageAlt",
                    label: "Photo Description",
                  },
                  { type: "string", name: "href", label: "Link (optional)" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "upcomingForum",
            label: "Upcoming Forum Block",
            description: "Date and location come from Site Settings.",
            fields: [
              {
                type: "string",
                name: "kicker",
                label: "Small Label Above Heading",
              },
              {
                type: "string",
                name: "scriptLine",
                label: "Script Accent Line",
              },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "body",
                label: "Body",
                ui: { component: "textarea" },
              },
              {
                type: "image",
                name: "backgroundImage",
                label: "Background Photo",
                description:
                  "Shown in black and white with a red tint, added automatically.",
              },
            ],
          },
          {
            type: "object",
            name: "latestUpdates",
            label: "Latest Updates Heading",
            description:
              "The three newest Updates posts are shown automatically.",
            fields: [
              {
                type: "string",
                name: "kicker",
                label: "Small Label Above Heading",
              },
              { type: "string", name: "heading", label: "Heading" },
            ],
          },
          {
            type: "object",
            name: "contactCta",
            label: "Contact / Social Call-to-Action",
            fields: [
              {
                type: "string",
                name: "scriptLine",
                label: "Script Accent Line",
              },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "body",
                label: "Body",
                ui: { component: "textarea" },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────
      // 2b. ABOUT PAGE — single document
      // ───────────────────────────────────────────────────────────────
      {
        name: "about",
        label: "About Page",
        path: "content/about",
        format: "json",
        ui: {
          allowedActions: { create: false, delete: false },
          router: () => "/about",
        },
        fields: [
          {
            type: "object",
            name: "hero",
            label: "Hero",
            fields: [
              {
                type: "string",
                name: "scriptLine",
                label: "Script Accent Line",
                description:
                  "Short handwritten-style line above the heading, e.g. 'Our Story'. Leave empty to hide.",
              },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "subheading",
                label: "Subheading",
                ui: { component: "textarea" },
              },
              {
                type: "object",
                name: "images",
                label: "Photo Banner (3 photos)",
                description:
                  "Order: 1 left · 2 large center · 3 right. On phones only the center photo shows. The dark fade is added automatically.",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.alt || "Photo" }) },
                fields: [
                  { type: "image", name: "src", label: "Photo" },
                  {
                    type: "string",
                    name: "alt",
                    label: "Description (for screen readers)",
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "facts",
            label: "At-a-Glance Strip",
            description: "Up to three short facts shown under the banner.",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.value || "Fact" }) },
            fields: [
              { type: "string", name: "value", label: "Big Text (e.g. 1980)" },
              { type: "string", name: "label", label: "Small Label" },
            ],
          },
          {
            type: "object",
            name: "mission",
            label: "Mission",
            description: "Shown in the red block, next to Vision.",
            fields: [
              {
                type: "string",
                name: "kicker",
                label: "Small Label Above Heading",
              },
              { type: "string", name: "heading", label: "Heading" },
              { type: "rich-text", name: "body", label: "Body" },
            ],
          },
          {
            type: "object",
            name: "vision",
            label: "Vision",
            description: "Shown in the black block, next to Mission.",
            fields: [
              {
                type: "string",
                name: "kicker",
                label: "Small Label Above Heading",
              },
              { type: "string", name: "heading", label: "Heading" },
              { type: "rich-text", name: "body", label: "Body" },
            ],
          },
          {
            type: "object",
            name: "history",
            label: "History",
            fields: [
              {
                type: "string",
                name: "kicker",
                label: "Small Label Above Heading",
              },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "accentWord",
                label: "Accent Word",
                description:
                  "A word from the heading to show in red script, e.g. 'unity'. Leave empty for none.",
              },
              { type: "rich-text", name: "body", label: "Body" },
              {
                type: "image",
                name: "image",
                label: "Photo",
                description:
                  "Shown in black and white with a red, black and green stripe, added automatically.",
              },
              { type: "string", name: "imageAlt", label: "Photo Description" },
              {
                type: "object",
                name: "timeline",
                label: "Timeline",
                list: true,
                ui: {
                  itemProps: (item) => ({
                    label:
                      [item?.year, item?.title].filter(Boolean).join(" — ") ||
                      "Milestone",
                  }),
                },
                fields: [
                  { type: "string", name: "year", label: "Year (or 'Today')" },
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "whatWeDo",
            label: "What We Do",
            fields: [
              {
                type: "string",
                name: "kicker",
                label: "Small Label Above Heading",
              },
              { type: "string", name: "heading", label: "Heading" },
              { type: "rich-text", name: "body", label: "Body" },
              {
                type: "object",
                name: "items",
                label: "Items",
                list: true,
                ui: { itemProps: (item) => ({ label: item?.title ?? "Item" }) },
                fields: [
                  { type: "string", name: "title", label: "Title" },
                  {
                    type: "string",
                    name: "description",
                    label: "Description",
                    ui: { component: "textarea" },
                  },
                  {
                    type: "image",
                    name: "image",
                    label: "Photo (optional)",
                    description:
                      "Without a photo, the card shows a red, black and green pattern.",
                  },
                  { type: "string", name: "href", label: "Link (optional)" },
                  { type: "string", name: "linkLabel", label: "Link Label" },
                ],
              },
            ],
          },
          {
            type: "object",
            name: "leadershipIntro",
            label: "Leadership Heading",
            description:
              "The Leadership section only appears once at least one leader is added below.",
            fields: [
              {
                type: "string",
                name: "kicker",
                label: "Small Label Above Heading",
              },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "intro",
                label: "Intro",
                ui: { component: "textarea" },
              },
            ],
          },
          {
            type: "object",
            name: "leadership",
            label: "Leadership (optional — shown only if filled in)",
            list: true,
            ui: { itemProps: (item) => ({ label: item?.name ?? "Member" }) },
            fields: [
              { type: "string", name: "name", label: "Name" },
              { type: "string", name: "role", label: "Role / Title" },
              { type: "image", name: "photo", label: "Photo [PHOTO NEEDED]" },
              {
                type: "string",
                name: "bio",
                label: "Short Bio",
                ui: { component: "textarea" },
              },
            ],
          },
          {
            type: "object",
            name: "contactCta",
            label: "Get Involved Band",
            description:
              "The black band with circles at the bottom of the page. Social links come from Site Settings.",
            fields: [
              {
                type: "string",
                name: "scriptLine",
                label: "Script Accent Line",
              },
              { type: "string", name: "heading", label: "Heading" },
              {
                type: "string",
                name: "body",
                label: "Body",
                ui: { component: "textarea" },
              },
            ],
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────
      // 3. PARTNERS — repeatable (starts empty)
      // ───────────────────────────────────────────────────────────────
      {
        name: "partner",
        label: "Partners",
        path: "content/partners",
        format: "json",
        ui: {
          filename: {
            readonly: false,
            slugify: (values) =>
              (values?.name ?? "partner")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, ""),
          },
        },
        fields: [
          {
            type: "string",
            name: "name",
            label: "Name",
            required: true,
            isTitle: true,
          },
          {
            type: "string",
            name: "blurb",
            label: "Short Description",
            ui: { component: "textarea" },
          },
          {
            type: "image",
            name: "logo",
            label: "Logo (optional)",
            description:
              "Without a logo, the card shows a colored circle with the partner's first letter.",
          },
          { type: "string", name: "url", label: "Website URL" },
          {
            type: "number",
            name: "order",
            label: "Sort Order (lower shows first)",
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────
      // 4. RESOURCES — downloadable documents
      // ───────────────────────────────────────────────────────────────
      {
        name: "resource",
        label: "Resources",
        path: "content/resources",
        format: "json",
        ui: {
          filename: {
            readonly: false,
            slugify: (values) =>
              (values?.title ?? "resource")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, ""),
          },
        },
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            required: true,
            isTitle: true,
          },
          {
            type: "string",
            name: "description",
            label: "Description",
            ui: { component: "textarea" },
          },
          {
            type: "image",
            name: "file",
            label: "File (PDF or image)",
            description:
              "Upload the document. Staff can add files here directly.",
          },
          {
            type: "string",
            name: "type",
            label: "Type",
            options: ["PDF", "Image", "Flyer", "Document", "Link"],
          },
          {
            type: "number",
            name: "order",
            label: "Sort Order (lower shows first)",
          },
        ],
      },

      // ───────────────────────────────────────────────────────────────
      // 5. UPDATES — blog posts (MDX)
      // ───────────────────────────────────────────────────────────────
      {
        name: "update",
        label: "Updates (Blog)",
        path: "content/updates",
        format: "mdx",
        ui: {
          router: (props) => `/updates/${props.document._sys.filename}`,
          filename: {
            readonly: false,
            slugify: (values) =>
              (values?.title ?? "untitled")
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, "-")
                .replace(/(^-|-$)/g, ""),
          },
        },
        fields: [
          {
            type: "string",
            name: "title",
            label: "Title",
            required: true,
            isTitle: true,
          },
          {
            type: "datetime",
            name: "date",
            label: "Date",
            required: true,
          },
          {
            type: "boolean",
            name: "draft",
            label: "Draft (hidden from the live site)",
          },
          {
            type: "string",
            name: "excerpt",
            label: "Excerpt / Summary",
            ui: { component: "textarea" },
          },
          {
            type: "image",
            name: "coverImage",
            label: "Cover Image (optional) [PHOTO NEEDED]",
          },
          {
            type: "rich-text",
            name: "body",
            label: "Body",
            isBody: true,
          },
        ],
      },
    ],
  },
});
