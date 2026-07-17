const ITEMS = [
  'New Arrivals — Noir Saison',
  'Free Shipping Over $200',
  'Handcrafted in Europe',
  'Exclusive Members Get Early Access',
  'Sustainable Luxury Fabrics',
  'New Arrivals — Noir Saison',
  'Free Shipping Over $200',
  'Handcrafted in Europe',
  'Exclusive Members Get Early Access',
  'Sustainable Luxury Fabrics',
]

export default function MarqueeTicker() {
  return (
    <div className="marquee-section" aria-hidden="true">
      <div className="marquee-track">
        {ITEMS.map((item, i) => (
          <span key={i} className="marquee-item">
            {item}
            <span className="marquee-dot" />
          </span>
        ))}
      </div>
    </div>
  )
}
