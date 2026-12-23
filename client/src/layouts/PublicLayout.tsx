import { Outlet } from 'react-router'
import { Header } from '../components/layout/Header.tsx'
import { focusRing } from '../components/layout/styles.ts'
import { useScrollToHash } from '../hooks/useScrollToHash.ts'

/** Shell for public pages: skip link, site header, then the page. */
export function PublicLayout() {
  useScrollToHash()

  return (
    <>
      <a
        href="#main-content"
        className={`sr-only z-50 rounded-lg bg-white px-4 py-2 font-semibold text-brand-700 shadow-lg focus:not-sr-only focus:fixed focus:top-3 focus:left-3 ${focusRing}`}
      >
        Skip to main content
      </a>
      <Header />
      <div id="main-content" tabIndex={-1} className="outline-none">
        <Outlet />
      </div>
    </>
  )
}
