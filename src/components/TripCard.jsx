import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { deleteTrip } from '../store/tripsSlice'
import { formatDate, formatCurrency, budgetPercent, statusColors, statusLabel, calcDays } from '../utils/helpers'

export default function TripCard({ trip }) {
  const dispatch = useDispatch()
  const pct = budgetPercent(trip.spent, trip.budget)

  const handleDelete = (e) => {
    e.preventDefault()
    if (window.confirm(`Delete "${trip.title}"?`)) dispatch(deleteTrip(trip.id))
  }

  return (
    <Link to={`/trips/${trip.id}`} className="card block p-5 hover:shadow-md transition-shadow duration-200 animate-fadeInUp group">
      {/* Header */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{trip.coverEmoji}</span>
          <div>
            <h3 className="font-display font-semibold text-base leading-tight group-hover:text-sand-600 transition-colors">
              {trip.title}
            </h3>
            <p className="text-xs mt-0.5" style={{ color: 'var(--color-muted)' }}>
              📍 {trip.destination}
            </p>
          </div>
        </div>
        <span className={statusColors[trip.status]}>{statusLabel[trip.status]}</span>
      </div>

      {/* Dates */}
      <div className="flex items-center gap-4 text-xs mb-3" style={{ color: 'var(--color-muted)' }}>
        <span>🗓 {formatDate(trip.startDate)} → {formatDate(trip.endDate)}</span>
        <span>· {calcDays(trip.startDate, trip.endDate)} days</span>
      </div>

      {/* Budget bar */}
      <div className="mb-3">
        <div className="flex justify-between text-xs mb-1" style={{ color: 'var(--color-muted)' }}>
          <span>Budget</span>
          <span>{formatCurrency(trip.spent)} / {formatCurrency(trip.budget)} ({pct}%)</span>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'var(--color-border)' }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${pct}%`,
              background: pct > 90 ? '#ef4444' : pct > 65 ? '#f59e0b' : '#22c55e'
            }}
          />
        </div>
      </div>

      {/* Tags + delete */}
      <div className="flex items-center justify-between">
        <div className="flex gap-1 flex-wrap">
          {trip.tags?.map(t => (
            <span key={t} className="text-xs px-2 py-0.5 rounded-full" style={{ background: 'var(--color-border)', color: 'var(--color-muted)' }}>
              {t}
            </span>
          ))}
        </div>
        <button
          onClick={handleDelete}
          className="opacity-0 group-hover:opacity-100 transition-opacity text-xs text-red-400 hover:text-red-600 px-2 py-1 rounded"
        >
          Delete
        </button>
      </div>
    </Link>
  )
}
