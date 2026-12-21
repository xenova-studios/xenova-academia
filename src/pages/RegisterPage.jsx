import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Container from '../components/layout/Container'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Alert from '../components/ui/Alert'
import useAuth from '../hooks/useAuth'
import { getUserProfile } from '../services/firebase/users'
import './AuthPages.css'

export default function RegisterPage() {
  const { register, google, mapError } = useAuth()
  const navigate = useNavigate()

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function routeAfterAuth(uid) {
    try {
      const profile = await getUserProfile(uid)
      if (!profile || !profile.onboardingComplete) {
        navigate('/onboarding', { replace: true })
      } else {
        navigate('/', { replace: true })
      }
    } catch {
      navigate('/onboarding', { replace: true })
    }
  }

  async function onSubmit(e) {
    e.preventDefault()
    setError('')

    if (!name.trim()) return setError('Please enter your full name.')
    if (!email.trim()) return setError('Please enter your email.')
    if (password.length < 6) return setError('Password must be at least 6 characters.')
    if (password !== confirm) return setError('Passwords do not match.')

    setBusy(true)
    try {
      const u = await register({ name: name.trim(), email: email.trim(), password })
      await routeAfterAuth(u.uid)
    } catch (err) {
      setError(mapError(err))
    } finally {
      setBusy(false)
    }
  }

  async function onGoogle() {
    setError('')
    setBusy(true)
    try {
      const u = await google()
      await routeAfterAuth(u.uid)
    } catch (err) {
      setError(mapError(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="xv-auth">
      <Container size="narrow">
        <div className="xv-auth__card">
          <div className="xv-auth__head">
            <h1>Create your account</h1>
            <p>Free for every Nigerian student. No card required.</p>
          </div>

          <form className="xv-auth__form" onSubmit={onSubmit} noValidate>
            {error && <Alert variant="danger">{error}</Alert>}

            <Input
              label="Full name"
              autoComplete="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              label="Email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Input
              label="Password"
              type="password"
              autoComplete="new-password"
              helper="At least 6 characters."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
            <Input
              label="Confirm password"
              type="password"
              autoComplete="new-password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />

            <div className="xv-auth__actions">
              <Button type="submit" loading={busy} fullWidth>
                Create account
              </Button>
              <div className="xv-auth__divider">or</div>
              <Button
                type="button"
                variant="secondary"
                className="xv-auth__google"
                onClick={onGoogle}
                disabled={busy}
                fullWidth
              >
                Continue with Google
              </Button>
            </div>
          </form>

          <p className="xv-auth__footer">
            Already have an account? <Link to="/login">Sign in</Link>
          </p>
        </div>
      </Container>
    </main>
  )
}