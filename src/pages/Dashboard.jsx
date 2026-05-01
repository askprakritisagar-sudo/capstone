import { useSelector } from 'react-redux'
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend,
  LineChart, Line,
} from 'recharts'
import { formatCurrency } from '../utils/helpers'

const COLORS = ['#d4831f', '#0599f0', '#22c55e', '#f59e0b', '#8b5cf6', '#ef4444']

export default function Dashboard() {
  const trips = useSelector(s => s.trips.items)

  // Stats
  const totalBudget = trips.reduce((s, t) => s + t.budget, 0)
  const totalSpent  = trips.reduce((s, t) => s + t.spent,  0)
  const avgBudget   = trips.length ? Math.round(totalBudget / trips.length) : 0

  // Status pie
  const statusData = [
    { name: 'Upcoming',  value: trips.filter(t => t.status === 'upcoming').length },
    { name: 'Planning',  value: trips.filter(t => t.status === 'planning').length },
    { name: 'Completed', value: trips.filter(t => t.status === 'completed').length },
  ].filter(d => d.value > 0)

  // Budget vs Spent bar
  const budgetData = trips.map(t => ({
    name: t.title.length > 12 ? t.title.slice(0, 12) + '…' : t.title,
    Budget: t.budget,
    Spent:  t.spent,
  }))

  // Expense categories across all trips
  const allExpenses = trips.flatMap(t => t.expenses)
  const catMap = {}
  allExpenses.forEach(e => { catMap[e.category] = (catMap[e.category] || 0) + e.amount })
  const catData = Object.entries(catMap).map(([name, value]) => ({ name, value })).sort((a, b) => b.value - a.value)

  // Monthly spend (simulated from trip dates)
  const monthlyData = Array.from({ length: 6 }, (_, i) => {
    const d = new Date()
    d.setMonth(d.getMonth() - (5 - i))
    const label = d.toLocaleString('default', { month: 'short' })
    const spend = trips
      .filter(t => {
        const s = new Date(t.startDate)
        return s.getMonth() === d.getMonth() && s.getFullYear() === d.getFullYear()
      })
      .reduce((sum, t) => sum + t.spent, 0)
    return { month: label, Spend: spend }
  })

  const STATS = [
    { label: 'Total Trips',    value: trips.length,             icon: '🗺️' },
    { label: 'Total Budget',   value: formatCurrency(totalBudget), icon: '💰' },
    { label: 'Total Spent',    value: formatCurrency(totalSpent),  icon: '💸' },
    { label: 'Avg Trip Budget', value: formatCurrency(avgBudget), icon: '📊' },
  ]

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8">
      <div className="animate-fadeInUp">
        <h1 className="page-title mb-1">Dashboard</h1>
        <p style={{ color: 'var(--color-muted)' }}>Your travel statistics at a glance.</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fadeInUp" style={{ animationDelay: '0.05s' }}>
        {STATS.map(s => (
          <div key={s.label} className="card p-4 text-center">
            <div className="text-2xl mb-1">{s.icon}</div>
            <p className="font-display font-bold text-lg">{s.value}</p>
            <p className="text-xs" style={{ color: 'var(--color-muted)' }}>{s.label}</p>
          </div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* Trip Status Pie */}
        <div className="card p-5 animate-fadeInUp" style={{ animationDelay: '0.1s' }}>
          <p className="section-title mb-4">Trip Status</p>
          {statusData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={statusData} cx="50%" cy="50%" outerRadius={75} dataKey="value" label={({ name, value }) => `${name}: ${value}`} labelLine={false}>
                  {statusData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          ) : <NoData />}
        </div>

        {/* Expense Category Pie */}
        <div className="card p-5 animate-fadeInUp" style={{ animationDelay: '0.15s' }}>
          <p className="section-title mb-4">Expenses by Category</p>
          {catData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={catData} cx="50%" cy="50%" outerRadius={75} dataKey="value" nameKey="name">
                  {catData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                </Pie>
                <Tooltip formatter={v => formatCurrency(v)} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : <NoData />}
        </div>
      </div>

      {/* Budget vs Spent Bar */}
      <div className="card p-5 animate-fadeInUp" style={{ animationDelay: '0.2s' }}>
        <p className="section-title mb-4">Budget vs Spent per Trip</p>
        {budgetData.length > 0 ? (
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={budgetData}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} />
              <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
              <Tooltip formatter={v => formatCurrency(v)} />
              <Legend />
              <Bar dataKey="Budget" fill="#d4831f" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Spent"  fill="#0599f0" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        ) : <NoData />}
      </div>

      {/* Monthly Spend Line */}
      <div className="card p-5 animate-fadeInUp" style={{ animationDelay: '0.25s' }}>
        <p className="section-title mb-4">Monthly Spend (Last 6 Months)</p>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={monthlyData}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
            <XAxis dataKey="month" tick={{ fontSize: 11 }} />
            <YAxis tickFormatter={v => `₹${(v/1000).toFixed(0)}k`} tick={{ fontSize: 11 }} />
            <Tooltip formatter={v => formatCurrency(v)} />
            <Line type="monotone" dataKey="Spend" stroke="#d4831f" strokeWidth={2} dot={{ r: 4 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function NoData() {
  return (
    <div className="h-40 flex items-center justify-center" style={{ color: 'var(--color-muted)' }}>
      <p className="text-sm">No data yet</p>
    </div>
  )
}
