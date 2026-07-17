const STATS = [
  { number: '6+', label: 'Years of Craft' },
  { number: '40K+', label: 'Happy Clients' },
  { number: '18', label: 'Countries Shipped' },
  { number: '100%', label: 'Natural Fibres' },
]

export default function StatsBar() {
  return (
    <div className="stats-bar" aria-label="Brand statistics">
      <div className="stats-bar__inner">
        {STATS.map(stat => (
          <div key={stat.label}>
            <p className="stat__number">{stat.number}</p>
            <p className="stat__label">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
