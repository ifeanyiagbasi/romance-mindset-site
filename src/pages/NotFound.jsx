import Seo from '../components/Seo'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <Seo title="Page not found" />
      <div className="text-6xl" aria-hidden="true">💔</div>
      <h1 className="mt-4 text-4xl font-semibold">This page ghosted you</h1>
      <p className="mt-3 text-muted">We couldn’t find what you were looking for. Let’s get you somewhere better.</p>
      <Button to="/" size="lg" className="mt-8">Back to home</Button>
    </div>
  )
}
