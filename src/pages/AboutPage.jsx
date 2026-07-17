import PageHero from '../components/PageHero'
import Breadcrumbs from '../components/Breadcrumbs'

export default function AboutPage() {
  return (
    <div style={{ background: 'var(--color-black)', minHeight: '100vh' }}>
      <PageHero
        eyebrow="Heritage"
        title="Our Story"
        subtitle="Quiet luxury, ethically sourced natural fibers, and timeless shapes."
      />

      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 24px 80px 24px' }}>
        <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'About' }]} />

        {/* Brand Quote */}
        <div style={{ textAlign: 'center', margin: '48px 0 64px 0' }}>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
            lineHeight: 1.4,
            color: 'var(--color-white)',
            maxWidth: 800,
            margin: '0 auto',
          }}>
            "We believe garment-making is a form of architectural conversation — one that coordinates form, substance, and human presence."
          </p>
          <div style={{ width: 60, height: 1, background: 'var(--color-gold)', margin: '24px auto' }} />
          <span style={{ fontSize: '0.72rem', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 600 }}>
            ARMARIO Atelier Concept
          </span>
        </div>

        {/* Story Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, marginBottom: 80 }} className="about-text-grid">
          <div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>
              The Genesis
            </h2>
            <p style={{ color: 'var(--color-white-muted)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: 16 }}>
              Founded in 2018 in Paris by a small collective of designers and tailors, ARMARIO arose out of frustration with the breakneck cycle of fast fashion. We set out to design clothes that have permanence — pieces you can wear for a decade, pass down, and love.
            </p>
            <p style={{ color: 'var(--color-white-muted)', fontSize: '0.95rem', lineHeight: 1.8 }}>
              Our name, meaning "closet" in Spanish, reflects this mission. We wish to help our clients curate a high-quality capsule wardrobe of architectural cuts, premium materials, and deep, quiet hues.
            </p>
          </div>
          <div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 16 }}>
              Uncompromised Detail
            </h2>
            <p style={{ color: 'var(--color-white-muted)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: 16 }}>
              We partner exclusively with small, family-owned ateliers in Portugal, Italy, and Scotland. By operating in small, numbered batches, we ensure minimal waste and allow our tailors to pay attention to every hand-rolled edge, every flat-felled seam, and every horn button.
            </p>
            <p style={{ color: 'var(--color-white-muted)', fontSize: '0.95rem', lineHeight: 1.8 }}>
              For us, materials are paramount. We use only GOTS-certified organic cotton, certified mulesing-free virgin wool, Grade-A Mongolian cashmere, and mulberry silk charms. If it does not come from nature, it does not enter our atelier.
            </p>
          </div>
        </div>

        {/* Pillars Grid */}
        <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 32, textAlign: 'center' }}>
          Our Foundations
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24, marginBottom: 64 }} className="about-pillars-grid">
          {[
            {
              title: 'Quiet Quality',
              desc: 'No massive logos. No flashy detailing. The luxury of our pieces speaks through the sweep of the drape, the texture of the weave, and the precision of the fit.',
            },
            {
              title: 'Atelier Ethics',
              desc: 'We support living wages, safe working environments, and fair trade. We visit our partner workspaces multiple times a year to verify that our high standards are met.',
            },
            {
              title: 'Full Circularity',
              desc: 'We offer a complimentary lifetime repairs warranty on all knitwear and tailoring. At the end of its life, return your garment for shop credit so we can recycle the fibres.',
            },
          ].map(p => (
            <div
              key={p.title}
              style={{
                background: 'var(--color-black-card)',
                border: '1px solid var(--color-black-border)',
                padding: 32,
              }}
            >
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.3rem', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: 12 }}>
                {p.title}
              </h3>
              <p style={{ color: 'var(--color-white-muted)', fontSize: '0.85rem', lineHeight: 1.7 }}>
                {p.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
