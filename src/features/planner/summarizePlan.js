/**
 * Count block statuses across a timetable plan.
 * Any block without a status is treated as "pending".
 */
export function summarizePlan(plan) {
  if (!plan || !Array.isArray(plan.days)) {
    return { total: 0, completed: 0, missed: 0, pending: 0, revision: 0 }
  }

  let total = 0
  let completed = 0
  let missed = 0
  let pending = 0
  let revision = 0

  for (const d of plan.days) {
    for (const b of d.blocks || []) {
      if (b.break) continue
      total++
      if (b.type === 'revision') revision++
      const s = b.status || 'pending'
      if (s === 'completed') completed++
      else if (s === 'missed') missed++
      else pending++
    }
  }

  return { total, completed, missed, pending, revision }
}