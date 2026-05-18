import type { Navigate, RouteKey } from '../../types'
import { toRoutePath } from '../../utils/router'

const footerLinks: Array<{ label: string; route: RouteKey }> = [
  { label: 'Rooms', route: 'rooms' },
  { label: 'Contact', route: 'contact' },
  { label: 'About', route: 'about' },
  { label: 'Admin', route: 'admin' },
]

export function SiteFooter({ navigate }: { navigate: Navigate }) {
  return (
    <footer className="site-footer">
      <div>
        <a
          className="brand"
          href={toRoutePath('home')}
          onClick={(event) => {
            event.preventDefault()
            navigate('home')
          }}
        >
          <span className="brand-mark">VIP</span>
          <span>VIP Booking</span>
        </a>
        <p>Private hospitality booking for premium rooms, curated services, and fast payment.</p>
      </div>
      <div className="footer-links">
        {footerLinks.map((item) => (
          <a
            href={toRoutePath(item.route)}
            key={item.route}
            onClick={(event) => {
              event.preventDefault()
              navigate(item.route)
            }}
          >
            {item.label}
          </a>
        ))}
      </div>
    </footer>
  )
}
