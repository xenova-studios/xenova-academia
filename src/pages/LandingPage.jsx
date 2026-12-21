import { Link, useNavigate } from 'react-router-dom'
import Container from '../components/layout/Container'
import Card from '../components/ui/Card'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import './LandingPage.css'

const FEATURES = [
  {
    title: 'Study Timetable Generator',
    body: 'Generate a realistic study plan based on your subjects, exam dates, strengths and weaknesses. Edit it, regenerate it, and track completed sessions.',
  },
  {
    title: 'Syllabus Tracker',
    body: 'See the official syllabus topics for your exam and subject, mark progress as you go, and find the areas that need more attention.',
  },
  {
    title: 'Nationwide University Explorer',
    body: 'Search recognised Nigerian universities by name, state, or institution type. Every record links to its source.',
  },
  {
    title: 'Course Explorer',
    body: 'Research degree programmes: UTME subject combinations, O’Level requirements, and other admission conditions — clearly labelled with verification status.',
  },
  {
    title: 'Admission Verification',
    body: 'Admission information is evidence-based. Each claim shows its source, the academic session it applies to, and when it was last checked.',
  },
  {
    title: 'Academic Progress',
    body: 'Track completed sessions, syllabus progress, and subject-level consistency. Understandable metrics — no meaningless gamification.',
  },
]

const STEPS = [
  { n: '1', title: 'Create your account', body: 'Free registration with email or Google. Your academic information stays private to you.' },
  { n: '2', title: 'Tell us about your goals', body: 'Choose your examination, subjects, strengths and weaknesses, and preferred institutions. Every field is editable later.' },
  { n: '3', title: 'Plan, prepare, explore', body: 'Generate a study timetable, track syllabus progress, and research universities and courses using sourced, verifiable information.' },
]

const BENEFITS = [
  'One place for exam preparation and university research.',
  'Traceable sources for admission requirements — no invented cut-offs or fees.',
  'Built for Nigerian students: JAMB, WAEC, NECO and the national university system.',
  'Free to use. No subscriptions, no premium tiers.',
  'Designed to work on low-bandwidth connections and older devices.',
  'Your data belongs to you. Delete your account any time.',
]

const ABOUT_POINTS = [
  'Xenova Academia is built by Xenova Studios as a free educational platform for Nigerian students.',
  'Our admission information is traceable. Every claim keeps its source, session, and last-checked date.',
  'We do not invent cut-off marks, fees, subject combinations, or deadlines. Where information is not yet verified, we say so plainly.',
]

const CONTACT_EMAIL = 'hello@xenovastudios.example' // replace before launch

export default function LandingPage() {
  const navigate = useNavigate()

  return (
    <main className="xv-landing">
      <section className="xv-landing-hero">
        <Container>
          <div className="xv-landing-hero__content">
            <Badge variant="accent">A Xenova Studios product</Badge>
            <h1 className="xv-landing-hero__title">
              Plan your studies.<br />
              Understand your options.<br />
              <span className="xv-landing-hero__accent">Move with clarity.</span>
            </h1>
            <p className="xv-landing-hero__subtitle">
              Xenova Academia brings exam planning, syllabus tracking, university research
              and evidence-based admission information into one free platform for Nigerian students.
            </p>
            <div className="xv-landing-hero__actions">
              <Button size="lg" onClick={() => navigate('/register')}>
                Get started — free
              </Button>
              <Link to="/login" className="xv-landing-hero__secondary">
                Already have an account? Sign in →
              </Link>
            </div>
            <p className="xv-landing-hero__tagline">Learn. Prepare. Discover.</p>
          </div>
        </Container>
      </section>

      <section id="features" className="xv-landing-section">
        <Container>
          <div className="xv-landing-section__head">
            <Badge>Platform</Badge>
            <h2>Everything you need to prepare, in one place.</h2>
            <p>
              Xenova Academia combines the tools students actually use — without clutter,
              advertising, or invented information.
            </p>
          </div>
          <div className="xv-landing-grid">
            {FEATURES.map((f) => (
              <Card key={f.title} padding="md" hover>
                <h3 className="xv-landing-card__title">{f.title}</h3>
                <p className="xv-landing-card__body">{f.body}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="xv-landing-section xv-landing-section--alt">
        <Container>
          <div className="xv-landing-section__head">
            <Badge>How it works</Badge>
            <h2>Three steps to a clearer study plan.</h2>
          </div>
          <div className="xv-landing-steps">
            {STEPS.map((s) => (
              <div key={s.n} className="xv-landing-step">
                <div className="xv-landing-step__num" aria-hidden="true">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="universities" className="xv-landing-section">
        <Container>
          <div className="xv-landing-section__head">
            <Badge>University intelligence</Badge>
            <h2>Nationwide coverage, built on sources.</h2>
            <p>
              Every university record links to an official source — the National Universities
              Commission, JAMB, and the institution’s own admission publications.
            </p>
          </div>
          <Card padding="lg">
            <p>
              The University Explorer and Course Explorer arrive with verified, source-tracked data
              during the University Data System phase of development. Coverage is deliberately
              published with three separate measures: institution directory coverage, programme
              information coverage, and verified admission-claim coverage.
            </p>
            <p style={{ marginBottom: 0 }}>
              Nothing is invented. If a claim is not yet verified against an official source,
              it is shown as <Badge variant="warning">Under review</Badge> or{' '}
              <Badge>Unverified</Badge>, not guessed.
            </p>
          </Card>
        </Container>
      </section>

      <section className="xv-landing-section xv-landing-section--alt">
        <Container>
          <div className="xv-landing-section__head">
            <Badge>Built for students</Badge>
            <h2>What makes Xenova Academia different.</h2>
          </div>
          <ul className="xv-landing-benefits">
            {BENEFITS.map((b) => (
              <li key={b}>
                <span className="xv-landing-benefits__dot" aria-hidden="true" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      
            {/* ABOUT */}
      <section id="about" className="xv-landing-section">
        <Container>
          <div className="xv-landing-section__head">
            <Badge>About</Badge>
            <h2>What Xenova Academia is.</h2>
          </div>
          <ul className="xv-landing-benefits">
            {ABOUT_POINTS.map((b) => (
              <li key={b}>
                <span className="xv-landing-benefits__dot" aria-hidden="true" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* CONTACT */}
      <section id="contact" className="xv-landing-section xv-landing-section--alt">
        <Container size="narrow">
          <div className="xv-landing-section__head">
            <Badge>Contact</Badge>
            <h2>Questions or corrections?</h2>
            <p>
              If you find an error in a university record, a syllabus entry, or an admission
              claim, please tell us. Corrections are part of the product.
            </p>
          </div>
          <Card padding="md">
            <p style={{ marginBottom: 0 }}>
              Reach the Xenova Studios team at{' '}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
            </p>
          </Card>
        </Container>
      </section>
      
      <section className="xv-landing-cta">
        <Container size="narrow">
          <h2>Start planning today.</h2>
          <p>Free for every Nigerian student. No trial, no credit card.</p>
          <div className="xv-landing-cta__actions">
            <Button size="lg" onClick={() => navigate('/register')}>
              Create free account
            </Button>
            <Link to="/login" className="xv-landing-cta__secondary">
              Sign in
            </Link>
          </div>
        </Container>
      </section>
    </main>
  )
}