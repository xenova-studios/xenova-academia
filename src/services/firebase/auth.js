import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  sendEmailVerification,
  sendPasswordResetEmail,
  updateProfile,
  reauthenticateWithCredential,
  EmailAuthProvider,
  reauthenticateWithPopup,
} from 'firebase/auth'
import { auth } from './config'

export const googleProvider = new GoogleAuthProvider()
// Always prompt the account chooser (helps on shared devices)
googleProvider.setCustomParameters({ prompt: 'select_account' })

/**
 * Map Firebase Auth error codes to short, friendly messages.
 * Every form should display these messages verbatim.
 */
export function mapAuthError(err) {
  const code = err?.code || ''
  const map = {
    'auth/email-already-in-use':
      'An account with this email already exists. Try signing in instead.',
    'auth/invalid-email': 'That email address does not look valid.',
    'auth/weak-password': 'Password must be at least 6 characters.',
    'auth/user-not-found':
      'No account matches that email. Check the address or create an account.',
    'auth/wrong-password': 'Incorrect password.',
    'auth/invalid-credential':
      'The email or password is incorrect.',
    'auth/too-many-requests':
      'Too many attempts. Please wait a few minutes and try again.',
    'auth/network-request-failed':
      'Network error. Check your internet connection and try again.',
    'auth/popup-closed-by-user':
      'Sign-in popup was closed before completing.',
    'auth/popup-blocked':
      'Popup was blocked by the browser. Allow popups for this site and try again.',
    'auth/cancelled-popup-request':
      'Another sign-in is already in progress.',
    'auth/account-exists-with-different-credential':
      'This email is already registered with a different sign-in method. Sign in with your original method first.',
    'auth/requires-recent-login':
      'For security, please sign in again before continuing.',
    'auth/operation-not-allowed':
      'This sign-in method is not enabled. Please contact support.',
  }
  return map[code] || 'Something went wrong. Please try again.'
}

export async function registerWithEmail({ name, email, password }) {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  if (name) {
    await updateProfile(cred.user, { displayName: name })
  }
  // Fire-and-forget verification email; do not block registration if sending fails.
  sendEmailVerification(cred.user).catch(() => {})
  return cred.user
}

export async function loginWithEmail({ email, password }) {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  return cred.user
}

export async function loginWithGoogle() {
  const cred = await signInWithPopup(auth, googleProvider)
  return cred.user
}

export async function logoutUser() {
  await signOut(auth)
}

export async function sendResetEmail(email) {
  await sendPasswordResetEmail(auth, email)
}

export async function resendVerification() {
  if (auth.currentUser) {
    await sendEmailVerification(auth.currentUser)
  }
}

/**
 * Re-authenticate the current user. Required by Firebase before sensitive
 * operations such as account deletion.
 * - Email/password users: pass { password }
 * - Google users: pass no arguments (re-authenticates via popup)
 */
export async function reauthenticate(password) {
  const user = auth.currentUser
  if (!user) throw new Error('Not signed in.')

  const providers = user.providerData.map((p) => p.providerId)

  if (providers.includes('google.com')) {
    await reauthenticateWithPopup(user, googleProvider)
    return
  }

  if (password) {
    const credential = EmailAuthProvider.credential(user.email, password)
    await reauthenticateWithCredential(user, credential)
    return
  }

  throw new Error('Password required to re-authenticate.')
}

/**
 * Account deletion placeholder — real implementation ships in a later phase
 * (see Phase 0 addendum: client-driven deletion with re-auth).
 */
export async function deleteAccount() {
  throw new Error('Account deletion is not yet available in this build.')
}