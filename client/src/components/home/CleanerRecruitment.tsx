import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import recruitImage1440 from '../../assets/images/recruitment-cleaner-1440.webp'
import recruitImage720 from '../../assets/images/recruitment-cleaner-720.webp'
import { solidButton } from '../layout/styles.ts'

/** Placeholder: shows "not found" until cleaner registration is built. */
const JOIN_AS_CLEANER = { label: 'Join as a Cleaner', to: '/signup/cleaner' }

// Same CTA sizing as the hero, built on the shared solid button.
const ctaSize = 'min-h-12 w-full sm:w-auto sm:px-7 sm:text-base'

/**
 * Cleaner recruitment banner: a pale-green card with the pitch and CTA beside
 * a photo (photo on the left from lg up; below the text on smaller screens).
 *
 * The id is the target of the header's "For Cleaners" link (/#for-cleaners),
 * so keep the two in step.
 *
 * Wording: cleaners are independent, not HomeLink employees. Never promise
 * work, income, customers or bookings, and add no earnings figures, sign-up
 * counts or testimonials.
 *
 * Photo: "A Bearded Man in Orange Jumper Holding a Brush" by Tima
 * Miroshnichenko on Pexels (pexels.com/photo/6196696), Pexels License: free
 * for commercial use, no attribution required. The licence forbids implying
 * the person endorses HomeLink, so never name him or attach a testimonial.
 */
export function CleanerRecruitment() {
  return (
    <section id="for-cleaners" aria-labelledby="for-cleaners-heading">
      <div className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8 lg:pb-24">
        <div className="grid overflow-hidden rounded-3xl bg-brand-50 ring-1 ring-brand-100 lg:grid-cols-2">
          <div className="px-6 py-10 sm:px-12 sm:py-14 lg:px-14 lg:py-20 xl:px-16">
            <h2
              id="for-cleaners-heading"
              className="text-3xl font-bold tracking-tight text-balance text-ink sm:text-4xl"
            >
              <span className="block text-brand-700">Are you a cleaner?</span>{' '}
              Grow your business with HomeLink.
            </h2>
            <p className="mt-5 max-w-lg text-lg text-pretty text-ink-muted">
              Connect with customers in Nairobi looking for home cleaning
              services. Showcase your skills, set your availability and grow
              your independent cleaning business.
            </p>
            <Link
              to={JOIN_AS_CLEANER.to}
              className={`${solidButton} ${ctaSize} group mt-8 gap-2 active:bg-brand-900 sm:mt-10`}
            >
              {JOIN_AS_CLEANER.label}
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div className="relative aspect-4/3 sm:aspect-16/10 lg:order-first lg:aspect-auto">
            <img
              src={recruitImage720}
              srcSet={`${recruitImage720} 720w, ${recruitImage1440} 1440w`}
              // Portrait photo in a wider box: it renders at the box width.
              sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
              width={1440}
              height={2160}
              alt="A cleaner in red work overalls and glasses holds a scrub brush in a bright, modern kitchen."
              loading="lazy"
              decoding="async"
              className="absolute inset-0 size-full object-cover object-[50%_35%]"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
