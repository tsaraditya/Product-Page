import { useEffect, useState } from 'react'

const navLinks = [
  { href: '#features', label: 'Features' },
  { href: '#product', label: 'Product' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#faq', label: 'FAQ' },
]

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)

  // Close the mobile menu on Escape, and if the viewport grows past the
  // mobile breakpoint while it's open (e.g. rotating a tablet).
  useEffect(() => {
    if (!menuOpen) return

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const mq = window.matchMedia('(min-width: 860px)')
    const onChange = () => {
      if (mq.matches) setMenuOpen(false)
    }

    document.addEventListener('keydown', onKeyDown)
    mq.addEventListener('change', onChange)
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      mq.removeEventListener('change', onChange)
    }
  }, [menuOpen])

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
          {navLinks.map((link) => (
            <a key={link.href} href={link.href}>{link.label}</a>
          ))}
        </nav>

        <div className="header-actions">
          <a href="#pricing" className="btn btn-ghost">Sign in</a>
          <a href="#cta" className="btn btn-primary">Start free trial</a>
        </div>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true" focusable="false">
            {menuOpen ? (
              <path d="M5 5l12 12M17 5 5 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            ) : (
              <path d="M3 6h16M3 11h16M3 16h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-menu" id="mobile-menu">
          <nav className="container mobile-menu-nav" aria-label="Mobile">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <div className="mobile-menu-actions">
              <a href="#pricing" className="btn btn-outline btn-block" onClick={() => setMenuOpen(false)}>
                Sign in
              </a>
              <a href="#cta" className="btn btn-primary btn-block" onClick={() => setMenuOpen(false)}>
                Start free trial
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}
