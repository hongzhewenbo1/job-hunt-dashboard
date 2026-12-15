import { NavLink, Route, Routes } from 'react-router-dom'
import { useApplications } from './hooks/useApplications'
import { Home } from './pages/Home'
import { Jobs } from './pages/Jobs'
import { Companies } from './pages/Companies'
import { Channels } from './pages/Channels'
import { Tracker } from './pages/Tracker'
import { Playbook } from './pages/Playbook'
import { Letter } from './pages/Letter'

const links = [
  { to: '/', label: '总览', end: true },
  { to: '/jobs', label: '全职岗位' },
  { to: '/letter', label: '动机信' },
  { to: '/companies', label: '目标公司' },
  { to: '/tracker', label: '投递看板' },
  { to: '/channels', label: '招聘渠道' },
  { to: '/playbook', label: '求职打法' },
]

export default function App() {
  const { items, add, updateStatus, remove } = useApplications()

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <h1 className="brand">
          Berlin
          <span>Job Hunter</span>
        </h1>
        <p className="brand-sub">全职 IT · 柏林优先 · 本地看板</p>
        <nav className="nav">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </aside>

      <main className="main">
        <Routes>
          <Route path="/" element={<Home applications={items} />} />
          <Route path="/jobs" element={<Jobs onTrack={add} />} />
          <Route path="/letter" element={<Letter />} />
          <Route path="/companies" element={<Companies />} />
          <Route
            path="/tracker"
            element={
              <Tracker
                items={items}
                onAdd={add}
                onStatus={updateStatus}
                onRemove={remove}
              />
            }
          />
          <Route path="/channels" element={<Channels />} />
          <Route path="/playbook" element={<Playbook />} />
        </Routes>
      </main>
    </div>
  )
}
