import { Link, useLocation } from 'react-router'
import { Logo } from './Logo.tsx'
import { MobileNavigation } from './MobileNavigation.tsx'
import {
  AUTH_NAV_ITEMS,
  MAIN_NAV_ITEMS,
  isNavItemActive,
} from './navigation.ts'
import { focusRing, outlineButton, solidButton } from './styles.ts'

/**
 * Site header: logo, main navigation and account actions.
 * Desktop (lg and up) shows everything inline; smaller screens show the logo
 * and a menu toggle, with the rest in MobileNavigation.
 */
export function Header() {
  const location = useLocation()

  return (
    <header className="sticky top-0 z-40 border-b border-gray-200 bg-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:grid lg:h-20 lg:grid-cols-[1fr_auto_1fr] lg:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item, location)
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    aria-current={isActive ? 'page' : undefined}
                    className={`rounded-md px-3 py-2 text-[0.9375rem] font-medium transition-colors xl:px-4 ${focusRing} ${
                      isActive
                        ? 'text-brand-700'
                        : 'text-ink hover:text-brand-700'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </nav>

        <div className="hidden items-center gap-3 justify-self-end lg:flex">
          <Link to={AUTH_NAV_ITEMS.logIn.to} className={outlineButton}>
            {AUTH_NAV_ITEMS.logIn.label}
          </Link>
          <Link to={AUTH_NAV_ITEMS.getStarted.to} className={solidButton}>
            {AUTH_NAV_ITEMS.getStarted.label}
          </Link>
        </div>

        <MobileNavigation />
      </div>
    </header>
  )
}
