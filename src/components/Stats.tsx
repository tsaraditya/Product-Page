const stats = [
  { value: '42%', label: 'Faster release cadence reported by customers' },
  { value: '3.1k+', label: 'Product teams running on Apex Live' },
  { value: '99.98%', label: 'Uptime over the trailing 12 months' },
  { value: '<120ms', label: 'Median dashboard query latency' },
]

export default function Stats() {
  return (
    <section className="stats" aria-label="Apex Live by the numbers">
      <div className="container stats-grid">
        {stats.map((s) => (
          <div className="stat" key={s.label}>
            <span className="stat-value">{s.value}</span>
            <span className="stat-label">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}
