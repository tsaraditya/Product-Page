# Apex Live — Performance-Optimized SaaS Landing Page

A single-page marketing site for a fictional analytics SaaS ("Apex Live"), built
as a technical demonstration of Core Web Vitals and Lighthouse-driven
engineering: React 19 + TypeScript + Vite, no UI framework, no webfonts.

## Stack

- React 19 + TypeScript
- Vite 8 (build tool, dev server)
- Plain CSS (no Tailwind/CSS-in-JS runtime cost)
- `oxlint` for linting (`npm run lint`)

## Getting started

```bash
npm install
npm run dev       # local dev server
npm run build     # type-check (tsc -b) + production build to dist/
npm run preview   # serve the production build locally
```

## Performance decisions and why

**No webfonts.** The entire page uses the OS system font stack
(`system-ui, -apple-system, "Segoe UI", Roboto, ...`). This removes a
render-blocking/FOIT-or-FOUT font request from the critical path entirely —
there's nothing to preload or swap in, so text (including the hero H1, which
is the LCP candidate) paints on the first frame the browser can paint.

**Hero art is inline SVG, not an `<img>`.** `HeroArt.tsx` renders the
dashboard illustration as SVG markup in the component tree rather than
fetching a raster file. It costs zero network requests and its `viewBox`
reserves its aspect ratio immediately, so it can't shift layout.

**Real image optimization where it matters.** The product screenshot
(`ProductShowcase`) and the three testimonial avatars are genuine raster
photos-style images, generated at multiple sizes and shipped as `<picture>`
elements with AVIF → WebP → PNG fallback sources, `srcSet`/`sizes` for
responsive delivery, `loading="lazy"`, `decoding="async"`, and explicit
`width`/`height` matching the source aspect ratio. They sit below the fold,
so they never compete with the hero for bandwidth, and their reserved layout
box means loading them in causes zero CLS. Source PNGs and the generation
script live in `src/assets/images-src/` and `scripts/gen_images.py` if you
want to regenerate or swap in real photography.

**`content-visibility: auto` on below-the-fold sections.** Features,
the product showcase, stats, testimonials, pricing, FAQ, the CTA banner and
the footer all skip layout/style/paint work while off-screen, reducing the
main-thread cost of the initial render.

**`assetsInlineLimit: 0` in `vite.config.ts`.** By default Vite inlines
small assets as base64 directly into the JS bundle. Several of the AVIF
variants here are under the 4KB default threshold, which would have pulled
their bytes into the main bundle regardless of scroll position — defeating
`loading="lazy"`. Disabling inlining keeps every image a real, independently
lazy-loadable file (confirmed by inspecting `dist/assets/` after build:
turning this off dropped the gzip JS payload from ~93KB to ~66KB).

**FAQ uses native `<details>`/`<summary>`.** No JS state, no accordion
library — the browser handles the open/close interaction and it's
accessible by default.

**Accessibility.** Every section follows a single-H1-then-H2-then-H3
hierarchy, all `<img>`s have real or empty `alt` as appropriate, the CTA form
input has an associated (visually hidden) `<label>`, focus states are
visible (`:focus-visible`), and text color tokens were checked against their
backgrounds with the WCAG contrast formula — `--text-faint` was adjusted
from an initial value that scored 4.44:1 on card backgrounds (just under the
4.5:1 AA threshold for body text) up to 5.2–5.9:1.

## Honest tradeoff: this is a client-rendered SPA

This project uses plain Vite (client-side rendering), not Next.js or another
SSR/SSG framework — that was a deliberate choice to keep the stack simple.
The tradeoff: on a CSR React app, the hero text can only paint after the
browser downloads, parses, and executes the JS bundle and React commits its
first render. There's no server-rendered HTML for the browser to paint
immediately.

In practice the bundle here is lean (~210KB raw / ~66KB gzip, and the large
majority of that is the React + ReactDOM runtime itself, not app code), so
this should still comfortably clear Lighthouse's "good" LCP threshold
(<2.5s) on typical conditions, and likely score very close to 100 on mobile
throttled runs. But it is genuinely a few hundred milliseconds slower to
first paint than an equivalent statically prerendered page would be — a
real, measurable cost of choosing CSR over SSR/SSG. If you want to close
that gap further, the natural next step is prerendering the static HTML
shell at build time (via Vite's SSR API or migrating to Next.js/Astro) and
hydrating on the client, which is not implemented here.

## Verifying the Lighthouse score

I could not run Lighthouse myself in this sandbox — headless Chrome
downloads are blocked by the environment's network allowlist, so there was
no way to get an actual score from this session. To check:

```bash
npm run build && npm run preview
```

Then open the printed `localhost` URL in Chrome, open DevTools → Lighthouse,
and run a report (use the "Mobile" + "Simulated throttling" preset to match
what Google's own scoring uses).
