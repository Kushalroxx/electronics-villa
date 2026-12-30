"use client";

import Image from "next/image";
import type { RefObject } from "react";
import { X } from "lucide-react";

import {
  Dialog,
  DialogBackdrop,
  DialogClose,
  DialogDescription,
  DialogPopup,
  DialogPortal,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatPrice, type CatalogProduct } from "@/data/catalog";

export interface ProductDetailDialogProps {
  product: CatalogProduct | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenChangeComplete?: (open: boolean) => void;
  finalFocusRef: RefObject<HTMLElement | null>;
}

export function ProductDetailDialog({
  product,
  open,
  onOpenChange,
  onOpenChangeComplete,
  finalFocusRef,
}: ProductDetailDialogProps) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      onOpenChangeComplete={onOpenChangeComplete}
    >
      <DialogPortal>
        <DialogBackdrop />
        <DialogPopup
          finalFocus={finalFocusRef}
          className="overflow-hidden p-0"
        >
          {product ? (
            <>
              <DialogClose
                aria-label={`Close ${product.name} details`}
                className="absolute right-3 top-3 z-20 bg-background/85 backdrop-blur-sm"
              >
                <X aria-hidden="true" className="size-4" />
              </DialogClose>

              <div className="grid max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain md:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
                <div className="border-b border-border/70 bg-background md:border-b-0 md:border-r">
                  <div className="relative aspect-square w-full">
                    <Image
                      src={product.image}
                      alt={product.alt}
                      fill
                      sizes="(min-width: 768px) 50vw, 90vw"
                      className="object-cover"
                    />
                  </div>
                </div>

                <div className="flex flex-col p-6 sm:p-8">
                  <p className="font-mono text-[0.64rem] font-medium uppercase tracking-[0.24em] text-accent-soft">
                    Demo product
                  </p>

                  <DialogTitle className="mt-5 text-2xl font-semibold leading-tight tracking-[-0.02em] sm:text-3xl">
                    {product.name}
                  </DialogTitle>

                  <div className="mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-2 font-mono">
                    <p className="text-xl text-foreground">
                      {formatPrice(product.price, product.currency)}
                    </p>
                    {product.mrp !== undefined ? (
                      <p className="text-xs text-muted-foreground">
                        <span className="uppercase tracking-[0.14em]">
                          MRP
                        </span>{" "}
                        <span>
                          {formatPrice(product.mrp, product.currency)}
                        </span>
                      </p>
                    ) : null}
                  </div>

                  <DialogDescription className="mt-5 text-sm leading-relaxed text-muted-foreground">
                    {product.description}
                  </DialogDescription>

                  <div className="mt-8 border-t border-border/70 pt-4">
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      Demo listing: product data and imagery are shown for
                      demonstration only and are not a live store offer.
                    </p>
                  </div>
                </div>
              </div>
            </>
          ) : null}
        </DialogPopup>
      </DialogPortal>
    </Dialog>
  );
}
