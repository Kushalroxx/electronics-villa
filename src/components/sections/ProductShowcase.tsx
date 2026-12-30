"use client";

import { useState } from "react";

import { Reveal } from "@/components/animations/Reveal";
import { CatalogFilter } from "@/components/catalog/CatalogFilter";
import {
  ProductGrid,
  type ProductGridMode,
} from "@/components/catalog/ProductGrid";
import { useStorefront } from "@/components/storefront/StorefrontContext";
import { getProductsByCategory, products } from "@/data/products";

export function ProductShowcase() {
  const { activeCategory } = useStorefront();
  const [trackedCategory, setTrackedCategory] = useState(activeCategory);
  const [gridMode, setGridMode] = useState<ProductGridMode>("initial");

  // Switching filters switches from the one-time viewport reveal to an
  // immediate keyed quick transition without waiting for another render.
  if (trackedCategory !== activeCategory) {
    setTrackedCategory(activeCategory);
    setGridMode("quick");
  }

  const visibleProducts = getProductsByCategory(activeCategory);

  return (
    <section
      id="products"
      aria-labelledby="products-heading"
      className="section-anchor section-space border-b border-line/60 bg-background"
    >
      <div className="shell">
        <Reveal className="max-w-3xl">
          <p className="eyebrow">
            <span aria-hidden="true" className="h-px w-6 bg-line" />
            02 / Catalog
          </p>
          <h2
            id="products-heading"
            className="mt-5 text-balance text-section font-semibold text-foreground"
          >
            Explore Samsung Products
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Discover technology designed around your life.
          </p>
        </Reveal>

        <div className="mt-9 flex flex-col gap-5 border-y border-line/60 py-5 md:flex-row md:items-center md:justify-between">
          <CatalogFilter />

          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="shrink-0 font-mono text-[0.64rem] uppercase tracking-[0.2em] text-muted"
          >
            Showing{" "}
            <span className="text-foreground">{visibleProducts.length}</span> of{" "}
            {products.length} products
          </p>
        </div>

        <div className="mt-9">
          <ProductGrid
            key={activeCategory}
            products={visibleProducts}
            mode={gridMode}
          />
        </div>
      </div>
    </section>
  );
}
