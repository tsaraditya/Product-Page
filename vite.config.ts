/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Never inline images as base64. Below-the-fold assets (dashboard
    // screenshot, testimonial avatars) rely on native `loading="lazy"` to
    // stay out of the initial network/JS payload — inlining would pull
    // their bytes into the main bundle regardless of viewport visibility,
    // defeating the point of lazy-loading and bloating parse time.
    assetsInlineLimit: 0,
    emptyOutDir: false,
  },
  // Smoke-test config for component behavior (not part of the production
  // build — `vitest` only reads this `test` block, `vite build` ignores it).
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
  },
})
