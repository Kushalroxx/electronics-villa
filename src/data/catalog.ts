import catalogJson from "../lib/product-links.json" with { type: "json" };

export type CatalogKey = keyof typeof catalogJson;

export type CategoryId =
  | "phones-tablets"
  | "tv-audio"
  | "laptops"
  | "air-care"
  | "refrigerators"
  | "laundry-kitchen"
  | "wearables";

export interface Category {
  id: CategoryId;
  label: string;
}

export const categories: readonly Category[] = [
  { id: "phones-tablets", label: "Phones & Tablets" },
  { id: "tv-audio", label: "TVs & Audio" },
  { id: "laptops", label: "Laptops" },
  { id: "air-care", label: "Air Care" },
  { id: "refrigerators", label: "Refrigerators" },
  { id: "laundry-kitchen", label: "Laundry & Kitchen" },
  { id: "wearables", label: "Wearables" },
];

/**
 * Hand-curated grouping of every catalog key. Typed as a Record over
 * CatalogKey so adding or removing a JSON entry fails type-checking.
 */
export const CATEGORY_BY_KEY: Record<CatalogKey, CategoryId> = {
  mobile_phones: "phones-tablets",
  foldable_flip_phone: "phones-tablets",
  tablets: "phones-tablets",
  television: "tv-audio",
  sound_bars: "tv-audio",
  sound_towers: "tv-audio",
  wireless_earbuds_buds: "tv-audio",
  laptops: "laptops",
  convertible_360_laptop: "laptops",
  air_conditioners: "air-care",
  split_ac_complete_set: "air-care",
  air_purifiers: "air-care",
  refrigerators: "refrigerators",
  double_door_refrigerator: "refrigerators",
  washing_machines: "laundry-kitchen",
  top_load_washing_machine: "laundry-kitchen",
  microwaves: "laundry-kitchen",
  smart_watches: "wearables",
  ultra_smartwatch: "wearables",
};

interface CatalogJsonEntry {
  image: string;
  name: string;
  price: number;
  mrp?: number;
  currency: string;
  description: string;
}

export interface CatalogProduct {
  slug: CatalogKey;
  name: string;
  image: string;
  price: number;
  mrp?: number;
  currency: string;
  description: string;
  categoryId: CategoryId;
  alt: string;
}

const catalogEntries = catalogJson as Record<CatalogKey, CatalogJsonEntry>;
const basePath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "").replace(/\/$/, "");

export const products: CatalogProduct[] = (
  Object.keys(catalogEntries) as CatalogKey[]
).map((slug) => {
  const entry = catalogEntries[slug];

  return {
    slug,
    name: entry.name,
    image: `${basePath}${entry.image}`,
    price: entry.price,
    ...(entry.mrp !== undefined ? { mrp: entry.mrp } : {}),
    currency: entry.currency,
    description: entry.description,
    categoryId: CATEGORY_BY_KEY[slug],
    alt: `${entry.name} product image`,
  };
});

const priceFormatters = new Map<string, Intl.NumberFormat>();

export function formatPrice(amount: number, currency = "INR"): string {
  let formatter = priceFormatters.get(currency);

  if (!formatter) {
    formatter = new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    });
    priceFormatters.set(currency, formatter);
  }

  return formatter.format(amount);
}
