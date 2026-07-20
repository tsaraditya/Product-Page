import { IconCheck } from './Icons'

const tiers = [
  {
    name: 'Starter',
    price: '$0',
    period: 'forever',
    description: 'For small teams validating a first product.',
    features: ['Up to 3 team members', 'Core analytics dashboard', '7-day data history', 'Community support'],
    cta: 'Start for free',
    highlight: false,
  },
  {
    name: 'Growth',
    price: '$49',
    period: 'per editor / month',
    description: 'For teams shipping weekly and tracking impact.',
    features: [
      'Unlimited team members',
      'Release tracking + feedback inbox',
      '2-year data history',
      'SSO & role-based access',
      'Priority support',
    ],
    cta: 'Start free trial',
    highlight: true,
  },
  {
    name: 'Scale',
    price: 'Custom',
    period: 'annual contract',
    description: 'For orgs with compliance and volume needs.',
    features: ['Everything in Growth', 'SCIM provisioning', 'Custom data retention', 'Dedicated success manager', '99.99% uptime SLA'],
    cta: 'Talk to sales',
    highlight: false,
  },
]

export default function Pricing() {
  return (
    <section className="pricing" id="pricing">
      <div className="container">
        <div className="section-head">
          <h2>Simple pricing that scales with you</h2>
          <p>Start free. Upgrade when your team needs more history, seats, or controls.</p>
        </div>

        <ul className="pricing-grid">
          {tiers.map((tier) => (
            <li className={tier.highlight ? 'price-card price-card-highlight' : 'price-card'} key={tier.name}>
              {tier.highlight && <span className="price-badge">Most popular</span>}
              <h3>{tier.name}</h3>
              <p className="price-amount">
                {tier.price}
                <span className="price-period"> / {tier.period}</span>
              </p>
              <p className="price-description">{tier.description}</p>
              <ul className="price-features">
                {tier.features.map((f) => (
                  <li key={f}>
                    <IconCheck width={18} height={18} />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <a href="#cta" className={tier.highlight ? 'btn btn-primary btn-block' : 'btn btn-outline btn-block'}>
                {tier.cta}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
