import { IconBolt, IconShield, IconLayers, IconGauge, IconPuzzle, IconUsers } from './Icons'
import type { ComponentType, SVGProps } from 'react'

type Feature = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  title: string
  body: string
}

const features: Feature[] = [
  {
    icon: IconBolt,
    title: 'Real-time metrics',
    body: 'Every dashboard updates as events happen &mdash; no waiting on nightly batch jobs to see what shipped last hour.',
  },
  {
    icon: IconLayers,
    title: 'Unified data model',
    body: 'Product analytics, support tickets, and release notes live in one schema, so a single query can span all three.',
  },
  {
    icon: IconGauge,
    title: 'Built for speed',
    body: 'The app itself is engineered the way we tell you to build: minimal JS, no layout shift, sub-second interactions.',
  },
  {
    icon: IconShield,
    title: 'Enterprise-grade security',
    body: 'SSO, SCIM provisioning, and granular roles ship on every plan &mdash; not locked behind a custom contract.',
  },
  {
    icon: IconPuzzle,
    title: 'Composable integrations',
    body: 'Connect your existing stack with typed webhooks and a REST/GraphQL API instead of brittle point integrations.',
  },
  {
    icon: IconUsers,
    title: 'Built for collaboration',
    body: 'Comment on a metric, tag a teammate, and turn a chart into a decision without leaving the page.',
  },
]

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="container">
        <div className="section-head">
          <h2>Everything your team needs, nothing it doesn&rsquo;t</h2>
          <p>A focused toolkit that replaces four disconnected apps with one fast workspace.</p>
        </div>

        <ul className="feature-grid">
          {features.map(({ icon: Icon, title, body }) => (
            <li className="feature-card" key={title}>
              <div className="feature-icon">
                <Icon width={22} height={22} />
              </div>
              <h3>{title}</h3>
              <p>{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
