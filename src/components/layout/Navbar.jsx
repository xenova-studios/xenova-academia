import { useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Features', to: '/#features' },
  { label: 'Universities', to: '/#universities' },
  { label: 'Login', to: '/login' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="xv-navbar">
      <div className="xv-navbar__inner">
        <Link to="/" className="xv-navbar__brand" onClick={() => setOpen(false)}>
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

        <nav
          id="xv-navbar-links"
          className={`xv-navbar__links ${open ? 'is-open' : ''}`}
        >
          {LINKS.map((l) => (
            <Link key={l.label} to={l.to} onClick={() => setOpen(false)}>
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  )
}