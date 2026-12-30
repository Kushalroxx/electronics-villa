"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { STAGGER, staggerItem } from "@/lib/motion";

export interface StaggerContainerProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delayChildren?: number;
  amount?: number;
}

/** Once-only staggered viewport reveal container. */
export function StaggerContainer({
  children,
  className,
  stagger = STAGGER.general,
  delayChildren = 0.04,
  amount = 0.2,
}: StaggerContainerProps) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: {},
        visible: {
          transition: { staggerChildren: stagger, delayChildren },
        },
      }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
    >
      {children}
    </motion.div>
  );
}

export interface StaggerItemProps {
  children: ReactNode;
  className?: string;
}

/** Child item used inside StaggerContainer. */
export function StaggerItem({ children, className }: StaggerItemProps) {
  return (
    <motion.div
      data-motion-reveal=""
      className={className}
      variants={staggerItem}
    >
      {children}
    </motion.div>
  );
}
