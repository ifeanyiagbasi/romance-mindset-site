export default function ProgressBar({ value, label = 'Quiz progress' }) {
  const pct = Math.max(0, Math.min(100, value))
  return (
    <div
      className="h-2.5 w-full overflow-hidden rounded-full bg-wine-100"
      role="progressbar"
      aria-label={label}
      aria-valuenow={Math.round(pct)}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-wine-500 to-wine-700 transition-[width] duration-500 ease-out"
        style={{ width: `${Math.max(pct, 3)}%` }}
      />
    </div>
  )
}
