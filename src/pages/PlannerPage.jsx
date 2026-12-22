import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../components/layout/Container'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Input from '../components/ui/Input'
import Alert from '../components/ui/Alert'
import Spinner from '../components/ui/Spinner'
import useAuth from '../hooks/useAuth'
import { subscribeUserProfile } from '../services/firebase/users'
import {
  setActivePlan,
  clearActivePlan,
  subscribeActivePlan,
} from '../services/firebase/studyPlans'
import { generateTimetable } from '../features/planner/generateTimetable'
import { summarizePlan } from '../features/planner/summarizePlan'
import './PlannerPage.css'

export default function PlannerPage() {
  const { user } = useAuth()

  const [profile, setProfile] = useState(null)
  const [profileLoading, setProfileLoading] = useState(true)

  const [savedPlan, setSavedPlan] = useState(null)
  const [planLoading, setPlanLoading] = useState(true)

  const [weekdayHours, setWeekdayHours] = useState('2')
  const [weekendHours, setWeekendHours] = useState('3')
  const [examDate, setExamDate] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const [editing, setEditing] = useState(null)
  const [editSubject, setEditSubject] = useState('')
  const [editType, setEditType] = useState('study')

  useEffect(() => {
    if (!user) return undefined
    const unsub = subscribeUserProfile(user.uid, (data) => {
      setProfile(data)
      setProfileLoading(false)
      if (data?.studyPeriods) {
        setWeekdayHours(String(data.studyPeriods.weekday ?? 2))
        setWeekendHours(String(data.studyPeriods.weekend ?? 3))
      }
    })
    return () => unsub()
  }, [user])

  useEffect(() => {
    if (!user) return undefined
    const unsub = subscribeActivePlan(user.uid, (data) => {
      setSavedPlan(data)
      setPlanLoading(false)
    })
    return () => unsub()
  }, [user])

  const plan = savedPlan?.plan || null
  const onboardingComplete = !!profile?.onboardingComplete
  const subjects = useMemo(() => profile?.subjects || [], [profile])
  const progress = useMemo(() => summarizePlan(plan), [plan])

  async function persistPlan(nextPlan, source = 'manual-edit') {
    await setActivePlan(user.uid, nextPlan, { source })
  }

  async function onGenerate() {
    setError('')
    const wd = Number(weekdayHours)
    const we = Number(weekendHours)

    if (Number.isNaN(wd) || wd < 0 || wd > 12) return setError('Weekday hours must be between 0 and 12.')
    if (Number.isNaN(we) || we < 0 || we > 12) return setError('Weekend hours must be between 0 and 12.')
    if (wd + we === 0) return setError('You need at least some study time to generate a timetable.')
    if (subjects.length === 0) return setError('Select subjects in your academic profile first.')

    setBusy(true)
    try {
      const generated = generateTimetable({
        subjects,
        strongSubjects: profile?.strongSubjects || [],
        weakSubjects: profile?.weakSubjects || [],
        studyPeriods: { weekday: wd, weekend: we },
        examDate: examDate || null,
      })

      if (generated.reason) return setError(generated.reason)
      await persistPlan(generated, 'generated')
    } catch (err) {
      console.error(err)
      setError('Could not generate or save your timetable. Check your connection and try again.')
    } finally {
      setBusy(false)
    }
  }

  async function onClear() {
    setError('')
    setBusy(true)
    try {
      await clearActivePlan(user.uid)
    } catch (err) {
      console.error(err)
      setError('Could not clear the timetable. Try again.')
    } finally {
      setBusy(false)
    }
  }

  async function setBlockStatus(dayIndex, blockIndex, status) {
    if (!plan) return
    const next = structuredClone(plan)
    const b = next.days[dayIndex].blocks[blockIndex]
    if (!b || b.break) return
    b.status = status
    setBusy(true)
    try {
      await persistPlan(next)
    } catch (err) {
      console.error(err)
      setError('Could not save your change. Try again.')
    } finally {
      setBusy(false)
    }
  }

  function startEdit(dayIndex, blockIndex) {
    const b = plan.days[dayIndex].blocks[blockIndex]
    if (!b || b.break) return
    setEditing({ dayIndex, blockIndex })
    setEditSubject(b.subject)
    setEditType(b.type || 'study')
  }

  function cancelEdit() {
    setEditing(null)
  }

  async function saveEdit() {
    if (!editing || !plan) return
    const next = structuredClone(plan)
    const b = next.days[editing.dayIndex].blocks[editing.blockIndex]
    if (!b || b.break) return
    b.subject = editSubject
    b.type = editType
    setBusy(true)
    try {
      await persistPlan(next)
      setEditing(null)
    } catch (err) {
      console.error(err)
      setError('Could not save your edit. Try again.')
    } finally {
      setBusy(false)
    }
  }

  if (profileLoading || planLoading) {
    return (
      <main style={{ minHeight: '50vh', display: 'grid', placeItems: 'center' }}>
        <Spinner size="lg" />
      </main>
    )
  }

  return (
    <main className="xv-planner">
      <Container>
        <div className="xv-planner__head">
          <div>
            <h1>Study Planner</h1>
            <p className="xv-planner__sub">
              Deterministic timetable built from your subjects, strengths, and available hours.
            </p>
          </div>
        </div>

        {!onboardingComplete && (
          <Card padding="lg">
            <h2>Finish onboarding first</h2>
            <p style={{ color: 'var(--xv-text-muted)' }}>
              Your timetable needs your subjects and study hours. Complete your academic profile to unlock the planner.
            </p>
            <Link to="/onboarding">
              <Button>Go to onboarding</Button>
            </Link>
          </Card>
        )}

        {onboardingComplete && (
          <>
            <Card padding="lg" style={{ marginBottom: '1.5rem' }}>
              <h2>Availability</h2>
              <p style={{ color: 'var(--xv-text-muted)', marginTop: 0 }}>
                Set how many hours you can realistically study per day. The timetable respects these limits.
              </p>
              <div className="xv-planner__grid">
                <Input
                  label="Weekday hours per day (Mon–Fri)"
                  type="number"
                  min="0"
                  max="12"
                  step="0.5"
                  value={weekdayHours}
                  onChange={(e) => setWeekdayHours(e.target.value)}
                />
                <Input
                  label="Weekend hours per day (Sat–Sun)"
                  type="number"
                  min="0"
                  max="12"
                  step="0.5"
                  value={weekendHours}
                  onChange={(e) => setWeekendHours(e.target.value)}
                />
                <Input
                  label="Exam date (optional)"
                  type="date"
                  value={examDate}
                  onChange={(e) => setExamDate(e.target.value)}
                />
              </div>

              {error && (
                <div style={{ marginTop: '1rem' }}>
                  <Alert variant="danger">{error}</Alert>
                </div>
              )}

              <div className="xv-planner__actions">
                <Button onClick={onGenerate} loading={busy}>
                  {plan ? 'Regenerate timetable' : 'Generate timetable'}
                </Button>
                {plan && (
                  <Button variant="ghost" onClick={onClear} disabled={busy}>
                    Clear saved plan
                  </Button>
                )}
              </div>
            </Card>

            {!plan && (
              <Card padding="lg">
                <h2>No timetable yet</h2>
                <p style={{ color: 'var(--xv-text-muted)', marginBottom: 0 }}>
                  Set your availability above and press <strong>Generate timetable</strong>.
                </p>
              </Card>
            )}

            {plan && (
              <>
                <Card padding="md" style={{ marginBottom: '1.5rem' }}>
                  <div className="xv-planner__summary">
                    <div>
                      <span className="xv-planner__summary-label">Total blocks</span>
                      <strong>{progress.total}</strong>
                    </div>
                    <div>
                      <span className="xv-planner__summary-label">Completed</span>
                      <strong>{progress.completed}</strong>
                    </div>
                    <div>
                      <span className="xv-planner__summary-label">Missed</span>
                      <strong>{progress.missed}</strong>
                    </div>
                    <div>
                      <span className="xv-planner__summary-label">Pending</span>
                      <strong>{progress.pending}</strong>
                    </div>
                    <div>
                      <span className="xv-planner__summary-label">Revision</span>
                      <strong>{progress.revision}</strong>
                    </div>
                  </div>
                  <div className="xv-planner__by-subject">
                    {Object.entries(plan.summary?.bySubject || {})
                      .sort((a, b) => b[1] - a[1])
                      .map(([subject, count]) => (
                        <Badge key={subject} variant="neutral">
                          {subject}: {count}
                        </Badge>
                      ))}
                  </div>
                </Card>

                <div className="xv-planner__days">
                  {plan.days.map((d, dayIndex) => (
                    <Card key={d.day} padding="md">
                      <h3 className="xv-planner__day-title">{d.day}</h3>
                      {d.blocks.length === 0 ? (
                        <p style={{ color: 'var(--xv-text-faint)', fontSize: 'var(--xv-text-sm)', margin: 0 }}>
                          No study blocks for this day.
                        </p>
                      ) : (
                        <ul className="xv-planner__blocks">
                          {d.blocks.map((b, blockIndex) => {
                            if (b.break) {
                              return (
                                <li key={blockIndex} className="xv-planner__break">
                                  <span>{b.break} min break</span>
                                </li>
                              )
                            }
                            const status = b.status || 'pending'
                            const isEditing =
                              editing &&
                              editing.dayIndex === dayIndex &&
                              editing.blockIndex === blockIndex

                            return (
                              <li key={blockIndex} className="xv-planner__block">
                                {isEditing ? (
                                  <div className="xv-planner__edit">
                                    <select
                                      className="xv-input"
                                      value={editSubject}
                                      onChange={(e) => setEditSubject(e.target.value)}
                                    >
                                      {subjects.map((s) => (
                                        <option key={s} value={s}>{s}</option>
                                      ))}
                                    </select>
                                    <select
                                      className="xv-input"
                                      value={editType}
                                      onChange={(e) => setEditType(e.target.value)}
                                    >
                                      <option value="study">study</option>
                                      <option value="revision">revision</option>
                                    </select>
                                    <Button size="sm" onClick={saveEdit} loading={busy}>Save</Button>
                                    <Button size="sm" variant="ghost" onClick={cancelEdit} disabled={busy}>Cancel</Button>
                                  </div>
                                ) : (
                                  <>
                                    <span className="xv-planner__hour">{String(b.hour).padStart(2, '0')}:00</span>
                                    <span className="xv-planner__subject">{b.subject}</span>
                                    <Badge variant={b.type === 'revision' ? 'accent' : 'neutral'} size="sm">
                                      {b.type}
                                    </Badge>
                                    <div className="xv-planner__block-actions">
                                      <button
                                        type="button"
                                        className={`xv-planner__status-btn ${status === 'completed' ? 'is-completed' : ''}`}
                                        onClick={() => setBlockStatus(dayIndex, blockIndex, 'completed')}
                                        disabled={busy}
                                        aria-label="Mark completed"
                                      >
                                        ✓
                                      </button>
                                      <button
                                        type="button"
                                        className={`xv-planner__status-btn ${status === 'missed' ? 'is-missed' : ''}`}
                                        onClick={() => setBlockStatus(dayIndex, blockIndex, 'missed')}
                                        disabled={busy}
                                        aria-label="Mark missed"
                                      >
                                        ✕
                                      </button>
                                      <button
                                        type="button"
                                        className="xv-planner__status-btn"
                                        onClick={() => startEdit(dayIndex, blockIndex)}
                                        disabled={busy}
                                        aria-label="Edit block"
                                      >
                                        ✎
                                      </button>
                                    </div>
                                  </>
                                )}
                              </li>
                            )
                          })}
                        </ul>
                      )}
                    </Card>
                  ))}
                </div>
              </>
            )}
          </>
        )}
      </Container>
    </main>
  )
}