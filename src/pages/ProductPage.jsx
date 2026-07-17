import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { getProductById, getRelatedProducts } from '../data/products'
import { useApp } from '../context/AppContext'
import Breadcrumbs from '../components/Breadcrumbs'
import ReviewStars from '../components/ReviewStars'
import ProductCard from '../components/ProductCard'
import SizeGuideModal from '../components/SizeGuideModal'

export default function ProductPage() {
  const { id } = useParams()
  const product = getProductById(id)
  
  const { addToCart, toggleWishlist, isWishlisted, setCartOpen, addToast } = useApp()
  
  const [selectedImg, setSelectedImg] = useState(0)
  const [selectedSize, setSelectedSize] = useState('')
  const [selectedColor, setSelectedColor] = useState('')
  const [qty, setQty] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const [sizeModalOpen, setSizeModalOpen] = useState(false)

  // Reset states when product changes
  useEffect(() => {
    if (product) {
      setSelectedImg(0)
      setSelectedSize(product.sizes?.[0] || 'One Size')
      setSelectedColor(product.colors?.[0] || 'Default')
      setQty(1)
      window.scrollTo(0, 0)
    }
  }, [product])

  if (!product) {
    return (
      <div style={{ background: 'var(--color-black)', minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#fff', paddingTop: 104 }}>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', marginBottom: 16 }}>Piece Not Found</h1>
        <p style={{ color: 'var(--color-white-muted)', marginBottom: 32 }}>The collection piece you requested does not exist or has been archived.</p>
        <Link to="/shop" className="btn-primary">Return to Shop</Link>
      </div>
    )
  }

  const wished = isWishlisted(product.id)
  const related = getRelatedProducts(product, 4)

  const handleAddToCart = () => {
    addToCart(product, selectedSize, selectedColor, qty)
    setCartOpen(true)
    addToast(`CORRECT GUY! ${qty}x ${product.name} added to cart`)
  }

  const handleWishlistToggle = () => {
    toggleWishlist(product)
    addToast(wished ? 'Removed from wishlist' : 'CORRECT GUY! Added to wishlist', wished ? 'info' : 'success')
  }

  return (
    <div className="page-hero-section" style={{ background: 'var(--color-black)', minHeight: '100vh', color: '#fff' }}>
      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '24px 24px 80px 24px' }}>
        <Breadcrumbs crumbs={[
          { label: 'Home', href: '/' },
          { label: 'Shop', href: '/shop' },
          { label: product.category, href: `/shop?cat=${product.category}` },
          { label: product.name }
        ]} />

        {/* Product Details Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, marginTop: 24 }} className="product-page-grid">
          {/* Gallery Column */}
          <div>
            <div style={{ background: 'var(--color-black-card)', border: '1px solid var(--color-black-border)', overflow: 'hidden', aspectRatio: '3/4', marginBottom: 16 }}>
              <img
                src={product.images[selectedImg]}
                alt={product.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            {/* Thumbnail Row */}
            <div style={{ display: 'grid', gridTemplateColumns: `repeat(${product.images.length}, 1fr)`, gap: 12 }}>
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImg(idx)}
                  style={{
                    background: 'var(--color-black-card)',
                    border: selectedImg === idx ? '1px solid var(--color-gold)' : '1px solid var(--color-black-border)',
                    aspectRatio: '3/4',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    padding: 0,
                    transition: 'border var(--transition-fast)',
                  }}
                >
                  <img src={img} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </div>

          {/* Info Column */}
          <div>
            {product.badge && (
              <span style={{ display: 'inline-block', background: 'var(--color-gold)', color: '#0a0a0a', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', padding: '4px 12px', marginBottom: 16 }}>
                {product.badge}
              </span>
            )}
            <p style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: 8 }}>{product.brand}</p>
            <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: 'clamp(2rem, 4vw, 3rem)', letterSpacing: '0.04em', textTransform: 'uppercase', lineHeight: 1.1, marginBottom: 16 }}>{product.name}</h1>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: 24, marginBottom: 24, flexWrap: 'wrap' }}>
              <span style={{ fontSize: '1.8rem', fontWeight: 700, color: 'var(--color-white)' }}>${product.price}</span>
              {product.oldPrice && (
                <span style={{ fontSize: '1.3rem', color: 'var(--color-white-muted)', textDecoration: 'line-through' }}>${product.oldPrice}</span>
              )}
              <ReviewStars rating={product.rating} count={product.reviews} />
              <span style={{ background: 'rgba(201,168,76,0.15)', color: 'var(--color-gold)', fontSize: '0.62rem', fontWeight: 700, letterSpacing: '0.12em', padding: '4px 12px', textTransform: 'uppercase' }}>
                ✦ CORRECT GUY CHOICE
              </span>
            </div>

            <p style={{ color: 'var(--color-white-muted)', fontSize: '0.95rem', lineHeight: 1.7, marginBottom: 32 }}>
              {product.description}
            </p>

            {/* Colors Select */}
            {product.colors && product.colors.length > 0 && (
              <div style={{ marginBottom: 28 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-white-muted)' }}>Color: {selectedColor}</span>
                </div>
                <div style={{ display: 'flex', gap: 10 }}>
                  {product.colors.map((color, idx) => (
                    <button
                      key={color}
                      onClick={() => {
                        setSelectedColor(color)
                        if (idx < product.images.length) {
                          setSelectedImg(idx)
                        }
                      }}
                      title={color}
                      style={{
                        width: 32, height: 32, borderRadius: '50%',
                        background: product.colorHex?.[idx] || '#ccc',
                        border: selectedColor === color ? '2px solid var(--color-gold)' : '2px solid transparent',
                        padding: 2, cursor: 'pointer', outline: 'none',
                        transition: 'transform 0.15s',
                        transform: selectedColor === color ? 'scale(1.15)' : 'scale(1)',
                      }}
                    >
                      <span style={{ display: 'block', width: '100%', height: '100%', borderRadius: '50%', border: '1px solid rgba(0,0,0,0.1)' }} />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Sizes Select */}
            {product.sizes && product.sizes.length > 0 && (
              <div style={{ marginBottom: 32 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 10 }}>
                  <span style={{ fontSize: '0.72rem', fontWeight: 700, letterSpacing: '0.15em', textTransform: 'uppercase', color: 'var(--color-white-muted)' }}>Size: {selectedSize}</span>
                  <button
                    onClick={() => setSizeModalOpen(true)}
                    style={{ fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-gold)', background: 'none', border: 'none', cursor: 'pointer' }}
                  >
                    Size Guide
                  </button>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}>
                  {product.sizes.map(size => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      style={{
                        padding: '12px 20px',
                        border: `1px solid ${selectedSize === size ? 'var(--color-gold)' : 'var(--color-black-border)'}`,
                        background: selectedSize === size ? 'rgba(201,168,76,0.12)' : 'var(--color-black-card)',
                        color: selectedSize === size ? 'var(--color-gold)' : 'var(--color-white)',
                        fontFamily: 'var(--font-body)', fontSize: '0.8rem', fontWeight: 600,
                        cursor: 'pointer', transition: 'all 0.15s', minWidth: 64,
                      }}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Quantity Selector */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 40 }} className="add-cart-qty-row">
              <div style={{
                display: 'flex', alignItems: 'center',
                border: '1px solid var(--color-black-border)',
                background: 'var(--color-black-card)',
              }}>
                <button onClick={() => setQty(q => Math.max(1, q - 1))} style={{ padding: '14px 20px', color: '#fff', fontSize: '1.2rem', cursor: 'pointer' }}>−</button>
                <span style={{ fontSize: '0.9rem', width: 24, textAlign: 'center' }}>{qty}</span>
                <button onClick={() => setQty(q => q + 1)} style={{ padding: '14px 20px', color: '#fff', fontSize: '1.2rem', cursor: 'pointer' }}>+</button>
              </div>

              <button onClick={handleAddToCart} className="btn-primary" style={{ flex: 1, justifyContent: 'center' }}>
                Add to Cart
              </button>

              <button
                onClick={handleWishlistToggle}
                style={{
                  width: 52,
                  border: `1px solid ${wished ? 'var(--color-gold)' : 'var(--color-black-border)'}`,
                  background: wished ? 'rgba(201,168,76,0.12)' : 'var(--color-black-card)',
                  color: wished ? 'var(--color-gold)' : '#fff',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}
                aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                <svg width="20" height="20" fill={wished ? '#c9a84c' : 'none'} viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              </button>
            </div>

            {/* Info Tabs */}
            <div style={{ borderTop: '1px solid var(--color-black-border)', paddingTop: 24 }}>
              <div style={{ display: 'flex', gap: 32, borderBottom: '1px solid var(--color-black-border)', paddingBottom: 12, marginBottom: 16 }}>
                {['description', 'materials', 'care'].map(tab => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                      color: activeTab === tab ? 'var(--color-gold)' : 'var(--color-white-muted)',
                      borderBottom: activeTab === tab ? '1px solid var(--color-gold)' : '1px solid transparent',
                      paddingBottom: 4, marginBottom: -13, cursor: 'pointer', transition: 'color 0.15s',
                    }}
                  >
                    {tab}
                  </button>
                ))}
              </div>
              <div style={{ color: 'var(--color-white-muted)', fontSize: '0.9rem', lineHeight: 1.6, minHeight: 80 }}>
                {activeTab === 'description' && product.description}
                {activeTab === 'materials' && (
                  <div>
                    <p style={{ fontWeight: 600, color: '#fff', marginBottom: 4 }}>Fabric Content:</p>
                    <p>{product.materials}</p>
                  </div>
                )}
                {activeTab === 'care' && (
                  <div>
                    <p style={{ fontWeight: 600, color: '#fff', marginBottom: 4 }}>Care Instructions:</p>
                    <p>{product.care}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div style={{ borderTop: '1px solid var(--color-black-border)', marginTop: 96, paddingTop: 64 }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 40, textAlign: 'center' }}>
              Complete the Look
            </h2>
            <div className="products-grid" style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}>
              {related.map((p, idx) => (
                <ProductCard key={p.id} product={p} delay={idx * 100} />
              ))}
            </div>
          </div>
        )}
      </div>

      {sizeModalOpen && <SizeGuideModal onClose={() => setSizeModalOpen(false)} />}
    </div>
  )
}
