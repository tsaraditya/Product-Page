import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import Features from './Features'

// Smoke test for the copy-escaping regression fixed on 2026-07-30: feature
// body text lives in a plain JS string in the `features` array and is
// rendered via `{body}`, so raw HTML entities like `&mdash;` are never
// decoded by the browser — React prints the literal six characters
// "&mdash;" instead of an em dash. This guards against that entity leaking
// back into any string rendered through a JS expression rather than typed
// directly as JSX text (where the browser's entity decoding does apply).
describe('Features', () => {
  it('never renders a raw HTML entity in feature copy', () => {
    render(<Features />)
    expect(screen.getByText(/no waiting on nightly batch jobs/i).textContent).not.toMatch(/&[a-z]+;/i)
    expect(screen.getByText(/not locked behind a custom contract/i).textContent).not.toMatch(/&[a-z]+;/i)
  })
})
