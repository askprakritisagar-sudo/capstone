import { useState } from 'react'
import { Outlet, NavLink, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'

const NAV = [
  { to: '/',          icon: '🏠', label: 'Home'      },
  { to: '/explore',   icon: '🔭', label: 'Explore'   },
  { to: '/trips',     icon: '🗺️', label: 'My Trips'  },
  { to: '/dashboard', icon: '📊', label: 'Dashboard' },
]

export default function Layout() {
  const { user, logout } = useAuth()
  const { dark, toggle } = useTheme()
  const navigate = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)

  const handleLogout = () => { logout(); navigate('/login') }

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside className={`
        fixed inset-y-0 left-0 z-40 w-60 flex flex-col border-r transition-transform duration-300
        md:translate-x-0 md:static md:flex
        ${mobileOpen ? 'translate-x-0' : '-translate-x-full'}
      `} style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
        {/* Logo */}
        <div className="px-5 py-5 border-b" style={{ borderColor: 'var(--color-border)' }}>
          <span className="font-display text-xl font-bold" style={{ color: '#d4831f' }}>
            🌍 WanderWise
          </span>
          <p className="text-xs mt-0.5" style={{ color: 'var(--color-muted)' }}>Smart Travel Planner</p>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {NAV.map(n => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => setMobileOpen(false)}
            >
              <span className="text-base">{n.icon}</span>
              <span>{n.label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t space-y-2" style={{ borderColor: 'var(--color-border)' }}>
          {/* Dark mode */}
          <button
            onClick={toggle}
            className="nav-link w-full text-left"
          >
            <span>{dark ? '☀️' : '🌙'}</span>
            <span>{dark ? 'Light Mode' : 'Dark Mode'}</span>
          </button>

          {/* User */}
          <div className="flex items-center gap-2 px-3 py-2">
            <div className="w-7 h-7 rounded-full bg-sand-100 flex items-center justify-center text-sm font-bold text-sand-600">
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium truncate">{user?.name}</p>
              <p className="text-xs truncate" style={{ color: 'var(--color-muted)' }}>{user?.email}</p>
            </div>
            <button onClick={handleLogout} className="text-xs text-red-400 hover:text-red-600 transition-colors" title="Logout">
              ⎋
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={() => setMobileOpen(false)}
        />
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top bar (mobile) */}
        <header className="md:hidden sticky top-0 z-20 flex items-center gap-3 px-4 py-3 border-b"
          style={{ background: 'var(--color-card)', borderColor: 'var(--color-border)' }}>
          <button onClick={() => setMobileOpen(true)} className="p-1.5 rounded-lg hover:bg-sand-50">
            ☰
          </button>
          <span className="font-display font-bold text-lg" style={{ color: '#d4831f' }}>WanderWise</span>
        </header>

        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
