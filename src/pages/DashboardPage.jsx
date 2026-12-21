import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Container from '../components/layout/Container'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Spinner from '../components/ui/Spinner'
import EmailVerificationBanner from '../components/layout/EmailVerificationBanner'
import useAuth from '../hooks/useAuth'
import { subscribeUserProfile } from '../services/firebase/users'
import './DashboardPage.css'

export default function DashboardPage() {
  const { user, logout, isEmailVerified } = useAuth()
  const navigate = useNavigate()

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) return undefined
    const unsub = subscribeUserProfile(user.uid, (data) => {
      setProfile(data)
      setLoading(false)
    })
    return () => unsub()
  }, [user])

  async function onLogout() {
    await logout()
    navigate('/login', { replace: true })
  }

  if (loading) {
    return (
      <main style={{ minHeight: '50vh', display: 'grid', placeItems: 'center' }}>
        <Spinner size="lg" />
      </main>
    )
  }

  const displayName =
    profile?.displayName?.trim() ||
    profile?.fullName?.trim() ||
    user?.displayName ||
    (user?.email ? user.email.split('@')[0] : 'Student')

  const onboardingComplete = !!profile?.onboardingComplete

  return (
    <main className="xv-dashboard">
      <Container>
        <div className="xv-dashboard__head">
          <div>
            <h1>Welcome, {displayName}</h1>
            <p className="xv-dashboard__sub">Signed in as {user?.email}</p>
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

        {!onboardingComplete && (
          <Card padding="lg" style={{ marginBottom: '1.5rem' }}>
            <h2>Finish your profile</h2>
            <p style={{ color: 'var(--xv-text-muted)' }}>
              You have not completed onboarding yet. Completing it unlocks a personalised
              study timetable, syllabus tracking, and university recommendations.
            </p>
            <Link to="/onboarding">
              <Button>Continue onboarding</Button>
            </Link>
          </Card>
        )}

        {onboardingComplete && (
          <div className="xv-dashboard__grid">
            <Card padding="lg">
              <h2>Your profile</h2>
              <div className="xv-dashboard__rows">
                <div className="xv-dashboard__row">
                  <span className="xv-dashboard__label">Educational level</span>
                  <span>{profile.educationalLevel || '—'}</span>
                </div>
                <div className="xv-dashboard__row">
                  <span className="xv-dashboard__label">Examination stage</span>
                  <span>{profile.examStage || '—'}</span>
                </div>
                <div className="xv-dashboard__row">
                  <span className="xv-dashboard__label">Intended examination</span>
                  <span>{profile.intendedExam || '—'}</span>
                </div>
                <div className="xv-dashboard__row">
                  <span className="xv-dashboard__label">Subjects</span>
                  <span>{(profile.subjects || []).length} selected</span>
                </div>
                <div className="xv-dashboard__row">
                  <span className="xv-dashboard__label">Strong / Weak</span>
                  <span>{(profile.strongSubjects || []).length} / {(profile.weakSubjects || []).length}</span>
                </div>
                <div className="xv-dashboard__row">
                  <span className="xv-dashboard__label">Study hours (weekday / weekend)</span>
                  <span>
                    {profile.studyPeriods?.weekday ?? 0} / {profile.studyPeriods?.weekend ?? 0}
                  </span>
                </div>
              </div>
              <div style={{ marginTop: '1rem' }}>
                <Link to="/onboarding">
                  <Button variant="secondary" size="sm">Edit profile</Button>
                </Link>
              </div>
            </Card>

            <Card padding="lg">
              <h2>Your goals</h2>
              <div className="xv-dashboard__rows">
                <div className="xv-dashboard__row">
                  <span className="xv-dashboard__label">Intended course</span>
                  <span>{profile.intendedCourse || 'Not set'}</span>
                </div>
                <div className="xv-dashboard__row">
                  <span className="xv-dashboard__label">Preferred institutions</span>
                  <span>
                    {(profile.preferredInstitutions || []).length
                      ? profile.preferredInstitutions.join(', ')
                      : 'Not set'}
                  </span>
                </div>
              </div>

              <div style={{ marginTop: '1.5rem' }}>
                <h3 style={{ fontSize: 'var(--xv-text-base)' }}>Selected subjects</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {(profile.subjects || []).length === 0 && (
                    <span style={{ color: 'var(--xv-text-faint)', fontSize: 'var(--xv-text-sm)' }}>
                      No subjects selected
                    </span>
                  )}
                  {(profile.subjects || []).map((s) => (
                    <Badge key={s} variant="neutral">{s}</Badge>
                  ))}
                </div>
              </div>
            </Card>
          </div>
        )}
      </Container>
    </main>
  )
}