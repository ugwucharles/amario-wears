import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PRODUCTS } from '../data/products'
import PageHero from '../components/PageHero'
import FilterSidebar from '../components/FilterSidebar'
import ProductCard from '../components/ProductCard'
import Breadcrumbs from '../components/Breadcrumbs'

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [filters, setFilters] = useState({
    categories: [],
    sizes: [],
    priceRange: null,
    onSaleOnly: false,
  })
  const [sortBy, setSortBy] = useState('featured')

  // Sync query parameters to filter state
  useEffect(() => {
    const catParam = searchParams.get('cat')
    const saleParam = searchParams.get('sale')
    
    setFilters(prev => ({
      ...prev,
      categories: catParam ? [catParam] : [],
      onSaleOnly: saleParam === 'true',
    }))
  }, [searchParams])

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters)
    
    // Sync to search params if needed
    const params = {}
    if (newFilters.categories.length === 1) {
      params.cat = newFilters.categories[0]
    }
    if (newFilters.onSaleOnly) {
      params.sale = 'true'
    }
    setSearchParams(params)
  }

  const handleClearAll = () => {
    setFilters({
      categories: [],
      sizes: [],
      priceRange: null,
      onSaleOnly: false,
    })
    setSearchParams({})
  }

  // Filter & Sort Logic
  const filteredProducts = PRODUCTS.filter(product => {
    // Category check
    if (filters.categories.length > 0 && !filters.categories.includes(product.category)) {
      return false
    }
    // Size check
    if (filters.sizes.length > 0) {
      const hasSize = product.sizes?.some(s => filters.sizes.includes(s))
      if (!hasSize) return false
    }
    // Price check
    if (filters.priceRange) {
      const { min, max } = filters.priceRange
      if (product.price < min || product.price > max) {
        return false
      }
    }
    // Sale check
    if (filters.onSaleOnly && !product.oldPrice) {
      return false
    }
    return true
  }).sort((a, b) => {
    if (sortBy === 'price-asc') return a.price - b.price
    if (sortBy === 'price-desc') return b.price - a.price
    if (sortBy === 'rating') return b.rating - a.rating
    return b.featured ? 1 : -1 // default is featured first
  })

  return (
    <div style={{ background: 'var(--color-black)', minHeight: '100vh' }}>
      <PageHero
        eyebrow="Collections"
        title="The Shop"
        subtitle="Meticulously crafted items for your capsule wardrobe."
      />

      <div style={{ maxWidth: 1400, margin: '0 auto', padding: '0 24px 64px 24px' }}>
        <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'Shop' }]} />

        {/* Top Control Bar */}
        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          borderBottom: '1px solid var(--color-black-border)', paddingBottom: 16, marginBottom: 32,
          flexWrap: 'wrap', gap: 16,
        }}>
          <p style={{ fontSize: '0.85rem', color: 'var(--color-white-muted)' }}>
            Showing {filteredProducts.length} of {PRODUCTS.length} pieces
          </p>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-white-muted)' }}>
              Sort By:
            </span>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              style={{
                background: 'var(--color-black-card)',
                border: '1px solid var(--color-black-border)',
                color: 'var(--color-white)',
                padding: '8px 16px',
                fontSize: '0.8rem',
                fontFamily: 'var(--font-body)',
                outline: 'none',
                cursor: 'pointer',
              }}
            >
              <option value="featured">Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>

        {/* Content Layout */}
        <div style={{ display: 'flex', gap: 48, alignItems: 'flex-start' }} className="shop-layout-container">
          <FilterSidebar
            filters={filters}
            onChange={handleFilterChange}
            onClear={handleClearAll}
          />

          {/* Product Grid */}
          <div style={{ flex: 1 }}>
            {filteredProducts.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '80px 24px', border: '1px solid var(--color-black-border)', background: 'var(--color-black-soft)' }}>
                <p style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', fontSize: '1.2rem', color: 'var(--color-white-muted)', marginBottom: 16 }}>
                  No pieces matched your selected filters.
                </p>
                <button className="btn-outline" onClick={handleClearAll}>
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="products-grid" style={{ gridTemplateColumns: 'repeat(3, 1fr)', gap: '32px var(--space-md)', width: '100%' }}>
                {filteredProducts.map((product, idx) => (
                  <ProductCard key={product.id} product={product} delay={idx * 50} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
