export default function ReviewStars({ rating, count, size = 14 }) {
  const stars = [1, 2, 3, 4, 5]
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      <div style={{ display: 'flex', gap: 2 }}>
        {stars.map(s => {
          const filled = s <= Math.floor(rating)
          const half = !filled && s <= rating + 0.5
          return (
            <svg key={s} width={size} height={size} viewBox="0 0 24 24" fill={filled ? '#c9a84c' : half ? 'url(#half)' : 'none'} stroke="#c9a84c" strokeWidth={1.5}>
              <defs>
                <linearGradient id="half" x1="0" x2="1" y1="0" y2="0">
                  <stop offset="50%" stopColor="#c9a84c" />
                  <stop offset="50%" stopColor="transparent" />
                </linearGradient>
              </defs>
              <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
            </svg>
          )
        })}
      </div>
      <span style={{ fontSize: '0.78rem', color: 'var(--color-white-muted)' }}>
        {rating.toFixed(1)} {count !== undefined && `(${count})`}
      </span>
    </div>
  )
}
