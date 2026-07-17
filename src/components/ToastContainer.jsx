import { useApp } from '../context/AppContext'

export default function ToastContainer() {
  const { toasts } = useApp()
  return (
    <div style={{
      position: 'fixed', bottom: 28, left: '50%', transform: 'translateX(-50%)',
      zIndex: 3000, display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'center', pointerEvents: 'none',
    }}>
      {toasts.map(t => (
        <div
          key={t.id}
          style={{
            padding: '12px 24px',
            background: t.type === 'success' ? 'var(--color-gold)' : 'var(--color-black-card)',
            color: t.type === 'success' ? 'var(--color-black)' : 'var(--color-white)',
            border: '1px solid ' + (t.type === 'success' ? 'var(--color-gold)' : 'var(--color-black-border)'),
            fontSize: '0.78rem', fontWeight: 600, letterSpacing: '0.08em',
            whiteSpace: 'nowrap', boxShadow: 'var(--shadow-card)',
            animation: 'fadeInUp 0.3s ease both',
          }}
        >
          {t.message}
        </div>
      ))}
    </div>
  )
}
