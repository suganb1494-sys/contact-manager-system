import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import {
  BookUser, LayoutDashboard, Users, Star, Tags, UserCircle,
  Settings, X, ShieldCheck,
} from 'lucide-react'
import { useAuth } from '../auth'
import Navbar from './Navbar'

const links = [
  [LayoutDashboard, 'Overview', '/'],
  [Users, 'All contacts', '/contacts'],
  [Star, 'Favorites', '/favorites'],
  [Tags, 'Categories', '/categories'],
  [UserCircle, 'Profile', '/profile'],
  [Settings, 'Settings', '/settings'],
]

export default function Layout() {
  const [open, setOpen] = useState(false)
  const { user } = useAuth()

  return (
    <div className="app-shell">
      <aside className={`app-sidebar ${open ? 'is-open' : ''}`}>
        <div className="brand">
          <span className="brand-mark"><BookUser size={25} /></span>
          <span>Contact Manager<br />System</span>
          <button className="sidebar-close lg:hidden" onClick={() => setOpen(false)}><X /></button>
        </div>

        <nav className="sidebar-nav">
          {links.map(([Icon, label, to]) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              onClick={() => setOpen(false)}
              className={({ isActive }) => isActive ? 'active' : ''}
            >
              <Icon size={19} />
              <span>{label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="secure-note">
          <span className="secure-icon"><ShieldCheck size={23} /></span>
          <div>
            <strong>Secure. Organized.</strong>
            <p>Always accessible.</p>
          </div>
        </div>

        <div className="sidebar-account">
          <div className="sidebar-user">
            <span className="mini-avatar">{user?.name?.[0] || 'U'}</span>
            <div className="min-w-0">
              <strong>{user?.name || 'User'}</strong>
              <small>{user?.email}</small>
            </div>
          </div>
        </div>
      </aside>

      {open && <button className="sidebar-overlay" onClick={() => setOpen(false)} aria-label="Close navigation" />}
      <main className="app-main">
        <Navbar onMenu={() => setOpen(true)} />
        <div className="page-container"><Outlet /></div>
      </main>
    </div>
  )
}
