import { Link } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import ProductCard from './ProductCard'

export default function NewArrivals() {
  // Grab first 8 products for new arrivals drops
  const newArrivals = PRODUCTS.filter(p => p.badge === 'New').slice(0, 8)

  return (
    <section className="new-arrivals" id="new-arrivals" aria-labelledby="arrivals-heading">
      <div className="section-header">
        <p className="section-header__eyebrow">Fresh Drops</p>
        <h2 className="section-header__title" id="arrivals-heading">New Arrivals</h2>
        <p className="section-header__subtitle">The season's finest, now available</p>
      </div>

      <div className="products-grid" style={{ maxWidth: 1400, margin: '0 auto' }}>
        {newArrivals.map((product, idx) => (
          <ProductCard key={product.id} product={product} delay={idx * 100} />
        ))}
      </div>

      <div className="view-all-wrap">
        <Link to="/shop" className="btn-outline" id="view-all-btn">
          View All Products
          <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <line x1="5" y1="12" x2="19" y2="12" />
            <polyline points="12 5 19 12 12 19" />
          </svg>
        </Link>
      </div>
    </section>
  )
}
