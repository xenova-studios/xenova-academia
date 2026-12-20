import { useState } from 'react'
import './Navbar.css'

const LINKS = [
  { label: 'Home', href: '#' },
  { label: 'Features', href: '#features' },
  { label: 'Universities', href: '#universities' },
  { label: 'Login', href: '#login' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <header className="xv-navbar">
      <div className="xv-navbar__inner">
        <a href="#" className="xv-navbar__brand" onClick={() => setOpen(false)}>
          <span className="xv-navbar__brand-mark" aria-hidden="true">X</span>
          <span className="xv-navbar__brand-name">Xenova Academia</span>
        </a>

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
            <a key={l.label} href={l.href} onClick={() => setOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
