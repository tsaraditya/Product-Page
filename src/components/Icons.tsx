// Inline SVG icon set. Rendered as React components so they ship as part of
// the JS bundle with zero additional network requests (no icon-font, no
// external sprite fetch) — this keeps LCP/CLS predictable.
import type { SVGProps } from 'react'

const base: SVGProps<SVGSVGElement> = {
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.75,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false,
}

export function IconBolt(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
    </svg>
  )
}

export function IconShield(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 3 4.5 6v6c0 4.6 3.2 7.9 7.5 9 4.3-1.1 7.5-4.4 7.5-9V6L12 3Z" />
      <path d="m9 12 2 2 4-4.5" />
    </svg>
  )
}

export function IconLayers(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="m12 3 8.5 4.5L12 12 3.5 7.5 12 3Z" />
      <path d="m3.5 12 8.5 4.5 8.5-4.5" />
      <path d="m3.5 16.5 8.5 4.5 8.5-4.5" />
    </svg>
  )
}

export function IconGauge(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M12 12 15.5 8.5" />
      <path d="M4 15a8 8 0 1 1 16 0" />
      <path d="M4 15h1M19 15h1M12 5v1M6.5 6.9l.7.7M17.5 6.9l-.7.7" />
    </svg>
  )
}

export function IconPuzzle(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="M9 4h3.5a1.5 1.5 0 0 1 0 3H12v3h3v-.5a1.5 1.5 0 1 1 3 0V13h-3.5a1.5 1.5 0 0 0 0 3H15v3H4V9h.5a1.5 1.5 0 0 0 0-3H4V4h5Z" />
    </svg>
  )
}

export function IconUsers(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <circle cx="9" cy="8" r="3.25" />
      <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
      <path d="M16 4.5a3.25 3.25 0 0 1 0 6.5" />
      <path d="M18.5 14c2.2.6 3.5 2.6 3.5 6" />
    </svg>
  )
}

export function IconCheck(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="m5 12.5 4.5 4.5L19 7" />
    </svg>
  )
}

export function IconChevron(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} {...props}>
      <path d="m7 9.5 5 5 5-5" />
    </svg>
  )
}

export function IconStar(props: SVGProps<SVGSVGElement>) {
  return (
    <svg {...base} fill="currentColor" stroke="none" {...props}>
      <path d="M12 3.5 14.6 9l6.1.6-4.6 4 1.3 6-5.4-3.1L6.6 19.6l1.3-6-4.6-4L9.4 9 12 3.5Z" />
    </svg>
  )
}
