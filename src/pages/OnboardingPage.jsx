import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Container from '../components/layout/Container'
import Card from '../components/ui/Card'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import Alert from '../components/ui/Alert'
import Spinner from '../components/ui/Spinner'
import useAuth from '../hooks/useAuth'
import {
  createUserProfileIfMissing,
  getUserProfile,
  saveUserProfile,
} from '../services/firebase/users'
import './OnboardingPage.css'

const EDUCATIONAL_LEVELS = [
  { value: 'SS1', label: 'SS1 (Senior Secondary 1)' },
  { value: 'SS2', label: 'SS2 (Senior Secondary 2)' },
  { value: 'SS3', label: 'SS3 (Senior Secondary 3)' },
  { value: 'Post-SS3', label: 'Post-SS3 / Waiting for admission' },
  { value: 'Other', label: 'Other' },
]

const EXAM_STAGES = [
  { value: 'preparing_jamb', label: 'Preparing for JAMB UTME' },
  { value: 'preparing_waec', label: 'Preparing for WAEC' },
  { value: 'preparing_neco', label: 'Preparing for NECO' },
  { value: 'awaiting_admission', label: 'Awaiting admission' },
  { value: 'already_admitted', label: 'Already admitted to a university' },
  { value: 'exploring', label: 'Still exploring options' },
]

const INTENDED_EXAMS = [
  { value: 'JAMB UTME', label: 'JAMB UTME' },
  { value: 'WAEC', label: 'WAEC (WASSCE)' },
  { value: 'NECO', label: 'NECO' },
  { value: 'Both JAMB and WAEC', label: 'Both JAMB and WAEC' },
  { value: 'Not sure', label: 'Not sure yet' },
]

const SUBJECTS = [
  'English Language',
  'Mathematics',
  'Physics',
  'Chemistry',
  'Biology',
  'Agricultural Science',
  'Further Mathematics',
  'Economics',
  'Government',
  'Literature in English',
  'Geography',
  'Christian Religious Studies',
  'Islamic Religious Studies',
  'Civic Education',
  'Computer Science',
  'History',
  'Commerce',
  'French',
  'Yoruba',
  'Hausa',
  'Igbo',
]

const TOTAL_STEPS = 4

