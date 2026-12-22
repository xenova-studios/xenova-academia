import {
  doc,
  getDoc,
  setDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './config'

function planRef(uid) {
  return doc(db, 'users', uid, 'study_plans', 'active')
}

export async function getActivePlan(uid) {
  const snap = await getDoc(planRef(uid))
  return snap.exists() ? snap.data() : null
}

export async function setActivePlan(uid, plan, { source = 'generated' } = {}) {
  await setDoc(
    planRef(uid),
    {
      plan,
      source,
      updatedAt: serverTimestamp(),
      createdAt: serverTimestamp(),
    },
    { merge: true }
  )
}

export async function clearActivePlan(uid) {
  await deleteDoc(planRef(uid))
}

export function subscribeActivePlan(uid, cb) {
  return onSnapshot(planRef(uid), (snap) => {
    cb(snap.exists() ? snap.data() : null)
  })
}