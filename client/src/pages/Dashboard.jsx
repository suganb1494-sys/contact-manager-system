import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight, CheckCircle2, Download, FolderHeart, LogOut, Plus, Search,
  ShieldCheck, Star, Tags, UserPlus, Users,
} from 'lucide-react'
import api from '../api'
import { useAuth } from '../auth'

const workflow = [
  [UserPlus, 'Add contacts', 'purple'],
  [Tags, 'Organize', 'green'],
  [Search, 'Find quickly', 'blue'],
  [Star, 'Add favorites', 'orange'],
  [Download, 'Export safely', 'teal'],
  [LogOut, 'Sign out', 'red', 'logout'],
]

export default function Dashboard() {
  const { logout } = useAuth()
  const [data, setData] = useState(null)
  useEffect(() => { api.get('/dashboard').then(response => setData(response.data)) }, [])

  if (!data) return <div className="dashboard-loading"><div /><div /><div /></div>

  const categoryCount = data.categorySummary?.length || 0
  return (
    <div className="overview-page">
      <section className="overview-hero">
        <div className="hero-copy">
          <span className="version-pill">CONTACT WORKSPACE · V1.0</span>
          <h1>Contact Manager System</h1>
          <p>A simple, secure place to manage personal and business connections.</p>
          <div className="hero-actions">
            <Link className="btn btn-primary" to="/contacts"><Plus size={18} /> Add contact</Link>
            <Link className="btn btn-ghost" to="/contacts"><Users size={18} /> View directory</Link>
          </div>
          <div className="hero-meta">
            <span><ShieldCheck size={17} /> Secure access</span>
            <span><CheckCircle2 size={17} /> Always organized</span>
          </div>
        </div>
        <div className="contact-preview" aria-hidden="true">
          <div className="preview-window">
            <div className="preview-bar"><i /><i /><i /></div>
            {[['AS', 'Aarav Sharma'], ['NP', 'Nila Priya'], ['RK', 'Rahul Kumar']].map(([initials, name], index) => (
              <div className={`preview-person person-${index + 1}`} key={name}>
                <span>{initials}</span><div><b>{name}</b><i /></div><ArrowRight size={14} />
              </div>
            ))}
          </div>
          <span className="floating-add"><Plus /></span>
          <span className="decor-dot dot-one" /><span className="decor-dot dot-two" />
        </div>
      </section>

      <section className="summary-grid">
        <SummaryCard number="01" title="All contacts" value={data.total} text="People in your secure directory" icon={Users} tone="indigo" to="/contacts" />
        <SummaryCard number="02" title="Favorites" value={data.favorites} text="Your most important connections" icon={FolderHeart} tone="green" to="/favorites" />
        <SummaryCard number="03" title="Categories" value={categoryCount} text="Groups keeping contacts organized" icon={Tags} tone="orange" to="/categories" />
      </section>

      <section className="dashboard-content-grid">
        <article className="dashboard-panel recent-panel">
          <PanelHeading number="04" title="Recently added" link="/contacts" />
          <ContactList items={data.recentlyAdded} />
        </article>
        <article className="dashboard-panel category-panel">
          <PanelHeading number="05" title="Contact categories" link="/categories" />
          <div className="category-visual">
            <div className="category-orbit"><span>{categoryCount}</span><small>groups</small></div>
            <div className="category-bars">
              {(data.categorySummary || []).slice(0, 4).map((item, index) => (
                <div key={item._id || item.name}>
                  <span><i style={{ background: item.color || ['#6557f5', '#22b573', '#ff9e38'][index % 3] }} />{item.name}</span>
                  <strong>{item.count}</strong>
                </div>
              ))}
              {!categoryCount && <p>Create categories to organize your contacts.</p>}
            </div>
          </div>
        </article>
      </section>

      <section className="workflow-panel">
        <div className="workflow-title"><span>06</span><div><strong>Your contact workflow</strong><small>Everything you need in one place</small></div></div>
        <div className="workflow-steps">
          {workflow.map(([Icon, label, tone, action], index) => (
            <button
              type="button"
              className="workflow-step"
              key={label}
              onClick={action === 'logout' ? logout : undefined}
              aria-label={label}
            >
              <span className={tone}><Icon size={21} /></span>
              <small>{index + 1}</small>
              <strong>{label}</strong>
            </button>
          ))}
        </div>
      </section>
    </div>
  )
}

function SummaryCard({ number, title, value, text, icon: Icon, tone, to }) {
  return (
    <Link to={to} className={`summary-card ${tone}`}>
      <div className="card-heading"><span>{number}</span><h2>{title}</h2></div>
      <div className="summary-body"><div><strong>{value}</strong><p>{text}</p></div><span className="summary-icon"><Icon /></span></div>
      <small>Open section <ArrowRight size={14} /></small>
    </Link>
  )
}

function PanelHeading({ number, title, link }) {
  return <div className="panel-heading"><span>{number}</span><h2>{title}</h2><Link to={link}>View all <ArrowRight size={14} /></Link></div>
}

function ContactList({ items = [] }) {
  return items.length ? items.slice(0, 4).map(contact => (
    <div className="contact-row" key={contact._id}>
      <span className="avatar">{contact.firstName?.[0]}{contact.lastName?.[0]}</span>
      <div className="min-w-0 flex-1"><p>{contact.firstName} {contact.lastName}</p><small>{contact.email || contact.phone || 'No contact details'}</small></div>
      {contact.category && <span className="chip">{contact.category.name}</span>}
    </div>
  )) : <div className="empty-state"><UserPlus /><p>No contacts yet.</p><Link to="/contacts">Add your first contact</Link></div>
}
