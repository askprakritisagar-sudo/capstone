export const formatDate = (iso) => {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export const formatCurrency = (amount) =>
  new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount)

export const calcDays = (start, end) => {
  const s = new Date(start), e = new Date(end)
  return Math.max(1, Math.round((e - s) / 86400000) + 1)
}

export const budgetPercent = (spent, budget) =>
  budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0

export const statusColors = {
  upcoming:  'badge-blue',
  planning:  'badge-amber',
  completed: 'badge-green',
  cancelled: 'badge-red',
}

export const statusLabel = {
  upcoming:  'Upcoming',
  planning:  'Planning',
  completed: 'Completed',
  cancelled: 'Cancelled',
}

export const genId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6)
