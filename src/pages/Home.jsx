import { Link } from 'react-router'
import Seo from '../components/Seo'
import Button from '../components/ui/Button'
import EmailSignup from '../components/EmailSignup'
import ProductTeaser from '../components/ProductTeaser'
import { Blobs, FloatingHearts, YouTubeIcon } from '../components/ui/Decor'
import { SITE_NAME, SITE_TAGLINE, YOUTUBE_URL } from '../config'

const FEATURES = [
  {
    to: '/quiz',
    emoji: '💞',
    title: 'Love Language Quiz',
    text: 'How do you really feel loved? 14 questions, 3 minutes, instant result.',
    cta: 'Take the quiz',
    tint: 'from-wine-100 to-wine-50',
  },
  {
    to: '/date-ideas',
    emoji: '🎲',
    title: 'Date Idea Generator',
    text: 'Pick your budget and vibe. We’ll hand you a date you’ll actually want to go on.',
    cta: 'Get an idea',
    tint: 'from-[#f8e7d3] to-cream',
  },
  {
    to: '/advice',
    emoji: '📖',
    title: 'Relationship Advice',
    text: 'Honest, practical reads on dating, communication and keeping the spark.',
    cta: 'Start reading',
    tint: 'from-sand to-cream',
  },
]

export default function Home() {
  return (
    <>
      <Seo />

      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <Blobs />
        <FloatingHearts />
        <div className="mx-auto max-w-3xl px-4 pt-14 pb-16 text-center sm:pt-24 sm:pb-24">
          <p className="animate-fade-up text-sm font-semibold uppercase tracking-[0.2em] text-wine-600">
            {SITE_NAME}
          </p>
          <h1
            className="animate-fade-up mt-4 text-5xl leading-[1.05] font-semibold sm:text-7xl"
            style={{ animationDelay: '80ms' }}
          >
            {SITE_TAGLINE.replace('.', '')}
            <span className="text-wine-500">.</span>
          </h1>
          <p
            className="animate-fade-up mx-auto mt-5 max-w-xl text-lg text-muted sm:text-xl"
            style={{ animationDelay: '160ms' }}
          >
            Relationship and dating advice that actually helps. Start by finding out how you give and receive love.
          </p>
          <div
            className="animate-fade-up mt-9 flex flex-col items-stretch gap-3 sm:flex-row sm:justify-center"
            style={{ animationDelay: '240ms' }}
          >
            <Button to="/quiz" size="lg">
              Take the free love quiz →
            </Button>
            <Button href={YOUTUBE_URL} variant="secondary" size="lg">
              <YouTubeIcon className="h-5 w-5 text-[#d9302c]" /> Watch on YouTube
            </Button>
          </div>
          <p className="animate-fade-up mt-4 text-sm text-muted" style={{ animationDelay: '320ms' }}>
            3 minutes · no signup needed to see your result
          </p>
        </div>
      </section>

      {/* FEATURE CARDS */}
      <section className="mx-auto max-w-5xl px-4" aria-label="Explore">
        <div className="grid gap-4 sm:grid-cols-3">
          {FEATURES.map((f, i) => (
            <Link
              key={f.to}
              to={f.to}
              className={`group animate-fade-up flex flex-col rounded-3xl bg-gradient-to-br ${f.tint} p-6 ring-1 ring-wine-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-wine-900/10 active:scale-[0.99]`}
              style={{ animationDelay: `${100 + i * 80}ms` }}
            >
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-3xl shadow-sm" aria-hidden="true">
                {f.emoji}
              </span>
              <h2 className="mt-5 text-2xl font-semibold">{f.title}</h2>
              <p className="mt-2 flex-1 text-muted">{f.text}</p>
              <span className="mt-5 inline-flex items-center gap-1 font-semibold text-wine-700">
                {f.cta}
                <span className="transition group-hover:translate-x-1" aria-hidden="true">→</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* MINI QUIZ BANNER */}
      <section className="mx-auto mt-4 max-w-5xl px-4">
        <Link
          to="/texting-quiz"
          className="flex items-center gap-4 rounded-3xl bg-wine-50 p-5 ring-1 ring-wine-100 transition hover:ring-wine-300 active:scale-[0.99]"
        >
          <span className="text-4xl" aria-hidden="true">📱</span>
          <span className="flex-1">
            <span className="block text-xs font-semibold tracking-wider text-wine-600 uppercase">1-minute quiz</span>
            <span className="block font-serif text-xl font-semibold text-wine-900">Are you texting too much?</span>
          </span>
          <span className="font-semibold text-wine-700" aria-hidden="true">→</span>
        </Link>
      </section>

      {/* YOUTUBE STRIP */}
      <section className="mx-auto mt-16 max-w-5xl px-4">
        <a
          href={YOUTUBE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-5 rounded-3xl bg-white p-6 ring-1 ring-wine-100 transition hover:ring-wine-300"
        >
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-[#d9302c] text-white">
            <YouTubeIcon className="h-7 w-7" />
          </span>
          <span className="flex-1">
            <span className="block font-serif text-xl font-semibold text-wine-900">New videos every week</span>
            <span className="block text-muted">Subscribe on YouTube so you never miss one.</span>
          </span>
          <span className="hidden font-semibold text-wine-700 sm:block">Watch →</span>
        </a>
      </section>

      {/* PRODUCT */}
      <section className="mx-auto mt-16 max-w-3xl px-4">
        <ProductTeaser source="product-waitlist-home" />
      </section>

      {/* EMAIL */}
      <section className="mx-auto mt-16 max-w-2xl px-4" id="signup">
        <EmailSignup variant="dark" source="home" />
      </section>
    </>
  )
}
