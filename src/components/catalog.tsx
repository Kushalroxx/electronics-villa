"use client";

import { useMemo, useRef, useState } from "react";
import { LayoutGroup, motion, type Variants } from "motion/react";

import { ProductCard } from "@/components/product-card";
import { ProductDetailDialog } from "@/components/product-detail-dialog";
import {
  type CatalogKey,
  type CatalogProduct,
  type Category,
  type CategoryId,
} from "@/data/catalog";
import {
  DURATION,
  EASE,
  MotionProvider,
  STAGGER,
} from "@/lib/motion";
import { cn } from "@/lib/utils";

type FilterId = CategoryId | "all";

export interface CatalogProps {
  products: CatalogProduct[];
  categories: readonly Category[];
}

const gridReveal: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: STAGGER.grid } },
};

const cardReveal: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASE },
  },
};

const quickGrid: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.025 } },
};

const quickCard: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: EASE },
  },
};

export function Catalog({ products, categories }: CatalogProps) {
  const [activeCategory, setActiveCategory] = useState<FilterId>("all");
  const [filterEpoch, setFilterEpoch] = useState(0);
  const [selectedSlug, setSelectedSlug] = useState<CatalogKey | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const finalFocusRef = useRef<HTMLElement | null>(null);

  const filterOptions = useMemo(
    () => [
      { id: "all" as const, label: "All" },
      ...categories.map((category) => ({
        id: category.id,
        label: category.label,
      })),
    ],
    [categories],
  );

  const visibleProducts = useMemo(
    () =>
      activeCategory === "all"
        ? products
        : products.filter(
            (product) => product.categoryId === activeCategory,
          ),
    [activeCategory, products],
  );

  const selectedProduct = useMemo(
    () =>
      selectedSlug
        ? products.find((product) => product.slug === selectedSlug) ?? null
        : null,
    [products, selectedSlug],
  );

  const isInitialGrid = filterEpoch === 0;

  function handleSelectFilter(id: FilterId) {
    if (id === activeCategory) {
      return;
    }

    setActiveCategory(id);
    setFilterEpoch((epoch) => epoch + 1);
  }

  function handleOpenProduct(
    product: CatalogProduct,
    trigger: HTMLButtonElement | null,
  ) {
    finalFocusRef.current = trigger;
    setSelectedSlug(product.slug);
    setDialogOpen(true);
  }

  function handleOpenChange(open: boolean) {
    setDialogOpen(open);
  }

  function handleOpenChangeComplete(open: boolean) {
    if (!open) {
      setSelectedSlug(null);
    }
  }

  return (
    <MotionProvider>
      <div className="mt-10">
        <div className="flex flex-col gap-5 border-y border-border/60 py-5 md:flex-row md:items-center md:justify-between">
          <LayoutGroup id="catalog-filters">
            <div
              role="group"
              aria-label="Filter products by category"
              className="flex flex-wrap gap-1.5"
            >
              {filterOptions.map((option) => {
                const isActive = activeCategory === option.id;

                return (
                  <button
                    key={option.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => handleSelectFilter(option.id)}
                    className={cn(
                      "relative isolate inline-flex items-center justify-center rounded-full px-3.5 py-2 font-mono text-[0.66rem] font-medium uppercase tracking-[0.16em] transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft motion-safe:active:scale-[0.97] motion-reduce:transition-none",
                      isActive ? "text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {isActive ? (
                      <motion.span
                        aria-hidden="true"
                        layoutId="active-category-indicator"
                        transition={{ duration: DURATION.fast, ease: EASE }}
                        className="absolute inset-0 -z-10 rounded-full border border-accent-soft/35 bg-secondary"
                      />
                    ) : null}
                    <span className="relative z-10">{option.label}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className="shrink-0 font-mono text-[0.68rem] uppercase tracking-[0.2em] text-muted-foreground"
          >
            Showing{" "}
            <span className="text-foreground">{visibleProducts.length}</span> of{" "}
            {products.length} products
          </p>
        </div>

        <motion.ul
          key={`${activeCategory}-${filterEpoch}`}
          className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-14"
          variants={isInitialGrid ? gridReveal : quickGrid}
          initial="hidden"
          {...(isInitialGrid
            ? {
                whileInView: "visible",
                viewport: { once: true, amount: "some" as const },
              }
            : { animate: "visible" })}
        >
          {visibleProducts.map((product) => (
            <motion.li
              key={product.slug}
              data-motion-reveal=""
              variants={isInitialGrid ? cardReveal : quickCard}
              className="min-w-0"
            >
              <ProductCard product={product} onOpen={handleOpenProduct} />
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <ProductDetailDialog
        product={selectedProduct}
        open={dialogOpen}
        onOpenChange={handleOpenChange}
        onOpenChangeComplete={handleOpenChangeComplete}
        finalFocusRef={finalFocusRef}
      />
    </MotionProvider>
  );
}
