import { useState } from 'react'
import { useApp } from '../context/AppContext'
import PageHero from '../components/PageHero'
import Breadcrumbs from '../components/Breadcrumbs'

export default function AccountPage() {
  const { user, login, logout, addToast } = useApp()
  const [isLogin, setIsLogin] = useState(true)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email.trim() || !password.trim()) return

    if (isLogin) {
      login(email)
      addToast('Welcome back, CORRECT GUY! ' + email.split('@')[0])
    } else {
      if (!name.trim()) return
      login(email)
      addToast('CORRECT GUY! Account created successfully!')
    }
  }

  return (
    <div style={{ background: 'var(--color-black)', minHeight: '100vh' }}>
      <PageHero
        eyebrow="Dashboard"
        title="Your Account"
        subtitle={user ? `Welcome back, CORRECT GUY ${user.name}.` : "Sign in or create an account."}
      />

      <div style={{ maxWidth: 1000, margin: '0 auto', padding: '0 24px 80px 24px' }}>
        <Breadcrumbs crumbs={[{ label: 'Home', href: '/' }, { label: 'Account' }]} />

        {user ? (
          // Logged In Dashboard
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 2.2fr', gap: 48, marginTop: 32 }} className="account-grid">
            {/* Sidebar */}
            <div style={{ background: 'var(--color-black-card)', border: '1px solid var(--color-black-border)', padding: 32, alignSelf: 'flex-start' }}>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 12 }}>Profile</h2>
              <p style={{ color: '#fff', fontSize: '0.95rem', fontWeight: 600, marginBottom: 4 }}>{user.name}</p>
              <p style={{ color: 'var(--color-white-muted)', fontSize: '0.85rem', marginBottom: 24 }}>{user.email}</p>
              
              <div style={{ borderTop: '1px solid var(--color-black-border)', paddingTop: 16, marginBottom: 24 }}>
                <p style={{ fontSize: '0.72rem', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-white-muted)', marginBottom: 6 }}>Loyalty Status</p>
                <p style={{ color: 'var(--color-gold)', fontWeight: 700, fontSize: '0.9rem' }}>✦ Noir Circle — CORRECT GUY</p>
              </div>

              <button
                className="btn-outline"
                onClick={() => { logout(); addToast('Logged out successfully', 'info') }}
                style={{ width: '100%', padding: '10px 20px', fontSize: '0.7rem' }}
              >
                Log Out
              </button>
            </div>

            {/* Order History */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 24 }}>Order History</h2>
              
              <div style={{ overflowX: 'auto' }}>
                <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.85rem', textAlign: 'left' }}>
                  <thead>
                    <tr style={{ borderBottom: '1px solid var(--color-black-border)', color: 'var(--color-white-muted)' }}>
                      <th style={{ padding: '12px 8px', fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Order</th>
                      <th style={{ padding: '12px 8px', fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Date</th>
                      <th style={{ padding: '12px 8px', fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Status</th>
                      <th style={{ padding: '12px 8px', fontWeight: 600, fontSize: '0.68rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Total</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={{ padding: '16px 8px', fontWeight: 600, color: 'var(--color-gold)' }}>#AR-8120</td>
                      <td style={{ padding: '16px 8px', color: 'var(--color-white-muted)' }}>July 14, 2026</td>
                      <td style={{ padding: '16px 8px' }}>
                        <span style={{ background: 'rgba(0,180,0,0.15)', color: '#0f0', padding: '3px 10px', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Shipped</span>
                      </td>
                      <td style={{ padding: '16px 8px', color: '#fff', fontWeight: 600 }}>$485.00</td>
                    </tr>
                    <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
                      <td style={{ padding: '16px 8px', fontWeight: 600, color: 'var(--color-gold)' }}>#AR-6712</td>
                      <td style={{ padding: '16px 8px', color: 'var(--color-white-muted)' }}>Dec 12, 2025</td>
                      <td style={{ padding: '16px 8px' }}>
                        <span style={{ background: 'rgba(255,255,255,0.1)', color: 'var(--color-white-muted)', padding: '3px 10px', fontSize: '0.68rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase' }}>Delivered</span>
                      </td>
                      <td style={{ padding: '16px 8px', color: '#fff', fontWeight: 600 }}>$145.00</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        ) : (
          // Sign In Form
          <div style={{ maxWidth: 450, margin: '48px auto 0 auto', background: 'var(--color-black-card)', border: '1px solid var(--color-black-border)', padding: 40 }}>
            <div style={{ display: 'flex', gap: 24, marginBottom: 28, borderBottom: '1px solid var(--color-black-border)', paddingBottom: 16 }}>
              <button
                onClick={() => setIsLogin(true)}
                style={{
                  fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '0.08em', textTransform: 'uppercase',
                  color: isLogin ? 'var(--color-gold)' : 'var(--color-white-muted)', cursor: 'pointer',
                  borderBottom: isLogin ? '2px solid var(--color-gold)' : '2px solid transparent', paddingBottom: 15, marginBottom: -17,
                }}
              >
                Sign In
              </button>
              <button
                onClick={() => setIsLogin(false)}
                style={{
                  fontFamily: 'var(--font-heading)', fontSize: '1.2rem', letterSpacing: '0.08em', textTransform: 'uppercase',
                  color: !isLogin ? 'var(--color-gold)' : 'var(--color-white-muted)', cursor: 'pointer',
                  borderBottom: !isLogin ? '2px solid var(--color-gold)' : '2px solid transparent', paddingBottom: 15, marginBottom: -17,
                }}
              >
                Register
              </button>
            </div>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              {!isLogin && (
                <div>
                  <label htmlFor="name-input" style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-white-muted)', marginBottom: 8 }}>Name</label>
                  <input
                    type="text"
                    id="name-input"
                    value={name}
                    onChange={e => setName(e.target.value)}
                    required
                    style={{ width: '100%', padding: 12, background: '#0a0a0a', border: '1px solid var(--color-black-border)', color: '#fff', fontSize: '0.9rem', outline: 'none' }}
                  />
                </div>
              )}
              <div>
                <label htmlFor="email-input" style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-white-muted)', marginBottom: 8 }}>Email Address</label>
                <input
                  type="email"
                  id="email-input"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  style={{ width: '100%', padding: 12, background: '#0a0a0a', border: '1px solid var(--color-black-border)', color: '#fff', fontSize: '0.9rem', outline: 'none' }}
                />
              </div>
              <div>
                <label htmlFor="password-input" style={{ display: 'block', fontSize: '0.68rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-white-muted)', marginBottom: 8 }}>Password</label>
                <input
                  type="password"
                  id="password-input"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                  style={{ width: '100%', padding: 12, background: '#0a0a0a', border: '1px solid var(--color-black-border)', color: '#fff', fontSize: '0.9rem', outline: 'none' }}
                />
              </div>
              <button type="submit" className="btn-primary" style={{ width: '100%', padding: 14, justifyContent: 'center', marginTop: 10 }}>
                {isLogin ? 'Sign In' : 'Create Account'}
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  )
}
