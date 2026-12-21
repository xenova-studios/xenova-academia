import { Link } from 'react-router-dom'
import Container from '../components/layout/Container'

export default function NotFoundPage() {
  return (
    <main style={{ padding: '4rem 0' }}>
      <Container size="narrow">
        <h1>404 — Page not found</h1>
        <p style={{ color: 'var(--xv-text-muted)' }}>
          The page you are looking for does not exist.
        </p>
        <p><Link to="/">← Back to home</Link></p>
      </Container>
    </main>
  )
}