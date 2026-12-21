import { createContext, useEffect, useMemo, useState } from 'react'
import { onAuthStateChanged } from 'firebase/auth'
import { auth } from '../services/firebase/config'
import {
  registerWithEmail,
  loginWithEmail,
  loginWithGoogle,
  logoutUser,
  sendResetEmail,
  resendVerification,
  reauthenticate,
  deleteAccount,
  mapAuthError,
} from '../services/firebase/auth'

export const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  const value = useMemo(
    () => ({
      user,
      loading,
      isAuthenticated: !!user,
      isEmailVerified: !!user?.emailVerified,

      async register(data) {
        return registerWithEmail(data)
      },
      async login(data) {
        return loginWithEmail(data)
      },
      async google() {
        return loginWithGoogle()
      },
      async logout() {
        return logoutUser()
      },
      async resetPassword(email) {
        return sendResetEmail(email)
      },
      async sendVerification() {
        return resendVerification()
      },
      async reauthenticate(password) {
        return reauthenticate(password)
      },
      async removeAccount() {
        return deleteAccount()
      },
      mapError: mapAuthError,
    }),
    [user, loading]
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}