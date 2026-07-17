import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { useApp } from '../context/AppContext'
import MobileMenu from './MobileMenu'

const NAV_LINKS = [
  { label: 'Shop', href: '/shop' },
  { label: 'Collections', href: '/collections' },
  { label: 'Lookbook', href: '/lookbook' },
  { label: 'About', href: '/about' },
]

export default function Navbar() {
  const { cartCount, setCartOpen, wishlist } = useApp()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchVal, setSearchVal] = useState('')

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        {/* Mobile menu trigger */}
        <button
          className="navbar__icon-btn mobile-only-hamburger"
          onClick={() => setMenuOpen(true)}
          aria-label="Open navigation menu"
          style={{ display: 'none' }} // Checked in CSS media query below
        >
          <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>

        {/* Logo */}
        <Link to="/" className="navbar__logo" aria-label="ARMARIO Home">
          ARM<span>A</span>RIO
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__links" aria-label="Main navigation">
          {NAV_LINKS.map(link => (
            <NavLink
              key={link.label}
              to={link.href}
              className={({ isActive }) => (isActive ? 'active-nav-link' : '')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          {/* Search */}
          <button
            className="navbar__icon-btn"
            onClick={() => setSearchOpen(s => !s)}
            aria-label="Search"
            id="navbar-search-btn"
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="22" y2="22" />
            </svg>
          </button>

          {/* Wishlist */}
          <Link to="/wishlist" className="navbar__icon-btn" aria-label="Wishlist" id="navbar-wishlist-btn">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {wishlist.length > 0 && (
              <span className="navbar__cart-badge" style={{ background: '#ffffff', color: '#0a0a0a' }}>
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Account */}
          <Link to="/account" className="navbar__icon-btn" aria-label="Account" id="navbar-account-btn">
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
          </Link>

          {/* Cart */}
          <button
            className="navbar__icon-btn"
            onClick={() => setCartOpen(true)}
            aria-label={`Shopping cart, ${cartCount} items`}
            id="navbar-cart-btn"
            style={{ position: 'relative' }}
          >
            <svg width="20" height="20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && (
              <span className="navbar__cart-badge">{cartCount}</span>
            )}
          </button>
        </div>
      </header>

      {/* Mobile Menu Drawer */}
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* Search Bar Overlay */}
      {searchOpen && (
        <div
          style={{
            position: 'fixed',
            top: scrolled ? 68 : 104,
            left: 0,
            right: 0,
            zIndex: 998,
            background: 'rgba(10,10,10,0.98)',
            backdropFilter: 'blur(20px)',
            borderBottom: '1px solid #1e1e1e',
            padding: '20px 24px',
            animation: 'fadeInUp 0.2s ease',
          }}
        >
          <div style={{ maxWidth: 600, margin: '0 auto', display: 'flex', gap: 12, alignItems: 'center' }}>
            <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#a0a0a0" strokeWidth={1.8}>
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="22" y2="22" />
            </svg>
            <input
              autoFocus
              value={searchVal}
              onChange={e => setSearchVal(e.target.value)}
              placeholder="Search for pieces, collections..."
              style={{
                flex: 1,
                background: 'none',
                border: 'none',
                outline: 'none',
                color: '#fff',
                fontSize: '1.1rem',
                fontFamily: 'var(--font-body)',
              }}
            />
            <button
              onClick={() => setSearchOpen(false)}
              style={{ color: '#a0a0a0', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.72rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </>
  )
}
