import { ArrowLeft } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'

export function NotFoundPage() {
  useEffect(() => {
    document.title = 'Page Not Found — Ronak Thakur'
  }, [])

  return (
    <main
      id="main-content"
      className="flex min-h-[72vh] flex-col items-center justify-center px-5 pt-24 pb-20 text-center"
    >
      <p className="font-mono text-xs font-semibold tracking-[0.2em] uppercase text-[var(--accent)]">
        404 · Not Found
      </p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.035em] text-[var(--ink)] sm:text-5xl">
        This route doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--ink-muted)]">
        The page you requested may have moved or been renamed. Head back to the main portfolio to
        explore projects and profile details.
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex h-11 items-center gap-2 rounded-full bg-[var(--ink)] px-6 text-sm font-semibold text-[var(--bg)] transition-opacity hover:opacity-90"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </main>
  )
}
