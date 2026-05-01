import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

// Uses Open-Meteo (free, no key) for weather + restcountries for country info
export const fetchDestinationWeather = createAsyncThunk(
  'explore/fetchWeather',
  async ({ lat, lon, name }, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&hourly=temperature_2m,relativehumidity_2m&timezone=auto`
      )
      return { name, weather: res.data.current_weather }
    } catch (err) {
      return rejectWithValue(err.message)
    }
  }
)

export const fetchCountryInfo = createAsyncThunk(
  'explore/fetchCountry',
  async (countryName, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        `https://restcountries.com/v3.1/name/${encodeURIComponent(countryName)}?fields=name,capital,population,currencies,languages,flags,region,subregion,timezones`
      )
      return res.data[0]
    } catch (err) {
      return rejectWithValue(err.message)
    }
  }
)

const DESTINATIONS = [
  { id: 1, name: 'Manali',       country: 'India', region: 'Mountains', lat: 32.2396, lon: 77.1887,  emoji: '🏔️', desc: 'Snow-capped peaks, adventure sports, Rohtang Pass.',        bestTime: 'Oct–Jun', avgCost: '₹8,000/day', rating: 4.7 },
  { id: 2, name: 'Varanasi',     country: 'India', region: 'Spiritual', lat: 25.3176, lon: 82.9739,  emoji: '🪔', desc: 'Oldest living city, Ganga Aarti, ghats & temples.',         bestTime: 'Oct–Mar', avgCost: '₹3,500/day', rating: 4.5 },
  { id: 3, name: 'Leh',          country: 'India', region: 'Mountains', lat: 34.1526, lon: 77.5771,  emoji: '🏕️', desc: 'High-altitude desert, monasteries, Pangong Lake.',          bestTime: 'May–Sep', avgCost: '₹6,000/day', rating: 4.8 },
  { id: 4, name: 'Rishikesh',    country: 'India', region: 'Adventure', lat: 30.0869, lon: 78.2676,  emoji: '🌊', desc: 'Yoga capital, white-water rafting, bungee jumping.',         bestTime: 'Sep–Jun', avgCost: '₹4,000/day', rating: 4.6 },
  { id: 5, name: 'Andaman',      country: 'India', region: 'Beach',     lat: 11.7401, lon: 92.6586,  emoji: '🐠', desc: 'Crystal waters, coral reefs, pristine beaches.',            bestTime: 'Oct–May', avgCost: '₹7,000/day', rating: 4.7 },
  { id: 6, name: 'Coorg',        country: 'India', region: 'Nature',    lat: 12.3375, lon: 75.8069,  emoji: '☕', desc: 'Coffee plantations, misty hills, Abbey Falls.',             bestTime: 'Oct–Mar', avgCost: '₹5,000/day', rating: 4.5 },
  { id: 7, name: 'Jaisalmer',    country: 'India', region: 'Desert',    lat: 26.9157, lon: 70.9083,  emoji: '🏜️', desc: 'Golden city, sand dunes, camel safaris, fort.',            bestTime: 'Oct–Mar', avgCost: '₹4,500/day', rating: 4.6 },
  { id: 8, name: 'Darjeeling',   country: 'India', region: 'Mountains', lat: 27.0360, lon: 88.2627,  emoji: '🍵', desc: 'Tea gardens, toy train, Kanchenjunga views.',              bestTime: 'Mar–May', avgCost: '₹5,000/day', rating: 4.5 },
  { id: 9, name: 'Hampi',        country: 'India', region: 'Heritage',  lat: 15.3350, lon: 76.4600,  emoji: '🗿', desc: 'UNESCO ruins, boulder landscapes, Vijayanagara empire.',   bestTime: 'Oct–Feb', avgCost: '₹2,500/day', rating: 4.6 },
  { id: 10, name: 'Ooty',        country: 'India', region: 'Nature',    lat: 11.4102, lon: 76.6950,  emoji: '🌸', desc: 'Nilgiri hills, botanical garden, lake & toy train.',        bestTime: 'Apr–Jun', avgCost: '₹4,000/day', rating: 4.4 },
  { id: 11, name: 'Spiti Valley',country: 'India', region: 'Mountains', lat: 32.2473, lon: 78.0337,  emoji: '❄️', desc: 'Cold desert, ancient monasteries, stargazing.',             bestTime: 'Jun–Sep', avgCost: '₹5,500/day', rating: 4.8 },
  { id: 12, name: 'Mysore',      country: 'India', region: 'Heritage',  lat: 12.2958, lon: 76.6394,  emoji: '👑', desc: 'Palace city, Dasara festival, sandalwood & silk.',         bestTime: 'Oct–Feb', avgCost: '₹3,500/day', rating: 4.5 },
]

