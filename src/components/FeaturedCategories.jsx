const CATEGORIES = [
  {
    id: 'men',
    tag: 'Collection',
    name: 'Men',
    img: '/images/category_men.jpg',
    href: '#',
  },
  {
    id: 'women',
    tag: 'Collection',
    name: 'Women',
    img: '/images/category_women.jpg',
    href: '#',
  },
  {
    id: 'accessories',
    tag: 'Edit',
    name: 'Accessories',
    img: '/images/category_accessories.jpg',
    href: '#',
  },
]

export default function FeaturedCategories() {
  return (
    <section className="categories" id="categories" aria-labelledby="categories-heading">
      <div className="section-header" style={{ maxWidth: 1400, margin: '0 auto var(--space-2xl)' }}>
        <p className="section-header__eyebrow">Browse</p>
        <h2 className="section-header__title" id="categories-heading">Shop By Category</h2>
        <p className="section-header__subtitle">Curated edits for every wardrobe</p>
      </div>

      <div className="categories__grid">
        {CATEGORIES.map(cat => (
          <a key={cat.id} href={cat.href} className="category-card" id={`category-${cat.id}`} aria-label={`Shop ${cat.name}`}>
            <img
              src={cat.img}
              alt={`${cat.name} collection`}
              className="category-card__img"
              loading="lazy"
            />
            <div className="category-card__overlay" />
            <div className="category-card__content">
              <p className="category-card__tag">{cat.tag}</p>
              <h3 className="category-card__name">{cat.name}</h3>
              <span className="category-card__cta">
                Shop Now
                <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
