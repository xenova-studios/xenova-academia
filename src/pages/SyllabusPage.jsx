import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../components/layout/Container'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Alert from '../components/ui/Alert'
import Spinner from '../components/ui/Spinner'
import useAuth from '../hooks/useAuth'
import { subscribeUserProfile } from '../services/firebase/users'
import {
  listSyllabusesForExam,
  saveStudentProgress,
  subscribeStudentProgress,
} from '../services/firebase/syllabus'
import { doc, setDoc, serverTimestamp } from 'firebase/firestore'
import { db } from '../services/firebase/config'
import starterSyllabus from '../data/syllabus-mathematics-utme.json'
import './SyllabusPage.css'

const STATUSES = [
  { value: 'not_started', label: 'Not started' },
  { value: 'in_progress', label: 'In progress' },
  { value: 'completed', label: 'Completed' },
]

function examToQueryList(intendedExam) {
  if (!intendedExam) return ['JAMB UTME']
  if (intendedExam === 'JAMB UTME') return ['JAMB UTME']
  if (intendedExam === 'WAEC' || intendedExam === 'WAEC (WASSCE)') return ['WAEC']
  if (intendedExam === 'NECO') return ['NECO']
  if (intendedExam === 'Both JAMB and WAEC') return ['JAMB UTME', 'WAEC']
  return ['JAMB UTME']
}

