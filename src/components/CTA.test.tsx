import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import CTA from './CTA'

// Smoke test for the submit-confirmation behavior added in the 2026-07-28
// changelog entry. Guards the regression that motivated that change: the
// form must swap to an announced (role="status") confirmation instead of
// silently doing nothing on submit.
describe('CTA form', () => {
  it('shows an announced confirmation with the entered email after submit', async () => {
    const user = userEvent.setup()
    render(<CTA />)

    const input = screen.getByLabelText(/work email/i)
    await user.type(input, 'dev@example.com')
    await user.click(screen.getByRole('button', { name: /start free trial/i }))

    const status = screen.getByRole('status')
    expect(status).toHaveTextContent('dev@example.com')
    expect(screen.queryByRole('button', { name: /start free trial/i })).not.toBeInTheDocument()
  })
})
