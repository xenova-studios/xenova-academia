import {
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './config'

export async function getUserProfile(uid) {
  const ref = doc(db, 'users', uid)
  const snap = await getDoc(ref)
  return snap.exists() ? snap.data() : null
}

export async function saveUserProfile(uid, data) {
  const ref = doc(db, 'users', uid)
  await setDoc(
    ref,
    {
      ...data,
      uid,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  )
}

export async function createUserProfileIfMissing(uid, seed) {
  const ref = doc(db, 'users', uid)
  const snap = await getDoc(ref)
  if (snap.exists()) return snap.data()
  const initial = {
    uid,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    onboardingComplete: false,
    ...seed,
  }
  await setDoc(ref, initial)
  return initial
}

export function subscribeUserProfile(uid, cb) {
  const ref = doc(db, 'users', uid)
  return onSnapshot(ref, (snap) => {
    cb(snap.exists() ? snap.data() : null)
  })
}