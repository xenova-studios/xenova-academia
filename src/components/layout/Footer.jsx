import { Link } from 'react-router-dom'
import './Footer.css'

export default function Footer() {
  return (
    <footer className="xv-footer">
      <div className="xv-footer__inner">
        <p className="xv-footer__brand">
          <strong>Xenova Academia</strong> — A Xenova Studios product
        </p>
        <p className="xv-footer__tag">Learn. Prepare. Discover.</p>
        <ul className="xv-footer__links">
          <li><Link to="/#about">About</Link></li>
          <li><Link to="/#contact">Contact</Link></li>
          <li><Link to="/privacy">Privacy</Link></li>
          <li><Link to="/terms">Terms</Link></li>
        </ul>
      </div>
    </footer>
  )
}