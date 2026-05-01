import React, { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import ErrorBoundary from './components/ErrorBoundary'
import PageLoader from './components/PageLoader'

// Lazy-loaded pages for performance
const Home        = lazy(() => import('./pages/Home'))
const Explore     = lazy(() => import('./pages/Explore'))
const Trips       = lazy(() => import('./pages/Trips'))
const TripDetail  = lazy(() => import('./pages/TripDetail'))
const NewTrip     = lazy(() => import('./pages/NewTrip'))
const Dashboard   = lazy(() => import('./pages/Dashboard'))
const Login       = lazy(() => import('./pages/Login'))
const Register    = lazy(() => import('./pages/Register'))
const NotFound    = lazy(() => import('./pages/NotFound'))

export default function App() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {/* Public */}
          <Route path="/login"    element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected */}
          <Route element={<ProtectedRoute />}>
            <Route element={<Layout />}>
              <Route path="/"           element={<Home />} />
              <Route path="/explore"    element={<Explore />} />
              <Route path="/trips"      element={<Trips />} />
              <Route path="/trips/new"  element={<NewTrip />} />
              <Route path="/trips/:id"  element={<TripDetail />} />
              <Route path="/dashboard"  element={<Dashboard />} />
            </Route>
          </Route>

          <Route path="/404"  element={<NotFound />} />
          <Route path="*"     element={<Navigate to="/404" replace />} />
        </Routes>
      </Suspense>
    </ErrorBoundary>
  )
}
