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
          <li><a href="#">About</a></li>
          <li><a href="#">Contact</a></li>
          <li><a href="#">Privacy</a></li>
          <li><a href="#">Terms</a></li>
        </ul>
      </div>
    </footer>
  )
}
