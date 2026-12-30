import type { ProductCategoryId } from "@/data/categories";
import type { ProductMediaKey } from "@/data/media";

export const PRICE_LABEL = "Price on request" as const;

export type ProductSlug =
  | "galaxy-s-series"
  | "galaxy-z-fold"
  | "galaxy-z-flip"
  | "neo-qled"
  | "oled"
  | "galaxy-book-pro"
  | "galaxy-book-360"
  | "bespoke-4-door-flex-refrigerator"
  | "bespoke-french-door-refrigerator"
  | "windfree-wall-mount-air-conditioner"
  | "galaxy-watch"
  | "galaxy-watch-ultra";

export interface Product {
  slug: ProductSlug;
  name: string;
  categoryId: ProductCategoryId;
  shortDescription: string;
  description: string;
  mediaKey: ProductMediaKey;
  keywords: readonly string[];
  badge?: string;
  /** Explicitly labeled demo options only — never specifications. */
  variants?: readonly string[];
  priceLabel: typeof PRICE_LABEL;
}

export const DEMO_VARIANTS = ["Demo option 1", "Demo option 2"] as const;

export const products: readonly Product[] = [
  {
    slug: "galaxy-s-series",
    name: "Galaxy S Series",
    categoryId: "smartphones",
    shortDescription:
      "A demo spotlight on the Galaxy S Series, presented in the Midnight Gallery catalog.",
    description:
      "Explore the Galaxy S Series through a demonstration listing built for the Electronics Villa storefront concept. Pricing, availability, and specifications are intentionally omitted; use the enquiry action for the next step in a real store conversation.",
    mediaKey: "galaxy-s-series",
    keywords: [
      "samsung",
      "galaxy",
      "s series",
      "smartphone",
      "phone",
      "mobile",
      "demo",
    ],
    badge: "Featured",
    variants: DEMO_VARIANTS,
    priceLabel: PRICE_LABEL,
  },
  {
    slug: "galaxy-z-fold",
    name: "Galaxy Z Fold",
    categoryId: "smartphones",
    shortDescription:
      "A foldable smartphone concept staged for the demo storefront gallery.",
    description:
      "The Galaxy Z Fold demo entry shows how a foldable smartphone can sit inside the dark editorial product grid. All pricing and technical details remain placeholders in this demonstration catalog.",
    mediaKey: "galaxy-z-fold",
    keywords: [
      "samsung",
      "galaxy",
      "z fold",
      "foldable",
      "smartphone",
      "phone",
      "mobile",
      "demo",
    ],
    variants: DEMO_VARIANTS,
    priceLabel: PRICE_LABEL,
  },
  {
    slug: "galaxy-z-flip",
    name: "Galaxy Z Flip",
    categoryId: "smartphones",
    shortDescription:
      "A compact foldable concept with a playful, pocket-ready profile.",
    description:
      "The Galaxy Z Flip demonstration card illustrates the compact foldable format within the Electronics Villa gallery. Product specifications, availability, and pricing are not stated in this demo.",
    mediaKey: "galaxy-z-flip",
    keywords: [
      "samsung",
      "galaxy",
      "z flip",
      "foldable",
      "flip",
      "smartphone",
      "phone",
      "mobile",
      "demo",
    ],
    priceLabel: PRICE_LABEL,
  },
  {
    slug: "neo-qled",
    name: "Neo QLED",
    categoryId: "tvs",
    shortDescription:
      "A large-format television concept framed for the home cinema showcase.",
    description:
      "The Neo QLED demo listing introduces a television candidate in the Electronics Villa editorial layout. No screen specifications, claims, or numeric pricing are provided in this demonstration catalog.",
    mediaKey: "neo-qled",
    keywords: [
      "samsung",
      "neo qled",
      "qled",
      "television",
      "tv",
      "home entertainment",
      "demo",
    ],
    badge: "Featured",
    variants: DEMO_VARIANTS,
    priceLabel: PRICE_LABEL,
  },
  {
    slug: "oled",
    name: "OLED",
    categoryId: "tvs",
    shortDescription:
      "A slim, gallery-like television concept for the demo entertainment range.",
    description:
      "The OLED demonstration entry showcases the television category in the storefront experience. Display specifications and pricing are intentionally left as placeholders in this demo.",
    mediaKey: "oled",
    keywords: [
      "samsung",
      "oled",
      "television",
      "tv",
      "home entertainment",
      "demo",
    ],
    priceLabel: PRICE_LABEL,
  },
  {
    slug: "galaxy-book-pro",
    name: "Galaxy Book Pro",
    categoryId: "laptops",
    shortDescription:
      "A portable laptop concept with a clean workspace silhouette.",
    description:
      "Review the Galaxy Book Pro as a demonstration laptop listing inside the Electronics Villa storefront. Hardware details, availability, and pricing are purposefully omitted from this demo.",
    mediaKey: "galaxy-book-pro",
    keywords: [
      "samsung",
      "galaxy",
      "book pro",
      "laptop",
      "notebook",
      "computer",
      "workspace",
      "demo",
    ],
    variants: DEMO_VARIANTS,
    priceLabel: PRICE_LABEL,
  },
  {
    slug: "galaxy-book-360",
    name: "Galaxy Book 360",
    categoryId: "laptops",
    shortDescription:
      "A convertible laptop concept designed to flex between work and play.",
    description:
      "The Galaxy Book 360 demo card explores a convertible laptop format in the catalog grid. Specifications, availability, and numeric price remain unstated in this demonstration listing.",
    mediaKey: "galaxy-book-360",
    keywords: [
      "samsung",
      "galaxy",
      "book 360",
      "convertible",
      "laptop",
      "notebook",
      "computer",
      "demo",
    ],
    priceLabel: PRICE_LABEL,
  },
  {
    slug: "bespoke-4-door-flex-refrigerator",
    name: "Bespoke 4-Door Flex Refrigerator",
    categoryId: "home-appliances",
    shortDescription:
      "A flexible four-door refrigerator concept for the modern kitchen.",
    description:
      "The Bespoke 4-Door Flex Refrigerator demo entry demonstrates how kitchen appliances appear inside the Electronics Villa editorial catalog. Capacity, specifications, and pricing are placeholders only.",
    mediaKey: "bespoke-4-door-flex-refrigerator",
    keywords: [
      "samsung",
      "bespoke",
      "refrigerator",
      "fridge",
      "kitchen",
      "home appliance",
      "appliances",
      "demo",
    ],
    variants: DEMO_VARIANTS,
    priceLabel: PRICE_LABEL,
  },
  {
    slug: "bespoke-french-door-refrigerator",
    name: "Bespoke French Door Refrigerator",
    categoryId: "home-appliances",
    shortDescription:
      "A French-door refrigerator concept with a composed, considered presence.",
    description:
      "The Bespoke French Door Refrigerator demonstration listing gives the kitchen category another visual anchor in the demo storefront. No capacity, specification, or price claims are made here.",
    mediaKey: "bespoke-french-door-refrigerator",
    keywords: [
      "samsung",
      "bespoke",
      "french door",
      "refrigerator",
      "fridge",
      "kitchen",
      "home appliance",
      "appliances",
      "demo",
    ],
    priceLabel: PRICE_LABEL,
  },
  {
    slug: "windfree-wall-mount-air-conditioner",
    name: "WindFree Wall-Mount Air Conditioner",
    categoryId: "home-appliances",
    shortDescription:
      "A wall-mounted air conditioner concept for calm, comfortable rooms.",
    description:
      "The WindFree Wall-Mount Air Conditioner demo card represents home climate care in the Electronics Villa catalog. Performance specifications and pricing are omitted from this demonstration listing.",
    mediaKey: "windfree-wall-mount-air-conditioner",
    keywords: [
      "samsung",
      "windfree",
      "air conditioner",
      "air conditioning",
      "climate",
      "cooling",
      "home appliance",
      "appliances",
      "demo",
    ],
    variants: DEMO_VARIANTS,
    priceLabel: PRICE_LABEL,
  },
  {
    slug: "galaxy-watch",
    name: "Galaxy Watch",
    categoryId: "wearables",
    shortDescription:
      "A wrist-worn companion concept for a connected everyday routine.",
    description:
      "The Galaxy Watch demo listing shows how wearables fit into the storefront's dark editorial system. Sensors, battery claims, specifications, and pricing are intentionally absent in this demo.",
    mediaKey: "galaxy-watch",
    keywords: [
      "samsung",
      "galaxy",
      "watch",
      "wearable",
      "smartwatch",
      "fitness",
      "demo",
    ],
    priceLabel: PRICE_LABEL,
  },
  {
    slug: "galaxy-watch-ultra",
    name: "Galaxy Watch Ultra",
    categoryId: "wearables",
    shortDescription:
      "A rugged wearable concept staged for the demo gallery's premium tier.",
    description:
      "The Galaxy Watch Ultra demonstration card brings a bolder wearable silhouette to the Electronics Villa showcase. All technical details, availability, and pricing remain placeholders in this demo.",
    mediaKey: "galaxy-watch-ultra",
    keywords: [
      "samsung",
      "galaxy",
      "watch ultra",
      "ultra",
      "wearable",
      "smartwatch",
      "outdoor",
      "demo",
    ],
    variants: DEMO_VARIANTS,
    priceLabel: PRICE_LABEL,
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((product) => product.slug === slug);
}

export function getProductBySlugOrThrow(slug: string): Product {
  const product = getProductBySlug(slug);
  if (!product) {
    throw new Error(`Unknown demo product: ${slug}`);
  }
  return product;
}

export function getProductsByCategory(
  categoryId: ProductCategoryId | "all",
): readonly Product[] {
  if (categoryId === "all") {
    return products;
  }
  return products.filter((product) => product.categoryId === categoryId);
}
