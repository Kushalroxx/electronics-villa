import type { Variants } from "motion/react";

/** Shared editorial easing curve (ease-out expo-like). */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const DURATION = {
  fast: 0.16,
  base: 0.45,
  slow: 0.75,
  hero: 0.8,
} as const;

export const STAGGER = {
  general: 0.06,
  grid: 0.035,
  hero: 0.07,
} as const;

/** Reserved only for the hero identity card entrance. */
export const IDENTITY_SPRING = {
  type: "spring",
  stiffness: 220,
  damping: 18,
  mass: 0.9,
} as const;

export const revealUp: Variants = {
  hidden: { opacity: 0, y: 22 },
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

export const staggerItem: Variants = revealUp;

export const quickGridContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.025,
    },
  },
};

export const quickGridItem: Variants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.2, ease: EASE },
  },
};

/*
 * Hero entrance: fixed order, settling within ~2.3s.
 * bg 0–0.55s → wordmark 0.35–1.0s → lighting 0.85–1.45s →
 * identity spring from 1.2s → name 1.35s → tagline 1.5s →
 * CTA 1.65s → media tiles 1.5/1.65/1.8s.
 */
export const heroContainer: Variants = {
  hidden: {},
  visible: {},
};

export const heroBackground: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.55, ease: EASE, delay: 0 },
  },
};

export const heroWordmark: Variants = {
  hidden: {
    opacity: 0,
    y: "0.08em",
    clipPath: "inset(0 0 100% 0)",
  },
  visible: {
    opacity: 1,
    y: "0em",
    clipPath: "inset(0 0 0% 0)",
    transition: { duration: 0.65, ease: EASE, delay: 0.35 },
  },
};

export const heroLighting: Variants = {
  hidden: { opacity: 0, x: -24, scaleX: 0.8 },
  visible: {
    opacity: 1,
    x: 0,
    scaleX: 1,
    transition: { duration: 0.6, ease: EASE, delay: 0.85 },
  },
};

export const heroIdentity: Variants = {
  hidden: { opacity: 0, scale: 0.82, rotate: -8 },
  visible: {
    opacity: 1,
    scale: 1,
    rotate: 0,
    transition: { ...IDENTITY_SPRING, delay: 1.2 },
  },
};

export const heroFadeUp: Variants = {
  hidden: { opacity: 0, y: 18 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.42, ease: EASE, delay },
  }),
};

export const heroTile: Variants = {
  hidden: { opacity: 0, y: 26, scale: 0.97 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.45, ease: EASE, delay },
  }),
};
