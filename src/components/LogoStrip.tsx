const logos = ['Ferrylane', 'Orbital', 'Northwind', 'Vantage', 'Cobalt & Co', 'Hearthside']

export default function LogoStrip() {
  return (
    <section className="logo-strip" aria-label="Trusted by teams at">
      <div className="container">
        <p className="logo-strip-label">Trusted by product teams at</p>
        <ul className="logo-list">
          {logos.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
