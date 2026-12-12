import { HeartIcon } from './Decor'

export default function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center" role="status" aria-label="Loading">
      <HeartIcon className="h-8 w-8 animate-pulse text-wine-400" />
    </div>
  )
}
