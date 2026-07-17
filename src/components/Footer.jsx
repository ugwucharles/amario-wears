import { Link } from 'react-router-dom'

const FOOTER_SECTIONS = [
  {
    title: 'Shop',
    links: [
      { label: 'New Arrivals', href: '/shop' },
      { label: 'Men', href: '/shop?cat=Men' },
      { label: 'Women', href: '/shop?cat=Women' },
      { label: 'Accessories', href: '/shop?cat=Accessories' },
      { label: 'Collections', href: '/collections' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'Our Story', href: '/about' },
      { label: 'Sustainability', href: '/about' },
      { label: 'Lookbook', href: '/lookbook' },
    ],
  },
  {
    title: 'Support',
    links: [
      { label: 'Contact Us', href: '/contact' },
      { label: 'Sizing Guide', href: '/size-guide' },
      { label: 'FAQ', href: '/faq' },
      { label: 'Returns', href: '/faq' },
    ],
  },
]

const SOCIAL_LINKS = [
  {
    label: 'Instagram',
    icon: (
      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    label: 'Pinterest',
    icon: (
      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path d="M12 2C6.477 2 2 6.477 2 12c0 4.236 2.636 7.855 6.356 9.312-.088-.791-.167-2.005.035-2.868.181-.78 1.172-4.97 1.172-4.97s-.299-.598-.299-1.482c0-1.388.806-2.428 1.808-2.428.853 0 1.267.64 1.267 1.408 0 .858-.546 2.14-.828 3.33-.236.995.499 1.806 1.476 1.806 1.771 0 3.136-1.867 3.136-4.563 0-2.386-1.715-4.054-4.163-4.054-2.836 0-4.498 2.127-4.498 4.326 0 .856.33 1.775.74 2.275.082.099.094.186.07.287-.075.314-.243.995-.276 1.134-.044.183-.145.222-.334.134-1.249-.581-2.03-2.407-2.03-3.874 0-3.154 2.292-6.052 6.608-6.052 3.469 0 6.165 2.473 6.165 5.776 0 3.447-2.173 6.22-5.19 6.22-1.013 0-1.966-.527-2.292-1.148l-.623 2.378c-.226.869-.835 1.958-1.244 2.621.937.29 1.931.446 2.962.446 5.523 0 10-4.477 10-10S17.523 2 12 2z" />
      </svg>
    ),
  },
  {
    label: 'TikTok',
    icon: (
      <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8}>
        <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V8.69a8.18 8.18 0 004.77 1.52V6.75a4.85 4.85 0 01-1-.06z" />
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="footer" aria-label="Site footer">
      <div className="footer__inner">
        <div className="footer__top" style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '48px' }}>
          {/* Brand */}
          <div>
            <div className="footer__brand-logo">ARM<span>A</span>RIO</div>
            <p className="footer__brand-desc">
              Luxury clothing crafted with intention. Small batches, natural fibres,
              and silhouettes that endure beyond seasons.
            </p>
            <div className="footer__socials">
              {SOCIAL_LINKS.map(s => (
                <a
                  key={s.label}
                  href="#"
                  className="footer__social-btn"
                  aria-label={s.label}
                  id={`footer-social-${s.label.toLowerCase()}`}
                  onClick={(e) => { e.preventDefault(); alert('Social channels coming soon!') }}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {FOOTER_SECTIONS.map(section => (
            <div key={section.title}>
              <h3 className="footer__col-title">{section.title}</h3>
              <ul className="footer__col-links">
                {section.links.map(link => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      id={`footer-link-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom */}
        <div className="footer__bottom">
          <p className="footer__copyright">
            © {new Date().getFullYear()} ARMARIO Luxury Fashion House. All rights reserved.
          </p>
          <div className="footer__legal-links">
            <Link to="/faq" id="footer-privacy">Privacy</Link>
            <Link to="/faq" id="footer-terms">Terms</Link>
            <Link to="/faq" id="footer-cookies">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
