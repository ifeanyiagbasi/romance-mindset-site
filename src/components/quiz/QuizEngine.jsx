import { useRef, useState } from 'react'
import { useNavigate } from 'react-router'
import Button from '../ui/Button'
import ProgressBar from '../ui/ProgressBar'
import { encodeScores, scoreQuiz } from './scoring'

const ADVANCE_DELAY = 280 // ms: lets the tap register visually before moving on

/**
 * Runs any quiz from src/data/quizzes. Shows an intro screen, then one question per screen,
 * then sends the visitor to <path>/result/<key>?s=<percentages>.
 */
export default function QuizEngine({ quiz }) {
  const navigate = useNavigate()
  const [started, setStarted] = useState(false)
  const [current, setCurrent] = useState(0)
  const [answers, setAnswers] = useState([])
  const [direction, setDirection] = useState('forward')
  const locked = useRef(false)

  const total = quiz.questions.length
  const question = quiz.questions[current]

  function choose(optionIndex) {
    if (locked.current) return
    locked.current = true
    const next = [...answers]
    next[current] = optionIndex
    setAnswers(next)

    setTimeout(() => {
      locked.current = false
      if (current < total - 1) {
        setDirection('forward')
        setCurrent(current + 1)
      } else {
        const { winner, percentages } = scoreQuiz(quiz, next.slice(0, total))
        navigate(`${quiz.path}/result/${winner}?s=${encodeScores(quiz, percentages)}`, {
          state: { fromQuiz: true },
        })
      }
    }, ADVANCE_DELAY)
  }

  function back() {
    if (current === 0) {
      setStarted(false)
      return
    }
    setDirection('back')
    setCurrent(current - 1)
  }

  if (!started) {
    return (
      <div className="animate-fade-up mx-auto max-w-xl px-4 pt-12 pb-8 text-center sm:pt-20">
        <div className="text-6xl" aria-hidden="true">{quiz.emoji}</div>
        <h1 className="mt-5 text-4xl font-semibold leading-tight sm:text-5xl">{quiz.title}</h1>
        <p className="mt-4 text-lg text-muted">{quiz.intro}</p>
        <p className="mt-3 text-sm font-medium text-wine-600">
          {total} questions · about {quiz.minutes} minutes · free
        </p>
        <Button size="lg" className="mt-8 w-full sm:w-auto" onClick={() => setStarted(true)}>
          Start the quiz →
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-xl px-4 pt-6 pb-10 sm:pt-12">
      <div className="flex items-center gap-3">
        <button
          onClick={back}
          className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-wine-800 ring-1 ring-wine-100 transition hover:bg-wine-50"
          aria-label="Previous question"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        <div className="flex-1">
          <ProgressBar value={(current / total) * 100} />
        </div>
        <span className="w-14 text-right text-sm font-medium tabular-nums text-muted">
          {current + 1}/{total}
        </span>
      </div>

      <div
        key={current}
        className={direction === 'forward' ? 'animate-fade-up' : 'animate-fade-in'}
      >
        <h1 className="mt-8 text-2xl font-semibold leading-snug sm:text-3xl">{question.question}</h1>

        <ul className="mt-6 flex flex-col gap-3">
          {question.options.map((opt, i) => {
            const selected = answers[current] === i
            return (
              <li key={i}>
                <button
                  onClick={() => choose(i)}
                  className={`flex min-h-14 w-full items-center gap-3 rounded-2xl px-5 py-4 text-left text-base leading-snug transition duration-200 active:scale-[0.98] ${
                    selected
                      ? 'bg-wine-700 text-cream shadow-lg shadow-wine-900/20'
                      : 'bg-white text-ink ring-1 ring-wine-100 hover:ring-wine-300 hover:bg-wine-50'
                  }`}
                  aria-pressed={selected}
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs ring-1 ${
                      selected ? 'bg-cream text-wine-700 ring-cream' : 'ring-wine-200'
                    }`}
                    aria-hidden="true"
                  >
                    {selected && '✓'}
                  </span>
                  {opt.text}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}
