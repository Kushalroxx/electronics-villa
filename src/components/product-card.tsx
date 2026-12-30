"use client";

import Image from "next/image";
import { useRef } from "react";
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

import { formatPrice, type CatalogProduct } from "@/data/catalog";

export interface ProductCardProps {
  product: CatalogProduct;
  onOpen: (
    product: CatalogProduct,
    trigger: HTMLButtonElement | null,
  ) => void;
}

export function ProductCard({ product, onOpen }: ProductCardProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  return (
    <motion.button
      ref={buttonRef}
      type="button"
      whileTap={{ scale: 0.99 }}
      onClick={() => onOpen(product, buttonRef.current)}
      aria-label={`View details for ${product.name}`}
      className="group block w-full rounded-sm text-left outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft"
    >
      <span className="relative block aspect-square overflow-hidden rounded-sm border border-transparent bg-card transition-colors duration-300 group-hover:border-border group-focus-visible:border-border">
        <Image
          src={product.image}
          alt={product.alt}
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 90vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
        />
        <span className="absolute left-3 top-3 rounded-full border border-border/80 bg-background/75 px-2 py-0.5 font-mono text-[0.58rem] font-medium uppercase tracking-[0.18em] text-muted-foreground backdrop-blur-sm">
          Demo
        </span>
      </span>

      <span className="mt-4 block">
        <span className="block text-base font-medium leading-snug text-foreground transition-colors duration-200 group-hover:text-accent-soft motion-reduce:transition-none">
          {product.name}
        </span>

        <span className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1 font-mono text-sm text-foreground">
          <span>{formatPrice(product.price, product.currency)}</span>
          {product.mrp !== undefined ? (
            <span className="text-xs text-muted-foreground">
              <span className="uppercase tracking-[0.14em]">MRP</span>{" "}
              <span>{formatPrice(product.mrp, product.currency)}</span>
            </span>
          ) : null}
        </span>

        <span className="mt-2 line-clamp-2 block text-sm leading-relaxed text-muted-foreground">
          {product.description}
        </span>

        <span className="mt-4 inline-flex items-center gap-1.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.18em] text-accent-soft">
          View details
          <ArrowUpRight
            aria-hidden="true"
            className="size-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
          />
        </span>
      </span>
    </motion.button>
  );
}
