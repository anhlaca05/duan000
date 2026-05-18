import { useEffect, type ReactNode } from 'react'
import { useAuth } from '../hooks/useAuth'
import type { Navigate } from '../types'
import { Icon } from '../components/icons/Icon'

export function PublicRoute({ children }: { children: ReactNode }) {
  return children
}

export function PrivateRoute({
  children,
  navigate,
  requireAdmin = false,
}: {
  children: ReactNode
  navigate: Navigate
  requireAdmin?: boolean
}) {
  const { isAuthenticated, user } = useAuth()
  const canAccess = isAuthenticated && (!requireAdmin || user?.role === 'admin')

  useEffect(() => {
    if (!isAuthenticated) {
      window.sessionStorage.setItem('vipBooking.redirectAfterLogin', window.location.pathname)
      navigate('login')
      return
    }

  }, [isAuthenticated, navigate])

  if (!canAccess) {
    if (!isAuthenticated) {
      return (
        <main className="status-page">
          <section className="status-panel">
            <span className="status-icon">
              <Icon name="lock" size={28} />
            </span>
            <h1>Sign In Required</h1>
            <p>You need to sign in before opening booking, payment, or admin pages.</p>
            <button className="primary-button" type="button" onClick={() => navigate('login')}>
              Go to Login
            </button>
          </section>
        </main>
      )
    }

    return (
      <main className="status-page">
        <section className="status-panel">
          <span className="status-icon failed">
            <Icon name="shield" size={28} />
          </span>
          <h1>Access Denied</h1>
          <p>Only accounts with the admin role can open the admin dashboard.</p>
          <div className="status-actions">
            <button className="primary-button" type="button" onClick={() => navigate('home')}>
              Back to Home
            </button>
            <button className="ghost-button" type="button" onClick={() => navigate('login')}>
              Login as Admin
            </button>
          </div>
        </section>
      </main>
    )
  }

  return children
}
