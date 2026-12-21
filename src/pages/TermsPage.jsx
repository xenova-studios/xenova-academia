import { Link } from 'react-router-dom'
import Container from '../components/layout/Container'

export default function TermsPage() {
  return (
    <main style={{ padding: '4rem 0' }}>
      <Container size="narrow">
        <h1>Terms of Use</h1>
        <p style={{ color: 'var(--xv-text-muted)' }}>
          The full Terms of Use will be published before public launch.
        </p>
        <p style={{ color: 'var(--xv-text-muted)' }}>
          In summary: Xenova Academia is provided free of charge for personal academic planning.
          Admission information is provided for guidance and evidence is shown alongside each claim;
          always confirm final requirements with JAMB and the institution before applying.
        </p>
        <p><Link to="/">← Back to home</Link></p>
      </Container>
    </main>
  )
}