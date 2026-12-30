import { cacheLife } from "next/cache";

import { Catalog } from "@/components/catalog";
import { Hero } from "@/components/hero";
import { categories, products } from "@/data/catalog";
import { Reveal } from "@/lib/motion";

async function getCurrentYear() {
  "use cache";
  cacheLife("weeks");
  return new Date().getFullYear();
}

export default async function Home() {
  const currentYear = await getCurrentYear();

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.3em] text-foreground transition-colors duration-200 hover:text-accent-soft focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft motion-reduce:transition-none"
          >
            Electronics Villa
          </a>
          <nav aria-label="Primary">
            <a
              href="#products"
              className="group inline-flex items-center gap-2 font-mono text-[0.68rem] font-medium uppercase tracking-[0.24em] text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft motion-reduce:transition-none"
            >
              Products
              <span
                aria-hidden="true"
                className="text-[0.6rem] text-accent-soft"
              >
                {String(products.length).padStart(2, "0")}
              </span>
            </a>
          </nav>
        </div>
      </header>

      <main id="main-content" className="flex-1">
        <Hero />

        <section
          id="products"
          aria-labelledby="products-heading"
          className="scroll-mt-28 border-b border-border/60 py-20 sm:py-24 lg:py-32"
        >
          <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
            <Reveal className="max-w-2xl">
              <p className="flex items-center gap-3 font-mono text-[0.68rem] font-medium uppercase tracking-[0.32em] text-accent-soft">
                <span aria-hidden="true" className="h-px w-6 bg-border" />
                01 / Catalog
              </p>
              <h2
                id="products-heading"
                className="mt-4 text-balance text-4xl font-semibold tracking-[-0.03em] text-foreground sm:text-5xl lg:text-6xl"
              >
                Explore Samsung Products
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                A curated snapshot of the Electronics Villa catalog. Filter by
                category to browse the range, then open any product for a closer
                look.
              </p>
            </Reveal>

            <Catalog products={products} categories={categories} />
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60 bg-background">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 py-12 sm:px-8 lg:flex-row lg:items-start lg:justify-between lg:px-12 lg:py-16">
          <div className="max-w-sm">
            <p className="font-mono text-[0.68rem] font-medium uppercase tracking-[0.3em] text-foreground">
              Electronics Villa
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Powering Your Digital Life
            </p>
          </div>

          <div className="flex flex-col gap-2 text-sm lg:items-end">
            <a
              href="#products"
              className="w-fit font-mono text-[0.68rem] font-medium uppercase tracking-[0.24em] text-muted-foreground transition-colors duration-200 hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent-soft motion-reduce:transition-none"
            >
              Products
            </a>
            <p className="font-mono text-xs tracking-[0.12em] text-muted-foreground">
              © {currentYear} Electronics Villa
            </p>
          </div>

          <div className="max-w-md border-l border-border/70 pl-4 text-xs leading-relaxed text-muted-foreground">
            <p>
              <span className="font-medium uppercase tracking-[0.14em] text-foreground">
                Demo notice
              </span>{" "}
              — Product data and imagery are shown for demonstration purposes
              only. This is not a live store.
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
