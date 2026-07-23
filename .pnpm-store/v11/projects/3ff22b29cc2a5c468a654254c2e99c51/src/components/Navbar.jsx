import { useEffect, useRef, useState } from 'react'
import { Bell, CheckCheck, Menu, Search, ShieldCheck, UserPlus, X } from 'lucide-react'
import { useAuth } from '../auth'

const initialNotifications = [
  {
    id: 1,
    title: 'Welcome to Contact Manager',
    message: 'Your contact workspace is ready to use.',
    time: 'Just now',
    type: 'secure',
  },
  {
    id: 2,
    title: 'Import contacts',
    message: 'You can upload multiple contacts using a CSV file.',
    time: 'Today',
    type: 'contact',
  },
]

export default function Navbar({ onMenu }) {
  const { user } = useAuth()
  const [open, setOpen] = useState(false)
  const [readIds, setReadIds] = useState(() => {
    try { return JSON.parse(localStorage.getItem('readNotifications') || '[]') }
    catch { return [] }
  })
  const notificationRef = useRef(null)
  const unread = initialNotifications.filter(item => !readIds.includes(item.id)).length

  useEffect(() => {
    const close = event => {
      if (notificationRef.current && !notificationRef.current.contains(event.target)) setOpen(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [])

  const markAllRead = () => {
    const ids = initialNotifications.map(item => item.id)
    setReadIds(ids)
    localStorage.setItem('readNotifications', JSON.stringify(ids))
  }

  const markRead = id => {
    const ids = [...new Set([...readIds, id])]
    setReadIds(ids)
    localStorage.setItem('readNotifications', JSON.stringify(ids))
  }

  return (
    <header className="topbar">
      <button className="menu-button lg:hidden" onClick={onMenu} aria-label="Open navigation"><Menu /></button>
      <div className="global-search">
        <Search size={18} />
        <input aria-label="Global search" placeholder="Search contacts, categories and more..." />
      </div>

      <div className="notification-wrap" ref={notificationRef}>
        <button
          className="notification-button"
          onClick={() => setOpen(value => !value)}
          aria-label={`Notifications${unread ? `, ${unread} unread` : ''}`}
          aria-expanded={open}
        >
          <Bell size={19} />
          {unread > 0 && <i />}
        </button>

        {open && (
          <section className="notification-menu">
            <header>
              <div><strong>Notifications</strong><small>{unread} unread</small></div>
              <button onClick={() => setOpen(false)} aria-label="Close notifications"><X size={17} /></button>
            </header>
            <div className="notification-list">
              {initialNotifications.map(item => {
                const read = readIds.includes(item.id)
                const Icon = item.type === 'secure' ? ShieldCheck : UserPlus
                return (
                  <button className={`notification-item ${read ? 'is-read' : ''}`} key={item.id} onClick={() => markRead(item.id)}>
                    <span className={item.type}><Icon size={18} /></span>
                    <div><strong>{item.title}</strong><p>{item.message}</p><small>{item.time}</small></div>
                    {!read && <i />}
                  </button>
                )
              })}
            </div>
            <footer>
              <button onClick={markAllRead} disabled={!unread}><CheckCheck size={16} /> Mark all as read</button>
            </footer>
          </section>
        )}
      </div>

      <div className="topbar-user">
        <span>{user?.name?.[0] || 'U'}</span>
        <div className="hidden sm:block">
          <strong>{user?.name || 'User'}</strong>
          <small>Account</small>
        </div>
      </div>
    </header>
  )
}
