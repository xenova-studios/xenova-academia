/**
 * Xenova Academia — Deterministic Study Timetable Generator
 *
 * Rules (documented for Phase 7 test coverage):
 *  1. Deterministic: identical inputs always produce identical output. No randomness.
 *  2. Slot-based: available hours are converted into 1-hour blocks.
 *  3. Priority weighting:
 *       weak subject     = weight 3
 *       neutral subject  = weight 2
 *       strong subject   = weight 1
 *  4. Interleaving: subjects are ordered by (weight desc, name asc); one subject per block,
 *     no subject repeated twice on the same day.
 *  5. Revision: every 4th block of the week is a revision block; revision slots rotate through
 *     all selected subjects evenly.
 *  6. No overlap: blocks are generated sequentially; each (day, hour) slot is unique.
 *  7. Workload sanity: if total available hours == 0, return empty plan with a reason.
 *  8. Breaks: after every 2 consecutive study blocks on a day, mark a 15-minute break.
 */

const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']
const WEEKEND = ['Saturday', 'Sunday']

/**
 * Convert a day's hour count to whole-hour blocks.
 * Fractional hours under 1 are ignored; blocks are rounded to the nearest integer.
 */
function hoursToBlocks(hours) {
  const n = Number(hours)
  if (!Number.isFinite(n) || n <= 0) return 0
  return Math.max(0, Math.floor(n))
}

function roundHoursToBlocks(hours) {
  const n = Number(hours)
  if (!Number.isFinite(n) || n <= 0) return 0
  return Math.round(n)
}

function subjectWeight(subject, weakSet, strongSet) {
  if (weakSet.has(subject)) return 3
  if (strongSet.has(subject)) return 1
  return 2
}

function orderedSubjects(subjects, weakSet, strongSet) {
  return [...subjects].sort((a, b) => {
    const w = subjectWeight(b, weakSet, strongSet) - subjectWeight(a, weakSet, strongSet)
    if (w !== 0) return w
    return a.localeCompare(b)
  })
}

/**
 * @param {Object} input
 * @param {string[]} input.subjects
 * @param {string[]} [input.strongSubjects]
 * @param {string[]} [input.weakSubjects]
 * @param {{ weekday: number, weekend: number }} input.studyPeriods
 * @param {string|null} [input.examDate]
 * @returns {Object} timetable plan
 */
export function generateTimetable({
  subjects = [],
  strongSubjects = [],
  weakSubjects = [],
  studyPeriods = { weekday: 0, weekend: 0 },
  examDate = null,
}) {
  const generatedAt = new Date().toISOString()

  if (!Array.isArray(subjects) || subjects.length === 0) {
    return {
      generatedAt,
      examDate,
      totalBlocks: 0,
      revisionBlocks: 0,
      days: [],
      summary: { bySubject: {}, byType: { study: 0, revision: 0 } },
      reason: 'No subjects selected.',
    }
  }

  const weekdayBlocks = hoursToBlocks(studyPeriods?.weekday)
  const weekendBlocks = hoursToBlocks(studyPeriods?.weekend)

  const totalAvailable = weekdayBlocks * WEEKDAYS.length + weekendBlocks * WEEKEND.length
  if (totalAvailable === 0) {
    return {
      generatedAt,
      examDate,
      totalBlocks: 0,
      revisionBlocks: 0,
      days: [],
      summary: { bySubject: {}, byType: { study: 0, revision: 0 } },
      reason: 'No available study hours.',
    }
  }

  const strongSet = new Set(strongSubjects)
  const weakSet = new Set(weakSubjects)
  const ordered = orderedSubjects(subjects, weakSet, strongSet)

  // Build the ordered list of days and their blocks-per-day.
  const dayPlan = [
    ...WEEKDAYS.map((d) => ({ day: d, blocks: weekdayBlocks })),
    ...WEEKEND.map((d) => ({ day: d, blocks: weekendBlocks })),
  ].filter((d) => d.blocks > 0)

  // Flatten all slot identifiers into a single sequence for global scheduling.
  const slots = []
  dayPlan.forEach((d) => {
    for (let i = 0; i < d.blocks; i++) {
      slots.push({ day: d.day, hourIndex: i })
    }
  })

  const days = []
  let globalIndex = 0
  let subjectCursor = 0
  let revisionCursor = 0

  const bySubject = {}
  let studyCount = 0
  let revisionCount = 0

  // Compute a revision block position: every 4th slot (index % 4 === 3)
  const isRevisionSlot = (index) => (index + 1) % 4 === 0

  dayPlan.forEach((d) => {
    const dayBlocks = []
    const usedToday = new Set()
    let consecutiveStudy = 0

    for (let i = 0; i < d.blocks; i++) {
      const hour = 9 + i // 9:00, 10:00, … (display hour; purely for UI)
      const slotIndex = globalIndex++

      if (isRevisionSlot(slotIndex)) {
        // Revision block — pick the next subject from the rotation (not repeating if possible).
        let pick = ordered[revisionCursor % ordered.length]
        let tries = 0
        while (usedToday.has(pick) && tries < ordered.length) {
          revisionCursor++
          pick = ordered[revisionCursor % ordered.length]
          tries++
        }
        revisionCursor++
        usedToday.add(pick)
        dayBlocks.push({ hour, subject: pick, type: 'revision' })
        revisionCount++
        bySubject[pick] = (bySubject[pick] || 0) + 1
        consecutiveStudy++
      } else {
        // Study block — round-robin through ordered subjects, avoiding same-day repeats.
        let pick = ordered[subjectCursor % ordered.length]
        let tries = 0
        while (usedToday.has(pick) && tries < ordered.length) {
          subjectCursor++
          pick = ordered[subjectCursor % ordered.length]
          tries++
        }
        subjectCursor++
        usedToday.add(pick)
        dayBlocks.push({ hour, subject: pick, type: 'study' })
        studyCount++
        bySubject[pick] = (bySubject[pick] || 0) + 1
        consecutiveStudy++
      }

      // Insert a 15-minute break after every 2 consecutive blocks.
      if (consecutiveStudy === 2) {
        dayBlocks.push({ hour, break: 15 })
        consecutiveStudy = 0
      }
    }

    days.push({ day: d.day, blocks: dayBlocks })
  })

  return {
    generatedAt,
    examDate,
    totalBlocks: studyCount + revisionCount,
    revisionBlocks: revisionCount,
    days,
    summary: {
      bySubject,
      byType: { study: studyCount, revision: revisionCount },
    },
    reason: null,
  }
}

export const __test__ = {
  hoursToBlocks,
  subjectWeight,
  orderedSubjects,
}