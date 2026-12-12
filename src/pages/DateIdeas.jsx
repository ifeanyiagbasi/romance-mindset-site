import { useEffect, useMemo, useRef, useState } from 'react'
import Seo from '../components/Seo'
import EmailSignup from '../components/EmailSignup'
import { FILTERS, dateIdeas } from '../data/dateIdeas'

const SHUFFLE_MS = 700
const GROUPS = [
  { key: 'budget', label: 'Budget' },
  { key: 'setting', label: 'Where' },
  { key: 'vibe', label: 'Vibe' },
]

const CARD_TINT = {
  romantic: 'from-wine-600 via-wine-700 to-wine-900 text-cream',
  fun: 'from-[#f6b27a] via-[#e9806b] to-wine-600 text-white',
  chill: 'from-[#c9d6c3] via-[#e7dcc8] to-sand text-ink',
}

const labelFor = (group, value) => FILTERS[group].find((f) => f.value === value)

function matches(idea, filters) {
  return (
    (!filters.budget || idea.budget === filters.budget) &&
    (!filters.setting || idea.setting === filters.setting) &&
    (!filters.vibe || idea.vibe.includes(filters.vibe))
  )
}

function FilterGroup({ group, label, value, onChange }) {
  const pill = (active) =>
    `inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 text-sm font-medium transition active:scale-95 ${
      active ? 'bg-wine-700 text-cream shadow-md shadow-wine-900/15' : 'bg-white text-ink ring-1 ring-wine-100 hover:ring-wine-300'
    }`
  return (
    <fieldset>
      <legend className="mb-2 text-xs font-semibold tracking-wider text-wine-600 uppercase">{label}</legend>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={pill(!value)} onClick={() => onChange(null)} aria-pressed={!value}>
          Any
        </button>
        {FILTERS[group].map((f) => (
          <button
            key={f.value}
            type="button"
            className={pill(value === f.value)}
            onClick={() => onChange(value === f.value ? null : f.value)}
            aria-pressed={value === f.value}
          >
            <span aria-hidden="true">{f.emoji}</span> {f.label}
          </button>
        ))}
      </div>
    </fieldset>
  )
}

function IdeaCard({ idea, filterVibe }) {
  const vibe = filterVibe && idea.vibe.includes(filterVibe) ? filterVibe : idea.vibe[0]
  const tags = [labelFor('budget', idea.budget), labelFor('setting', idea.setting), ...idea.vibe.map((v) => labelFor('vibe', v))]
  const shareText = `Date idea for us 👀 ${idea.emoji} ${idea.title}: ${idea.description}\n\nFound on ${window.location.origin}/date-ideas`

  return (
    <article className={`animate-flip-in flex min-h-80 flex-col rounded-3xl bg-gradient-to-br p-7 shadow-2xl shadow-wine-900/20 ${CARD_TINT[vibe]}`}>
      <div className="text-6xl" aria-hidden="true">{idea.emoji}</div>
      <h2 className="mt-4 text-3xl leading-tight font-semibold !text-current">{idea.title}</h2>
      <p className="mt-3 flex-1 text-base leading-relaxed opacity-90">{idea.description}</p>
      <div className="mt-5 flex flex-wrap gap-2">
        {tags.map((t) => (
          <span key={t.value} className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
            {t.emoji} {t.label}
          </span>
        ))}
      </div>
      <a
        href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-white/90 px-5 text-sm font-semibold text-wine-800 transition hover:bg-white active:scale-[0.97]"
      >
        💬 Send this idea to your date
      </a>
    </article>
  )
}

export default function DateIdeas() {
  const [filters, setFilters] = useState({ budget: null, setting: null, vibe: null })
  const [idea, setIdea] = useState(null)
  const [shuffling, setShuffling] = useState(false)
  const [shuffleEmoji, setShuffleEmoji] = useState('🎲')
  const timers = useRef([])

  const pool = useMemo(() => dateIdeas.filter((i) => matches(i, filters)), [filters])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  function setFilter(key, value) {
    setFilters((f) => ({ ...f, [key]: value }))
  }

  function generate() {
    if (!pool.length || shuffling) return
    // Avoid showing the same idea twice in a row
    const options = pool.length > 1 ? pool.filter((i) => i !== idea) : pool
    const pick = options[Math.floor(Math.random() * options.length)]

    setShuffling(true)
    const steps = 8
    for (let s = 0; s < steps; s++) {
      timers.current.push(
        setTimeout(() => setShuffleEmoji(pool[Math.floor(Math.random() * pool.length)].emoji), (SHUFFLE_MS / steps) * s),
      )
    }
    timers.current.push(
      setTimeout(() => {
        setIdea(pick)
        setShuffling(false)
      }, SHUFFLE_MS),
    )
  }

  return (
    <div className="mx-auto max-w-xl px-4 pt-10 pb-6 sm:pt-16">
      <Seo
        title="Date Idea Generator"
        description={`Stuck on what to do? Pick your budget, setting and vibe and get a random date idea from ${dateIdeas.length}+ options.`}
      />

      <header className="text-center">
        <p className="text-sm font-semibold tracking-[0.2em] text-wine-600 uppercase">Date idea generator</p>
        <h1 className="mt-3 text-4xl leading-tight font-semibold sm:text-5xl">What should we do tonight?</h1>
        <p className="mt-3 text-lg text-muted">Pick what you’re in the mood for, then let fate decide.</p>
      </header>

      <div className="mt-8 flex flex-col gap-5 rounded-3xl bg-sand/60 p-5 ring-1 ring-wine-100">
        {GROUPS.map((g) => (
          <FilterGroup key={g.key} group={g.key} label={g.label} value={filters[g.key]} onChange={(v) => setFilter(g.key, v)} />
        ))}
        <p className="text-sm text-muted" aria-live="polite">
          {pool.length ? `${pool.length} idea${pool.length === 1 ? '' : 's'} match` : 'No ideas match that combo yet. Try loosening a filter.'}
        </p>
      </div>

      <button
        onClick={generate}
        disabled={!pool.length || shuffling}
        className="mt-6 flex min-h-16 w-full items-center justify-center gap-2 rounded-full bg-wine-700 px-8 text-lg font-semibold text-cream shadow-xl shadow-wine-900/20 transition hover:bg-wine-800 active:scale-[0.97] disabled:opacity-60"
      >
        {shuffling ? 'Shuffling…' : idea ? 'Another one 🎲' : 'Give me an idea 🎲'}
      </button>

      <div className="mt-8" aria-live="polite">
        {shuffling ? (
          <div className="grid min-h-80 animate-shuffle place-items-center rounded-3xl bg-white ring-1 ring-wine-100">
            <span className="text-7xl" aria-hidden="true">{shuffleEmoji}</span>
            <span className="sr-only">Picking an idea…</span>
          </div>
        ) : idea ? (
          <IdeaCard key={idea.title} idea={idea} filterVibe={filters.vibe} />
        ) : (
          <div className="grid min-h-80 place-items-center rounded-3xl border-2 border-dashed border-wine-200 p-8 text-center">
            <div>
              <div className="animate-float text-6xl" aria-hidden="true">💡</div>
              <p className="mt-4 font-serif text-xl text-wine-800">Your next date is one tap away.</p>
            </div>
          </div>
        )}
      </div>

      <EmailSignup
        className="mt-14"
        title="Get 3 fresh date ideas every week"
        subtitle="Plus the occasional relationship tip that actually helps. No spam, ever."
        buttonLabel="Send me ideas"
        source="date-ideas"
      />
    </div>
  )
}
