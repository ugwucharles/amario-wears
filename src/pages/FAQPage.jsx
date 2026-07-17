import { useState } from 'react'
import PageHero from '../components/PageHero'
import Breadcrumbs from '../components/Breadcrumbs'

const FAQS = [
  {
    category: 'Orders & Shipping',
    items: [
      {
        q: 'Where do you ship?',
        a: 'We currently offer premium global shipping to over 80 countries. Standard shipping is complimentary on all orders over $200. Express shipping options are calculated at checkout.',
      },
      {
        q: 'How long will my order take to arrive?',
        a: 'Orders are processed within 1-2 business days. Standard shipping takes 3-7 business days depending on location, while express takes 1-3 business days. Delivery tracking numbers are sent via email as soon as items leave our facility.',
      },
      {
        q: 'Can I cancel or change an order after placement?',
        a: 'Because we process orders rapidly, cancellations or changes can only be made within 1 hour of purchase. Please contact our support team immediately at care@armario.com with your order number.',
      },
    ],
  },
  {
    category: 'Returns & Exchanges',
    items: [
      {
        q: 'What is your return policy?',
        a: 'We accept returns of unworn, unwashed garments with tags intact within 30 days of delivery. Returns are free for domestic orders. Please visit our online returns portal to generate a prepaid label.',
      },
      {
        q: 'How long do refunds take?',
        a: 'Once your return is received and inspected at our warehouse, we will approve the refund. The funds will be credited back to your original payment method within 5-10 business days.',
      },
    ],
  },
  {
    category: 'Product & Care',
    items: [
      {
        q: 'How should I care for my cashmere and silk pieces?',
        a: 'For cashmere, we recommend gentle hand washing in cold water with wool detergent, then laying flat to dry. For silk, dry clean only is highly recommended to preserve the natural lustre and architectural drape of the fibres.',
      },
      {
        q: 'Do you offer tailoring or alterations?',
        a: 'We do not offer in-house alterations, but we design our seams with generous allowances to facilitate clean alterations by any local premium dry cleaner or tailor.',
      },
    ],
  },
]

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState('')

  const toggleAccordion = (id) => {
    setOpenIndex(prev => prev === id ? '' : id)
  }

  return (
    <div style={{ background: 'var(--color-black)', minHeight: '100vh' }}>
      <PageHero
        eyebrow="Help Center"
        title="Frequently Asked Questions"
        subtitle="Quick answers to shipping, returns, sizing, and garment care."
      />

      <div style={{ maxWidth: 800, margin: '0 auto', padding: '0 24px 80px 24px' }}>
        <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'FAQ' }]} />

        <div style={{ marginTop: 32 }}>
          {FAQS.map(cat => (
            <div key={cat.category} style={{ marginBottom: 48 }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-gold)', marginBottom: 20, borderBottom: '1px solid var(--color-black-border)', paddingBottom: 10 }}>
                {cat.category}
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                {cat.items.map((item, idx) => {
                  const id = `${cat.category}-${idx}`
                  const isOpen = openIndex === id
                  return (
                    <div
                      key={idx}
                      style={{
                        background: 'var(--color-black-card)',
                        border: `1px solid ${isOpen ? 'var(--color-gold)' : 'var(--color-black-border)'}`,
                        transition: 'border 0.2s ease',
                      }}
                    >
                      <button
                        onClick={() => toggleAccordion(id)}
                        style={{
                          width: '100%',
                          padding: '20px 24px',
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'center',
                          textAlign: 'left',
                          color: '#fff',
                          fontWeight: 600,
                          fontSize: '0.95rem',
                          cursor: 'pointer',
                          background: 'none',
                          border: 'none',
                        }}
                      >
                        <span>{item.q}</span>
                        <span style={{ color: 'var(--color-gold)', fontSize: '1.2rem', transform: isOpen ? 'rotate(45deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }}>+</span>
                      </button>
                      
                      {isOpen && (
                        <div style={{
                          padding: '0 24px 24px 24px',
                          color: 'var(--color-white-muted)',
                          fontSize: '0.88rem',
                          lineHeight: 1.6,
                          animation: 'fadeIn 0.2s ease',
                        }}>
                          {item.a}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
