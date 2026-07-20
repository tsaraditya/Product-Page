import HeroArt from './HeroArt'

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Built for fast-moving product teams</p>
          {/* This heading is the Largest Contentful Paint element: plain
             system-font text with no webfont download and no image
             dependency, so it paints on the very first frame. */}
          <h1>Ship product decisions at the speed of your data.</h1>
          <p className="hero-sub">
            Apex Live unifies analytics, feedback, and release tracking into one
            calm workspace &mdash; so your team spends less time hunting for
            answers and more time shipping.
          </p>
          <div className="hero-actions">
            <a href="#cta" className="btn btn-primary btn-lg">Start free trial</a>
            <a href="#product" className="btn btn-outline btn-lg">See how it works</a>
          </div>
          <p className="hero-note">No credit card required &middot; 14-day free trial &middot; Cancel anytime</p>
        </div>

        <div className="hero-art" aria-hidden="false">
          <HeroArt />
        </div>
      </div>
    </section>
  )
}
