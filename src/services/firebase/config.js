import { initializeApp, getApps, getApp } from 'firebase/app'
import { getAuth } from 'firebase/auth'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

// Fail loudly if someone forgets to configure .env.local
const required = [
  'apiKey',
  'authDomain',
  'projectId',
  'storageBucket',
  'messagingSenderId',
  'appId',
]
for (const key of required) {
  if (!firebaseConfig[key]) {
    throw new Error(
      `Missing Firebase config value "${key}". Check .env.local in the project root.`
    )
  }
}

// Reuse existing app on hot-reload to avoid duplicate initialisation
export const app = getApps().length ? getApp() : initializeApp(firebaseConfig)
export const auth = getAuth(app)