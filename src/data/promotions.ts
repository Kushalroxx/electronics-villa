import type { ProductCategoryId } from "@/data/categories";
import type { PromotionalMediaKey } from "@/data/media";

export interface Promotion {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  mediaKey: PromotionalMediaKey;
  ctaLabel: string;
  targetFilter: ProductCategoryId;
}

export const promotions: readonly Promotion[] = [
  {
    id: "galaxy-ai",
    eyebrow: "01 / Galaxy AI",
    title: "Experience Galaxy AI",
    description:
      "A demonstration banner for the Galaxy AI story, pairing a stacked smartphone composition with a direct path into the demo smartphone range.",
    mediaKey: "galaxy-ai",
    ctaLabel: "Explore Smartphones",
    targetFilter: "smartphones",
  },
  {
    id: "home-entertainment",
    eyebrow: "02 / Home Entertainment",
    title: "Upgrade your home entertainment",
    description:
      "A cinema-inspired banner concept for televisions, designed to lead visitors straight to the demo TV selection.",
    mediaKey: "home-entertainment",
    ctaLabel: "Explore TVs",
    targetFilter: "tvs",
  },
  {
    id: "intelligent-home-appliances",
    eyebrow: "03 / Intelligent Home",
    title: "Discover intelligent home appliances",
    description:
      "A considered look at connected kitchen and climate concepts, with a shortcut to the demo home appliance catalog.",
    mediaKey: "intelligent-home-appliances",
    ctaLabel: "Explore Home Appliances",
    targetFilter: "home-appliances",
  },
];
