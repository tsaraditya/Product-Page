// Decorative hero illustration, inline as SVG markup (not an <img>).
// Rendering it as vector markup means the browser paints it in the same
// pass as the rest of the DOM — no extra image request competes with the
// LCP text on the critical rendering path, and there's zero layout shift
// since the viewBox reserves its aspect ratio immediately.
export default function HeroArt() {
  return (
    <svg
      viewBox="0 0 560 480"
      role="img"
      aria-label="Illustration of an analytics dashboard with a rising trend line and stacked panels"
      width="560"
      height="480"
    >
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#22d3ee" />
        </linearGradient>
        <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c2947" />
          <stop offset="100%" stopColor="#131c33" />
        </linearGradient>
      </defs>

      <rect x="40" y="40" width="480" height="400" rx="24" fill="url(#g2)" stroke="#2a3a63" />

      {/* top bar */}
      <circle cx="76" cy="76" r="6" fill="#ef4444" />
      <circle cx="98" cy="76" r="6" fill="#f59e0b" />
      <circle cx="120" cy="76" r="6" fill="#22c55e" />
      <rect x="360" y="64" width="120" height="24" rx="8" fill="#233052" />

      {/* stat chips */}
      <rect x="72" y="110" width="130" height="70" rx="14" fill="#1a2540" />
      <rect x="88" y="124" width="40" height="10" rx="4" fill="#818cf8" />
      <rect x="88" y="146" width="80" height="16" rx="4" fill="#e6e9fb" />

      <rect x="216" y="110" width="130" height="70" rx="14" fill="#1a2540" />
      <rect x="232" y="124" width="40" height="10" rx="4" fill="#34d399" />
      <rect x="232" y="146" width="80" height="16" rx="4" fill="#e6e9fb" />

      <rect x="360" y="110" width="120" height="70" rx="14" fill="#1a2540" />
      <rect x="376" y="124" width="40" height="10" rx="4" fill="#fbbf24" />
      <rect x="376" y="146" width="70" height="16" rx="4" fill="#e6e9fb" />

      {/* chart panel */}
      <rect x="72" y="200" width="408" height="180" rx="16" fill="#141f38" />
      <polyline
        points="90,340 140,320 190,300 240,260 290,275 340,220 390,230 460,170"
        fill="none"
        stroke="url(#g1)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="90,340 140,320 190,300 240,260 290,275 340,220 390,230 460,170 460,360 90,360"
        fill="url(#g1)"
        opacity="0.12"
        stroke="none"
      />
      {[
        [90, 340],
        [190, 300],
        [290, 275],
        [390, 230],
        [460, 170],
      ].map(([cx, cy]) => (
        <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r="6" fill="#0b1220" stroke="#22d3ee" strokeWidth="3" />
      ))}

      {/* footer rows */}
      <rect x="72" y="398" width="200" height="14" rx="7" fill="#233052" />
      <rect x="290" y="398" width="120" height="14" rx="7" fill="#233052" />

      {/* floating badge */}
      <g transform="translate(392,286)">
        <rect x="0" y="0" width="108" height="46" rx="12" fill="#0f172a" stroke="#34d399" />
        <text x="16" y="29" fontFamily="system-ui, sans-serif" fontSize="18" fill="#34d399" fontWeight="700">
          +42%
        </text>
      </g>
    </svg>
  )
}
