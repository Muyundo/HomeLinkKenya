import { CalendarCheck, Sparkles, UserSearch } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface Step {
  icon: LucideIcon
  title: string
  description: string
}

/**
 * The intended customer journey. Booking, payment and reviews are still
 * being built, so keep this describing how HomeLink works, not results:
 * no ratings, statistics, testimonials or guarantees.
 */
const STEPS: readonly Step[] = [
  {
    icon: UserSearch,
    title: 'Find a Cleaner',
    description:
      'Browse available cleaners and compare their profiles, services and pricing.',
  },
  {
    icon: CalendarCheck,
    title: 'Book Your Service',
    description:
      'Choose your cleaner, select a convenient time and approve the quoted price.',
  },
  {
    icon: Sparkles,
    title: 'Enjoy a Cleaner Home',
    description:
      'Your selected cleaner completes the service, and you can leave a review afterwards.',
  },
]

/**
 * Three-step customer journey. The id is the target of the header's
 * "How It Works" link (/#how-it-works), so keep the two in step.
 *
 * Steps stack on small screens, joined by a vertical dashed line; from md up
 * they sit in three even columns, joined by horizontal dashed lines.
 */
export function HowItWorks() {
  return (
    <section id="how-it-works" aria-labelledby="how-it-works-heading">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <h2
            id="how-it-works-heading"
            className="text-3xl font-bold tracking-tight text-balance text-ink sm:text-4xl"
          >
            How HomeLink Works
          </h2>
          <p className="mt-4 text-lg text-pretty text-ink-muted">
            Getting your home cleaned is simple. Find the right cleaner and
            arrange a visit in just a few steps.
          </p>
        </div>

        <ol className="mt-12 grid gap-10 sm:mt-16 md:grid-cols-3 lg:gap-16">
          {STEPS.map(({ icon: Icon, title, description }, index) => {
            const isLast = index === STEPS.length - 1
            return (
              <li key={title} className="relative flex gap-5 md:flex-col">
                {!isLast && (
                  <>
                    {/* Connector to the next step: down on mobile, across from md. */}
                    <span
                      aria-hidden="true"
                      className="absolute top-16 -bottom-8 left-[calc(1.75rem-1px)] border-l-2 border-dashed border-brand-600/30 md:hidden"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute top-[calc(1.75rem-1px)] left-18 hidden border-t-2 border-dashed border-brand-600/30 md:-right-6 md:block lg:-right-12"
                    />
                  </>
                )}

                <span className="flex size-14 shrink-0 items-center justify-center rounded-2xl bg-brand-700 text-white">
                  <Icon
                    className="size-6"
                    strokeWidth={1.75}
                    aria-hidden="true"
                  />
                </span>

                <div>
                  {/* The list already announces the order; this is visual. */}
                  <p
                    aria-hidden="true"
                    className="text-sm font-semibold tracking-widest text-brand-700 tabular-nums"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <h3 className="mt-1 text-lg font-semibold text-ink">
                    {title}
                  </h3>
                  <p className="mt-2 max-w-sm text-base/relaxed text-ink-muted">
                    {description}
                  </p>
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
