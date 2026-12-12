/**
 * Quiz scoring. Each option either has:
 *   type: 'words'                    → +1 point to that result
 *   scores: { words: 2, time: 1 }    → custom points (for quizzes that need weighting)
 *
 * answers: array of chosen option indexes, one per question.
 * Returns { winner, percentages: { key: number } } with percentages summing to 100.
 */
export function scoreQuiz(quiz, answers) {
  const totals = Object.fromEntries(quiz.results.map((r) => [r.key, 0]))

  answers.forEach((optionIndex, qIndex) => {
    const option = quiz.questions[qIndex]?.options[optionIndex]
    if (!option) return
    const points = option.scores || { [option.type]: 1 }
    for (const [key, value] of Object.entries(points)) {
      if (key in totals) totals[key] += value
    }
  })

  // Highest score wins. On a tie, the result chosen most recently wins,
  // because later answers tend to be more considered.
  const max = Math.max(...Object.values(totals))
  const tied = Object.keys(totals).filter((k) => totals[k] === max)
  let winner = tied[0]
  if (tied.length > 1) {
    for (let i = answers.length - 1; i >= 0; i--) {
      const option = quiz.questions[i].options[answers[i]]
      const keys = Object.keys(option.scores || { [option.type]: 1 })
      const hit = keys.find((k) => tied.includes(k))
      if (hit) {
        winner = hit
        break
      }
    }
  }

  return { winner, percentages: toPercentages(totals, winner) }
}

/** Converts raw totals to whole-number percentages that always add up to exactly 100. */
function toPercentages(totals, winner) {
  const sum = Object.values(totals).reduce((a, b) => a + b, 0)
  if (sum === 0) return Object.fromEntries(Object.keys(totals).map((k) => [k, 0]))
  const raw = Object.entries(totals).map(([k, v]) => ({ k, exact: (v / sum) * 100 }))
  const result = Object.fromEntries(raw.map(({ k, exact }) => [k, Math.floor(exact)]))
  let remaining = 100 - Object.values(result).reduce((a, b) => a + b, 0)
  raw
    .sort((a, b) => (b.exact % 1) - (a.exact % 1) || (b.k === winner) - (a.k === winner))
    .forEach(({ k }) => {
      if (remaining > 0) {
        result[k]++
        remaining--
      }
    })
  return result
}

/** Encodes percentages for the share URL in results order: "40-25-15-10-10" */
export function encodeScores(quiz, percentages) {
  return quiz.results.map((r) => percentages[r.key] ?? 0).join('-')
}

/** Reads ?s=40-25-15-10-10 back into { key: pct }. Returns null if missing or invalid. */
export function decodeScores(quiz, s) {
  if (!s) return null
  const parts = s.split('-').map(Number)
  if (parts.length !== quiz.results.length || parts.some((n) => !Number.isInteger(n) || n < 0 || n > 100)) return null
  const total = parts.reduce((a, b) => a + b, 0)
  if (total < 98 || total > 102) return null
  return Object.fromEntries(quiz.results.map((r, i) => [r.key, parts[i]]))
}
