import { Link } from 'react-router-dom'
import { useApp } from '../context/AppContext'

export default function CartDrawer() {
  const {
    cartItems,
    updateCartQty,
    removeFromCart,
    cartOpen,
    setCartOpen,
    cartTotal,
  } = useApp()

  const totalQty = cartItems.reduce((s, i) => s + i.qty, 0)

  return (
    <>
      {/* Overlay */}
      <div
        className={`cart-overlay ${cartOpen ? 'open' : ''}`}
        onClick={() => setCartOpen(false)}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`cart-drawer ${cartOpen ? 'open' : ''}`}
        aria-label="Shopping cart"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="cart-drawer__header">
          <h2 className="cart-drawer__title">
            Your Cart {cartItems.length > 0 && `(${totalQty})`}
          </h2>
          <button
            className="navbar__icon-btn cart-drawer__close"
            onClick={() => setCartOpen(false)}
            aria-label="Close cart"
            id="cart-close-btn"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Body */}
        <div className="cart-drawer__body">
          {cartItems.length === 0 ? (
            <div className="cart-empty">
              <div className="cart-empty__icon" style={{ fontSize: '3rem', marginBottom: '1rem', opacity: 0.3 }}>🛍</div>
              <p className="cart-empty__text">Your cart is empty</p>
              <button
                className="btn-outline"
                onClick={() => setCartOpen(false)}
                id="cart-start-shopping-btn"
                style={{ marginTop: '1rem' }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cartItems.map(item => (
              <div key={item.key} className="cart-item" id={`cart-item-${item.id}`}>
                <img
                  src={item.images[0]}
                  alt={item.name}
                  className="cart-item__img"
                />
                <div className="cart-item__info">
                  <Link
                    to={`/product/${item.id}`}
                    onClick={() => setCartOpen(false)}
                    className="cart-item__name"
                    style={{ fontWeight: 500 }}
                  >
                    {item.name}
                  </Link>
                  <p className="cart-item__size" style={{ fontSize: '0.75rem', color: 'var(--color-white-muted)', marginTop: 2 }}>
                    Size: {item.size} / Color: {item.color}
                  </p>
                  <div className="cart-item__qty-row" style={{ marginTop: 12 }}>
                    <button
                      className="cart-item__qty-btn"
                      onClick={() => updateCartQty(item.key, -1)}
                      aria-label="Decrease quantity"
                      id={`cart-decrease-${item.id}`}
                    >
                      −
                    </button>
                    <span className="cart-item__qty">{item.qty}</span>
                    <button
                      className="cart-item__qty-btn"
                      onClick={() => updateCartQty(item.key, 1)}
                      aria-label="Increase quantity"
                      id={`cart-increase-${item.id}`}
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeFromCart(item.key)}
                      style={{
                        marginLeft: 'auto',
                        fontSize: '0.68rem',
                        color: 'var(--color-white-muted)',
                        background: 'none',
                        border: 'none',
                        cursor: 'pointer',
                        letterSpacing: '0.08em',
                        textTransform: 'uppercase',
                        transition: 'color 0.15s',
                      }}
                      onMouseEnter={e => e.target.style.color = '#c9a84c'}
                      onMouseLeave={e => e.target.style.color = 'var(--color-white-muted)'}
                      id={`cart-remove-${item.id}`}
                    >
                      Remove
                    </button>
                  </div>
                </div>
                <span className="cart-item__price">${(item.price * item.qty).toLocaleString()}</span>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cartItems.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-subtotal">
              <span className="cart-subtotal__label">Subtotal</span>
              <span className="cart-subtotal__amount">${cartTotal.toLocaleString()}</span>
            </div>
            <p style={{ fontSize: '0.72rem', color: 'var(--color-white-muted)', marginBottom: 'var(--space-md)', textAlign: 'center', letterSpacing: '0.05em' }}>
              Shipping &amp; taxes calculated at checkout
            </p>
            <button
              className="btn-checkout"
              id="cart-checkout-btn"
              onClick={() => {
                alert('Checkout system integration coming soon!')
              }}
            >
              Proceed to Checkout
            </button>
            <button className="btn-continue-shopping" onClick={() => setCartOpen(false)} id="cart-continue-btn">
              Continue Shopping
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
