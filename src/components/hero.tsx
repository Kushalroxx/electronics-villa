import Image from "next/image";
import { ArrowDown } from "lucide-react";

import { products, type CatalogKey } from "@/data/catalog";
import { HeroItem, HeroMotion } from "@/lib/motion";

function getHeroProduct(slug: CatalogKey) {
  const product = products.find((item) => item.slug === slug);

  if (!product) {
    throw new Error(`Missing hero product: ${slug}`);
  }

  return product;
}

const primaryProduct = getHeroProduct("mobile_phones");
const laptopProduct = getHeroProduct("laptops");
const watchProduct = getHeroProduct("ultra_smartwatch");

export function Hero() {
  return (
    <section
      id="home"
      className="hero-atmosphere relative isolate overflow-hidden border-b border-border/60"
    >
      <div className="relative mx-auto grid w-full max-w-[1320px] items-center gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-8 lg:px-12 lg:pb-24 lg:pt-20">
        <HeroMotion className="relative z-10 flex flex-col items-start">
          <HeroItem variant="fadeUp" className="flex items-center gap-3">
            <span aria-hidden="true" className="h-px w-8 bg-border" />
            <span
              aria-hidden="true"
              className="size-1 rounded-full bg-accent-soft"
            />
            <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.32em] text-muted-foreground">
              Electronics Villa
            </p>
          </HeroItem>

          <HeroItem variant="wordmark" className="mt-6 w-full sm:mt-8">
            <h1 className="select-none text-[clamp(3.25rem,10vw,8.25rem)] font-bold uppercase leading-[0.84] tracking-[-0.05em] text-foreground">
              SAMSUNG
            </h1>
          </HeroItem>

          <HeroItem variant="fadeUp" className="mt-6 max-w-md">
            <p className="text-balance text-2xl font-medium tracking-[-0.02em] text-foreground sm:text-3xl lg:text-4xl">
              Powering Your Digital Life
            </p>
          </HeroItem>

          <HeroItem
            variant="fadeUp"
            className="mt-8 flex flex-wrap items-center gap-5"
          >
            <a
              href="#products"
              className="group inline-flex items-center gap-3 rounded-full border border-foreground/70 px-6 py-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-foreground transition-colors duration-200 hover:border-foreground hover:bg-foreground hover:text-background focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft motion-safe:transition-transform motion-safe:active:scale-[0.98] motion-reduce:transition-none"
            >
              Explore Products
              <ArrowDown
                aria-hidden="true"
                className="size-3.5 transition-transform duration-200 group-hover:translate-y-0.5 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0"
              />
            </a>
          </HeroItem>

          <HeroItem variant="fadeUp" className="mt-10">
            <p className="font-mono text-[0.68rem] uppercase tracking-[0.24em] text-muted-foreground">
              19 products / 7 categories / Demo showcase
            </p>
          </HeroItem>
        </HeroMotion>

        <div className="relative flex items-center justify-center">
          <HeroMotion className="relative mx-auto aspect-square w-full max-w-[300px] sm:max-w-[440px] lg:max-w-[560px]">
            <HeroItem
              variant="tile"
              className="absolute left-1/2 top-0 z-20 w-[78%] -translate-x-1/2 sm:left-auto sm:right-[4%] sm:w-[70%] sm:translate-x-0"
            >
              <div className="relative aspect-square overflow-hidden rounded-sm border border-border/70 bg-card shadow-2xl shadow-black/50">
                <Image
                  src={primaryProduct.image}
                  alt={primaryProduct.alt}
                  fill
                  preload
                  sizes="(min-width: 1024px) 392px, (min-width: 640px) 308px, 234px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5"
                />
              </div>
            </HeroItem>

            <HeroItem
              variant="tile"
              className="absolute bottom-[2%] left-0 z-10 hidden w-[44%] sm:block"
            >
              <div className="relative aspect-square overflow-hidden rounded-sm border border-border/70 bg-card shadow-xl shadow-black/40">
                <Image
                  src={laptopProduct.image}
                  alt={laptopProduct.alt}
                  fill
                  sizes="(min-width: 1024px) 246px, 194px"
                  className="object-cover"
                />
              </div>
            </HeroItem>

            <HeroItem
              variant="tile"
              className="absolute bottom-0 right-0 z-30 hidden w-[34%] lg:block"
            >
              <div className="relative aspect-square overflow-hidden rounded-sm border border-accent-soft/25 bg-card shadow-xl shadow-black/40">
                <Image
                  src={watchProduct.image}
                  alt={watchProduct.alt}
                  fill
                  sizes="190px"
                  className="object-cover"
                />
              </div>
            </HeroItem>
          </HeroMotion>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-1/2 hidden h-20 w-px -translate-x-1/2 bg-border sm:block"
          >
            <span className="absolute bottom-0 left-1/2 size-1.5 -translate-x-1/2 translate-y-1/2 rounded-full bg-accent-soft" />
          </div>
        </div>
      </div>
    </section>
  );
}
