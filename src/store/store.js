import { configureStore } from '@reduxjs/toolkit'
import tripsReducer  from './tripsSlice'
import exploreReducer from './exploreSlice'

export const store = configureStore({
  reducer: {
    trips:   tripsReducer,
    explore: exploreReducer,
  },
})
