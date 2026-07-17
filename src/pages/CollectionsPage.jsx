import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Breadcrumbs from '../components/Breadcrumbs'

const COLLECTIONS = [
  {
    title: 'Noir Saison',
    subtitle: 'Fall / Winter 2026',
    desc: 'Structured tailoring in shades of shadow. Premium wool, cashmere, and structural blazers crafted for architectural silhouettes.',
    img: '/images/hero_banner.jpg',
    href: '/shop?sale=false',
  },
  {
    title: 'The Essentials',
    subtitle: 'Permanent Collection',
    desc: 'The building blocks of a contemporary wardrobe. Silk camisoles, Supima tees, tailored cardigans, and premium accessories that endure beyond trends.',
    img: '/images/category_accessories.jpg',
    href: '/shop?cat=Accessories',
  },
  {
    title: 'Resort Edit',
    subtitle: 'Summer 2026',
    desc: 'Stone-washed European linens, lightweight silk slip dresses, and relaxed unlined linen suiting for effortless summer ease.',
    img: '/images/category_men.jpg',
    href: '/shop?cat=Men',
  },
]

export default function CollectionsPage() {
  return (
    <div style={{ background: 'var(--color-black)', minHeight: '100vh' }}>
      <PageHero
        eyebrow="Editions"
        title="Collections"
        subtitle="Seasonal lookbooks and our permanent collection edits."
      />

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px 80px 24px' }}>
        <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'Collections' }]} />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 96, marginTop: 48 }}>
          {COLLECTIONS.map((c, idx) => {
            const isEven = idx % 2 === 0
            return (
              <div
                key={c.title}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1.1fr 1fr',
                  gap: 64,
                  alignItems: 'center',
                }}
                className={`collection-row ${isEven ? '' : 'reverse-col-row'}`}
              >
                {/* Image */}
                <div style={{
                  order: isEven ? 0 : 1,
                  background: 'var(--color-black-card)',
                  border: '1px solid var(--color-black-border)',
                  overflow: 'hidden',
                  aspectRatio: '16/10',
                }}>
                  <img
                    src={c.img}
                    alt={c.title}
                    style={{
                      width: '100%', height: '100%', objectFit: 'cover',
                      transition: 'transform 8s ease',
                    }}
                    onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                    onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                  />
                </div>

                {/* Content */}
                <div style={{ order: isEven ? 1 : 0 }}>
                  <p style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: 8 }}>
                    {c.subtitle}
                  </p>
                  <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>
                    {c.title}
                  </h2>
                  <p style={{ color: 'var(--color-white-muted)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: 32 }}>
                    {c.desc}
                  </p>
                  <Link to={c.href} className="btn-primary">
                    Shop Collection
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <line x1="5" y1="12" x2="19" y2="12" />
                      <polyline points="12 5 19 12 12 19" />
                    </svg>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
