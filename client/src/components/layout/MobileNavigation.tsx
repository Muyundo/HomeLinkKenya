import { Menu, X } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'
import type { FocusEvent } from 'react'
import { Link, useLocation } from 'react-router'
import {
  AUTH_NAV_ITEMS,
  MAIN_NAV_ITEMS,
  isNavItemActive,
} from './navigation.ts'
import { focusRing, outlineButton, solidButton } from './styles.ts'

/** Matches Tailwind's lg breakpoint, where the desktop header takes over. */
const DESKTOP_QUERY = '(min-width: 64rem)'

/**
 * Menu toggle and dropdown panel for screens below lg. Must be rendered
 * inside the sticky header, which positions the panel.
 *
 * The menu closes when an item is chosen, on Escape (focus returns to the
 * toggle), when the backdrop is clicked, when keyboard focus moves out of
 * the menu, and when the viewport widens to the desktop layout.
 */
export function MobileNavigation() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()
  const panelId = useId()
  const toggleRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => setIsOpen(false), [])

  useEffect(() => {
    if (!isOpen) return

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
    }

    const desktop = window.matchMedia(DESKTOP_QUERY)
    function handleViewportChange(event: MediaQueryListEvent) {
      if (event.matches) setIsOpen(false)
    }

    // Stop the page behind the open menu from scrolling.
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    document.addEventListener('keydown', handleKeyDown)
    desktop.addEventListener('change', handleViewportChange)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKeyDown)
      desktop.removeEventListener('change', handleViewportChange)
    }
  }, [isOpen])

  // Close when keyboard focus leaves the menu (e.g. tabbing past the last
  // item). A null relatedTarget is ignored: some browsers don't focus links
  // on click, and closing then would swallow the click.
  function handleBlur(event: FocusEvent<HTMLDivElement>) {
    const next = event.relatedTarget
    if (next instanceof Node && !event.currentTarget.contains(next)) close()
  }

  return (
    <div className="lg:hidden" onBlur={handleBlur}>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={panelId}
        aria-label={isOpen ? 'Close menu' : 'Open menu'}
        onClick={() => setIsOpen((open) => !open)}
        className={`-mr-2 flex size-11 items-center justify-center rounded-lg text-ink transition-colors hover:bg-gray-100 ${focusRing}`}
      >
        {isOpen ? (
          <X className="size-6" aria-hidden="true" />
        ) : (
          <Menu className="size-6" aria-hidden="true" />
        )}
      </button>

      {isOpen && (
        <div
          aria-hidden="true"
          onClick={close}
          className="fixed inset-x-0 top-16 bottom-0 bg-ink/20"
        />
      )}

      <div
        id={panelId}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-gray-200 bg-white shadow-lg"
      >
        <nav aria-label="Main" className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <ul className="flex flex-col gap-1">
            {MAIN_NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item, location)
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    onClick={close}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block rounded-lg px-3 py-3 text-base font-medium transition-colors ${focusRing} ${
                      isActive
                        ? 'bg-brand-50 text-brand-700'
                        : 'text-ink hover:bg-gray-50 hover:text-brand-700'
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>

          <div className="mt-4 grid gap-3 border-t border-gray-200 pt-4 sm:grid-cols-2">
            <Link
              to={AUTH_NAV_ITEMS.logIn.to}
              onClick={close}
              className={`${outlineButton} py-3`}
            >
              {AUTH_NAV_ITEMS.logIn.label}
            </Link>
            <Link
              to={AUTH_NAV_ITEMS.getStarted.to}
              onClick={close}
              className={`${solidButton} py-3`}
            >
              {AUTH_NAV_ITEMS.getStarted.label}
            </Link>
          </div>
        </nav>
      </div>
    </div>
  )
}
