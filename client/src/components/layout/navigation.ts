import type { Location } from 'react-router'

export interface NavItem {
  label: string
  /** Route path, optionally with a section anchor, e.g. "/#how-it-works". */
  to: string
}

/**
 * Main site navigation, shared by the desktop and mobile menus.
 * Section links point at homepage anchors; they scroll into place once the
 * matching section (an element with that id) exists on the page.
 */
export const MAIN_NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'How It Works', to: '/#how-it-works' },
  { label: 'For Customers', to: '/#for-customers' },
  { label: 'For Cleaners', to: '/#for-cleaners' },
]

/**
 * Account actions. Placeholder destinations: these routes are not built yet
 * and show the router's "not found" page until the authentication module
 * adds them.
 */
export const AUTH_NAV_ITEMS = {
  logIn: { label: 'Log In', to: '/login' },
  getStarted: { label: 'Get Started', to: '/signup' },
} as const satisfies Record<string, NavItem>

/** True when the item matches the current path and section anchor. */
export function isNavItemActive(
  item: NavItem,
  location: Pick<Location, 'pathname' | 'hash'>,
): boolean {
  const [pathname, hash = ''] = item.to.split('#')
  const currentHash = location.hash.replace(/^#/, '')
  return location.pathname === pathname && currentHash === hash
}
