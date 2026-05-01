import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { useAuth } from '../context/AuthContext'
import { formatDate, formatCurrency, statusColors, statusLabel } from '../utils/helpers'

export default function Home() {
  const { user } = useAuth()
  const trips = useSelector(s => s.trips.items)

  const upcoming  = trips.filter(t => t.status === 'upcoming').length
  const planning  = trips.filter(t => t.status === 'planning').length
  const completed = trips.filter(t => t.status === 'completed').length
  const totalBudget = trips.reduce((s, t) => s + t.budget, 0)

  const recentTrips = [...trips].slice(0, 3)

  const TIPS = [
    { emoji: '🔎', title: 'Explore Destinations', desc: 'Browse 12+ curated Indian destinations with live weather.', to: '/explore' },
    { emoji: '🗺️', title: 'Plan a Trip', desc: 'Create a detailed trip with itinerary and budget tracker.', to: '/trips/new' },
    { emoji: '📊', title: 'View Dashboard', desc: 'See spending charts and travel statistics.', to: '/dashboard' },
  ]

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-8">
      {/* Hero */}
      <div className="animate-fadeInUp">
        <h1 className="page-title mb-1">
          Welcome back, {user?.name?.split(' ')[0]} 👋
        </h1>
        <p style={{ color: 'var(--color-muted)' }}>Here's your travel overview.</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
        {[
          { label: 'Upcoming',  value: upcoming,              icon: '✈️' },
          { label: 'Planning',  value: planning,              icon: '📋' },
          { label: 'Completed', value: completed,             icon: '✅' },
          { label: 'Total Budget', value: formatCurrency(totalBudget), icon: '💰' },
        ].map(s => (
          <div key={s.label} className="card p-4 text-center">
            <div className="text-2xl mb-1">{s.icon}</div>
            <p className="font-display font-bold text-xl">{s.value}</p>
            <p className="text-xs" style={{ color: 'var(--color-muted)' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="animate-fadeInUp" style={{ animationDelay: '0.15s' }}>
        <h2 className="section-title mb-4">Quick Actions</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {TIPS.map(t => (
            <Link key={t.to} to={t.to}
              className="card p-5 hover:shadow-md transition-shadow group"
            >
              <div className="text-2xl mb-2">{t.emoji}</div>
              <h3 className="font-medium mb-1 group-hover:text-sand-600 transition-colors">{t.title}</h3>
              <p className="text-xs leading-relaxed" style={{ color: 'var(--color-muted)' }}>{t.desc}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Trips */}
      <div className="animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
        <div className="flex items-center justify-between mb-4">
          <h2 className="section-title">Recent Trips</h2>
          <Link to="/trips" className="text-sm text-sand-500 hover:text-sand-600">View all →</Link>
        </div>
        <div className="space-y-3">
          {recentTrips.map(trip => (
            <Link key={trip.id} to={`/trips/${trip.id}`}
              className="card flex items-center gap-4 p-4 hover:shadow-md transition-shadow"
            >
              <span className="text-2xl">{trip.coverEmoji}</span>
              <div className="flex-1 min-w-0">
                <p className="font-medium truncate">{trip.title}</p>
                <p className="text-xs truncate" style={{ color: 'var(--color-muted)' }}>
                  {trip.destination} · {formatDate(trip.startDate)}
                </p>
              </div>
              <span className={statusColors[trip.status]}>{statusLabel[trip.status]}</span>
            </Link>
          ))}
          {trips.length === 0 && (
            <div className="card p-8 text-center">
              <p className="text-3xl mb-2">🗺️</p>
              <p className="font-medium mb-1">No trips yet</p>
              <p className="text-sm mb-4" style={{ color: 'var(--color-muted)' }}>Start planning your adventure!</p>
              <Link to="/trips/new" className="btn-primary">+ Plan a Trip</Link>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
