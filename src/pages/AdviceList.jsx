import { Link } from 'react-router'
import Seo from '../components/Seo'
import EmailSignup from '../components/EmailSignup'
import { readingTime, sortedArticles } from '../data/articles'

export const formatDate = (iso) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })

export default function AdviceList() {
  return (
    <div className="mx-auto max-w-2xl px-4 pt-10 pb-6 sm:pt-16">
      <Seo
        title="Relationship Advice"
        description="Honest, practical relationship and dating advice: texting, communication, keeping the spark and more."
      />

      <header className="text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-wine-600 uppercase">Advice</p>
        <h1 className="mt-3 text-4xl leading-tight font-semibold sm:text-5xl">Love, explained simply</h1>
        <p className="mt-3 text-lg text-muted">Short, honest reads on dating, communication and keeping the spark.</p>
      </header>

      <ul className="mt-10 flex flex-col gap-4">
        {sortedArticles.map((a, i) => (
          <li key={a.slug} className="animate-fade-up" style={{ animationDelay: `${i * 70}ms` }}>
            <Link
              to={`/advice/${a.slug}`}
              className="group flex gap-4 rounded-3xl bg-white p-5 ring-1 ring-wine-100 transition hover:-translate-y-0.5 hover:shadow-xl hover:shadow-wine-900/10 hover:ring-wine-200 active:scale-[0.99] sm:p-6"
            >
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-wine-50 text-3xl" aria-hidden="true">
                {a.emoji}
              </span>
              <span className="flex-1">
                <span className="block font-serif text-xl leading-snug font-semibold text-wine-900 group-hover:text-wine-700 sm:text-2xl">
                  {a.title}
                </span>
                <span className="mt-1.5 block text-muted">{a.summary}</span>
                <span className="mt-3 block text-xs font-medium text-wine-600">
                  {formatDate(a.date)} · {readingTime(a.body)} min read
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <EmailSignup className="mt-14" variant="dark" source="advice-list" />
    </div>
  )
}
