import { House } from 'lucide-react'
import { Link } from 'react-router'

interface LogoProps {
  onClick?: () => void
}

/** HomeLink Kenya brand mark, linking to the homepage. */
export function Logo({ onClick }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="HomeLink Kenya, home"
      className="flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-700"
    >
      <span className="flex size-9 items-center justify-center rounded-lg bg-brand-700 text-white">
        <House className="size-5" strokeWidth={2.25} aria-hidden="true" />
      </span>
      <span className="flex items-baseline gap-1.5">
        <span className="text-xl font-bold tracking-tight text-brand-700">
          HomeLink
        </span>
        <span className="text-xs font-semibold tracking-wide text-ink-muted uppercase">
          Kenya
        </span>
      </span>
    </Link>
  )
}
