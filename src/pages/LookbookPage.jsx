import { Link } from 'react-router-dom'
import PageHero from '../components/PageHero'
import Breadcrumbs from '../components/Breadcrumbs'

const LOOKS = [
  { id: 1, title: 'The Architectural Blazer', subtitle: 'Look 01 · Noir Saison', img: '/images/category_men.jpg', link: '/product/1' },
  { id: 2, title: 'Draped Silk Charmeuse', subtitle: 'Look 02 · Noir Saison', img: '/images/category_women.jpg', link: '/product/9' },
  { id: 3, title: 'Interchangeable Nappa Leather', subtitle: 'Look 03 · Essentials', img: '/images/category_accessories.jpg', link: '/product/18' },
  { id: 4, title: 'Minimalist Heavyweight knitwear', subtitle: 'Look 04 · Noir Saison', img: '/images/category_men.jpg', link: '/product/3' },
  { id: 5, title: 'The Obsidian Sculptural Dress', subtitle: 'Look 05 · Essentials', img: '/images/category_women.jpg', link: '/product/10' },
  { id: 6, title: 'Calfskin Accessories Set', subtitle: 'Look 06 · Noir Saison', img: '/images/category_accessories.jpg', link: '/product/17' },
]

export default function LookbookPage() {
  return (
    <div style={{ background: 'var(--color-black)', minHeight: '100vh' }}>
      <PageHero
        eyebrow="Editorial"
        title="Lookbook"
        subtitle="Campaign visuals and styling inspirations."
      />

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px 80px 24px' }}>
        <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'Lookbook' }]} />

        {/* Masonry-Style Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 32,
          marginTop: 48,
        }} className="lookbook-grid">
          {LOOKS.map(look => (
            <div key={look.id} style={{ display: 'flex', flexDirection: 'column' }}>
              <div style={{
                position: 'relative',
                overflow: 'hidden',
                aspectRatio: '3/4',
                background: 'var(--color-black-card)',
                border: '1px solid var(--color-black-border)',
                marginBottom: 16,
              }} className="lookbook-card">
                <img
                  src={look.img}
                  alt={look.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.8s ease' }}
                  onMouseEnter={e => e.target.style.transform = 'scale(1.05)'}
                  onMouseLeave={e => e.target.style.transform = 'scale(1)'}
                />
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'linear-gradient(to top, rgba(10,10,10,0.8) 0%, transparent 50%)',
                  opacity: 0, transition: 'opacity 0.3s ease',
                  display: 'flex', alignItems: 'flex-end', padding: 24,
                }} className="lookbook-hover-overlay">
                  <Link to={look.link} className="btn-primary" style={{ padding: '10px 24px', fontSize: '0.65rem' }}>
                    Shop Look
                  </Link>
                </div>
              </div>
              <p style={{ fontSize: '0.65rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: 4 }}>
                {look.subtitle}
              </p>
              <h3 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.1rem', color: '#fff' }}>
                {look.title}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
