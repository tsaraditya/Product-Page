import { IconStar } from './Icons'
import avatar1Avif from '../assets/images/avatar-1.avif'
import avatar1Webp from '../assets/images/avatar-1.webp'
import avatar1Png from '../assets/images/avatar-1.png'
import avatar2Avif from '../assets/images/avatar-2.avif'
import avatar2Webp from '../assets/images/avatar-2.webp'
import avatar2Png from '../assets/images/avatar-2.png'
import avatar3Avif from '../assets/images/avatar-3.avif'
import avatar3Webp from '../assets/images/avatar-3.webp'
import avatar3Png from '../assets/images/avatar-3.png'

const testimonials = [
  {
    quote:
      'We replaced three dashboards and a weekly export ritual with one Apex Live view. Our team finds the "why" behind a metric in minutes now, not days.',
    name: 'Maya Kessler',
    role: 'VP Product, Ferrylane',
    avifSrc: avatar1Avif,
    webpSrc: avatar1Webp,
    pngSrc: avatar1Png,
  },
  {
    quote:
      "The release-tracking view alone paid for the subscription. We finally know which ship correlates with which spike in support tickets.",
    name: 'Raj Sundaram',
    role: 'Head of Engineering, Orbital',
    avifSrc: avatar2Avif,
    webpSrc: avatar2Webp,
    pngSrc: avatar2Png,
  },
  {
    quote:
      'Onboarding took an afternoon. Six months later, Apex Live is the first tab every PM opens in the morning.',
    name: 'Ana Lindqvist',
    role: 'Director of Product Ops, Northwind',
    avifSrc: avatar3Avif,
    webpSrc: avatar3Webp,
    pngSrc: avatar3Png,
  },
]

export default function Testimonials() {
  return (
    <section className="testimonials" aria-label="Customer testimonials">
      <div className="container">
        <div className="section-head">
          <h2>Teams trust Apex Live with their sharpest decisions</h2>
        </div>

        <ul className="testimonial-grid">
          {testimonials.map((t) => (
            <li className="testimonial-card" key={t.name}>
              <div className="stars" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <IconStar key={i} width={16} height={16} />
                ))}
              </div>
              <p className="quote">&ldquo;{t.quote}&rdquo;</p>
              <div className="testimonial-person">
                <picture>
                  <source type="image/avif" srcSet={t.avifSrc} />
                  <source type="image/webp" srcSet={t.webpSrc} />
                  <img
                    src={t.pngSrc}
                    width={48}
                    height={48}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    className="avatar"
                  />
                </picture>
                <div>
                  <p className="person-name">{t.name}</p>
                  <p className="person-role">{t.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
