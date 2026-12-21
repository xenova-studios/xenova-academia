import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import useAuth from '../../hooks/useAuth'
import './Navbar.css'

const BASE_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/#features' },
  { label: 'Universities', to: '/#universities' },
]

export default function Navbar() {
  const { user, loading, logout } = useAuth()
  const navigate = useNavigate()
  const [open, setOpen] = useState(false)

  function close() { setOpen(false) }

  async function onLogout() {
    await logout()
    close()
    navigate('/login', { replace: true })
  }

  return (
    <header className="xv-navbar">
      <div className="xv-navbar__inner">
        <Link to="/" className="xv-navbar__brand" onClick={close}>
          <span className="xv-navbar__brand-mark" aria-hidden="true">X</span>
          <span className="xv-navbar__brand-name">Xenova Academia</span>
        </Link>

        <button
          type="button"
          className="xv-navbar__toggle"
          aria-expanded={open}
          aria-controls="xv-navbar-links"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Toggle navigation</span>
          <span className="xv-navbar__bar" />
          <span className="xv-navbar__bar" />
          <span className="xv-navbar__bar" />
        </button>

        <nav id="xv-navbar-links" className={`xv-navbar__links ${open ? 'is-open' : ''}`}>
          {BASE_LINKS.map((l) => (
            <Link key={l.label} to={l.to} onClick={close}>{l.label}</Link>
          ))}

          {!loading && !user && (
            <>
              <Link to="/login" className="xv-navbar__cta-secondary" onClick={close}>Login</Link>
              <Link to="/register" className="xv-navbar__cta-primary" onClick={close}>Register</Link>
            </>
          )}

          {!loading && user && (
            <>
              <Link to="/dashboard" onClick={close}>Dashboard</Link>
              <button type="button" className="xv-navbar__cta-secondary" onClick={onLogout}>
                Sign out
              </button>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}