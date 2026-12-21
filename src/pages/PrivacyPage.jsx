import { Link } from 'react-router-dom'
import Container from '../components/layout/Container'

export default function PrivacyPage() {
  return (
    <main style={{ padding: '4rem 0' }}>
      <Container size="narrow">
        <h1>Privacy</h1>
        <p style={{ color: 'var(--xv-text-muted)' }}>
          The full Privacy Policy will be published before public launch.
        </p>
        <p style={{ color: 'var(--xv-text-muted)' }}>
          In summary: Xenova Academia stores only the academic information you provide during
          onboarding, the study plans you create, and the universities or courses you save.
          Your data belongs to you and can be deleted at any time from your account settings.
          We do not sell data and we do not run advertising.
        </p>
        <p><Link to="/">← Back to home</Link></p>
      </Container>
    </main>
  )
}