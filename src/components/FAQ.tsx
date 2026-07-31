import { IconChevron } from './Icons'

const faqs = [
  {
    q: 'Do I need to install anything to get started?',
    a: 'No. Apex Live connects to your existing analytics events and deploy webhooks through the API — most teams are seeing live data within an hour of signing up.',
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

// Derived from the same `faqs` array the page actually renders, so the
// structured data can never drift out of sync with the visible copy (a
// hand-duplicated JSON-LD block in index.html would be one edit away from
// lying to search engines). Google can surface these as an FAQ rich result
// in search, which is free SEO real estate a plain <details> list doesn't
// get on its own.
function buildFaqSchema(items: typeof faqs) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

export default function FAQ() {
  const faqSchema = buildFaqSchema(faqs)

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

      <script
        type="application/ld+json"
        // eslint-disable-next-line react/no-danger -- static JSON.stringify output, no user input
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </section>
  )
}
