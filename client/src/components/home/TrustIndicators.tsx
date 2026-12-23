import { CalendarClock, ReceiptText, ShieldCheck } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

interface TrustIndicator {
  icon: LucideIcon
  title: string
  description: string
}

/**
 * Product principles, worded as how HomeLink works rather than as results.
 * Keep it that way: no ratings, counts, testimonials, guarantees, or claims
 * of checks (background, identity, insurance) that are not actually in place.
 */
const TRUST_INDICATORS: readonly TrustIndicator[] = [
  {
    icon: ShieldCheck,
    title: 'Verified Cleaners',
    description:
      'We review cleaner profiles before approving them to join the platform.',
  },
  {
    icon: ReceiptText,
    title: 'Transparent Pricing',
    description:
      'Review and approve the cleaning price before confirming your booking.',
  },
  {
    icon: CalendarClock,
    title: 'Flexible Scheduling',
    description:
      'Request a cleaner when you need one or schedule a visit in advance.',
  },
]

/**
 * Compact band of three trust indicators, shown below the hero.
 * Stacked with the icon beside the text on small screens; three even
 * columns with the icon above the text from md up.
 *
 * The id is the target of the header's "For Customers" link
 * (/#for-customers), so keep the two in step.
 */
export function TrustIndicators() {
  return (
    <section
      id="for-customers"
      aria-labelledby="trust-heading"
      className="border-y border-brand-100 bg-brand-50"
    >
      <h2 id="trust-heading" className="sr-only">
        Why choose HomeLink
      </h2>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <ul className="grid gap-8 md:grid-cols-3 md:gap-10 lg:gap-16">
          {TRUST_INDICATORS.map(({ icon: Icon, title, description }) => (
            <li key={title} className="flex gap-4 md:flex-col md:gap-5">
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 shadow-sm ring-1 ring-brand-100">
                <Icon
                  className="size-6"
                  strokeWidth={1.75}
                  aria-hidden="true"
                />
              </span>
              <div>
                <h3 className="text-lg font-semibold text-ink">{title}</h3>
                <p className="mt-1.5 max-w-sm text-base/relaxed text-ink-muted">
                  {description}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
