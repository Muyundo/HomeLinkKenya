import { House } from 'lucide-react'
import { Link } from 'react-router'

interface LogoProps {
  onClick?: () => void
  /** Background the logo sits on. Defaults to a light one. */
  tone?: 'onLight' | 'onDark'
}

const TONES = {
  onLight: {
    link: 'focus-visible:outline-brand-700',
    mark: 'bg-brand-700 text-white',
    name: 'text-brand-700',
    region: 'text-ink-muted',
  },
  onDark: {
    link: 'focus-visible:outline-white',
    mark: 'bg-white text-brand-800',
    name: 'text-white',
    region: 'text-brand-100',
  },
} as const

/** HomeLink Kenya brand mark, linking to the homepage. */
export function Logo({ onClick, tone = 'onLight' }: LogoProps) {
  const colors = TONES[tone]
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="HomeLink Kenya, home"
      className={`flex shrink-0 items-center gap-2.5 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 ${colors.link}`}
    >
      <span
        className={`flex size-9 items-center justify-center rounded-lg ${colors.mark}`}
      >
        <House className="size-5" strokeWidth={2.25} aria-hidden="true" />
      </span>
      <span className="flex flex-col">
        <span
          className={`text-xl leading-none font-bold tracking-tight ${colors.name}`}
        >
          HomeLink
        </span>
        <span
          className={`mt-1 text-[0.625rem] leading-none font-semibold tracking-[0.2em] uppercase ${colors.region}`}
        >
          Kenya
        </span>
      </span>
    </Link>
  )
}
