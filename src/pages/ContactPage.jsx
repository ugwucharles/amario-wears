import { useState } from 'react'
import { useApp } from '../context/AppContext'
import PageHero from '../components/PageHero'
import Breadcrumbs from '../components/Breadcrumbs'

export default function ContactPage() {
  const { addToast } = useApp()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name.trim() && email.trim() && message.trim()) {
      setSubmitted(true)
      addToast('Message sent! Our concierge will respond shortly.')
    }
  }

  return (
    <div style={{ background: 'var(--color-black)', minHeight: '100vh' }}>
      <PageHero
        eyebrow="Concierge"
        title="Contact Us"
        subtitle="Reach our client service team for styling inquiries, order help, and feedback."
      />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '0 24px 80px 24px' }}>
        <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'Contact' }]} />

        <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: 64, marginTop: 48 }} className="contact-grid">
          {/* Contact Form */}
          <div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 24 }}>Send a Message</h2>
            
            {submitted ? (
              <div style={{
                background: 'var(--color-black-card)',
                border: '1px solid var(--color-gold)',
                color: 'var(--color-gold)',
                padding: 32,
                fontFamily: 'var(--font-display)',
                fontStyle: 'italic',
                fontSize: '1.1rem',
                lineHeight: 1.6,
                textAlign: 'center',
              }}>
                ✦ Thank you. Your message has been received. Our concierge team responds to all inquiries within 12 hours.
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div>
                  <label htmlFor="contact-name" style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-white-muted)', marginBottom: 8 }}>Name</label>
                  <input
                    type="text"
                    id="contact-name"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                    style={{ width: '100%', padding: 12, background: 'var(--color-black-card)', border: '1px solid var(--color-black-border)', color: '#fff', fontSize: '0.9rem', outline: 'none' }}
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-white-muted)', marginBottom: 8 }}>Email Address</label>
                  <input
                    type="email"
                    id="contact-email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    required
                    style={{ width: '100%', padding: 12, background: 'var(--color-black-card)', border: '1px solid var(--color-black-border)', color: '#fff', fontSize: '0.9rem', outline: 'none' }}
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-white-muted)', marginBottom: 8 }}>Message</label>
                  <textarea
                    id="contact-message"
                    rows="6"
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    required
                    style={{ width: '100%', padding: 12, background: 'var(--color-black-card)', border: '1px solid var(--color-black-border)', color: '#fff', fontSize: '0.9rem', outline: 'none', resize: 'vertical', fontFamily: 'inherit' }}
                  />
                </div>
                <button type="submit" className="btn-primary" style={{ width: '100%', padding: 14, justifyContent: 'center', marginTop: 10 }}>
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>

          {/* Concierge Info */}
          <div>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 24 }}>Client Relations</h2>
            <p style={{ color: 'var(--color-white-muted)', fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 32 }}>
              Our concierge team is available to assist you with style guidance, sizing advice, delivery tracking, and returns management.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
              <div>
                <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: 4 }}>Hours of Operation</p>
                <p style={{ color: '#fff', fontSize: '0.9rem' }}>Monday – Friday: 9am – 6pm CET</p>
                <p style={{ color: 'var(--color-white-muted)', fontSize: '0.85rem' }}>Closed on European public holidays</p>
              </div>

              <div>
                <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: 4 }}>Direct Inquiries</p>
                <p style={{ color: '#fff', fontSize: '0.9rem' }}>Client Care: care@armario.com</p>
                <p style={{ color: '#fff', fontSize: '0.9rem' }}>Corporate &amp; Press: press@armario.com</p>
              </div>

              <div>
                <p style={{ fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: 4 }}>Paris Showroom</p>
                <p style={{ color: '#fff', fontSize: '0.9rem' }}>14 Rue de la Paix</p>
                <p style={{ color: 'var(--color-white-muted)', fontSize: '0.85rem' }}>75002 Paris, France</p>
                <p style={{ color: 'var(--color-white-muted)', fontSize: '0.85rem', fontStyle: 'italic', marginTop: 4 }}>(Visits by appointment only)</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
