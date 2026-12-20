import { Button, Input, Card, Spinner, Badge, Alert } from './components/ui'
import Container from './components/layout/Container'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'

export default function App() {
  return (
    <>
      <Navbar />
      <main style={{ padding: '2rem 0' }}>
        <Container>
          <h1>Xenova Academia — Phase 2.3 test</h1>
          <p style={{ color: 'var(--xv-text-muted)' }}>
            Temporary harness for Badge, Alert, Navbar and Footer.
          </p>

          <Card style={{ marginBottom: '1.5rem' }}>
            <h2>Badges</h2>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <Badge>Neutral</Badge>
              <Badge variant="accent">Accent</Badge>
              <Badge variant="success">Verified</Badge>
              <Badge variant="warning">Under review</Badge>
              <Badge variant="danger">Outdated</Badge>
              <Badge size="sm">Small</Badge>
            </div>
          </Card>

          <Card style={{ marginBottom: '1.5rem' }}>
            <h2>Alerts</h2>
            <div style={{ display: 'grid', gap: '0.75rem' }}>
              <Alert variant="info" title="Information">
                This is an informational message.
              </Alert>
              <Alert variant="success" title="Success">
                Admission claim verified against JAMB source.
              </Alert>
              <Alert variant="warning" title="Warning">
                This record is under review. Check back later.
              </Alert>
              <Alert variant="danger" title="Error">
                Could not reach the server.
              </Alert>
            </div>
          </Card>

          <Card style={{ marginBottom: '1.5rem' }}>
            <h2>Buttons &amp; Inputs</h2>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button loading>Loading</Button>
            </div>
            <div style={{ display: 'grid', gap: '1rem', maxWidth: 420 }}>
              <Input label="Full name" placeholder="e.g. Ada Lovelace" required />
              <Input label="Email" type="email" helper="We will never share this" />
            </div>
          </Card>

          <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
            <Spinner size="sm" />
            <Spinner size="md" />
            <Spinner size="lg" />
          </div>
        </Container>
      </main>
      <Footer />
    </>
  )
}