import PageHero from '../components/PageHero'
import Breadcrumbs from '../components/Breadcrumbs'

const POSTS = [
  {
    id: 1,
    tag: 'Craftsmanship',
    title: 'The Geometry of Tailoring: Inside Our Scottish Atelier',
    date: 'July 12, 2026',
    desc: 'An exploration of the canvas construction, horn detailing, and shoulder drafting techniques that define our signature outerwear.',
    img: '/images/brand_story_banner.jpg',
  },
  {
    id: 2,
    tag: 'Sustainability',
    title: 'Traceable Fibres: Our Mulesing-Free Virgin Wool Promise',
    date: 'June 28, 2026',
    desc: 'Why the source of our wool matters. Understanding pasture rotation, animal welfare guidelines, and GOTS-certified dyeing.',
    img: '/images/category_men.jpg',
  },
  {
    id: 3,
    tag: 'Styling',
    title: 'The Silhouette Grid: How to Build a Modern Capsule Wardrobe',
    date: 'May 14, 2026',
    desc: 'A practical, 10-piece framework for transitioning from day to evening using neutral layers and architectural cuts.',
    img: '/images/category_women.jpg',
  },
]

export default function JournalPage() {
  return (
    <div style={{ background: 'var(--color-black)', minHeight: '100vh' }}>
      <PageHero
        eyebrow="Chronicles"
        title="The Journal"
        subtitle="Insights on styling, craftsmanship, and slow fashion philosophy."
      />

      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 24px 80px 24px' }}>
        <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'Journal' }]} />

        {/* Blog Post Grid */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 64, marginTop: 48 }}>
          {POSTS.map(post => (
            <article
              key={post.id}
              style={{
                display: 'grid',
                gridTemplateColumns: '400px 1fr',
                gap: 48,
                alignItems: 'center',
                borderBottom: '1px solid var(--color-black-border)',
                paddingBottom: 48,
              }}
              className="journal-post-row"
            >
              {/* Image */}
              <div style={{
                background: 'var(--color-black-card)',
                border: '1px solid var(--color-black-border)',
                overflow: 'hidden',
                aspectRatio: '4/3',
              }}>
                <img
                  src={post.img}
                  alt=""
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>

              {/* Content */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 12 }}>
                  <span style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-gold)' }}>
                    {post.tag}
                  </span>
                  <span style={{ width: 4, height: 4, borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--color-white-muted)' }}>
                    {post.date}
                  </span>
                </div>

                <h2 style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.8rem', color: '#fff', marginBottom: 16, lineHeight: 1.3 }}>
                  {post.title}
                </h2>

                <p style={{ color: 'var(--color-white-muted)', fontSize: '0.92rem', lineHeight: 1.7, marginBottom: 24 }}>
                  {post.desc}
                </p>

                <button
                  style={{
                    fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.12em', textTransform: 'uppercase',
                    color: 'var(--color-white)', borderBottom: '1px solid var(--color-white)',
                    paddingBottom: 2, background: 'none', borderTop: 'none', borderLeft: 'none', borderRight: 'none',
                    cursor: 'pointer', transition: 'color 0.15s, border-color 0.15s',
                  }}
                  onMouseEnter={e => { e.target.style.color = '#c9a84c'; e.target.style.borderColor = '#c9a84c' }}
                  onMouseLeave={e => { e.target.style.color = '#fff'; e.target.style.borderColor = '#fff' }}
                  onClick={() => alert('Full journal articles coming in next release!')}
                >
                  Read Article
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
