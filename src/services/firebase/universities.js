import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
  setDoc,
  updateDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from './config'

const COL = 'universities'

export async function listUniversities({ state, type, search } = {}) {
  // Firestore does not support OR/substring search natively; we fetch with filters where possible.
  // For MVP, we fetch all universities (small collection) and filter client-side for search & state/type.
  const snap = await getDocs(collection(db, COL))
  const all = snap.docs.map((d) => ({ id: d.id, ...d.data() }))
  let out = all
  if (state) out = out.filter((u) => u.state === state)
  if (type) out = out.filter((u) => u.type === type)
  if (search) {
    const q = search.trim().toLowerCase()
    out = out.filter((u) => {
      const hay = `${u.name} ${u.city || ''} ${u.state || ''}`.toLowerCase()
      return hay.includes(q)
    })
  }
  return out.sort((a, b) => (a.name || '').localeCompare(b.name || ''))
}

export async function getUniversity(id) {
  const snap = await getDoc(doc(db, COL, id))
  return snap.exists() ? { id: snap.id, ...snap.data() } : null
}

export async function saveUniversity(id, data) {
  const ref = doc(db, COL, id)
  await setDoc(
    ref,
    {
      ...data,
      updatedAt: serverTimestamp(),
      createdAt: serverTimestamp(),
    },
    { merge: true }
  )
}

export async function updateUniversity(id, patch) {
  await updateDoc(doc(db, COL, id), {
    ...patch,
    updatedAt: serverTimestamp(),
  })
}