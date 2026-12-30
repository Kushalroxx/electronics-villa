import { ArrowRight, ArrowUpRight } from "lucide-react";

import { Reveal } from "@/components/animations/Reveal";
import { siteConfig } from "@/data/site";

const ABOUT_PILLARS = [
  {
    label: "Category-first",
    detail:
      "Six clear entry points make it simple to move from a category card to the matching product slice.",
  },
  {
    label: "Spotlight over noise",
    detail:
      "Product listings focus on visual presence and plain-language context instead of invented spec sheets.",
  },
  {
    label: "Direct conversation",
    detail:
      "Every demo product can be attached to an enquiry reference and turned into a pre-filled email draft.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="section-anchor section-space border-b border-line/60 bg-background"
    >
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">
              <span aria-hidden="true" className="h-px w-6 bg-line" />
              04 / About
            </p>
            <h2
              id="about-heading"
              className="mt-5 max-w-xl text-balance text-section font-semibold text-foreground"
            >
              A considered way to explore{" "}
              <span className="text-accent-soft">{siteConfig.brandName}</span>
              &apos;s electronics.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-muted sm:text-lg">
              {siteConfig.brandName} is presented as a Samsung-focused
              electronics retailer concept — a demo storefront created to show
              how products, categories, and enquiries can feel like one
              continuous editorial experience.
            </p>
          </Reveal>

          <Reveal
            className="lg:col-span-6 lg:col-start-7 lg:pt-2"
            delay={0.08}
          >
            <p className="text-lg leading-relaxed text-foreground/90">
              The idea is simple: technology should feel approachable before
              it feels technical. This demonstration pairs a dark gallery
              atmosphere with straightforward navigation, honest demo labels,
              and a short path from browsing to asking a question.
            </p>

            <ul className="mt-7 divide-y divide-line/70 border-y border-line/70">
              {ABOUT_PILLARS.map((pillar) => (
                <li
                  key={pillar.label}
                  className="grid gap-1.5 py-4 sm:grid-cols-[9.5rem_1fr] sm:gap-4"
                >
                  <span className="font-mono text-[0.62rem] font-medium uppercase tracking-[0.2em] text-accent-soft">
                    {pillar.label}
                  </span>
                  <span className="text-sm leading-relaxed text-muted">
                    {pillar.detail}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#products"
                className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-pill border border-foreground/70 px-5 py-2.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.18em] text-foreground transition-[background-color,color,border-color] duration-200 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft motion-safe:active:scale-[0.98] motion-reduce:transition-none"
              >
                Browse Products
                <ArrowRight
                  aria-hidden="true"
                  className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0"
                />
              </a>
              <a
                href="#contact"
                className="group inline-flex min-h-11 items-center justify-center gap-2 rounded-pill border border-line px-5 py-2.5 font-mono text-[0.66rem] font-medium uppercase tracking-[0.18em] text-foreground transition-[background-color,border-color] duration-200 hover:border-accent-soft/50 hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent-soft motion-safe:active:scale-[0.98] motion-reduce:transition-none"
              >
                Contact the Store
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 text-accent-soft transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-x-0 motion-reduce:group-hover:translate-y-0"
                />
              </a>
            </div>

            <p className="mt-5 text-xs leading-relaxed text-muted">
              Demonstration copy only. No years in business, awards, store
              counts, or customer figures are claimed.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
