import { useState } from 'react'
import { Link } from 'react-router-dom'
import Container from '../components/layout/Container'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import Alert from '../components/ui/Alert'
import useAuth from '../hooks/useAuth'
import './AuthPages.css'

export default function ForgotPasswordPage() {
  const { resetPassword, mapError } = useAuth()
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function onSubmit(e) {
    e.preventDefault()
    setError('')
    if (!email.trim()) {
      setError('Please enter the email you registered with.')
      return
    }
    setBusy(true)
    try {
      await resetPassword(email.trim())
      setSent(true)
    } catch (err) {
      // Avoid revealing whether the account exists
      const code = err?.code || ''
      if (code === 'auth/user-not-found') {
        setSent(true)
      } else {
        setError(mapError(err))
      }
    } finally {
      setBusy(false)
    }
  }

  return (
    <main className="xv-auth">
      <Container size="narrow">
        <div className="xv-auth__card">
          <div className="xv-auth__head">
            <h1>Reset your password</h1>
            <p>Enter your email and we will send a reset link.</p>
          </div>

          {sent ? (
            <Alert variant="success" title="Check your inbox">
              If that email is registered, a password reset link is on its way.
              Check spam or promotions folders too.
            </Alert>
          ) : (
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
              <Button type="submit" loading={busy} fullWidth>
                Send reset link
              </Button>
            </form>
          )}

          <p className="xv-auth__footer">
            Remembered it? <Link to="/login">Back to sign in</Link>
          </p>
        </div>
      </Container>
    </main>
  )
}