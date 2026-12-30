# Implementation Notes

## 1.1 Framework and library constraints

- **Next.js 16.5.3 App Router, React 19.3.1, `cacheComponents: true`, `partialPrefetching: true`, `reactCompiler: true`**
  - Default layout/page modules are Server Components. Only modules that need state, effects, event handlers, or browser APIs get `"use client"`.
  - A single static route with `cacheComponents` must avoid runtime data (`cookies()`, `headers()`, `searchParams`, uncached `fetch`). Reading the current time synchronously (`new Date()`, `Date.now()`) during render is treated as a blocking-prerender value. The footer year is therefore produced in a `"use cache"` async helper so it is captured into the static shell without adding a dynamic boundary.
  - Route segment configs (`dynamic`, `revalidate`, `runtime`, `experimental_ppr`) are not needed/removed under `cacheComponents`; the page stays statically prerenderable as `○ (Static)`.
  - `partialPrefetching` is set explicitly alongside `cacheComponents` as required by the Next 16 docs.
- **`next/image`**
  - Local images from `public/` need no `remotePatterns`/`localPatterns` config. `fill` requires a positioned parent container plus a `sizes` hint; `preload` is the current prop for above-the-fold images (`priority` is deprecated, though still supported). Only the primary hero render is eager/preloaded; catalog imagery stays lazy with fixed `aspect-square` containers to avoid layout shift.
  - The 19 `public/<key>/screen.jpeg` assets are 1024×1024 renders (some stored as PNG data with `.jpeg` extension); no `next.config.ts` image changes are required.
- **Metadata / viewport**
  - `metadata` and `viewport` static exports remain supported in Server Components (layout). `themeColor` belongs in `viewport` (reading it from `metadata` is deprecated), and `lang="en"` plus the staged `title: "Electronics Villa"` metadata are preserved.
- **`@base-ui/react` 1.10.0 Dialog**
  - Primitives are `Dialog.Root`, `Portal`, `Backdrop`, `Popup`, `Title`, `Description`, `Close`.
  - Focus return is controlled by `finalFocus` on `Dialog.Popup` (`boolean | RefObject<HTMLElement | null> | (closeType) => ...`); a ref to the exact opening card button is supported. `initialFocus` is on `Popup` as well.
  - Transition styling keys off `data-starting-style`, `data-ending-style`, `data-open`, and `data-closed` attributes on `Popup`/`Backdrop` (Tailwind v4 `data-starting-style:` / `data-ending-style:` variants). Modal behavior (`modal` defaults to `true`) provides focus trap, scroll lock, inert background, Escape, and outside-press dismissal; a `Dialog.Close` control must live inside the popup.
  - No new packages are needed; existing `cn` re-export and shadcn `base-nova` conventions are reused.
- **`next.config.ts`**
  - No changes required: static single-page rendering, local images, and the installed Tailwind/AI feedback flags already work with the existing config.
