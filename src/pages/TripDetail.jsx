import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { deleteTrip, addExpense, deleteExpense } from '../store/tripsSlice'
import { formatDate, formatCurrency, budgetPercent, calcDays, genId } from '../utils/helpers'

const CATEGORIES = ['Transport', 'Hotel', 'Food', 'Activities', 'Shopping', 'Other']

export default function TripDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const trip = useSelector(s => s.trips.items.find(t => t.id === id))

  const [showExpForm, setShowExpForm] = useState(false)
  const [expForm, setExpForm] = useState({ category: 'Food', amount: '', note: '' })
  const [activeTab, setActiveTab] = useState('overview')

  if (!trip) return (
    <div className="p-6 text-center">
      <p className="text-4xl mb-3">🔍</p>
      <p className="font-medium mb-4">Trip not found</p>
      <Link to="/trips" className="btn-primary">← Back to Trips</Link>
    </div>
  )

  const pct = budgetPercent(trip.spent, trip.budget)
  const days = calcDays(trip.startDate, trip.endDate)

  const handleDeleteTrip = () => {
    if (window.confirm(`Delete "${trip.title}"?`)) {
      dispatch(deleteTrip(id))
      navigate('/trips')
    }
  }

  const handleAddExpense = () => {
    if (!expForm.amount || isNaN(expForm.amount)) return
    dispatch(addExpense({
      tripId: id,
      expense: { id: genId(), category: expForm.category, amount: Number(expForm.amount), note: expForm.note },
    }))
    setExpForm({ category: 'Food', amount: '', note: '' })
    setShowExpForm(false)
  }

  const byCategory = CATEGORIES.map(cat => ({
    cat,
    total: trip.expenses.filter(e => e.category === cat).reduce((s, e) => s + e.amount, 0),
  })).filter(c => c.total > 0)

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      {/* Back */}
      <Link to="/trips" className="text-sm inline-flex items-center gap-1 hover:text-sand-600 transition-colors">
        ← Back to Trips
      </Link>

      {/* Header card */}
      <div className="card p-6 animate-fadeInUp">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <span className="text-5xl">{trip.coverEmoji}</span>
            <div>
              <h1 className="font-display font-bold text-2xl">{trip.title}</h1>
              <p className="text-sm mt-0.5" style={{ color: 'var(--color-muted)' }}>📍 {trip.destination}</p>
              <p className="text-xs mt-1" style={{ color: 'var(--color-muted)' }}>
                {formatDate(trip.startDate)} – {formatDate(trip.endDate)} · {days} days
              </p>
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleDeleteTrip} className="btn-secondary text-red-400 hover:text-red-600 text-xs">Delete</button>
          </div>
        </div>

        {/* Budget */}
        <div className="mt-5">
          <div className="flex justify-between text-sm mb-1">
            <span style={{ color: 'var(--color-muted)' }}>Budget used</span>
            <span className="font-medium">{formatCurrency(trip.spent)} / {formatCurrency(trip.budget)}</span>
          </div>
          <div className="h-2 rounded-full overflow-hidden" style={{ background: 'var(--color-border)' }}>
            <div
              className="h-full rounded-full transition-all duration-700"
              style={{
                width: `${pct}%`,
                background: pct > 90 ? '#ef4444' : pct > 65 ? '#f59e0b' : '#22c55e'
              }}
            />
          </div>
          <p className="text-xs mt-1" style={{ color: 'var(--color-muted)' }}>
            {formatCurrency(trip.budget - trip.spent)} remaining ({100 - pct}%)
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 border-b" style={{ borderColor: 'var(--color-border)' }}>
        {['overview', 'itinerary', 'expenses'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium capitalize transition-colors border-b-2 -mb-px ${
              activeTab === tab
                ? 'border-sand-500 text-sand-600'
                : 'border-transparent'
            }`}
            style={activeTab !== tab ? { color: 'var(--color-muted)' } : {}}
          >{tab}</button>
        ))}
      </div>

      {/* Tab content */}
      {activeTab === 'overview' && (
        <div className="space-y-4 animate-fadeInUp">
          {trip.notes && (
            <div className="card p-4">
              <p className="label">Notes</p>
              <p className="text-sm leading-relaxed">{trip.notes}</p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div className="card p-4">
              <p className="label">Status</p>
              <p className="font-medium capitalize">{trip.status}</p>
            </div>
            <div className="card p-4">
              <p className="label">Tags</p>
              <div className="flex gap-1 flex-wrap mt-1">
                {trip.tags?.map(t => (
                  <span key={t} className="badge badge-amber">{t}</span>
                ))}
              </div>
            </div>
            <div className="card p-4">
              <p className="label">Total Expenses</p>
              <p className="font-display font-bold text-xl text-sand-600">{formatCurrency(trip.spent)}</p>
            </div>
            <div className="card p-4">
              <p className="label">Days</p>
              <p className="font-display font-bold text-xl">{days}</p>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'itinerary' && (
        <div className="space-y-3 animate-fadeInUp">
          {trip.itinerary?.length > 0 ? trip.itinerary.map((item, i) => (
            <div key={i} className="card p-4 flex gap-4">
              <div className="w-10 h-10 rounded-full bg-sand-100 flex items-center justify-center text-sand-600 font-bold text-sm flex-shrink-0">
                D{item.day}
              </div>
              <div>
                <p className="font-medium text-sm">{item.city}</p>
                <p className="text-xs mt-0.5" style={{ color: 'var(--color-muted)' }}>{item.activity}</p>
              </div>
            </div>
          )) : (
            <div className="card p-8 text-center">
              <p style={{ color: 'var(--color-muted)' }}>No itinerary added yet.</p>
            </div>
          )}
        </div>
      )}

      {activeTab === 'expenses' && (
        <div className="space-y-4 animate-fadeInUp">
          {/* Category summary */}
          {byCategory.length > 0 && (
            <div className="card p-4">
              <p className="label mb-3">By Category</p>
              <div className="space-y-2">
                {byCategory.map(c => (
                  <div key={c.cat} className="flex items-center gap-3 text-sm">
                    <span className="w-24 truncate" style={{ color: 'var(--color-muted)' }}>{c.cat}</span>
                    <div className="flex-1 h-2 rounded-full overflow-hidden" style={{ background: 'var(--color-border)' }}>
                      <div
                        className="h-full rounded-full bg-sand-400"
                        style={{ width: `${(c.total / trip.spent) * 100}%` }}
                      />
                    </div>
                    <span className="w-20 text-right font-medium">{formatCurrency(c.total)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Add expense */}
          <div className="flex justify-between items-center">
            <p className="section-title">Expenses ({trip.expenses.length})</p>
            <button onClick={() => setShowExpForm(v => !v)} className="btn-primary text-xs">
              {showExpForm ? 'Cancel' : '+ Add Expense'}
            </button>
          </div>

          {showExpForm && (
            <div className="card p-4 space-y-3 animate-fadeInUp">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label">Category</label>
                  <select value={expForm.category} onChange={e => setExpForm(f => ({ ...f, category: e.target.value }))} className="input">
                    {CATEGORIES.map(c => <option key={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Amount (₹)</label>
                  <input
                    type="number"
                    value={expForm.amount}
                    onChange={e => setExpForm(f => ({ ...f, amount: e.target.value }))}
                    className="input"
                    placeholder="0"
                  />
                </div>
              </div>
              <div>
                <label className="label">Note</label>
                <input
                  value={expForm.note}
                  onChange={e => setExpForm(f => ({ ...f, note: e.target.value }))}
                  className="input"
                  placeholder="e.g. Train tickets"
                />
              </div>
              <button onClick={handleAddExpense} className="btn-primary w-full">Add Expense</button>
            </div>
          )}

          {/* Expense list */}
          <div className="space-y-2">
            {trip.expenses.map(e => (
              <div key={e.id} className="card flex items-center gap-3 p-3">
                <span className="badge badge-blue">{e.category}</span>
                <span className="flex-1 text-sm">{e.note || '—'}</span>
                <span className="font-medium text-sm">{formatCurrency(e.amount)}</span>
                <button
                  onClick={() => dispatch(deleteExpense({ tripId: id, expenseId: e.id }))}
                  className="text-xs text-red-400 hover:text-red-600"
                >✕</button>
              </div>
            ))}
            {trip.expenses.length === 0 && (
              <div className="card p-6 text-center text-sm" style={{ color: 'var(--color-muted)' }}>
                No expenses recorded yet.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
