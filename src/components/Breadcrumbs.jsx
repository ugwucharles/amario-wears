import { Link } from 'react-router-dom'

export default function Breadcrumbs({ crumbs }) {
  return (
    <nav aria-label="Breadcrumb" style={{ padding: '12px 0', marginBottom: 8 }}>
      <ol style={{ display: 'flex', alignItems: 'center', gap: 8, listStyle: 'none', flexWrap: 'wrap' }}>
        {crumbs.map((crumb, i) => {
          const isLast = i === crumbs.length - 1
          return (
            <li key={i} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              {!isLast ? (
                <>
                  <Link
                    to={crumb.href}
                    style={{
                      fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                      color: 'var(--color-white-muted)', transition: 'color 0.15s',
                    }}
                    onMouseEnter={e => e.target.style.color = '#c9a84c'}
                    onMouseLeave={e => e.target.style.color = 'var(--color-white-muted)'}
                  >
                    {crumb.label}
                  </Link>
                  <svg width="10" height="10" fill="none" viewBox="0 0 24 24" stroke="#444" strokeWidth={2}>
                    <polyline points="9 18 15 12 9 6" />
                  </svg>
                </>
              ) : (
                <span style={{ fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-gold)' }}>
                  {crumb.label}
                </span>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
