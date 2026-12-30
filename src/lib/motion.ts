"use client";

import { createElement, type ReactNode } from "react";
import {
  MotionConfig,
  motion,
  type HTMLMotionProps,
  type Variants,
} from "motion/react";

/** Shared editorial easing curve (ease-out expo-like). */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DURATION = {
  fast: 0.16,
  base: 0.45,
  hero: 0.75,
} as const;

export const STAGGER = {
  general: 0.06,
  grid: 0.035,
} as const;

export const revealUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.base, ease: EASE },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER.general,
      delayChildren: 0.04,
    },
  },
};

export const gridStaggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER.grid,
    },
  },
};

export const staggerItem: Variants = revealUp;

export const heroContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: STAGGER.general,
      delayChildren: 0.04,
    },
  },
};

export const heroWordmark: Variants = {
  hidden: {
    opacity: 0,
    y: "0.35em",
    clipPath: "inset(0 0 100% 0)",
  },
  visible: {
    opacity: 1,
    y: "0em",
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: DURATION.hero, ease: EASE },
  },
};

export const heroFadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: DURATION.hero, ease: EASE },
  },
};

export const heroTile: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: DURATION.hero, ease: EASE },
  },
};

const heroVariantMap = {
  wordmark: heroWordmark,
  fadeUp: heroFadeUp,
  tile: heroTile,
} as const;

export type HeroVariant = keyof typeof heroVariantMap;

export interface HeroMotionProps {
  children: ReactNode;
  className?: string;
}

/** Orchestrates the short hero entrance sequence via child variants. */
export function HeroMotion({ children, className }: HeroMotionProps) {
  const props = {
    className,
    "data-motion-hero": "",
    variants: heroContainer,
    initial: "hidden",
    animate: "visible",
  } as unknown as HTMLMotionProps<"div">;

  return createElement(motion.div, props, children);
}

export interface HeroItemProps {
  children: ReactNode;
  className?: string;
  variant?: HeroVariant;
}

export function HeroItem({
  children,
  className,
  variant = "fadeUp",
}: HeroItemProps) {
  const props = {
    className,
    "data-motion-hero": "",
    variants: heroVariantMap[variant],
  } as unknown as HTMLMotionProps<"div">;

  return createElement(motion.div, props, children);
}

export interface MotionProviderProps {
  children: ReactNode;
}

/** Wraps the interactive island with user-aware reduced-motion handling. */
export function MotionProvider({ children }: MotionProviderProps) {
  return createElement(MotionConfig, { reducedMotion: "user" }, children);
}

export interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  amount?: number;
}

/**
 * Small once-only viewport reveal. CSS reduced-motion and <noscript> overrides
 * force [data-motion-reveal] elements visible if animation cannot run.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  amount = 0.2,
}: RevealProps) {
  const props = {
    className,
    "data-motion-reveal": "",
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount },
    transition: { duration: DURATION.base, ease: EASE, delay },
  } as unknown as HTMLMotionProps<"div">;

  return createElement(motion.div, props, children);
}
