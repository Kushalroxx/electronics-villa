"use client";

import { useEffect, useRef } from "react";

function isFinePointer(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(hover: hover) and (pointer: fine)").matches
  );
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Tracks pointer position over the referenced element into CSS custom
 * properties (--spot-x / --spot-y) for the spotlight overlay. rAF-throttled,
 * passive, and disabled for coarse pointers or reduced motion.
 */
export function useSpotlight<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;
    let nextX = 0;
    let nextY = 0;

    const apply = () => {
      frame = 0;
      element.style.setProperty("--spot-x", `${nextX}px`);
      element.style.setProperty("--spot-y", `${nextY}px`);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (!isFinePointer() || prefersReducedMotion()) return;
      const rect = element.getBoundingClientRect();
      nextX = event.clientX - rect.left;
      nextY = event.clientY - rect.top;
      if (!frame) {
        frame = window.requestAnimationFrame(apply);
      }
    };

    element.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      element.removeEventListener("pointermove", onPointerMove);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}

/**
 * Bounded pointer depth for the hero: writes normalized -1..1 values to
 * CSS custom properties (--pointer-x / --pointer-y) on the hero element.
 * Enabled only for fine pointers with motion allowed; rAF-throttled.
 */
export function usePointerDepth<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    let frame = 0;
    let nextX = 0;
    let nextY = 0;

    const apply = () => {
      frame = 0;
      element.style.setProperty("--pointer-x", nextX.toFixed(3));
      element.style.setProperty("--pointer-y", nextY.toFixed(3));
    };

    const schedule = (x: number, y: number) => {
      nextX = x;
      nextY = y;
      if (!frame) {
        frame = window.requestAnimationFrame(apply);
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      if (!isFinePointer() || prefersReducedMotion()) return;
      const rect = element.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      schedule(Math.max(-1, Math.min(1, x)), Math.max(-1, Math.min(1, y)));
    };

    const onPointerLeave = () => {
      schedule(0, 0);
    };

    element.addEventListener("pointermove", onPointerMove, { passive: true });
    element.addEventListener("pointerleave", onPointerLeave, {
      passive: true,
    });

    return () => {
      element.removeEventListener("pointermove", onPointerMove);
      element.removeEventListener("pointerleave", onPointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return ref;
}
