import { CATEGORIES, PRICE_RANGES, ALL_SIZES } from '../data/products'

export default function FilterSidebar({ filters, onChange, onClear }) {
  const toggle = (key, val) => {
    const cur = filters[key] || []
    onChange({ ...filters, [key]: cur.includes(val) ? cur.filter(x => x !== val) : [...cur, val] })
  }

  const setPrice = (range) => {
    const cur = filters.priceRange
    const same = cur && cur.label === range.label
    onChange({ ...filters, priceRange: same ? null : range })
  }

  const activeCount = [
    ...(filters.categories || []),
    ...(filters.sizes || []),
    filters.priceRange ? [1] : [],
    filters.onSaleOnly ? [1] : [],
  ].flat().length

  return (
    <aside style={{ minWidth: 220, maxWidth: 240, flexShrink: 0 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Filter</h2>
        {activeCount > 0 && (
          <button onClick={onClear} style={{ fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', background: 'none', border: 'none', cursor: 'pointer' }}>
            Clear All ({activeCount})
          </button>
        )}
      </div>

      {/* Category */}
      <FilterGroup title="Category">
        {CATEGORIES.map(cat => (
          <FilterCheckbox
            key={cat} label={cat}
            checked={(filters.categories || []).includes(cat)}
            onChange={() => toggle('categories', cat)}
          />
        ))}
      </FilterGroup>

      {/* Price */}
      <FilterGroup title="Price">
        {PRICE_RANGES.map(range => (
          <FilterCheckbox
            key={range.label} label={range.label}
            checked={filters.priceRange?.label === range.label}
            onChange={() => setPrice(range)}
          />
        ))}
      </FilterGroup>

      {/* Sizes */}
      <FilterGroup title="Size">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {ALL_SIZES.slice(0, 6).map(s => {
            const active = (filters.sizes || []).includes(s)
            return (
              <button
                key={s}
                onClick={() => toggle('sizes', s)}
                style={{
                  padding: '5px 12px',
                  border: `1px solid ${active ? 'var(--color-gold)' : 'var(--color-black-border)'}`,
                  background: active ? 'rgba(201,168,76,0.12)' : 'transparent',
                  color: active ? 'var(--color-gold)' : 'var(--color-white-muted)',
                  fontSize: '0.72rem', fontWeight: 600, letterSpacing: '0.08em',
                  cursor: 'pointer', transition: 'all 0.15s',
                }}
              >
                {s}
              </button>
            )
          })}
        </div>
      </FilterGroup>

      {/* Sale */}
      <FilterGroup title="Offers">
        <FilterCheckbox
          label="On Sale Only"
          checked={!!filters.onSaleOnly}
          onChange={() => onChange({ ...filters, onSaleOnly: !filters.onSaleOnly })}
        />
      </FilterGroup>
    </aside>
  )
}

function FilterGroup({ title, children }) {
  return (
    <div style={{ marginBottom: 28, paddingBottom: 28, borderBottom: '1px solid var(--color-black-border)' }}>
      <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--color-white-muted)', marginBottom: 14 }}>
        {title}
      </p>
      {children}
    </div>
  )
}

function FilterCheckbox({ label, checked, onChange }) {
  return (
    <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer', marginBottom: 10 }}>
      <span style={{
        width: 16, height: 16, border: `1px solid ${checked ? 'var(--color-gold)' : 'var(--color-black-border)'}`,
        background: checked ? 'var(--color-gold)' : 'transparent',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0, transition: 'all 0.15s',
      }}>
        {checked && <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#0a0a0a" strokeWidth={3}><polyline points="20 6 9 17 4 12" /></svg>}
      </span>
      <span style={{ fontSize: '0.85rem', color: checked ? 'var(--color-white)' : 'var(--color-white-muted)' }}>{label}</span>
    </label>
  )
}
