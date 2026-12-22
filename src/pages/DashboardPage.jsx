import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { collection, getDocs } from 'firebase/firestore'
import Container from '../components/layout/Container'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Spinner from '../components/ui/Spinner'
import EmailVerificationBanner from '../components/layout/EmailVerificationBanner'
import useAuth from '../hooks/useAuth'
import { db } from '../services/firebase/config'
import { subscribeUserProfile } from '../services/firebase/users'
import { subscribeActivePlan } from '../services/firebase/studyPlans'
import { summarizePlan } from '../features/planner/summarizePlan'
import './DashboardPage.css'

export default function DashboardPage() {
  const { user, isEmailVerified } = useAuth()
  const navigate = useNavigate()

  const [profile, setProfile] = useState(null)
  const [loading, setLoading] = useState(true)

  const [planSummary, setPlanSummary] = useState({
    total: 0,
    completed: 0,
    missed: 0,
    pending: 0,
  })

  const [syllabusSummary, setSyllabusSummary] = useState({
    subjectsTracked: 0,
    topicsCompleted: 0,
    topicsTotal: 0,
    percent: 0,
  })

  useEffect(() => {
    if (!user) return undefined
    const unsub = subscribeUserProfile(user.uid, (data) => {
      setProfile(data)
      setLoading(false)
    })
    return () => unsub()
  }, [user])

  useEffect(() => {
    if (!user) return undefined
    const unsub = subscribeActivePlan(user.uid, (data) => {
      if (data?.plan) {
        setPlanSummary(summarizePlan(data.plan))
      } else {
        setPlanSummary({ total: 0, completed: 0, missed: 0, pending: 0 })
      }
    })
    return () => unsub()
  }, [user])

  useEffect(() => {
    let cancelled = false
    async function loadSyllabusSummary() {
      if (!user) return
      try {
        const progressSnap = await getDocs(
          collection(db, 'users', user.uid, 'syllabus_progress')
        )
        if (progressSnap.empty) {
          if (!cancelled) {
            setSyllabusSummary({
              subjectsTracked: 0,
              topicsCompleted: 0,
              topicsTotal: 0,
              percent: 0,
            })
          }
          return
        }

        const syllSnap = await getDocs(collection(db, 'syllabuses'))
        const syllBySubject = new Map()
        syllSnap.forEach((d) => {
          const s = d.data()
          if (s.subjectId) syllBySubject.set(s.subjectId, s)
        })

        let subjectsTracked = 0
        let topicsCompleted = 0
        let topicsTotal = 0

        progressSnap.forEach((docSnap) => {
          const p = docSnap.data()
          const subjectId = p.subjectId || docSnap.id
          const syll = syllBySubject.get(subjectId)
          subjectsTracked++
          topicsTotal += syll?.topics?.length || 0
          const topicMap = p.topics || {}
          for (const k of Object.keys(topicMap)) {
            if (topicMap[k]?.status === 'completed') topicsCompleted++
          }
        })

        const percent =
          topicsTotal > 0 ? Math.round((topicsCompleted / topicsTotal) * 100) : 0
        if (!cancelled) {
          setSyllabusSummary({ subjectsTracked, topicsCompleted, topicsTotal, percent })
        }
      } catch (err) {
        console.error(err)
      }
    }
    loadSyllabusSummary()
    return () => { cancelled = true }
  }, [user, profile?.onboardingComplete])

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
  const strong = (profile?.strongSubjects || []).length
  const weak = (profile?.weakSubjects || []).length
  const subjectsCount = (profile?.subjects || []).length
  const weekday = profile?.studyPeriods?.weekday ?? 0
  const weekend = profile?.studyPeriods?.weekend ?? 0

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
            <Button onClick={() => navigate('/onboarding')}>Continue onboarding</Button>
          </Card>
        )}

        {onboardingComplete && (
          <>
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
                    <span>{subjectsCount} selected</span>
                  </div>
                  <div className="xv-dashboard__row">
                    <span className="xv-dashboard__label">Strong / Weak</span>
                    <span>{strong} / {weak}</span>
                  </div>
                  <div className="xv-dashboard__row">
                    <span className="xv-dashboard__label">Study hours (weekday / weekend)</span>
                    <span>{weekday} / {weekend}</span>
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
                    {subjectsCount === 0 && (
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

            <div className="xv-dashboard__grid" style={{ marginTop: '1.5rem' }}>
              <Card padding="lg">
                <h2>Quick actions</h2>
                <div className="xv-dashboard__action-grid">
                  <Link to="/planner" className="xv-dashboard__action">
                    <strong>Open Study Planner</strong>
                    <span>Generate or update your timetable</span>
                  </Link>
                  <Link to="/syllabus" className="xv-dashboard__action">
                    <strong>Open Syllabus Tracker</strong>
                    <span>Track topic-by-topic progress</span>
                  </Link>
                  <Link to="/onboarding" className="xv-dashboard__action">
                    <strong>Edit academic profile</strong>
                    <span>Change subjects, exam goal, or study hours</span>
                  </Link>
                  <Link to="/#universities" className="xv-dashboard__action">
                    <strong>University intelligence</strong>
                    <span>Learn how the nationwide explorer works</span>
                  </Link>
                </div>
              </Card>

              <Card padding="lg">
                <h2>Next modules</h2>
                <p style={{ color: 'var(--xv-text-muted)', marginTop: 0 }}>
                  These unlock as the platform is built. No fake numbers appear before
                  they are wired to real data.
                </p>
                <ul className="xv-dashboard__upcoming">
                  <li>
                    {planSummary.total > 0 ? (
                      <>
                        <Badge variant="success">Active</Badge>
                        Study Planner — {planSummary.completed} of {planSummary.total} completed
                      </>
                    ) : (
                      <>
                        <Badge variant="neutral">Not started</Badge>
                        Study Planner — no timetable generated yet
                      </>
                    )}
                  </li>
                  <li>
                    {syllabusSummary.subjectsTracked > 0 ? (
                      <>
                        <Badge variant={syllabusSummary.percent > 0 ? 'success' : 'neutral'}>
                          {syllabusSummary.percent}%
                        </Badge>
                        Syllabus Tracker — {syllabusSummary.topicsCompleted} of {syllabusSummary.topicsTotal} topics completed
                      </>
                    ) : (
                      <>
                        <Badge variant="neutral">Not started</Badge>
                        Syllabus Tracker — no topics tracked yet
                      </>
                    )}
                  </li>
                  <li><Badge variant="neutral">Coming soon</Badge> University Explorer — nationwide directory</li>
                </ul>
              </Card>
            </div>
          </>
        )}
      </Container>
    </main>
  )
}