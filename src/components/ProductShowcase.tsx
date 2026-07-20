import dashboardAvif640 from '../assets/images/dashboard-640.avif'
import dashboardAvif960 from '../assets/images/dashboard-960.avif'
import dashboardAvif1200 from '../assets/images/dashboard-1200.avif'
import dashboardAvif1600 from '../assets/images/dashboard-1600.avif'
import dashboardWebp640 from '../assets/images/dashboard-640.webp'
import dashboardWebp960 from '../assets/images/dashboard-960.webp'
import dashboardWebp1200 from '../assets/images/dashboard-1200.webp'
import dashboardWebp1600 from '../assets/images/dashboard-1600.webp'
import dashboardFallback from '../assets/images/dashboard-1200.png'

export default function ProductShowcase() {
  return (
    <section className="showcase" id="product">
      <div className="container">
        <div className="section-head">
          <h2>One dashboard, every signal</h2>
          <p>Metrics, releases, and customer feedback rendered together so patterns jump out instead of hiding across tabs.</p>
        </div>

        <figure className="showcase-frame">
          {/*
            Below-the-fold product screenshot: AVIF first, WebP fallback,
            PNG for browsers without either. `loading="lazy"` defers the
            request until the image nears the viewport, and the explicit
            width/height (matching the source aspect ratio) reserves the
            layout box up front so nothing shifts when it finally loads.
          */}
          <picture>
            <source
              type="image/avif"
              srcSet={`${dashboardAvif640} 640w, ${dashboardAvif960} 960w, ${dashboardAvif1200} 1200w, ${dashboardAvif1600} 1600w`}
              sizes="(min-width: 1100px) 1040px, 92vw"
            />
            <source
              type="image/webp"
              srcSet={`${dashboardWebp640} 640w, ${dashboardWebp960} 960w, ${dashboardWebp1200} 1200w, ${dashboardWebp1600} 1600w`}
              sizes="(min-width: 1100px) 1040px, 92vw"
            />
            <img
              src={dashboardFallback}
              width={1600}
              height={1000}
              alt="Apex Live dashboard showing live usage metrics, a trend chart, and a recent activity feed"
              loading="lazy"
              decoding="async"
            />
          </picture>
        </figure>
      </div>
    </section>
  )
}
