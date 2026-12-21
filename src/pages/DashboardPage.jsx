import { useNavigate } from 'react-router-dom'
import Container from '../components/layout/Container'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import EmailVerificationBanner from '../components/layout/EmailVerificationBanner'
import useAuth from '../hooks/useAuth'
import './DashboardPage.css'

export default function DashboardPage() {
  const { user, logout, isEmailVerified } = useAuth()
  const navigate = useNavigate()

  async function onLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  const displayName = user?.displayName || (user?.email ? user.email.split('@')[0] : 'Student')

  return (
    <main className="xv-dashboard">
      <Container>
        <div className="xv-dashboard__head">
          <div>
            <h1>Welcome, {displayName}</h1>
            <p className="xv-dashboard__sub">
              Signed in as {user?.email}
            </p>
          </div>
          <div className="xv-dashboard__actions">
            {isEmailVerified ? (
              <Badge variant="success">Email verified</Badge>
            ) : (
              <Badge variant="warning">Email not verified</Badge>
            )}
            <Button variant="secondary" onClick={onLogout}>
              Sign out
            </Button>
          </div>
        </div>

        <EmailVerificationBanner />

        <Card padding="lg">
          <h2>Your academic profile</h2>
          <p style={{ color: 'var(--xv-text-muted)' }}>
            This is the protected student area. Your academic profile,
            study timetable, syllabus progress, and saved universities will appear here
            starting with Onboarding (next phase).
          </p>
          <p style={{ color: 'var(--xv-text-muted)', marginBottom: 0 }}>
            No data is shown yet because you have not completed onboarding.
          </p>
        </Card>
      </Container>
    </main>
  )
}