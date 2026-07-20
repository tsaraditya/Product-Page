export default function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#top" className="brand" aria-label="Apex Live home">
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
            <rect width="28" height="28" rx="8" fill="url(#brandGrad)" />
            <path d="M8 18V10.5L14 16l6-5.5V18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <defs>
              <linearGradient id="brandGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
          <span>Apex Live</span>
        </a>

        <nav className="main-nav" aria-label="Primary">
          <a href="#features">Features</a>
          <a href="#product">Product</a>
          <a href="#pricing">Pricing</a>
          <a href="#faq">FAQ</a>
        </nav>

        <div className="header-actions">
          <a href="#pricing" className="btn btn-ghost">Sign in</a>
          <a href="#cta" className="btn btn-primary">Start free trial</a>
        </div>
      </div>
    </header>
  )
}
