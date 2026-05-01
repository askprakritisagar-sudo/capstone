import { createSlice } from '@reduxjs/toolkit'

const SAMPLE_TRIPS = [
  {
    id: '1',
    title: 'Golden Triangle India',
    destination: 'Delhi, Agra, Jaipur',
    country: 'India',
    startDate: '2025-10-01',
    endDate: '2025-10-10',
    budget: 45000,
    spent: 18200,
    status: 'upcoming',
    coverEmoji: '🕌',
    notes: 'Visit Taj Mahal at sunrise. Book Amber Fort tickets online.',
    itinerary: [
      { day: 1, city: 'Delhi', activity: 'Red Fort, India Gate, Qutub Minar' },
      { day: 2, city: 'Delhi', activity: 'Humayun Tomb, Lotus Temple, Akshardham' },
      { day: 3, city: 'Agra', activity: 'Taj Mahal (sunrise), Agra Fort' },
      { day: 4, city: 'Jaipur', activity: 'Amber Fort, Hawa Mahal, City Palace' },
    ],
    expenses: [
      { id: 'e1', category: 'Transport', amount: 5200, note: 'Train tickets' },
      { id: 'e2', category: 'Hotel', amount: 8000, note: '3 nights' },
      { id: 'e3', category: 'Food', amount: 3000, note: 'Meals' },
      { id: 'e4', category: 'Activities', amount: 2000, note: 'Entry tickets' },
    ],
    tags: ['Heritage', 'Culture'],
  },
  {
    id: '2',
    title: 'Goa Beach Escape',
    destination: 'North Goa, South Goa',
    country: 'India',
    startDate: '2025-12-20',
    endDate: '2025-12-27',
    budget: 30000,
    spent: 0,
    status: 'planning',
    coverEmoji: '🏖️',
    notes: 'Avoid peak December crowds. Book shacks in advance.',
    itinerary: [
      { day: 1, city: 'North Goa', activity: 'Baga Beach, Anjuna Flea Market' },
      { day: 2, city: 'North Goa', activity: 'Fort Aguada, Calangute Beach' },
      { day: 3, city: 'South Goa', activity: 'Palolem Beach, Colva' },
    ],
    expenses: [],
    tags: ['Beach', 'Relaxation'],
  },
  {
    id: '3',
    title: 'Kerala Backwaters',
    destination: 'Alleppey, Munnar, Kochi',
    country: 'India',
    startDate: '2025-03-05',
    endDate: '2025-03-12',
    budget: 35000,
    spent: 34500,
    status: 'completed',
    coverEmoji: '🌿',
    notes: 'Houseboat overnight stay was magical. Monsoon season best avoided.',
    itinerary: [
      { day: 1, city: 'Kochi', activity: 'Fort Kochi, Chinese Fishing Nets, Spice Market' },
      { day: 2, city: 'Alleppey', activity: 'Houseboat stay on backwaters' },
      { day: 3, city: 'Munnar', activity: 'Tea plantations, Eravikulam National Park' },
    ],
    expenses: [
      { id: 'e5', category: 'Transport', amount: 6500, note: 'Flight + taxi' },
      { id: 'e6', category: 'Hotel', amount: 14000, note: '5 nights incl houseboat' },
      { id: 'e7', category: 'Food', amount: 8000, note: 'Seafood & local cuisine' },
      { id: 'e8', category: 'Activities', amount: 6000, note: 'Tours' },
    ],
    tags: ['Nature', 'Backwaters'],
  },
]

const tripsSlice = createSlice({
  name: 'trips',
  initialState: {
    items: SAMPLE_TRIPS,
    searchQuery: '',
    filterStatus: 'all',
    sortBy: 'startDate',
  },
  reducers: {
    addTrip(state, action) {
      state.items.unshift(action.payload)
    },
    updateTrip(state, action) {
      const idx = state.items.findIndex(t => t.id === action.payload.id)
      if (idx !== -1) state.items[idx] = { ...state.items[idx], ...action.payload }
    },
    deleteTrip(state, action) {
      state.items = state.items.filter(t => t.id !== action.payload)
    },
    addExpense(state, action) {
      const { tripId, expense } = action.payload
      const trip = state.items.find(t => t.id === tripId)
      if (trip) {
        trip.expenses.push(expense)
        trip.spent = trip.expenses.reduce((s, e) => s + e.amount, 0)
      }
    },
    deleteExpense(state, action) {
      const { tripId, expenseId } = action.payload
      const trip = state.items.find(t => t.id === tripId)
      if (trip) {
        trip.expenses = trip.expenses.filter(e => e.id !== expenseId)
        trip.spent = trip.expenses.reduce((s, e) => s + e.amount, 0)
      }
    },
    setSearch(state, action)       { state.searchQuery  = action.payload },
    setFilterStatus(state, action) { state.filterStatus = action.payload },
    setSortBy(state, action)       { state.sortBy       = action.payload },
  },
})

export const {
  addTrip, updateTrip, deleteTrip,
  addExpense, deleteExpense,
  setSearch, setFilterStatus, setSortBy,
} = tripsSlice.actions

export default tripsSlice.reducer

// Selectors
export const selectFilteredTrips = state => {
  const { items, searchQuery, filterStatus, sortBy } = state.trips
  let result = [...items]

  if (filterStatus !== 'all')
    result = result.filter(t => t.status === filterStatus)

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase()
    result = result.filter(t =>
      t.title.toLowerCase().includes(q) ||
      t.destination.toLowerCase().includes(q) ||
      t.country.toLowerCase().includes(q)
    )
  }

  result.sort((a, b) => {
    if (sortBy === 'startDate') return new Date(a.startDate) - new Date(b.startDate)
    if (sortBy === 'budget')    return b.budget - a.budget
    if (sortBy === 'title')     return a.title.localeCompare(b.title)
    return 0
  })

  return result
}
