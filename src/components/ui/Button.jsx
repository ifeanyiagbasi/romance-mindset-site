import { Link } from 'react-router'

const base =
  'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-200 active:scale-[0.97] disabled:opacity-60 disabled:pointer-events-none select-none'

const variants = {
  primary: 'bg-wine-700 text-cream shadow-lg shadow-wine-900/15 hover:bg-wine-800',
  secondary: 'bg-white text-wine-800 ring-1 ring-wine-200 hover:ring-wine-400 hover:bg-wine-50',
  ghost: 'text-wine-700 hover:bg-wine-50',
}

const sizes = {
  md: 'min-h-12 px-6 text-base',
  lg: 'min-h-14 px-8 text-lg',
}

/**
 * One button for everything:
 *  - to="/quiz"            → internal link
 *  - href="https://..."    → external link (opens in new tab)
 *  - neither               → <button>
 */
export default function Button({ to, href, variant = 'primary', size = 'md', className = '', children, ...props }) {
  const cls = `${base} ${variants[variant]} ${sizes[size]} ${className}`
  if (to) return <Link to={to} className={cls} {...props}>{children}</Link>
  if (href)
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls} {...props}>
        {children}
      </a>
    )
  return <button className={cls} {...props}>{children}</button>
}
