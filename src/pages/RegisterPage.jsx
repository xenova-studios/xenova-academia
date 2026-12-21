import { Link } from 'react-router-dom'
import Container from '../components/layout/Container'

export default function RegisterPage() {
  return (
    <main style={{ padding: '4rem 0' }}>
      <Container size="narrow">
        <h1>Create Account</h1>
        <p style={{ color: 'var(--xv-text-muted)' }}>
          Registration arrives in Phase 4.
        </p>
        <p><Link to="/">← Back to home</Link></p>
      </Container>
    </main>
  )
}