import Image from "next/image";

import { mediaUrl, type MediaSlot } from "@/data/media";
import {
  MediaPlaceholder,
  type MediaPlaceholderVariant,
} from "@/components/media/MediaPlaceholder";
import { cn } from "@/lib/utils";

export type MediaFrameAspect = "product" | "promo" | "square";

const ASPECT_CLASS: Record<MediaFrameAspect, string> = {
  product: "aspect-[4/3]",
  promo: "aspect-[16/10]",
  square: "aspect-square",
};

const DEFAULT_SIZES =
  "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

export interface MediaFrameProps {
  slot: MediaSlot;
  aspect?: MediaFrameAspect;
  sizes?: string;
  preload?: boolean;
  compact?: boolean;
  placeholderVariant?: MediaPlaceholderVariant;
  className?: string;
  imageClassName?: string;
  placeholderClassName?: string;
}

/**
 * Locked aspect-ratio media frame. Renders a configured base-pathed next/image
 * when the slot has a src, otherwise the labeled placeholder. The outer box
 * keeps the same dimensions in both branches so swapping media never shifts
 * layout.
 */
export function MediaFrame({
  slot,
  aspect = "product",
  sizes = DEFAULT_SIZES,
  preload = false,
  compact = false,
  placeholderVariant = "default",
  className,
  imageClassName,
  placeholderClassName,
}: MediaFrameProps) {
  const resolvedSrc = mediaUrl(slot);

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-card border border-line/70 bg-surface",
        ASPECT_CLASS[aspect],
        className,
      )}
    >
      {resolvedSrc ? (
        <Image
          src={resolvedSrc}
          alt={slot.alt}
          fill
          unoptimized
          sizes={sizes}
          preload={preload || undefined}
          loading={preload ? undefined : "lazy"}
          className={cn("object-cover", imageClassName)}
        />
      ) : (
        <MediaPlaceholder
          slot={slot}
          compact={compact}
          variant={placeholderVariant}
          className={placeholderClassName}
        />
      )}
    </div>
  );
}
