import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import './StudentLayout.css'

const NAV = [
  { label: 'Overview', to: '/dashboard' },
  { label: 'Study Planner', to: '/planner' },
  { label: 'Syllabus', to: '/syllabus', disabled: true },
  { label: 'Universities', to: '/universities', disabled: true },
  { label: 'Saved', to: '/saved', disabled: true },
  { label: 'Settings', to: '/settings', disabled: true },
]

export default function StudentLayout() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  async function onLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  const label =
    user?.displayName ||
    (user?.email ? user.email.split('@')[0] : 'Student')

  return (
    <div className="xv-student">
      <aside className={`xv-student__sidebar ${open ? 'is-open' : ''}`} aria-label="Student navigation">
        <div className="xv-student__brand">
          <Link to="/dashboard" onClick={() => setOpen(false)}>
            <span className="xv-student__brand-mark" aria-hidden="true">X</span>
            <span className="xv-student__brand-name">Xenova Academia</span>
          </Link>
        </div>

        <nav className="xv-student__nav">
          {NAV.map((item) =>
            item.disabled ? (
              <span
                key={item.label}
                className="xv-student__link is-disabled"
                aria-disabled="true"
              >
                {item.label}
              </span>
            ) : (
              <NavLink
                key={item.label}
                to={item.to}
                end
                className={({ isActive }) =>
                  `xv-student__link ${isActive ? 'is-active' : ''}`
                }
                onClick={() => setOpen(false)}
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="xv-student__foot">
          <Link to="/" className="xv-student__back" onClick={() => setOpen(false)}>
            ← Public site
          </Link>
        </div>
      </aside>

      {open && (
        <div
          className="xv-student__backdrop"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      <div className="xv-student__main">
        <header className="xv-student__topbar">
          <button
            type="button"
            className="xv-student__toggle"
            aria-expanded={open}
            aria-controls="xv-student-sidebar"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">Toggle navigation</span>
            <span className="xv-student__bar" />
            <span className="xv-student__bar" />
            <span className="xv-student__bar" />
          </button>
          <span className="xv-student__topbar-title">Dashboard</span>
          <div className="xv-student__topbar-right">
            <span className="xv-student__user">{label}</span>
            <button
              type="button"
              className="xv-student__signout"
              onClick={onLogout}
            >
              Sign out
            </button>
          </div>
        </header>

        <div className="xv-student__content">
          <Outlet />
        </div>
      </div>
    </div>
  )
}