export type SectionId =
  | "home"
  | "brands"
  | "products"
  | "promotions"
  | "about"
  | "contact";

export interface NavItem {
  id: Exclude<SectionId, "promotions">;
  label: string;
  href: `#${string}`;
  sectionId: Exclude<SectionId, "promotions">;
}

export const primaryNav: readonly NavItem[] = [
  { id: "home", label: "Home", href: "#home", sectionId: "home" },
  { id: "brands", label: "Brands", href: "#brands", sectionId: "brands" },
  {
    id: "products",
    label: "Products",
    href: "#products",
    sectionId: "products",
  },
  { id: "about", label: "About", href: "#about", sectionId: "about" },
  { id: "contact", label: "Contact", href: "#contact", sectionId: "contact" },
];

export const OBSERVED_SECTION_IDS = [
  "home",
  "brands",
  "products",
  "about",
  "contact",
] as const;

export interface ContactChannel {
  id: string;
  label: string;
  value: string;
  note: string;
}

export interface SocialLink {
  id: string;
  name: string;
  href: string | null;
  note: string;
}

export const CONTACT_CHANNELS: readonly ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    value: "enquiries@electronicsvilla.example",
    note: "Demo placeholder",
  },
  {
    id: "phone",
    label: "Phone",
    value: "+1 555 0100",
    note: "Demo placeholder",
  },
  {
    id: "address",
    label: "Address",
    value: "Address to be confirmed",
    note: "Demo placeholder",
  },
];

export const SOCIAL_LINKS: readonly SocialLink[] = [
  {
    id: "instagram",
    name: "Instagram",
    href: null,
    note: "Demo placeholder — profile link not configured",
  },
  {
    id: "facebook",
    name: "Facebook",
    href: null,
    note: "Demo placeholder — profile link not configured",
  },
  {
    id: "youtube",
    name: "YouTube",
    href: null,
    note: "Demo placeholder — profile link not configured",
  },
];

export const siteConfig = {
  brandName: "Electronics Villa",
  tagline: "Powering Your Digital Life",
  description:
    "A Samsung-focused electronics retailer demonstration storefront for exploring products, categories, and enquiries.",
  demoNotice:
    "This is an interactive demonstration storefront. Product data, pricing placeholders, contact details, and imagery slots are shown for demonstration purposes only; nothing is transmitted or fulfilled.",
  enquiryEmail: "enquiries@electronicsvilla.example",
  copyrightName: "Electronics Villa",
  footerTagline: "Powering Your Digital Life — demo storefront experience.",
} as const;
