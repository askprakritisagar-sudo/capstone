import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Login() {
  const { login, user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) { navigate('/'); return null }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      login(form.email, form.password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleDemo = () => {
    // Auto-register & login a demo user
    try {
      const { register } = require('../context/AuthContext')
    } catch {}
    setForm({ email: 'demo@wanderwise.in', password: 'demo1234' })
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--color-bg)' }}>
      <div className="w-full max-w-sm space-y-6 animate-fadeInUp">
        {/* Logo */}
        <div className="text-center">
          <div className="text-5xl mb-2">🌍</div>
          <h1 className="font-display font-bold text-3xl mb-1">WanderWise</h1>
          <p className="text-sm" style={{ color: 'var(--color-muted)' }}>Smart Travel Planner</p>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="font-display font-semibold text-xl">Sign In</h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="label">Email</label>
              <input
                type="email"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                className="input"
                placeholder="you@example.com"
                required
              />
            </div>
            <div>
              <label className="label">Password</label>
              <input
                type="password"
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                className="input"
                placeholder="••••••••"
                required
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="relative text-center">
            <span className="text-xs px-3" style={{ color: 'var(--color-muted)', background: 'var(--color-card)', position: 'relative', zIndex: 1 }}>or</span>
            <div className="absolute inset-x-0 top-1/2 h-px" style={{ background: 'var(--color-border)', zIndex: 0 }} />
          </div>

          <p className="text-center text-sm" style={{ color: 'var(--color-muted)' }}>
            No account?{' '}
            <Link to="/register" className="text-sand-500 hover:text-sand-600 font-medium">Register</Link>
          </p>
        </div>

        <p className="text-center text-xs" style={{ color: 'var(--color-muted)' }}>
          Demo: Register a free account to get started
        </p>
      </div>
    </div>
  )
}
