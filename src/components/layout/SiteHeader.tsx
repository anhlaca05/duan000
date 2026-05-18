import { useEffect, useRef, useState } from 'react'
import { navItems } from '../../data/navigation'
import { images } from '../../data/images'
import { useAuth } from '../../hooks/useAuth'
import type { Navigate, RouteKey } from '../../types'
import { toRoutePath } from '../../utils/router'
import { Icon } from '../icons/Icon'

export function SiteHeader({
  currentRoute,
  isMenuOpen,
  navigate,
  onCloseMenu,
  onToggleMenu,
}: {
  currentRoute: RouteKey
  isMenuOpen: boolean
  navigate: Navigate
  onCloseMenu: () => void
  onToggleMenu: () => void
}) {
  const { isAuthenticated, user, logout } = useAuth()
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false)
  const accountMenuRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (!isAccountMenuOpen) {
      return undefined
    }

    function handlePointerDown(event: PointerEvent) {
      if (!accountMenuRef.current?.contains(event.target as Node)) {
        setIsAccountMenuOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsAccountMenuOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isAccountMenuOpen])

  function handleLogout() {
    setIsAccountMenuOpen(false)
    logout()
  }

  return (
    <header className="site-header">
      <a
        className="brand"
        href={toRoutePath('home')}
        aria-label="VIP Booking home"
        onClick={(event) => {
          event.preventDefault()
          navigate('home')
          onCloseMenu()
        }}
      >
        <span className="brand-mark">VIP</span>
        <span>VIP Booking</span>
      </a>

      <button className="icon-button mobile-menu-button" type="button" onClick={onToggleMenu}>
        <Icon name={isMenuOpen ? 'close' : 'menu'} />
      </button>

      <nav className={`main-nav ${isMenuOpen ? 'is-open' : ''}`} aria-label="Main navigation">
        {navItems.map((item) => (
          <a
            className={currentRoute === item.route ? 'active' : ''}
            href={toRoutePath(item.route)}
            key={item.route}
            onClick={(event) => {
              event.preventDefault()
              navigate(item.route)
              onCloseMenu()
            }}
          >
            {item.label}
          </a>
        ))}
      </nav>

      <div className="header-actions">
        <button className="primary-button compact" type="button" onClick={() => navigate('rooms')}>
          Book Now
        </button>
        {isAuthenticated ? (
          <div className="account-menu" ref={accountMenuRef}>
            <button
              className="user-avatar-button"
              type="button"
              aria-expanded={isAccountMenuOpen}
              aria-haspopup="menu"
              aria-label="Open account menu"
              title={user?.email ?? 'Account'}
              onClick={() => setIsAccountMenuOpen((isOpen) => !isOpen)}
            >
              <img src={images.portraitTwo} alt={user?.email ?? 'Signed in user'} />
            </button>

            {isAccountMenuOpen ? (
              <div className="account-popover" role="menu">
                <div className="account-profile">
                  <img src={images.portraitTwo} alt="" aria-hidden="true" />
                  <div>
                    <strong>{user?.email ?? 'Account'}</strong>
                    <span>{user?.role === 'admin' ? 'Administrator' : 'Guest account'}</span>
                  </div>
                </div>
                <button className="ghost-button full-width" type="button" onClick={handleLogout}>
                  Logout
                </button>
              </div>
            ) : null}
          </div>
        ) : (
          <button className="ghost-button" type="button" onClick={() => navigate('login')}>
            Login
          </button>
        )}
      </div>
    </header>
  )
}