export default function SyllabusPage() {
  const { user } = useAuth()

  const [profile, setProfile] = useState(null)
  const [profileLoading, setProfileLoading] = useState(true)

  const [syllabuses, setSyllabuses] = useState([])
  const [loadingList, setLoadingList] = useState(true)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const [selectedId, setSelectedId] = useState(null)
  const [progress, setProgress] = useState(null)

  useEffect(() => {
    if (!user) return undefined
    const unsub = subscribeUserProfile(user.uid, (data) => {
      setProfile(data)
      setProfileLoading(false)
    })
    return () => unsub()
  }, [user])

  async function loadSyllabuses() {
    setLoadingList(true)
    setError('')
    try {
      const exams = examToQueryList(profile?.intendedExam)
      const all = []
      for (const ex of exams) {
        const list = await listSyllabusesForExam(ex)
        all.push(...list)
      }
      setSyllabuses(all)
      if (all.length > 0) {
        setSelectedId((prev) => prev || all[0].id)
      }
    } catch (err) {
      console.error(err)
      setError('Could not load syllabuses. Check your connection and try again.')
    } finally {
      setLoadingList(false)
    }
  }
  
  useEffect(() => {
    if (!profileLoading) {
      loadSyllabuses()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profileLoading, profile?.intendedExam])

  useEffect(() => {
    if (!user || !selectedId) return undefined
    const subjectId = syllabuses.find((s) => s.id === selectedId)?.subjectId
    if (!subjectId) return undefined
    const unsub = subscribeStudentProgress(user.uid, subjectId, (data) => {
      setProgress(data || {})
    })
    return () => unsub()
  }, [user, selectedId, syllabuses])

  async function onSeedStarter() {
    setError('')
    setBusy(true)
    try {
      const ref = doc(db, 'syllabuses', 'utme-mathematics-2026')
      await setDoc(ref, {
        ...starterSyllabus,
        seededAt: serverTimestamp(),
      })
      await loadSyllabuses()
    } catch (err) {
      console.error(err)
      setError('Could not seed the starter syllabus. Check your permissions and try again.')
    } finally {
      setBusy(false)
    }
  }

  const selected = useMemo(
    () => syllabuses.find((s) => s.id === selectedId) || null,
    [syllabuses, selectedId]
  )

  const topicStatus = (topicId) => progress?.topics?.[topicId]?.status || 'not_started'

  async function setTopicStatus(topicId, status) {
    if (!selected || !user) return
    const next = {
      subjectId: selected.subjectId,
      syllabusId: selected.id,
      exam: selected.exam,
      topics: {
        ...(progress?.topics || {}),
        [topicId]: {
          status,
          updatedAt: new Date().toISOString(),
        },
      },
    }
    setProgress(next)
    try {
      await saveStudentProgress(user.uid, selected.subjectId, next)
    } catch (err) {
      console.error(err)
      setError('Could not save your progress. Try again.')
    }
  }

  const stats = useMemo(() => {
    if (!selected) return { total: 0, completed: 0, inProgress: 0, notStarted: 0, percent: 0 }
    const total = selected.topics?.length || 0
    let completed = 0
    let inProgress = 0
    let notStarted = 0
    for (const t of selected.topics || []) {
      const s = topicStatus(t.id)
      if (s === 'completed') completed++
      else if (s === 'in_progress') inProgress++
      else notStarted++
    }
    const percent = total ? Math.round((completed / total) * 100) : 0
    return { total, completed, inProgress, notStarted, percent }
  }, [selected, progress])

  // Group topics by section
  const sections = useMemo(() => {
    if (!selected) return []
    const map = new Map()
    for (const t of selected.topics || []) {
      const key = t.section || 'General'
      if (!map.has(key)) map.set(key, [])
      map.get(key).push(t)
    }
    return [...map.entries()]
  }, [selected])

  if (profileLoading) {
    return (
      <main style={{ minHeight: '50vh', display: 'grid', placeItems: 'center' }}>
        <Spinner size="lg" />
      </main>
    )
  }

  return (
    <main className="xv-syllabus">
      <Container>
        <div className="xv-syllabus__head">
          <div>
            <h1>Syllabus Tracker</h1>
            <p className="xv-syllabus__sub">
              Track your progress through official syllabuses. Every syllabus record shows its source.
            </p>
          </div>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        {loadingList ? (
          <div style={{ display: 'grid', placeItems: 'center', padding: '2rem' }}>
            <Spinner size="lg" />
          </div>
        ) : syllabuses.length === 0 ? (
          <Card padding="lg">
            <h2>No syllabuses yet</h2>
            <p style={{ color: 'var(--xv-text-muted)' }}>
              No syllabus records exist in Firestore for your intended exam yet.
              As the platform grows, official syllabuses are added by administrators.
            </p>
            <p style={{ color: 'var(--xv-text-muted)' }}>
              For development, you can seed the starter Mathematics outline now:
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <Button onClick={onSeedStarter} loading={busy}>
                Seed starter Mathematics syllabus (dev)
              </Button>
              <Link to="/dashboard">
                <Button variant="secondary">Back to dashboard</Button>
              </Link>
            </div>
          </Card>
        ) : (
          <>
            <Card padding="md" style={{ marginBottom: '1.5rem' }}>
              <div className="xv-syllabus__selector">
                {syllabuses.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    className={`xv-syllabus__pill ${s.id === selectedId ? 'is-active' : ''}`}
                    onClick={() => setSelectedId(s.id)}
                  >
                    {s.subjectName}
                  </button>
                ))}
              </div>
            </Card>

            {selected && (
              <>
                <Card padding="lg" style={{ marginBottom: '1.5rem' }}>
                  <div className="xv-syllabus__meta">
                    <h2>{selected.subjectName}</h2>
                    <div className="xv-syllabus__meta-row">
                      <Badge variant={selected.verificationStatus === 'verified' ? 'success' : 'warning'}>
                        {selected.verificationStatus}
                      </Badge>
                      <span>Session: {selected.session}</span>
                    </div>
                    <p className="xv-syllabus__source">
                      Source: <a href={selected.sourceUrl} target="_blank" rel="noreferrer">{selected.sourceTitle}</a>
                      {' '}· checked {selected.dateChecked}
                    </p>
                  </div>

                  <div className="xv-syllabus__progress">
                    <div className="xv-syllabus__progress-bar">
                      <div
                        className="xv-syllabus__progress-fill"
                        style={{ width: `${stats.percent}%` }}
                      />
                    </div>
                    <div className="xv-syllabus__progress-text">
                      <strong>{stats.percent}%</strong> completed · {stats.completed} of {stats.total} topics · {stats.inProgress} in progress
                    </div>
                  </div>
                </Card>

                {sections.map(([section, topics]) => (
                  <Card key={section} padding="md" style={{ marginBottom: '1rem' }}>
                    <h3 className="xv-syllabus__section-title">{section}</h3>
                    <ul className="xv-syllabus__topics">
                      {topics.map((t) => {
                        const status = topicStatus(t.id)
                        return (
                          <li key={t.id} className="xv-syllabus__topic">
                            <span className="xv-syllabus__topic-title">{t.title}</span>
                            <div className="xv-syllabus__topic-actions">
                              {STATUSES.map((st) => (
                                <button
                                  key={st.value}
                                  type="button"
                                  className={`xv-syllabus__status ${status === st.value ? `is-${st.value}` : ''}`}
                                  onClick={() => setTopicStatus(t.id, st.value)}
                                >
                                  {st.label}
                                </button>
                              ))}
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  </Card>
                ))}
              </>
            )}
          </>
        )}
      </Container>
    </main>
  )
}