"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { OBSERVED_SECTION_IDS } from "@/data/site";

export type ActiveSectionId = (typeof OBSERVED_SECTION_IDS)[number];

/**
 * Observes the five primary sections through a narrow band around the
 * upper-middle of the viewport. `promotions` is intentionally excluded so no
 * nav item is active while only that section occupies the reading band.
 */
export function useActiveSection() {
  const [activeId, setActiveId] = useState<ActiveSectionId | null>("home");
  const visibleRef = useRef<Set<ActiveSectionId>>(new Set());

  useEffect(() => {
    const visible = new Set<ActiveSectionId>();
    visibleRef.current = visible;

    if (typeof IntersectionObserver === "undefined") {
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id as ActiveSectionId;
          if (entry.isIntersecting) {
            visible.add(id);
          } else {
            visible.delete(id);
          }
        }
        const next =
          OBSERVED_SECTION_IDS.find((id) => visible.has(id)) ?? null;
        setActiveId(next);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    for (const id of OBSERVED_SECTION_IDS) {
      const element = document.getElementById(id);
      if (element) {
        observer.observe(element);
      }
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const setActiveManually = useCallback((id: ActiveSectionId) => {
    visibleRef.current = new Set<ActiveSectionId>([id]);
    setActiveId(id);
  }, []);

  return [activeId, setActiveManually] as const;
}
