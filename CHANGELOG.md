# Changelog

## 2026-07-27
- Added a GitHub Actions CI workflow (`.github/workflows/ci.yml`) that runs on every push/PR to `main`: `npm ci`, `tsc -b --noEmit`, `npm run lint` (oxlint), then `npm run build`. The project had zero CI before this — no automated check that a change actually type-checks, lints clean, or builds. This is a standard signal reviewers look for on a frontend candidate's repo (green checks on PRs), and it also catches regressions before they reach `main` rather than relying on remembering to run checks locally. Verified by copying the project into a fresh Linux scratch dir and running `npm ci`, `tsc -b --noEmit`, `npm run lint`, and `npm run build` — all passed cleanly (0 lint warnings/errors, build succeeded, ~66KB gzip JS unchanged).

## 2026-07-20
- Added a mobile navigation menu. The header nav links and sign-in/CTA buttons were previously hidden entirely below the 860px breakpoint with no replacement — a real accessibility/usability gap on phones. Added a hamburger toggle (`Header.tsx`) with proper `aria-expanded`/`aria-controls`/`aria-label`, a slide-down panel with the same links and actions, Escape-to-close, and auto-close if the viewport grows past the desktop breakpoint while open. Verified with `tsc -b --noEmit`, `oxlint`, and `vite build` (bundle grew ~0.4KB gzip).
