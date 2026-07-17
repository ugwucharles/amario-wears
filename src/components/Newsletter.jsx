import { useState } from 'react'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
    }
  }

  return (
    <section className="newsletter" aria-labelledby="newsletter-heading">
      <div className="newsletter__inner">
        <h2 className="newsletter__title" id="newsletter-heading">Join The Circle</h2>
        <p className="newsletter__subtitle">
          Early access, private events &amp; curated edits — exclusively for members.
        </p>

        {submitted ? (
          <div style={{
            padding: '20px',
            border: '1px solid var(--color-gold)',
            color: 'var(--color-gold)',
            fontFamily: 'var(--font-display)',
            fontStyle: 'italic',
            fontSize: '1.1rem',
            animation: 'fadeInUp 0.4s ease',
          }}>
            ✦ Welcome to the circle. Expect something beautiful in your inbox.
          </div>
        ) : (
          <form className="newsletter__form" onSubmit={handleSubmit} id="newsletter-form">
            <input
              type="email"
              id="newsletter-email"
              className="newsletter__input"
              placeholder="Your email address"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
              aria-label="Email address"
            />
            <button type="submit" className="newsletter__btn" id="newsletter-submit-btn">
              Subscribe
            </button>
          </form>
        )}

        <p className="newsletter__disclaimer">
          By subscribing, you agree to our Privacy Policy. Unsubscribe at any time.
        </p>
      </div>
    </section>
  )
}
