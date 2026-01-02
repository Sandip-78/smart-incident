import { Suspense, lazy, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import PrivateRoute from './routes/PrivateRoute'
import Loader from './components/Loader'

const Home = lazy(() => import('./pages/Home'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const Dashboard = lazy(() => import('./pages/Dashboard'))
const ReportIncident = lazy(() => import('./pages/ReportIncident'))
const IncidentDetails = lazy(() => import('./pages/IncidentDetails'))

export default function App() {
  const location = useLocation()

  useEffect(() => {
    const prefetch = () => {
      import('./pages/Login')
      import('./pages/Register')
    }

    if (typeof window !== 'undefined' && 'requestIdleCallback' in window) {
      const id = window.requestIdleCallback(prefetch, { timeout: 1500 })
      return () => window.cancelIdleCallback?.(id)
    }

    const t = setTimeout(prefetch, 300)
    return () => clearTimeout(t)
  }, [])

  return (
    <Routes location={location} key={location.pathname}>
      <Route
        path="/"
        element={
          <Suspense fallback={<Loader />}>
            <Home />
          </Suspense>
        }
      />
      <Route
        path="/login"
        element={
          <Suspense fallback={<Loader />}>
            <Login />
          </Suspense>
        }
      />
      <Route
        path="/register"
        element={
          <Suspense fallback={<Loader />}>
            <Register />
          </Suspense>
        }
      />

      <Route
        path="/incidents/:id"
        element={
          <Suspense fallback={<Loader />}>
            <IncidentDetails />
          </Suspense>
        }
      />

      <Route element={<PrivateRoute />}>
        <Route
          path="/dashboard"
          element={
            <Suspense fallback={<Loader />}>
              <Dashboard />
            </Suspense>
          }
        />
        <Route
          path="/report"
          element={
            <Suspense fallback={<Loader />}>
              <ReportIncident />
            </Suspense>
          }
        />
        <Route
          path="/report-incident"
          element={
            <Suspense fallback={<Loader />}>
              <ReportIncident />
            </Suspense>
          }
        />
      </Route>
    </Routes>
  )
}
