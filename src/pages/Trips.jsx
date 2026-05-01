import { Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import {
  selectFilteredTrips,
  setSearch, setFilterStatus, setSortBy,
} from '../store/tripsSlice'
import TripCard from '../components/TripCard'
import SearchBar from '../components/SearchBar'

const STATUS_OPTS = [
  { value: 'all',       label: 'All' },
  { value: 'upcoming',  label: '✈️ Upcoming' },
  { value: 'planning',  label: '📋 Planning' },
  { value: 'completed', label: '✅ Completed' },
]

export default function Trips() {
  const dispatch = useDispatch()
  const { searchQuery, filterStatus, sortBy } = useSelector(s => s.trips)
  const trips = useSelector(selectFilteredTrips)

  return (
    <div className="p-6 max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between animate-fadeInUp">
        <div>
          <h1 className="page-title mb-1">My Trips</h1>
          <p style={{ color: 'var(--color-muted)' }}>{trips.length} trip{trips.length !== 1 ? 's' : ''}</p>
        </div>
        <Link to="/trips/new" className="btn-primary">+ New Trip</Link>
      </div>

      {/* Filters */}
      <div className="flex flex-col md:flex-row gap-3 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
        <div className="flex-1">
          <SearchBar
            value={searchQuery}
            onChange={v => dispatch(setSearch(v))}
            placeholder="Search trips..."
          />
        </div>
        <div className="flex gap-2 flex-wrap">
          {STATUS_OPTS.map(o => (
            <button
              key={o.value}
              onClick={() => dispatch(setFilterStatus(o.value))}
              className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
                filterStatus === o.value ? 'bg-sand-500 text-white' : 'btn-secondary'
              }`}
            >{o.label}</button>
          ))}
        </div>
        <select
          value={sortBy}
          onChange={e => dispatch(setSortBy(e.target.value))}
          className="input w-auto text-xs"
        >
          <option value="startDate">Sort: Date</option>
          <option value="budget">Sort: Budget</option>
          <option value="title">Sort: Name</option>
        </select>
      </div>

      {/* Trip grid */}
      {trips.length > 0 ? (
        <div className="grid md:grid-cols-2 gap-4">
          {trips.map(t => <TripCard key={t.id} trip={t} />)}
        </div>
      ) : (
        <div className="card p-12 text-center animate-fadeInUp">
          <p className="text-4xl mb-3">🗺️</p>
          <p className="font-display font-semibold text-lg mb-2">No trips found</p>
          <p className="text-sm mb-5" style={{ color: 'var(--color-muted)' }}>
            {searchQuery || filterStatus !== 'all' ? 'Try clearing filters.' : 'Start planning your first trip!'}
          </p>
          <Link to="/trips/new" className="btn-primary">+ Plan a Trip</Link>
        </div>
      )}
    </div>
  )
}
