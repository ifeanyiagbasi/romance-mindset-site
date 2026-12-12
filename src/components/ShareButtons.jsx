import { useState } from 'react'

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    // Fallback for older browsers / non-HTTPS
    const ta = document.createElement('textarea')
    ta.value = text
    ta.style.position = 'fixed'
    ta.style.opacity = '0'
    document.body.appendChild(ta)
    ta.select()
    const ok = document.execCommand('copy')
    ta.remove()
    return ok
  }
}

/** Copy link + WhatsApp (+ the phone's native share sheet when available) */
export default function ShareButtons({ url, text }) {
  const [copied, setCopied] = useState(false)
  const canNativeShare = typeof navigator !== 'undefined' && !!navigator.share

  async function handleCopy() {
    if (await copyText(url)) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`
  const btn =
    'inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full px-5 text-sm font-semibold transition active:scale-[0.97]'

  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`${btn} bg-[#1f8f4e] text-white hover:bg-[#187a41]`}>
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.4.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3z" />
        </svg>
        Share on WhatsApp
      </a>
      <button onClick={handleCopy} className={`${btn} bg-white text-wine-800 ring-1 ring-wine-200 hover:bg-wine-50`}>
        {copied ? '✓ Link copied!' : '🔗 Copy link'}
      </button>
      {canNativeShare && (
        <button
          onClick={() => navigator.share({ title: text, text, url }).catch(() => {})}
          className={`${btn} bg-white text-wine-800 ring-1 ring-wine-200 hover:bg-wine-50 sm:hidden`}
        >
          ↗ More options
        </button>
      )}
    </div>
  )
}
