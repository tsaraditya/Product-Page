import { useId, useState, type FormEvent } from 'react'
import { IconCheck } from './Icons'

export default function CTA() {
  const [submitted, setSubmitted] = useState(false)
  const [email, setEmail] = useState('')
  const statusId = useId()

  // The trial form has no backend to call in this demo, but it must still
  // give every user — including screen reader users — clear confirmation
  // that their submission was received. Before this, onSubmit only called
  // preventDefault(): the input just sat there with no visible or announced
  // acknowledgement, which is a real usability and accessibility gap.
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <section className="cta-banner" id="cta">
        <div className="container cta-inner">
          <h2>Get answers as fast as your team ships</h2>
          <p
            className="cta-confirmation"
            role="status"
            aria-live="polite"
            id={statusId}
          >
            <IconCheck width={20} height={20} />
            <span>You&rsquo;re in — check {email || 'your inbox'} for a link to get started.</span>
          </p>
        </div>
      </section>
    )
  }

  return (
    <section className="cta-banner" id="cta">
      <div className="container cta-inner">
        <h2>Get answers as fast as your team ships</h2>
        <p>Start your 14-day free trial. No credit card required.</p>
        <form
          className="cta-form"
          onSubmit={handleSubmit}
          aria-label="Start a free trial"
        >
          <label htmlFor="work-email" className="sr-only">Work email</label>
          <input
            id="work-email"
            name="email"
            type="email"
            placeholder="you@company.com"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button type="submit" className="btn btn-primary btn-lg">Start free trial</button>
        </form>
      </div>
    </section>
  )
}
