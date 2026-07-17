import { useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../context/AppContext'

const NAV_GROUPS = [
  {
    label: 'Shop', href: '/shop',
    sub: [
      { label: 'All Products', href: '/shop' },
      { label: 'Men', href: '/shop?cat=Men' },
      { label: 'Women', href: '/shop?cat=Women' },
      { label: 'Accessories', href: '/shop?cat=Accessories' },
      { label: 'Sale', href: '/shop?sale=true' },
    ],
  },
  { label: 'Collections', href: '/collections' },
  { label: 'Lookbook', href: '/lookbook' },
  { label: 'About', href: '/about' },
]

export default function MobileMenu({ open, onClose }) {
  const { pathname } = useLocation()
  const { cartCount, setCartOpen, wishlist, user } = useApp()

  useEffect(() => {
    if (open) document.body.style.overflow = 'hidden'
    else document.body.style.overflow = ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Close on route change
  useEffect(() => { onClose() }, [pathname])

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0, zIndex: 1200,
          background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)',
          opacity: open ? 1 : 0, pointerEvents: open ? 'all' : 'none',
          transition: 'opacity 0.3s ease',
        }}
      />
      {/* Drawer */}
      <nav
        role="navigation"
        aria-label="Mobile navigation"
        style={{
          position: 'fixed', top: 0, left: 0, bottom: 0, width: 'min(340px, 90vw)',
          background: 'var(--color-black-soft)',
          borderRight: '1px solid var(--color-black-border)',
          zIndex: 1201,
          transform: open ? 'translateX(0)' : 'translateX(-100%)',
          transition: 'transform 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          display: 'flex', flexDirection: 'column',
          overflowY: 'auto',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 24px', borderBottom: '1px solid var(--color-black-border)' }}>
          <Link to="/" style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', letterSpacing: '0.15em', color: 'var(--color-white)' }}>
            ARM<span style={{ color: 'var(--color-gold)' }}>A</span>RIO
          </Link>
          <button onClick={onClose} style={{ background: 'none', border: 'none', color: 'var(--color-white-muted)', cursor: 'pointer', padding: 4 }} aria-label="Close menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8}>
              <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        {/* Nav links */}
        <div style={{ flex: 1, padding: '24px 0' }}>
          {NAV_GROUPS.map(group => (
            <div key={group.label} style={{ marginBottom: 4 }}>
              <Link
                to={group.href}
                style={{
                  display: 'block', padding: '14px 24px',
                  fontFamily: 'var(--font-heading)', fontSize: '1.6rem',
                  letterSpacing: '0.08em', textTransform: 'uppercase',
                  color: pathname === group.href ? 'var(--color-gold)' : 'var(--color-white)',
                  borderLeft: pathname === group.href ? '2px solid var(--color-gold)' : '2px solid transparent',
                  transition: 'color 0.15s, border-color 0.15s',
                }}
              >
                {group.label}
              </Link>
              {group.sub && (
                <div style={{ paddingLeft: 32, paddingBottom: 8 }}>
                  {group.sub.map(s => (
                    <Link
                      key={s.label}
                      to={s.href}
                      style={{
                        display: 'block', padding: '7px 0',
                        fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase',
                        color: 'var(--color-white-muted)',
                      }}
                    >
                      {s.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Bottom actions */}
        <div style={{ padding: '20px 24px', borderTop: '1px solid var(--color-black-border)', display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Link to="/account" style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--color-white-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" /><circle cx="12" cy="7" r="4" /></svg>
            {user ? user.name : 'Sign In'}
          </Link>
          <Link to="/wishlist" style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--color-white-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" /></svg>
            Wishlist {wishlist.length > 0 && `(${wishlist.length})`}
          </Link>
          <button
            onClick={() => { onClose(); setCartOpen(true) }}
            style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--color-white-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', background: 'none', border: 'none', cursor: 'pointer', padding: 0 }}
          >
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" /><line x1="3" y1="6" x2="21" y2="6" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
            Cart {cartCount > 0 && `(${cartCount})`}
          </button>
          <Link to="/contact" style={{ display: 'flex', alignItems: 'center', gap: 10, color: 'var(--color-white-muted)', fontSize: '0.8rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
            Contact
          </Link>
        </div>
      </nav>
    </>
  )
}
