// Runs once before each test file. Extends Vitest's `expect` with the
// jest-dom matchers (`toBeInTheDocument`, `toHaveAttribute`, etc.) so
// component smoke tests can assert on rendered DOM state directly.
import '@testing-library/jest-dom/vitest'
import { afterEach } from 'vitest'
import { cleanup } from '@testing-library/react'

// We don't enable Vitest's `globals` option, so Testing Library's automatic
// afterEach cleanup (which detects a global `afterEach`) never registers.
// Do it explicitly, otherwise each test's rendered DOM leaks into the next
// test's document and queries like getByRole start matching duplicates.
afterEach(() => {
  cleanup()
})

// jsdom doesn't implement matchMedia. Header.tsx uses it to auto-close the
// mobile menu on viewport changes, so component tests need a minimal stub.
if (!window.matchMedia) {
  window.matchMedia = (query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: () => {},
    removeListener: () => {},
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
  }) as unknown as MediaQueryList
}
