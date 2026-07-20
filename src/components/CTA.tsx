export default function CTA() {
  return (
    <section className="cta-banner" id="cta">
      <div className="container cta-inner">
        <h2>Get answers as fast as your team ships</h2>
        <p>Start your 14-day free trial. No credit card required.</p>
        <form
          className="cta-form"
          onSubmit={(e) => e.preventDefault()}
          aria-label="Start a free trial"
        >
          <label htmlFor="work-email" className="sr-only">Work email</label>
          <input id="work-email" name="email" type="email" placeholder="you@company.com" required autoComplete="email" />
          <button type="submit" className="btn btn-primary btn-lg">Start free trial</button>
        </form>
      </div>
    </section>
  )
}
