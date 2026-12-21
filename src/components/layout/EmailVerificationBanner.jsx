import { useState } from 'react'
import { auth } from '../../services/firebase/config'
import useAuth from '../../hooks/useAuth'
import Button from '../ui/Button'
import Alert from '../ui/Alert'

export default function EmailVerificationBanner() {
  const { user, isEmailVerified, sendVerification, mapError } = useAuth()
  const [busy, setBusy] = useState(false)
  const [info, setInfo] = useState('')
  const [error, setError] = useState('')

  if (!user || isEmailVerified) return null

  async function onResend() {
    setInfo('')
    setError('')
    setBusy(true)
    try {
      await sendVerification()
      setInfo('Verification email sent. Check your inbox (and spam folder).')
    } catch (err) {
      setError(mapError(err))
    } finally {
      setBusy(false)
    }
  }

  async function onRefresh() {
    setInfo('')
    setError('')
    setBusy(true)
    try {
      await auth.currentUser?.reload()
      if (auth.currentUser?.emailVerified) {
        window.location.reload()
      } else {
        setInfo('Not verified yet. Click the link in the email, then try again.')
      }
    } catch (err) {
      setError(mapError(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <div style={{ marginBottom: '1.5rem', display: 'grid', gap: '0.75rem' }}>
      <Alert variant="warning" title="Verify your email">
        We sent a verification link to <strong>{user.email}</strong>. Verifying helps us protect your account.
      </Alert>
      {info && <Alert variant="info">{info}</Alert>}
      {error && <Alert variant="danger">{error}</Alert>}
      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <Button variant="secondary" size="sm" onClick={onResend} loading={busy}>
          Resend email
        </Button>
        <Button variant="ghost" size="sm" onClick={onRefresh} disabled={busy}>
          I have verified — refresh
        </Button>
      </div>
    </div>
  )
}