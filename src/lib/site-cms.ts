import {
  focusAreas,
  founderBiography,
  galleryItems,
  heroSlides,
  photos,
  partnershipOptions,
  testimonials,
  trustFacts,
  trustIntroduction,
  trustMission,
  trustOffice,
  trustValues,
  trustVision,
} from "./sevakund-content.ts";

export type ContentFields = Record<string, string>;
type Entry = { key: string; label: string; fields: ContentFields };

export const newHeroBanner = {
  title: "",
  description: "",
  image: "",
  alt: "",
  action: "",
  link: "/donate",
  desktopImage: "",
};

export const cmsSections = {
  Homepage: [
    {
      key: "intro",
      label: "Homepage introduction",
      fields: {
        title: "Built around care, social justice, and ecological balance",
        description: trustIntroduction,
        image: photos.programs,
        alt: "Sevakund programs and distribution drives",
        action: "Read more about the trust",
      },
    },
  ],
  "Hero Banners": heroSlides.map(({ id, title, description, image, alt, action, link }) => ({
    key: id,
    label: title,
    fields: {
      title,
      description,
      image,
      alt,
      action,
      link,
      desktopImage: image,
    },
  })),
  "About Us": [
    {
      key: "intro",
      label: "Trust introduction",
      fields: {
        title: "Dr. Anilkumar Gaikwad Samajik Sevakund Trust",
        description: trustIntroduction,
        registration:
          "Founded in 2023, the trust was registered in Thane on 1 February 2024 under the Mumbai Public Trusts Act, 1950.",
        image: photos.community,
        alt: "Community relief support",
      },
    },
  ],
  "Vision and Mission": [
    { key: "vision", label: "Vision", fields: { description: trustVision } },
    ...trustMission.map((description, index) => ({
      key: `mission-${index}`,
      label: `Mission ${index + 1}`,
      fields: { description },
    })),
    ...trustValues.map((value, index) => ({
      key: `value-${index}`,
      label: `Value ${index + 1}`,
      fields: { value },
    })),
  ],
  Founder: [
    {
      key: "profile",
      label: "Founder profile",
      fields: {
        title: "Dr. Anilkumar Baliram Gaikwad",
        description: founderBiography,
        designation: "Engineer · Public Servant · Social Reformer",
        image: photos.founder,
        alt: "Dr. Anilkumar Baliram Gaikwad",
      },
    },
  ],
  "Focus Areas": focusAreas.map(({ slug, navLabel, title, summary, image, alt }) => ({
    key: slug,
    label: navLabel,
    fields: { navLabel, title, summary, image, alt },
  })),
  "Impact Statistics": trustFacts.map(({ value, label }, index) => ({
    key: `fact-${index}`,
    label,
    fields: { value, label },
  })),
  Gallery: galleryItems.map(({ title, image, alt, category }, index) => ({
    key: `photo-${index}`,
    label: title,
    fields: { title, image, alt, category },
  })),
  Testimonials: [
    ...testimonials.map((fields, index) => ({
      key: `quote-${index}`,
      label: fields.attribution,
      fields,
    })),
    ...partnershipOptions.map((fields, index) => ({
      key: `partner-${index}`,
      label: `Partners · ${fields.attribution}`,
      fields,
    })),
  ],
  "News & Updates": [
    {
      key: "archive",
      label: "News archive",
      fields: {
        title: "Press and activity archive",
        description:
          "Browse field photos, media coverage, and activities from the trust’s 2024 profile.",
        action: "Browse the gallery",
      },
    },
  ],
  "Donation Information": [
    {
      key: "intro",
      label: "Donation page introduction",
      fields: {
        title: "Make a Donation",
        description: "Support Sevakund with a monthly membership or a direct bank transfer.",
      },
    },
  ],
  "Contact Information": [
    {
      key: "office",
      label: "Trust office",
      fields: {
        address: trustOffice.address,
        phone: trustOffice.phone,
        alternatePhone: trustOffice.alternatePhone,
        email: trustOffice.email,
        directions: trustOffice.directions,
      },
    },
  ],
  Footer: [
    {
      key: "copy",
      label: "Footer text",
      fields: {
        description: trustIntroduction,
        copyright: "© Dr. Anilkumar Gaikwad Samajik Sevakund Trust",
      },
    },
  ],
  "Social Media Links": [
    {
      key: "links",
      label: "Public links",
      fields: {
        whatsapp: trustOffice.whatsapp,
        website: "https://sevakund.com",
      },
    },
  ],
} as const satisfies Record<string, readonly Entry[]>;

export type CmsSection = keyof typeof cmsSections;

export const cmsLinks = [
  "/",
  "/about",
  "/vision-mission",
  "/founder",
  "/focus-areas",
  "/healthcare",
  "/education",
  "/women-empowerment",
  "/watershed-rehabilitation",
  "/sustainable-agriculture",
  "/water-sanitation-hygiene",
  "/activities",
  "/gallery",
  "/news",
  "/donate",
  "/contact",
] as const;
