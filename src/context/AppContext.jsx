import { createContext, useContext, useState, useEffect, useCallback } from 'react'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  // ── Cart ──────────────────────────────────────────────────────
  const [cartItems, setCartItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('armario_cart')) || [] }
    catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('armario_cart', JSON.stringify(cartItems))
  }, [cartItems])

  const addToCart = useCallback((product, size, color, qty = 1) => {
    setCartItems(prev => {
      const key = `${product.id}-${size}-${color}`
      const existing = prev.find(i => i.key === key)
      if (existing) {
        return prev.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i)
      }
      return [...prev, { ...product, size, color, qty, key }]
    })
  }, [])

  const updateCartQty = useCallback((key, delta) => {
    setCartItems(prev =>
      prev.map(i => i.key === key ? { ...i, qty: Math.max(1, i.qty + delta) } : i)
    )
  }, [])

  const removeFromCart = useCallback((key) => {
    setCartItems(prev => prev.filter(i => i.key !== key))
  }, [])

  const clearCart = useCallback(() => setCartItems([]), [])

  const cartCount = cartItems.reduce((s, i) => s + i.qty, 0)
  const cartTotal = cartItems.reduce((s, i) => s + i.price * i.qty, 0)

  // ── Wishlist ──────────────────────────────────────────────────
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('armario_wishlist')) || [] }
    catch { return [] }
  })

  useEffect(() => {
    localStorage.setItem('armario_wishlist', JSON.stringify(wishlist))
  }, [wishlist])

  const toggleWishlist = useCallback((product) => {
    setWishlist(prev =>
      prev.find(p => p.id === product.id)
        ? prev.filter(p => p.id !== product.id)
        : [...prev, product]
    )
  }, [])

  const isWishlisted = useCallback((id) => wishlist.some(p => p.id === id), [wishlist])

  const moveToCart = useCallback((product) => {
    addToCart(product, product.sizes?.[0] || 'One Size', product.colors?.[0] || 'Default')
    setWishlist(prev => prev.filter(p => p.id !== product.id))
  }, [addToCart])

  // ── Cart Drawer ───────────────────────────────────────────────
  const [cartOpen, setCartOpen] = useState(false)

  // ── Toast notifications ───────────────────────────────────────
  const [toasts, setToasts] = useState([])

  const addToast = useCallback((message, type = 'success') => {
    const id = Date.now()
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3500)
  }, [])

  // ── Auth (mock) ───────────────────────────────────────────────
  const [user, setUser] = useState(null)

  const login = useCallback((email) => {
    setUser({ email, name: email.split('@')[0] })
  }, [])

  const logout = useCallback(() => setUser(null), [])

  return (
    <AppContext.Provider value={{
      // Cart
      cartItems, addToCart, updateCartQty, removeFromCart, clearCart,
      cartCount, cartTotal, cartOpen, setCartOpen,
      // Wishlist
      wishlist, toggleWishlist, isWishlisted, moveToCart,
      // Toasts
      toasts, addToast,
      // Auth
      user, login, logout,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export const useApp = () => {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used inside AppProvider')
  return ctx
}
