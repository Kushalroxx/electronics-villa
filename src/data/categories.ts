import type { ProductMediaKey } from "@/data/media";

export type FilterId =
  | "all"
  | "smartphones"
  | "tvs"
  | "laptops"
  | "home-appliances"
  | "wearables";

export type ProductCategoryId = Exclude<FilterId, "all">;

export interface CategoryFilter {
  id: FilterId;
  label: string;
}

export const categoryFilters: readonly CategoryFilter[] = [
  { id: "all", label: "All" },
  { id: "smartphones", label: "Smartphones" },
  { id: "tvs", label: "TVs" },
  { id: "laptops", label: "Laptops" },
  { id: "home-appliances", label: "Home Appliances" },
  { id: "wearables", label: "Wearables" },
];

export const PRODUCT_CATEGORY_IDS: readonly ProductCategoryId[] = [
  "smartphones",
  "tvs",
  "laptops",
  "home-appliances",
  "wearables",
];

export function getCategoryLabel(id: FilterId): string {
  const match = categoryFilters.find((filter) => filter.id === id);
  return match?.label ?? "All";
}

export interface CategoryShowcaseItem {
  id: string;
  name: string;
  filterId: ProductCategoryId;
  mediaKey: ProductMediaKey;
  cue: string;
  ctaLabel: string;
}

export const categoryShowcase: readonly CategoryShowcaseItem[] = [
  {
    id: "smartphones",
    name: "Smartphones",
    filterId: "smartphones",
    mediaKey: "galaxy-s-series",
    cue: "Pocket-sized concepts for everyday connection.",
    ctaLabel: "Explore Smartphones",
  },
  {
    id: "televisions",
    name: "Televisions",
    filterId: "tvs",
    mediaKey: "neo-qled",
    cue: "Big-screen living room centrepieces, framed for the gallery.",
    ctaLabel: "Explore Televisions",
  },
  {
    id: "laptops",
    name: "Laptops",
    filterId: "laptops",
    mediaKey: "galaxy-book-pro",
    cue: "Portable workspace ideas with a clean, focused silhouette.",
    ctaLabel: "Explore Laptops",
  },
  {
    id: "air-conditioners",
    name: "Air Conditioners",
    filterId: "home-appliances",
    mediaKey: "windfree-wall-mount-air-conditioner",
    cue: "Comfort-first home climate concepts for modern spaces.",
    ctaLabel: "Explore Home Appliances",
  },
  {
    id: "refrigerators",
    name: "Refrigerators",
    filterId: "home-appliances",
    mediaKey: "bespoke-4-door-flex-refrigerator",
    cue: "Flexible kitchen storage concepts with a calm, modern presence.",
    ctaLabel: "Explore Refrigerators",
  },
  {
    id: "wearables",
    name: "Wearables",
    filterId: "wearables",
    mediaKey: "galaxy-watch-ultra",
    cue: "Wrist-worn companions for a connected daily rhythm.",
    ctaLabel: "Explore Wearables",
  },
];
