"use client";

import { LayoutGroup, motion } from "motion/react";

import { useStorefront } from "@/components/storefront/StorefrontContext";
import { categoryFilters } from "@/data/categories";
import { DURATION, EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";

export function CatalogFilter() {
  const { activeCategory, setCategory } = useStorefront();

  return (
    <LayoutGroup id="catalog-filters">
      <div
        role="group"
        aria-label="Filter products by category"
        className="flex flex-wrap gap-1.5"
      >
        {categoryFilters.map((filter) => {
          const isActive = activeCategory === filter.id;

          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={isActive}
              onClick={() => {
                if (!isActive) setCategory(filter.id);
              }}
              className={cn(
                "relative isolate inline-flex min-h-9 items-center justify-center rounded-pill px-3.5 py-2 font-mono text-[0.64rem] font-medium uppercase tracking-[0.16em] transition-colors duration-150 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft motion-reduce:transition-none",
                isActive ? "text-foreground" : "text-muted",
              )}
            >
              {isActive ? (
                <motion.span
                  aria-hidden="true"
                  layoutId="active-category-indicator"
                  transition={{ duration: DURATION.fast, ease: EASE }}
                  className="absolute inset-0 -z-10 rounded-pill border border-accent-soft/35 bg-elevated"
                />
              ) : null}
              <span className="relative z-10">{filter.label}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
