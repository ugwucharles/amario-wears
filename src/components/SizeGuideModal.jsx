import { useEffect } from 'react'

const SIZE_DATA = {
  tops: [
    { size: 'XS', chest: '32–34"', waist: '25–27"', hip: '35–37"' },
    { size: 'S',  chest: '34–36"', waist: '27–29"', hip: '37–39"' },
    { size: 'M',  chest: '36–38"', waist: '29–31"', hip: '39–41"' },
    { size: 'L',  chest: '38–41"', waist: '31–34"', hip: '41–44"' },
    { size: 'XL', chest: '41–44"', waist: '34–37"', hip: '44–47"' },
    { size: 'XXL',chest: '44–47"', waist: '37–40"', hip: '47–50"' },
  ],
  bottoms: [
    { size: 'XS', waist: '24–26"', hip: '34–36"', inseam: '30"' },
    { size: 'S',  waist: '26–28"', hip: '36–38"', inseam: '30"' },
    { size: 'M',  waist: '28–30"', hip: '38–40"', inseam: '31"' },
    { size: 'L',  waist: '30–33"', hip: '40–43"', inseam: '31"' },
    { size: 'XL', waist: '33–36"', hip: '43–46"', inseam: '32"' },
    { size: 'XXL',waist: '36–39"', hip: '46–49"', inseam: '32"' },
  ],
}

export default function SizeGuideModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const handler = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', handler)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handler)
    }
  }, [onClose])

  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.8)', zIndex: 2000, backdropFilter: 'blur(6px)' }} />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="size-guide-title"
        style={{
          position: 'fixed', top: '50%', left: '50%',
          transform: 'translate(-50%,-50%)',
          zIndex: 2001,
          background: 'var(--color-black-soft)',
          border: '1px solid var(--color-black-border)',
          width: 'min(700px, 95vw)',
          maxHeight: '85vh',
          overflowY: 'auto',
          padding: 40,
          animation: 'fadeInUp 0.3s ease',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28 }}>
          <div>
            <p style={{ fontSize: '0.68rem', color: 'var(--color-gold)', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 6 }}>Reference</p>
            <h2 id="size-guide-title" style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', letterSpacing: '0.08em' }}>Size Guide</h2>
          </div>
          <button onClick={onClose} style={{ color: 'var(--color-white-muted)', background: 'none', border: 'none', cursor: 'pointer', fontSize: 24 }}>✕</button>
        </div>

        <p style={{ color: 'var(--color-white-muted)', fontSize: '0.875rem', marginBottom: 28, lineHeight: 1.6 }}>
          All measurements are in inches. For the best fit, measure yourself and compare to the size chart below. When between sizes, size up for a relaxed fit or down for a more tailored look.
        </p>

        {['tops', 'bottoms'].map(type => (
          <div key={type} style={{ marginBottom: 32 }}>
            <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: 14 }}>
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-black-border)' }}>
                    {Object.keys(SIZE_DATA[type][0]).map(col => (
                      <th key={col} style={{ padding: '10px 12px', textAlign: 'left', fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-white-muted)' }}>
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SIZE_DATA[type].map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                      {Object.values(row).map((val, j) => (
                        <td key={j} style={{ padding: '10px 12px', color: j === 0 ? 'var(--color-white)' : 'var(--color-white-muted)', fontWeight: j === 0 ? 600 : 400 }}>
                          {val}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}
