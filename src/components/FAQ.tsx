import { IconChevron } from './Icons'

const faqs = [
  {
    q: 'Do I need to install anything to get started?',
    a: 'No. Apex Live connects to your existing analytics events and deploy webhooks through the API &mdash; most teams are seeing live data within an hour of signing up.',
  },
  {
    q: 'Can I migrate from Mixpanel or Amplitude?',
    a: 'Yes. We provide a guided importer for the most common event schemas, and our team can help map custom properties during onboarding on Growth and Scale plans.',
  },
  {
    q: 'How is my data secured?',
    a: 'All data is encrypted in transit and at rest. Growth and Scale plans include SSO, SCIM provisioning, and granular role-based access control.',
  },
  {
    q: 'Is there a limit on events or team members?',
    a: 'Starter includes generous limits for early-stage teams. Growth and Scale remove seat caps entirely and scale event volume with your usage.',
  },
  {
    q: 'What happens if I cancel?',
    a: 'You can export your full data history at any time, and your account remains read-only for 30 days after cancellation before deletion.',
  },
]

export default function FAQ() {
  return (
    <section className="faq" id="faq">
      <div className="container">
        <div className="section-head">
          <h2>Frequently asked questions</h2>
        </div>

        <div className="faq-list">
          {faqs.map((item) => (
            <details className="faq-item" key={item.q}>
              <summary>
                <span>{item.q}</span>
                <IconChevron className="chevron" width={20} height={20} />
              </summary>
              <p>{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
