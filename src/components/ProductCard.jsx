import { Link } from 'react-router-dom'
import { useState } from 'react'
import { useApp } from '../context/AppContext'

function HeartIcon({ filled }) {
  return (
    <svg width="17" height="17" fill={filled ? '#c9a84c' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
      <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
    </svg>
  )
}

export default function ProductCard({ product, delay = 0 }) {
  const { addToCart, toggleWishlist, isWishlisted, setCartOpen, addToast } = useApp()
  const [hovered, setHovered] = useState(false)
  const wished = isWishlisted(product.id)

  const handleAdd = (e) => {
    e.preventDefault()
    const size = product.sizes?.[0] || 'One Size'
    const color = product.colors?.[0] || 'Default'
    addToCart(product, size, color)
    setCartOpen(true)
    addToast(`CORRECT GUY! ${product.name} added to cart`)
  }

  const handleWish = (e) => {
    e.preventDefault()
    toggleWishlist(product)
    addToast(wished ? 'Removed from wishlist' : 'CORRECT GUY! Added to wishlist', wished ? 'info' : 'success')
  }

  return (
    <article
      className="product-card"
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <Link to={`/product/${product.id}`} className="product-card__img-wrap" style={{ display: 'block' }}>
        <img src={product.images[0]} alt={product.name} className="product-card__img" loading="lazy" />
        {product.badge && <span className="product-card__badge">{product.badge}</span>}
        <button
          className="product-card__wishlist"
          onClick={handleWish}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          style={{ opacity: hovered || wished ? 1 : 0, transform: hovered || wished ? 'scale(1)' : 'scale(0.8)', color: wished ? '#c9a84c' : undefined }}
        >
          <HeartIcon filled={wished} />
        </button>
        <button className="product-card__add-btn" onClick={handleAdd}>
          Add to Cart
        </button>
      </Link>
      <div className="product-card__info">
        <p className="product-card__brand">{product.brand}</p>
        <Link to={`/product/${product.id}`} style={{ display: 'block' }}>
          <h3 className="product-card__name">{product.name}</h3>
        </Link>
        <div className="product-card__price-row">
          <span className="product-card__price">${product.price}</span>
          {product.oldPrice && <span className="product-card__price-old">${product.oldPrice}</span>}
        </div>
        {/* Color swatches preview */}
        {product.colorHex && (
          <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
            {product.colorHex.slice(0, 4).map((hex, i) => (
              <span
                key={i}
                title={product.colors[i]}
                style={{
                  width: 12, height: 12, borderRadius: '50%',
                  background: hex, border: '1px solid rgba(255,255,255,0.2)',
                  flexShrink: 0,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </article>
  )
}
