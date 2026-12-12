import { useEffect, useState } from 'react'
import { useLocation, useParams, useSearchParams } from 'react-router'
import Seo from '../Seo'
import Button from '../ui/Button'
import EmailSignup from '../EmailSignup'
import ShareButtons from '../ShareButtons'
import ProductTeaser from '../ProductTeaser'
import { Link } from 'react-router'
import { quizzes } from '../../data/quizzes'
import NotFound from '../../pages/NotFound'
import { decodeScores } from './scoring'

function Breakdown({ quiz, percentages, winner }) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const t = setTimeout(() => setShown(true), 150)
    return () => clearTimeout(t)
  }, [])

  const rows = [...quiz.results].sort((a, b) => (percentages[b.key] ?? 0) - (percentages[a.key] ?? 0))

  return (
    <ul className="flex flex-col gap-4">
      {rows.map((r) => {
        const pct = percentages[r.key] ?? 0
        const top = r.key === winner
        return (
          <li key={r.key}>
            <div className="mb-1.5 flex items-baseline justify-between text-sm">
              <span className={`font-medium ${top ? 'text-wine-800' : 'text-ink'}`}>
                <span aria-hidden="true">{r.emoji}</span> {r.name}
              </span>
              <span className="font-semibold tabular-nums text-wine-700">{pct}%</span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-wine-100">
              <div
                className={`h-full rounded-full transition-[width] duration-1000 ease-out ${top ? 'bg-gradient-to-r from-wine-500 to-wine-700' : 'bg-wine-300'}`}
                style={{ width: shown ? `${pct}%` : '0%' }}
              />
            </div>
          </li>
        )
      })}
    </ul>
  )
}

/** Shareable result page: <quiz.path>/result/:resultKey?s=... */
export default function QuizResult({ quiz }) {
  const { resultKey } = useParams()
  const [params] = useSearchParams()
  const location = useLocation()
  const result = quiz.results.find((r) => r.key === resultKey)
  if (!result) return <NotFound />

  const isOwn = !!location.state?.fromQuiz
  const percentages = quiz.showBreakdown ? decodeScores(quiz, params.get('s')) : null
  const shareUrl = window.location.origin + location.pathname + location.search
  const otherQuizzes = quizzes.filter((q) => q.id !== quiz.id)

  return (
    <div className="mx-auto max-w-xl px-4 pt-8 pb-6 sm:pt-14">
      <Seo title={`${result.name}: ${quiz.title}`} description={`${result.headline} Take the free quiz to find yours.`} />

      <section className="animate-pop rounded-3xl bg-gradient-to-br from-wine-700 via-wine-800 to-wine-900 p-7 text-center text-cream shadow-2xl shadow-wine-900/25 sm:p-10">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-wine-200">
          {isOwn ? 'Your result' : quiz.title}
        </p>
        <div className="mt-4 text-6xl" aria-hidden="true">{result.emoji}</div>
        <h1 className="mt-3 text-4xl font-semibold !text-cream sm:text-5xl">{result.name}</h1>
        <p className="mt-3 text-lg text-wine-100">{result.headline}</p>
      </section>

      <section className="animate-fade-up mt-8" style={{ animationDelay: '150ms' }}>
        <p className="text-lg leading-relaxed">{result.description}</p>
        {result.signs && (
          <>
            <h2 className="mt-6 text-xl font-semibold">{quiz.signsTitle || 'Sound familiar?'}</h2>
            <ul className="mt-3 flex flex-col gap-2">
              {result.signs.map((s) => (
                <li key={s} className="flex gap-3 rounded-2xl bg-white px-4 py-3 ring-1 ring-wine-100">
                  <span className="text-wine-500" aria-hidden="true">♥</span>
                  {s}
                </li>
              ))}
            </ul>
          </>
        )}
      </section>

      {percentages && (
        <section className="mt-10 rounded-3xl bg-white p-6 ring-1 ring-wine-100">
          <h2 className="text-xl font-semibold">{isOwn ? 'Your full breakdown' : 'Their full breakdown'}</h2>
          <div className="mt-5">
            <Breakdown quiz={quiz} percentages={percentages} winner={result.key} />
          </div>
        </section>
      )}

      {quiz.upsell && (
        <EmailSignup
          className="mt-10"
          variant="dark"
          title={quiz.upsell.title}
          subtitle={quiz.upsell.subtitle}
          buttonLabel={quiz.upsell.buttonLabel}
          source={`${quiz.id}-result-${result.key}`}
        />
      )}

      <section className="mt-10">
        <h2 className="text-xl font-semibold">{isOwn ? 'Share your result' : 'Share this result'}</h2>
        <p className="mt-1 text-muted">Send it to your partner (or your group chat) and compare.</p>
        <div className="mt-4">
          <ShareButtons url={shareUrl} text={result.shareText} />
        </div>
      </section>

      <div className="mt-10 text-center">
        <Button to={quiz.path} variant={isOwn ? 'secondary' : 'primary'} size="lg" className="w-full sm:w-auto">
          {isOwn ? '↺ Retake the quiz' : 'Take the quiz yourself →'}
        </Button>
      </div>

      <ProductTeaser className="mt-12" source={`product-waitlist-${quiz.id}`} />

      {otherQuizzes.length > 0 && (
        <section className="mt-12">
          <h2 className="text-xl font-semibold">Try another quiz</h2>
          <div className="mt-4 flex flex-col gap-3">
            {otherQuizzes.map((q) => (
              <Link
                key={q.id}
                to={q.path}
                className="flex items-center gap-4 rounded-2xl bg-white p-4 ring-1 ring-wine-100 transition hover:ring-wine-300 active:scale-[0.99]"
              >
                <span className="text-3xl" aria-hidden="true">{q.emoji}</span>
                <span className="flex-1">
                  <span className="block font-semibold text-wine-900">{q.title}</span>
                  <span className="block text-sm text-muted">{q.questions.length} questions · {q.minutes} min</span>
                </span>
                <span className="text-wine-600" aria-hidden="true">→</span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}
