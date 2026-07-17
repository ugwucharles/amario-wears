import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

export default function Hero() {
  const bgRef = useRef(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    const img = new Image()
    img.src = '/images/hero_banner.jpg'
    img.onload = () => setLoaded(true)
  }, [])

  return (
    <section className="hero" aria-label="Hero">
      {/* Background */}
      <div
        ref={bgRef}
        className={`hero__bg ${loaded ? 'loaded' : ''}`}
        style={{ backgroundImage: `url('/images/hero_banner.jpg')` }}
        role="img"
        aria-label="ARMARIO luxury fashion campaign"
      />
      <div className="hero__overlay" />

      {/* Content */}
      <div className="hero__content">
        <p className="hero__eyebrow">Noir Saison — SS 2026</p>
        <h1 className="hero__title">
          Dressed<br />
          In<br />
          Silence
        </h1>
        <p className="hero__subtitle">
          Precision tailoring. Timeless silhouettes.<br />
          Crafted for the Correct Guy who speaks in subtleties.
        </p>
        <div className="hero__actions">
          <Link to="/shop" className="btn-primary" id="hero-shop-btn">
            Shop Collection
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
          <Link to="/about" className="btn-outline" id="hero-story-btn">
            Our Story
          </Link>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="hero__scroll-indicator" aria-hidden="true">
        <span>Scroll</span>
        <div className="hero__scroll-line" />
      </div>
    </section>
  )
}
