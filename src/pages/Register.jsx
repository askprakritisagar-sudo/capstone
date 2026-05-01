import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const { register, user } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  if (user) { navigate('/'); return null }

  const handleSubmit = (e) => {
    e.preventDefault()
    setError('')
    if (form.password !== form.confirm) { setError('Passwords do not match'); return }
    if (form.password.length < 6) { setError('Password must be at least 6 characters'); return }
    setLoading(true)
    try {
      register(form.name.trim(), form.email.trim(), form.password)
      navigate('/')
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4" style={{ background: 'var(--color-bg)' }}>
      <div className="w-full max-w-sm space-y-6 animate-fadeInUp">
        <div className="text-center">
          <div className="text-5xl mb-2">🌍</div>
          <h1 className="font-display font-bold text-3xl mb-1">WanderWise</h1>
          <p className="text-sm" style={{ color: 'var(--color-muted)' }}>Create your free account</p>
        </div>

        <div className="card p-6 space-y-4">
          <h2 className="font-display font-semibold text-xl">Register</h2>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-xl px-4 py-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {[
              { key: 'name',    type: 'text',     label: 'Full Name',        placeholder: 'Your Name' },
              { key: 'email',   type: 'email',    label: 'Email',            placeholder: 'you@example.com' },
              { key: 'password',type: 'password', label: 'Password',         placeholder: 'Min 6 characters' },
              { key: 'confirm', type: 'password', label: 'Confirm Password', placeholder: '••••••••' },
            ].map(f => (
              <div key={f.key}>
                <label className="label">{f.label}</label>
                <input
                  type={f.type}
                  value={form[f.key]}
                  onChange={e => setForm(fm => ({ ...fm, [f.key]: e.target.value }))}
                  className="input"
                  placeholder={f.placeholder}
                  required
                />
              </div>
            ))}
            <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
              {loading ? 'Creating account...' : 'Create Account'}
            </button>
          </form>

          <p className="text-center text-sm" style={{ color: 'var(--color-muted)' }}>
            Already have an account?{' '}
            <Link to="/login" className="text-sand-500 hover:text-sand-600 font-medium">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  )
}
