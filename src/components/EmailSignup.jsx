import { useId, useState } from 'react'
import { submitSignup } from '../lib/emailProviders'
import { EMAIL_PROMISE } from '../config'

/**
 * Reusable email signup box.
 *
 * Where the emails go is set in src/config.js (EMAIL_PROVIDER + EMAIL_FORM_ACTION).
 * Instructions for Formspree, MailerLite and ConvertKit are in the comments there.
 *
 * Props:
 *  title, subtitle, buttonLabel: the text shown (subtitle defaults to EMAIL_PROMISE in src/config.js)
 *  source:  a label saved with the signup (Formspree) so you know where it came from,
 *           e.g. "home", "quiz-result-words". For MailerLite/ConvertKit, use a
 *           separate form or group if you want to tell sources apart.
 *  variant: 'card' (white box) | 'dark' (burgundy box) | 'plain' (no box)
 */
export default function EmailSignup({
  title = 'Get weekly love notes',
  subtitle = EMAIL_PROMISE,
  buttonLabel = 'Sign me up',
  successTitle = 'You’re in! 💌',
  successText = 'Thanks for joining. Look out for our weekly tips in your inbox (and check your spam folder, just in case).',
  source = 'website',
  variant = 'card',
  className = '',
}) {
  const id = useId()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [honeypot, setHoneypot] = useState('') // hidden field that only bots fill in
  const [status, setStatus] = useState('idle') // idle | sending | success | error
  const [error, setError] = useState('')

  const dark = variant === 'dark'

  async function handleSubmit(e) {
    e.preventDefault()
    if (honeypot) return
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus('error')
      setError('That email doesn’t look quite right. Mind checking it?')
      return
    }
    setStatus('sending')
    setError('')
    try {
      await submitSignup({ name: name.trim(), email: email.trim(), source })
      setStatus('success')
    } catch (err) {
      setStatus('error')
      setError(err.message)
    }
  }

  const box = {
    dark: 'rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-wine-700 to-wine-900 text-cream',
    card: 'rounded-3xl p-6 sm:p-8 bg-white ring-1 ring-wine-100 shadow-xl shadow-wine-900/5',
    plain: '', // no box: for placing inside another card
  }[variant]

  const input = dark
    ? 'bg-cream/10 text-cream placeholder:text-wine-200 ring-1 ring-cream/20 focus:ring-cream/60'
    : 'bg-cream text-ink placeholder:text-muted/70 ring-1 ring-wine-100 focus:ring-wine-400'

  return (
    <section className={`${box} ${className}`} aria-live="polite">
      {status === 'success' ? (
        <div className="animate-pop py-4 text-center">
          <p className={`font-serif text-2xl font-semibold ${dark ? 'text-cream' : 'text-wine-900'}`}>{successTitle}</p>
          <p className={`mt-2 ${dark ? 'text-wine-100' : 'text-muted'}`}>{successText}</p>
        </div>
      ) : (
        <>
          {title && <h2 className={`text-2xl font-semibold sm:text-3xl ${dark ? '!text-cream' : ''}`}>{title}</h2>}
          {subtitle && <p className={`mt-2 ${dark ? 'text-wine-100' : 'text-muted'}`}>{subtitle}</p>}

          <form onSubmit={handleSubmit} className={`flex flex-col gap-3 ${title || subtitle ? 'mt-5' : ''}`} noValidate>
            <label htmlFor={`${id}-name`} className="sr-only">First name</label>
            <input
              id={`${id}-name`}
              type="text"
              autoComplete="given-name"
              placeholder="First name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={`min-h-13 rounded-2xl px-4 text-base outline-none transition ${input}`}
            />
            <label htmlFor={`${id}-email`} className="sr-only">Email address</label>
            <input
              id={`${id}-email`}
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              placeholder="Your best email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value)
                if (status === 'error') setStatus('idle')
              }}
              aria-invalid={status === 'error'}
              className={`min-h-13 rounded-2xl px-4 text-base outline-none transition ${input}`}
            />
            {/* Honeypot: hidden from people, catches spam bots */}
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(e) => setHoneypot(e.target.value)}
              className="hidden"
              aria-hidden="true"
            />

            {status === 'error' && (
              <p className={`animate-fade-in text-sm font-medium ${dark ? 'text-wine-200' : 'text-wine-600'}`} role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={status === 'sending'}
              className={`min-h-13 rounded-2xl px-6 text-base font-semibold transition active:scale-[0.98] disabled:opacity-70 ${
                dark ? 'bg-cream text-wine-800 hover:bg-white' : 'bg-wine-700 text-cream hover:bg-wine-800'
              }`}
            >
              {status === 'sending' ? 'Sending…' : buttonLabel}
            </button>
            <p className={`text-center text-xs ${dark ? 'text-wine-200' : 'text-muted'}`}>
              🔒 We never share your email. Unsubscribe anytime.
            </p>
          </form>
        </>
      )}
    </section>
  )
}
