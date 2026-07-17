import PageHero from '../components/PageHero'
import Breadcrumbs from '../components/Breadcrumbs'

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

export default function SizeGuidePage() {
  return (
    <div style={{ background: 'var(--color-black)', minHeight: '100vh' }}>
      <PageHero
        eyebrow="Help Center"
        title="Size Guide"
        subtitle="Measurement tables and instructions for an impeccable fit."
      />

      <div style={{ maxWidth: 900, margin: '0 auto', padding: '0 24px 80px 24px' }}>
        <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'Size Guide' }]} />

        {/* Instructions */}
        <div style={{ background: 'var(--color-black-card)', border: '1px solid var(--color-black-border)', padding: 32, margin: '32px 0 48px 0' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>How to Measure</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }} className="measure-tips-grid">
            <div>
              <p style={{ color: 'var(--color-gold)', fontWeight: 600, fontSize: '0.85rem', marginBottom: 4 }}>1. Chest / Bust</p>
              <p style={{ color: 'var(--color-white-muted)', fontSize: '0.8rem', lineHeight: 1.6 }}>Measure under arms around the fullest part of the chest, keeping the tape horizontal.</p>
            </div>
            <div>
              <p style={{ color: 'var(--color-gold)', fontWeight: 600, fontSize: '0.85rem', marginBottom: 4 }}>2. Waist</p>
              <p style={{ color: 'var(--color-white-muted)', fontSize: '0.8rem', lineHeight: 1.6 }}>Measure around the narrowest part of your waistline (typically where your body bends side to side).</p>
            </div>
            <div>
              <p style={{ color: 'var(--color-gold)', fontWeight: 600, fontSize: '0.85rem', marginBottom: 4 }}>3. Hips</p>
              <p style={{ color: 'var(--color-white-muted)', fontSize: '0.8rem', lineHeight: 1.6 }}>Measure around the fullest part of your hips, keeping the tape parallel to the floor.</p>
            </div>
          </div>
        </div>

        {/* Charts */}
        {['tops', 'bottoms'].map(type => (
          <div key={type} style={{ marginBottom: 48 }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: 16 }}>
              {type.charAt(0).toUpperCase() + type.slice(1)} Size Chart
            </h2>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-black-border)' }}>
                    {Object.keys(SIZE_DATA[type][0]).map(col => (
                      <th key={col} style={{ padding: '12px', textAlign: 'left', fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-white-muted)' }}>
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SIZE_DATA[type].map((row, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', background: i % 2 === 0 ? 'rgba(255,255,255,0.02)' : 'transparent' }}>
                      {Object.values(row).map((val, j) => (
                        <td key={j} style={{ padding: '12px', color: j === 0 ? 'var(--color-white)' : 'var(--color-white-muted)', fontWeight: j === 0 ? 600 : 400 }}>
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
    </div>
  )
}
