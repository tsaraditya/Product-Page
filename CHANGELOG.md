# Changelog

## 2026-07-20
- Added a mobile navigation menu. The header nav links and sign-in/CTA buttons were previously hidden entirely below the 860px breakpoint with no replacement — a real accessibility/usability gap on phones. Added a hamburger toggle (`Header.tsx`) with proper `aria-expanded`/`aria-controls`/`aria-label`, a slide-down panel with the same links and actions, Escape-to-close, and auto-close if the viewport grows past the desktop breakpoint while open. Verified with `tsc -b --noEmit`, `oxlint`, and `vite build` (bundle grew ~0.4KB gzip).
