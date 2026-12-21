import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Container from '../components/layout/Container'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Alert from '../components/ui/Alert'
import useAuth from '../hooks/useAuth'
import { getUserProfile } from '../services/firebase/users'
import './AuthPages.css'

export default function LoginPage() {
  const { login, google, mapError } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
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
      navigate('/', { replace: true })
    }
  }

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    if (!email || !password) {
      setError('Please fill in both email and password.')
      return
    }
    setBusy(true)
    try {
      const u = await login({ email: email.trim(), password })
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
            <h1>Sign in</h1>
            <p>Welcome back. Continue where you left off.</p>
          </div>

          <form className="xv-auth__form" onSubmit={onSubmit} noValidate>
            {error && <Alert variant="danger">{error}</Alert>}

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
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <div className="xv-auth__row">
              <Link to="/forgot-password">Forgot password?</Link>
            </div>

            <div className="xv-auth__actions">
              <Button type="submit" loading={busy} fullWidth>
                Sign in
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
                Sign in with Google
              </Button>
            </div>
          </form>

          <p className="xv-auth__footer">
            New here? <Link to="/register">Create a free account</Link>
          </p>
        </div>
      </Container>
    </main>
  )
}