import {
  collection,
  query,
  where,
  getDocs,
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  serverTimestamp,
  limit,
} from 'firebase/firestore'
import { db } from './config'

export async function listSyllabusesForExam(exam) {
  const q = query(collection(db, 'syllabuses'), where('exam', '==', exam))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function getSyllabusForSubject(exam, subjectId) {
  const q = query(
    collection(db, 'syllabuses'),
    where('exam', '==', exam),
    where('subjectId', '==', subjectId),
    limit(1)
  )
  const snap = await getDocs(q)
  if (snap.empty) return null
  const d = snap.docs[0]
  return { id: d.id, ...d.data() }
}

export async function getStudentProgress(uid, subjectId) {
  const ref = doc(db, 'users', uid, 'syllabus_progress', subjectId)
  const snap = await getDoc(ref)
  return snap.exists() ? snap.data() : null
}

export async function saveStudentProgress(uid, subjectId, progress) {
  const ref = doc(db, 'users', uid, 'syllabus_progress', subjectId)
  await setDoc(
    ref,
    {
      ...progress,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  )
}

export function subscribeStudentProgress(uid, subjectId, cb) {
  const ref = doc(db, 'users', uid, 'syllabus_progress', subjectId)
  return onSnapshot(ref, (snap) => {
    cb(snap.exists() ? snap.data() : null)
  })
}