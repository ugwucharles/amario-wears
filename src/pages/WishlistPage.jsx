import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import PageHero from '../components/PageHero'
import Breadcrumbs from '../components/Breadcrumbs'

export default function WishlistPage() {
  const { wishlist, toggleWishlist, moveToCart, addToast } = useApp()

  const handleRemove = (product) => {
    toggleWishlist(product)
    addToast(`${product.name} removed from wishlist`, 'info')
  }

  return (
    <div style={{ background: 'var(--color-black)', minHeight: '100vh' }}>
      <PageHero
        eyebrow="Saved Items"
        title="Your Wishlist"
        subtitle="Keep track of pieces you plan to acquire."
      />

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px 80px 24px' }}>
        <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'Wishlist' }]} />

        {wishlist.length === 0 ? (
          <div style={{
            textAlign: 'center',
            padding: '96px 24px',
            border: '1px solid var(--color-black-border)',
            background: 'var(--color-black-soft)',
            marginTop: 32,
          }}>
            <span style={{ fontSize: '3rem', display: 'block', marginBottom: 16 }}>✦</span>
            <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.25rem', color: 'var(--color-white-muted)', marginBottom: 28 }}>
              Your wishlist is currently empty.
            </p>
            <Link to="/shop" className="btn-primary">
              Explore Collections
            </Link>
          </div>
        ) : (
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, 1fr)',
            gap: 32,
            marginTop: 32,
          }} className="products-grid">
            {wishlist.map(product => (
              <div key={product.id} className="product-card" style={{ display: 'flex', flexDirection: 'column' }}>
                <div className="product-card__img-wrap" style={{ flex: 1, minHeight: 320 }}>
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="product-card__img"
                  />
                  <button
                    className="product-card__wishlist"
                    onClick={() => handleRemove(product)}
                    aria-label="Remove from wishlist"
                    style={{ opacity: 1, transform: 'scale(1)', color: 'var(--color-gold)' }}
                  >
                    <svg width="16" height="16" fill="#c9a84c" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                    </svg>
                  </button>
                  <button
                    className="product-card__add-btn"
                    onClick={() => {
                      moveToCart(product)
                      addToast(`${product.name} moved to cart`)
                    }}
                  >
                    Move to Cart
                  </button>
                </div>
                <div className="product-card__info" style={{ marginTop: 12 }}>
                  <p className="product-card__brand">{product.brand}</p>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="product-card__name">{product.name}</h3>
                  </Link>
                  <div className="product-card__price-row">
                    <span className="product-card__price">${product.price}</span>
                    {product.oldPrice && (
                      <span className="product-card__price-old">${product.oldPrice}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
