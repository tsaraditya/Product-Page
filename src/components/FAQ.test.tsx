import { describe, expect, it } from 'vitest'
import { render } from '@testing-library/react'
import FAQ from './FAQ'

// Guards the FAQPage JSON-LD added alongside the visible <details> list:
// the structured data is generated from the same `faqs` array that's
// rendered on screen, so this asserts the two can never silently diverge
// (e.g. an entry added to the visible list but forgotten in the schema,
// or vice versa) and that the emitted script tag is valid, parseable JSON.
describe('FAQ', () => {
  it('emits a valid FAQPage schema matching the rendered questions', () => {
    const { container } = render(<FAQ />)

    const script = container.querySelector('script[type="application/ld+json"]')
    expect(script).not.toBeNull()

    const schema = JSON.parse(script!.textContent ?? '')
    expect(schema['@type']).toBe('FAQPage')

    const renderedQuestions = Array.from(container.querySelectorAll('.faq-item summary span')).map(
      (el) => el.textContent,
    )
    const schemaQuestions = schema.mainEntity.map((entry: { name: string }) => entry.name)

    expect(schemaQuestions).toEqual(renderedQuestions)
    expect(schemaQuestions.length).toBeGreaterThan(0)
  })
})