export default function OnboardingPage() {
  const { user } = useAuth()
  const navigate = useNavigate()

  const [loading, setLoading] = useState(true)
  const [step, setStep] = useState(1)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  const [form, setForm] = useState({
    fullName: '',
    displayName: '',
    educationalLevel: '',
    examStage: '',
    intendedExam: '',
    subjects: [],
    strongSubjects: [],
    weakSubjects: [],
    intendedCourse: '',
    preferredInstitutions: '',
    weekdayHours: '2',
    weekendHours: '3',
  })

  useEffect(() => {
    let active = true
    async function load() {
      if (!user) return
      try {
        const existing = await getUserProfile(user.uid)
        if (existing) {
          if (active) {
            setForm((prev) => ({
              ...prev,
              fullName: existing.fullName || user.displayName || '',
              displayName: existing.displayName || '',
              educationalLevel: existing.educationalLevel || '',
              examStage: existing.examStage || '',
              intendedExam: existing.intendedExam || '',
              subjects: existing.subjects || [],
              strongSubjects: existing.strongSubjects || [],
              weakSubjects: existing.weakSubjects || [],
              intendedCourse: existing.intendedCourse || '',
              preferredInstitutions: (existing.preferredInstitutions || []).join(', '),
              weekdayHours: String(existing.studyPeriods?.weekday ?? 2),
              weekendHours: String(existing.studyPeriods?.weekend ?? 3),
            }))
          }
        } else {
          const seeded = await createUserProfileIfMissing(user.uid, {
            email: user.email || '',
            fullName: user.displayName || '',
          })
          if (active) {
            setForm((prev) => ({ ...prev, fullName: seeded.fullName || '' }))
          }
        }
      } catch (err) {
        if (active) setError('Could not load your profile. Please try again.')
        console.error(err)
      } finally {
        if (active) setLoading(false)
      }
    }
    load()
    return () => { active = false }
  }, [user])

  function update(field, value) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  function toggleInList(field, item) {
    setForm((prev) => {
      const list = prev[field]
      const has = list.includes(item)
      const next = has ? list.filter((x) => x !== item) : [...list, item]
      const updated = { ...prev, [field]: next }
      if (field === 'subjects') {
        updated.strongSubjects = prev.strongSubjects.filter((s) => next.includes(s))
        updated.weakSubjects = prev.weakSubjects.filter((s) => next.includes(s))
      }
      return updated
    })
  }

  function validateStep1() {
    if (!form.fullName.trim()) return 'Please enter your full name.'
    if (!form.educationalLevel) return 'Please select your educational level.'
    return ''
  }

  function validateStep2() {
    if (!form.examStage) return 'Please select your current examination stage.'
    if (!form.intendedExam) return 'Please select your intended examination.'
    return ''
  }

  function validateStep3() {
    if (form.subjects.length === 0) return 'Please select at least one subject.'
    return ''
  }

  function validateStep4() {
    const wd = Number(form.weekdayHours)
    const we = Number(form.weekendHours)
    if (Number.isNaN(wd) || wd < 0 || wd > 12) return 'Weekday hours must be a number between 0 and 12.'
    if (Number.isNaN(we) || we < 0 || we > 12) return 'Weekend hours must be a number between 0 and 12.'
    if (wd + we === 0) return 'You need at least some study time to generate a timetable.'
    return ''
  }

  async function onContinue() {
    setError('')

    if (step === 1) {
      const msg = validateStep1()
      if (msg) return setError(msg)
      setStep(2)
      return
    }

    if (step === 2) {
      const msg = validateStep2()
      if (msg) return setError(msg)
      setBusy(true)
      try {
        await saveUserProfile(user.uid, {
          fullName: form.fullName.trim(),
          displayName: form.displayName.trim(),
          educationalLevel: form.educationalLevel,
          examStage: form.examStage,
          intendedExam: form.intendedExam,
        })
        setStep(3)
      } catch (err) {
        console.error(err)
        setError('Could not save your progress. Check your internet connection and try again.')
      } finally {
        setBusy(false)
      }
      return
    }

    if (step === 3) {
      const msg = validateStep3()
      if (msg) return setError(msg)
      setBusy(true)
      try {
        await saveUserProfile(user.uid, {
          subjects: form.subjects,
          strongSubjects: form.strongSubjects,
          weakSubjects: form.weakSubjects,
        })
        setStep(4)
      } catch (err) {
        console.error(err)
        setError('Could not save your progress. Check your internet connection and try again.')
      } finally {
        setBusy(false)
      }
      return
    }

    if (step === 4) {
      const msg = validateStep4()
      if (msg) return setError(msg)
      setBusy(true)
      try {
        const institutions = form.preferredInstitutions
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean)

        await saveUserProfile(user.uid, {
          intendedCourse: form.intendedCourse.trim(),
          preferredInstitutions: institutions,
          studyPeriods: {
            weekday: Number(form.weekdayHours),
            weekend: Number(form.weekendHours),
          },
          onboardingComplete: true,
        })
        navigate('/dashboard', { replace: true })
      } catch (err) {
        console.error(err)
        setError('Could not save your onboarding. Please try again.')
      } finally {
        setBusy(false)
      }
      return
    }
  }

  if (loading) {
    return (
      <main style={{ minHeight: '50vh', display: 'grid', placeItems: 'center' }}>
        <Spinner size="lg" />
      </main>
    )
  }

  return (
    <main className="xv-onboarding">
      <Container size="narrow">
        <div className="xv-onboarding__head">
          <Badge variant="accent">Onboarding</Badge>
          <h1>Set up your academic profile</h1>
          <p>
            This helps Xenova Academia personalise your timetable, syllabus, and university research.
            You can change everything later.
          </p>
          <div className="xv-onboarding__progress" aria-label={`Step ${step} of ${TOTAL_STEPS}`}>
            {Array.from({ length: TOTAL_STEPS }).map((_, i) => (
              <span
                key={i}
                className={`xv-onboarding__dot ${i + 1 === step ? 'is-active' : ''} ${i + 1 < step ? 'is-done' : ''}`}
              />
            ))}
            <span className="xv-onboarding__step-text">Step {step} of {TOTAL_STEPS}</span>
          </div>
        </div>

        {error && <Alert variant="danger">{error}</Alert>}

        {step === 1 && (
          <Card padding="lg">
            <h2>Personal details</h2>
            <div className="xv-onboarding__grid">
              <Input
                label="Full name"
                placeholder="e.g. Amina Ibrahim"
                value={form.fullName}
                onChange={(e) => update('fullName', e.target.value)}
                required
              />
              <Input
                label="Preferred display name"
                placeholder="What should we call you?"
                helper="Optional. We will use your full name if left blank."
                value={form.displayName}
                onChange={(e) => update('displayName', e.target.value)}
              />

              <div className="xv-field">
                <label htmlFor="edu-level" className="xv-field__label">
                  Educational level <span className="xv-field__required">*</span>
                </label>
                <select
                  id="edu-level"
                  className="xv-input"
                  value={form.educationalLevel}
                  onChange={(e) => update('educationalLevel', e.target.value)}
                >
                  <option value="">Select your current level</option>
                  {EDUCATIONAL_LEVELS.map((l) => (
                    <option key={l.value} value={l.value}>{l.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </Card>
        )}

        {step === 2 && (
          <Card padding="lg">
            <h2>Examination goal</h2>
            <p style={{ color: 'var(--xv-text-muted)' }}>
              Tell us where you are right now and which exam you are targeting.
            </p>
            <div className="xv-onboarding__grid">
              <div className="xv-field">
                <label htmlFor="exam-stage" className="xv-field__label">
                  Current examination stage <span className="xv-field__required">*</span>
                </label>
                <select
                  id="exam-stage"
                  className="xv-input"
                  value={form.examStage}
                  onChange={(e) => update('examStage', e.target.value)}
                >
                  <option value="">Select your stage</option>
                  {EXAM_STAGES.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>

              <div className="xv-field">
                <label htmlFor="intended-exam" className="xv-field__label">
                  Intended examination <span className="xv-field__required">*</span>
                </label>
                <select
                  id="intended-exam"
                  className="xv-input"
                  value={form.intendedExam}
                  onChange={(e) => update('intendedExam', e.target.value)}
                >
                  <option value="">Select your intended exam</option>
                  {INTENDED_EXAMS.map((x) => (
                    <option key={x.value} value={x.value}>{x.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </Card>
        )}

        {step === 3 && (
          <Card padding="lg">
            <h2>Subjects</h2>
            <p style={{ color: 'var(--xv-text-muted)' }}>
              Select every subject you are studying. You can then mark which ones you feel
              confident in and which ones need more attention.
            </p>

            <h3 style={{ marginTop: '1rem', fontSize: 'var(--xv-text-base)' }}>Subjects I am studying</h3>
            <div className="xv-onboarding__checkgrid">
              {SUBJECTS.map((s) => {
                const checked = form.subjects.includes(s)
                return (
                  <label key={s} className="xv-onboarding__check">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleInList('subjects', s)}
                    />
                    <span>{s}</span>
                  </label>
                )
              })}
            </div>

            {form.subjects.length > 0 && (
              <>
                <h3 style={{ marginTop: '1.5rem', fontSize: 'var(--xv-text-base)' }}>Strong subjects (optional)</h3>
                <p style={{ color: 'var(--xv-text-faint)', fontSize: 'var(--xv-text-xs)', marginTop: 0 }}>
                  Pick the subjects you feel most confident in.
                </p>
                <div className="xv-onboarding__checkgrid">
                  {form.subjects.map((s) => {
                    const checked = form.strongSubjects.includes(s)
                    return (
                      <label key={s} className="xv-onboarding__check">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleInList('strongSubjects', s)}
                        />
                        <span>{s}</span>
                      </label>
                    )
                  })}
                </div>

                <h3 style={{ marginTop: '1.5rem', fontSize: 'var(--xv-text-base)' }}>Weak subjects (optional)</h3>
                <p style={{ color: 'var(--xv-text-faint)', fontSize: 'var(--xv-text-xs)', marginTop: 0 }}>
                  Pick the subjects you want to improve. Your timetable will give them extra attention.
                </p>
                <div className="xv-onboarding__checkgrid">
                  {form.subjects.map((s) => {
                    const checked = form.weakSubjects.includes(s)
                    return (
                      <label key={s} className="xv-onboarding__check">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleInList('weakSubjects', s)}
                        />
                        <span>{s}</span>
                      </label>
                    )
                  })}
                </div>
              </>
            )}
          </Card>
        )}

        {step === 4 && (
          <Card padding="lg">
            <h2>Study plan &amp; goals</h2>
            <p style={{ color: 'var(--xv-text-muted)' }}>
              How much time can you realistically study each day? Keep it honest — the timetable
              will respect your answer.
            </p>
            <div className="xv-onboarding__grid">
              <Input
                label="Weekday study hours per day"
                type="number"
                min="0"
                max="12"
                step="0.5"
                value={form.weekdayHours}
                onChange={(e) => update('weekdayHours', e.target.value)}
              />
              <Input
                label="Weekend study hours per day"
                type="number"
                min="0"
                max="12"
                step="0.5"
                value={form.weekendHours}
                onChange={(e) => update('weekendHours', e.target.value)}
              />
              <Input
                label="Intended university course"
                placeholder="e.g. Computer Science"
                helper="Optional. You can add or change this later."
                value={form.intendedCourse}
                onChange={(e) => update('intendedCourse', e.target.value)}
              />
              <Input
                label="Preferred institutions"
                placeholder="e.g. University of Lagos, UNILORIN"
                helper="Optional. Separate multiple institutions with commas."
                value={form.preferredInstitutions}
                onChange={(e) => update('preferredInstitutions', e.target.value)}
              />
            </div>
          </Card>
        )}

        <div className="xv-onboarding__actions">
          {step > 1 && (
            <Button variant="secondary" onClick={() => setStep(step - 1)} disabled={busy}>
              Back
            </Button>
          )}
          <Button onClick={onContinue} loading={busy}>
            {step === TOTAL_STEPS ? 'Finish onboarding' : 'Save & continue'}
          </Button>
          <Button variant="ghost" onClick={() => navigate('/dashboard')} disabled={busy}>
            Skip for now
          </Button>
        </div>
      </Container>
    </main>
  )
}