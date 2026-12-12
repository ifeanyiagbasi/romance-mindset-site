// Simple SVG visuals: no images, nothing copyrighted.

export function HeartIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.3 2.6.7-1.5 2.2-2.6 4.3-2.6 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" />
    </svg>
  )
}

export function YouTubeIcon({ className = 'h-5 w-5' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31 31 0 0 0 0 12a31 31 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31 31 0 0 0 24 12a31 31 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z" />
    </svg>
  )
}

/** Soft blurred colour blobs for hero backgrounds */
export function Blobs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
      <div className="absolute -top-24 -right-20 h-72 w-72 rounded-full bg-wine-200/60 blur-3xl" />
      <div className="absolute top-40 -left-24 h-64 w-64 rounded-full bg-gold/20 blur-3xl" />
      <div className="absolute -bottom-10 right-10 h-56 w-56 rounded-full bg-wine-100 blur-3xl" />
    </div>
  )
}

/** A few floating outline hearts */
export function FloatingHearts() {
  const hearts = [
    { cls: 'top-6 right-8 h-10 w-10 text-wine-300', delay: '0s' },
    { cls: 'top-28 right-24 h-6 w-6 text-gold/70', delay: '1.2s' },
    { cls: 'top-14 left-6 h-7 w-7 text-wine-200', delay: '2.4s' },
  ]
  return (
    <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      {hearts.map((h, i) => (
        <svg
          key={i}
          viewBox="0 0 24 24"
          className={`absolute animate-float ${h.cls}`}
          style={{ animationDelay: h.delay }}
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M12 21s-7.5-4.6-9.6-9.3C.9 8.3 3 4.5 6.7 4.5c2.1 0 3.6 1.1 4.3 2.6.7-1.5 2.2-2.6 4.3-2.6 3.7 0 5.8 3.8 4.3 7.2C19.5 16.4 12 21 12 21z" />
        </svg>
      ))}
    </div>
  )
}
