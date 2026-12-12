import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { SITE_NAME } from '../../config'
import { HeartIcon } from '../ui/Decor'

const NAV = [
  { to: '/quiz', label: 'Love Quiz' },
  { to: '/date-ideas', label: 'Date Ideas' },
  { to: '/advice', label: 'Advice' },
]

export default function Header() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const linkCls = ({ isActive }) =>
    `rounded-full px-4 py-2 text-sm font-medium transition ${isActive ? 'bg-wine-100 text-wine-800' : 'text-ink/80 hover:text-wine-700'}`

  return (
    <header className="sticky top-0 z-40 border-b border-wine-100/70 bg-cream/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-serif text-lg font-semibold text-wine-800">
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-wine-700 text-cream">
            <HeartIcon className="h-4 w-4" />
          </span>
          {SITE_NAME}
        </Link>

        <nav className="hidden items-center gap-1 sm:flex" aria-label="Main">
          {NAV.map((n) => (
            <NavLink key={n.to} to={n.to} className={linkCls}>
              {n.label}
            </NavLink>
          ))}
        </nav>

        <button
          className="grid h-11 w-11 place-items-center rounded-full text-wine-800 hover:bg-wine-50 sm:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-label={open ? 'Close menu' : 'Open menu'}
        >
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <nav className="animate-fade-in border-t border-wine-100 px-4 pb-4 sm:hidden" aria-label="Mobile">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) =>
                `block rounded-xl px-4 py-3 text-lg font-medium ${isActive ? 'bg-wine-100 text-wine-800' : 'text-ink'}`
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  )
}
