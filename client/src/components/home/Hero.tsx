import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router'
import heroImage1920 from '../../assets/images/hero-cleaner-1920.webp'
import heroImage960 from '../../assets/images/hero-cleaner-960.webp'
import { outlineButton, solidButton } from '../layout/styles.ts'

/**
 * Placeholder destinations: neither route exists yet, so both show the
 * router's "not found" page until the booking and cleaner-registration
 * modules add them.
 */
const HERO_ACTIONS = {
  /** Customer journey: browse approved cleaners, then book. */
  findCleaner: { label: 'Find a Cleaner', to: '/cleaners' },
  /** Cleaner registration; sits beside the general /signup route. */
  becomeCleaner: { label: 'Become a Cleaner', to: '/signup/cleaner' },
} as const

// Larger, full-width-on-mobile CTAs built on the shared header buttons.
const ctaSize = 'min-h-12 w-full sm:w-auto sm:px-7 sm:text-base'

/**
 * Homepage hero: headline, supporting text, the two main calls to action and
 * a photo. Text sits left of the photo from lg up; below that they stack.
 *
 * Photo: "Woman Cleaning the House" by Tima Miroshnichenko on Pexels
 * (pexels.com/photo/6195198), Pexels License: free for commercial use, no
 * attribution required. The licence forbids implying the person endorses
 * HomeLink, so never name her or attach a testimonial to this image.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-20 lg:grid-cols-2 lg:gap-16 lg:px-8 lg:py-24">
        <div className="max-w-xl">
          <h1
            id="hero-heading"
            className="text-4xl font-bold tracking-tight text-balance text-ink sm:text-5xl lg:text-6xl"
          >
            Find <span className="text-brand-700">trusted home cleaners</span>{' '}
            in Nairobi.
          </h1>
          <p className="mt-5 max-w-lg text-lg text-pretty text-ink-muted sm:mt-6 sm:text-xl">
            Book reliable independent cleaners for your home, at a time that
            works for you.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <Link
              to={HERO_ACTIONS.findCleaner.to}
              className={`${solidButton} ${ctaSize} group gap-2 active:bg-brand-900`}
            >
              {HERO_ACTIONS.findCleaner.label}
              <ArrowRight
                className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                aria-hidden="true"
              />
            </Link>
            <Link
              to={HERO_ACTIONS.becomeCleaner.to}
              className={`${outlineButton} ${ctaSize} active:bg-brand-100`}
            >
              {HERO_ACTIONS.becomeCleaner.label}
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
          {/* Offset green panel behind the photo: a quiet brand accent. */}
          <div
            aria-hidden="true"
            className="absolute inset-0 translate-x-3 translate-y-3 rounded-3xl bg-brand-100 sm:translate-x-4 sm:translate-y-4"
          />
          <img
            src={heroImage960}
            srcSet={`${heroImage960} 960w, ${heroImage1920} 1920w`}
            // The photo is cropped to fill its box, so it renders wider than
            // the box itself: ~1.2x on mobile (4:3), ~1.5x on desktop (1:1).
            sizes="(min-width: 1280px) 880px, (min-width: 1024px) 70vw, (min-width: 576px) 690px, 120vw"
            width={1920}
            height={1280}
            alt="A cleaner in orange rubber gloves wipes down a marble table in a modern living room."
            fetchPriority="high"
            decoding="async"
            className="relative aspect-4/3 w-full rounded-3xl object-cover lg:aspect-square"
          />
        </div>
      </div>
    </section>
  )
}
