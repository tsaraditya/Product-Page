export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand">
          <svg width="24" height="24" viewBox="0 0 28 28" aria-hidden="true" focusable="false">
            <rect width="28" height="28" rx="8" fill="url(#footerGrad)" />
            <path d="M8 18V10.5L14 16l6-5.5V18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
            <defs>
              <linearGradient id="footerGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6366f1" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
          <span>Apex Live</span>
          <p>The command center for modern product teams.</p>
        </div>

        <nav className="footer-nav" aria-label="Footer">
          <div>
            <h3>Product</h3>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="#product">Product</a></li>
              <li><a href="#pricing">Pricing</a></li>
            </ul>
          </div>
          <div>
            <h3>Company</h3>
            <ul>
              <li><a href="#faq">FAQ</a></li>
              <li><a href="mailto:hello@apexlive.example">Contact</a></li>
              <li><a href="#top">Careers</a></li>
            </ul>
          </div>
          <div>
            <h3>Legal</h3>
            <ul>
              <li><a href="#top">Privacy</a></li>
              <li><a href="#top">Terms</a></li>
              <li><a href="#top">Security</a></li>
            </ul>
          </div>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>&copy; {new Date().getFullYear()} Apex Live, Inc. All rights reserved.</p>
      </div>
    </footer>
  )
}
