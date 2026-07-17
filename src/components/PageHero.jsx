export default function PageHero({ eyebrow, title, subtitle, bgImage, align = 'center', height = '42vh' }) {
  return (
    <section
      style={{
        position: 'relative',
        height,
        minHeight: 280,
        display: 'flex',
        alignItems: 'center',
        justifyContent: align === 'center' ? 'center' : 'flex-start',
        overflow: 'hidden',
        marginTop: 104, // account for announcement bar + navbar
      }}
    >
      {bgImage && (
        <div
          style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url(${bgImage})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            filter: 'brightness(0.3)',
          }}
        />
      )}
      <div
        style={{
          position: 'absolute', inset: 0,
          background: bgImage
            ? 'linear-gradient(to bottom, rgba(10,10,10,0.4), rgba(10,10,10,0.7))'
            : 'linear-gradient(135deg, #111 0%, #0a0a0a 100%)',
          borderBottom: '1px solid var(--color-black-border)',
        }}
      />
      <div
        style={{
          position: 'relative', zIndex: 2,
          textAlign: align,
          padding: '48px 24px',
          maxWidth: align === 'center' ? 700 : 900,
          margin: align === 'center' ? '0 auto' : '0 0 0 64px',
          animation: 'fadeInUp 0.7s ease both',
        }}
      >
        {eyebrow && (
          <p style={{
            fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.28em',
            textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: 12,
          }}>
            {eyebrow}
          </p>
        )}
        <h1 style={{
          fontFamily: 'var(--font-heading)',
          fontSize: 'clamp(2.5rem, 6vw, 5rem)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          color: 'var(--color-white)',
          lineHeight: 1,
          marginBottom: subtitle ? 16 : 0,
        }}>
          {title}
        </h1>
        {subtitle && (
          <p style={{
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            color: 'var(--color-white-muted)',
            fontSize: '1.05rem',
          }}>
            {subtitle}
          </p>
        )}
      </div>
    </section>
  )
}
