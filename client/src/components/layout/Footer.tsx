import { MapPin } from 'lucide-react'
import { Link } from 'react-router'
import { Logo } from './Logo.tsx'
import type { NavItem } from './navigation.ts'
// The shared green focus ring would vanish on the green footer.
const focusRingOnDark =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'

// Read once when the app loads (rendering must stay pure); a page load in a
// new year picks up the new value.
const CURRENT_YEAR = new Date().getFullYear()

interface FooterLinkGroup {
  id: string
  title: string
  links: readonly NavItem[]
}

/**
 * Footer navigation. Placeholder routes, not built yet (they show the
 * router's "not found" page until their modules add them): /cleaners,
 * /signup/cleaner, /contact, /privacy and /terms.
 *
 * No real contact details exist yet: do not add a phone number, email,
 * address or social account here until HomeLink provides one.
 */
const FOOTER_LINK_GROUPS: readonly FooterLinkGroup[] = [
  {
    id: 'footer-customers',
    title: 'For Customers',
    links: [
      { label: 'Find a Cleaner', to: '/cleaners' },
      { label: 'How It Works', to: '/#how-it-works' },
    ],
  },
  {
    id: 'footer-cleaners',
    title: 'For Cleaners',
    links: [
      { label: 'Join as a Cleaner', to: '/signup/cleaner' },
      { label: 'How It Works', to: '/#how-it-works' },
    ],
  },
  {
    id: 'footer-contact-legal',
    title: 'Contact & Legal',
    links: [
      { label: 'Contact Us', to: '/contact' },
      { label: 'Privacy Policy', to: '/privacy' },
      { label: 'Terms of Service', to: '/terms' },
    ],
  },
]

/**
 * Site footer: brand summary, three link groups and a bottom bar.
 * Brand above the links on small screens; side by side from lg up.
 */
export function Footer() {
  return (
    <footer className="bg-brand-900 text-brand-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 py-12 sm:py-16 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            {/* Flex wrapper keeps the logo link (and its click area) only as
                wide as the logo, as in the header. */}
            <div className="flex">
              <Logo tone="onDark" />
            </div>
            <p className="mt-5 max-w-sm text-base/relaxed text-brand-50/80">
              Connecting Nairobi homes with independent cleaning professionals.
              Find the right cleaner for your home, on your schedule.
            </p>
          </div>

          <nav
            aria-label="Footer"
            className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:col-span-7"
          >
            {FOOTER_LINK_GROUPS.map((group) => (
              <div key={group.id}>
                <h2
                  id={group.id}
                  className="text-sm font-semibold tracking-wide text-white"
                >
                  {group.title}
                </h2>
                <ul aria-labelledby={group.id} className="mt-4 space-y-3">
                  {group.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className={`rounded-sm text-sm text-brand-50/80 transition-colors hover:text-white hover:underline hover:underline-offset-4 ${focusRingOnDark}`}
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-3 border-t border-white/15 py-6 text-sm text-brand-50/80 sm:flex-row sm:items-center sm:justify-between">
          <p>© {CURRENT_YEAR} HomeLink Kenya. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <MapPin className="size-4 text-brand-100" aria-hidden="true" />
            Nairobi, Kenya
          </p>
        </div>
      </div>
    </footer>
  )
}