const exploreSlice = createSlice({
  name: 'explore',
  initialState: {
    destinations: DESTINATIONS,
    searchQuery: '',
    filterRegion: 'all',
    sortBy: 'rating',
    page: 1,
    perPage: 6,
    selectedDestination: null,
    weatherData: null,
    countryInfo: null,
    weatherStatus: 'idle',
    countryStatus: 'idle',
    weatherError: null,
    countryError: null,
    wishlist: [],
  },
  reducers: {
    setExploreSearch(state, action)  { state.searchQuery  = action.payload; state.page = 1 },
    setFilterRegion(state, action)   { state.filterRegion = action.payload; state.page = 1 },
    setExploreSortBy(state, action)  { state.sortBy       = action.payload },
    setPage(state, action)           { state.page         = action.payload },
    selectDestination(state, action) { state.selectedDestination = action.payload; state.weatherData = null; state.countryInfo = null },
    toggleWishlist(state, action) {
      const id = action.payload
      if (state.wishlist.includes(id))
        state.wishlist = state.wishlist.filter(i => i !== id)
      else
        state.wishlist.push(id)
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchDestinationWeather.pending,   s => { s.weatherStatus = 'loading'; s.weatherError = null })
      .addCase(fetchDestinationWeather.fulfilled, (s, a) => { s.weatherStatus = 'succeeded'; s.weatherData = a.payload })
      .addCase(fetchDestinationWeather.rejected,  (s, a) => { s.weatherStatus = 'failed'; s.weatherError = a.payload })
      .addCase(fetchCountryInfo.pending,   s => { s.countryStatus = 'loading'; s.countryError = null })
      .addCase(fetchCountryInfo.fulfilled, (s, a) => { s.countryStatus = 'succeeded'; s.countryInfo = a.payload })
      .addCase(fetchCountryInfo.rejected,  (s, a) => { s.countryStatus = 'failed'; s.countryError = a.payload })
  },
})

export const {
  setExploreSearch, setFilterRegion, setExploreSortBy,
  setPage, selectDestination, toggleWishlist,
} = exploreSlice.actions

export default exploreSlice.reducer

// Selectors
export const selectFilteredDestinations = state => {
  const { destinations, searchQuery, filterRegion, sortBy } = state.explore
  let result = [...destinations]

  if (filterRegion !== 'all') result = result.filter(d => d.region === filterRegion)

  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase()
    result = result.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.region.toLowerCase().includes(q) ||
      d.country.toLowerCase().includes(q)
    )
  }

  if (sortBy === 'rating')  result.sort((a, b) => b.rating - a.rating)
  if (sortBy === 'name')    result.sort((a, b) => a.name.localeCompare(b.name))
  if (sortBy === 'cost')    result.sort((a, b) => parseInt(a.avgCost) - parseInt(b.avgCost))

  return result
}

export const selectPaginatedDestinations = state => {
  const { page, perPage } = state.explore
  const all = selectFilteredDestinations(state)
  return { items: all.slice((page - 1) * perPage, page * perPage), total: all.length, page, perPage }
}

export const REGIONS = ['Mountains', 'Beach', 'Heritage', 'Adventure', 'Nature', 'Desert', 'Spiritual']
