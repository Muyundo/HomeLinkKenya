import { useEffect } from 'react'
import { useLocation, useNavigationType } from 'react-router'

/**
 * Scrolls to the element named by the URL hash after client-side navigation,
 * which browsers don't do for history.pushState. Following a link without a
 * hash (e.g. "Home" while scrolled down) scrolls to the top. Back/forward
 * navigation is left to the browser. A hash with no matching element is
 * ignored, so links to sections that are not built yet do nothing.
 */
export function useScrollToHash() {
  const { hash, key } = useLocation()
  const navigationType = useNavigationType()

  useEffect(() => {
    if (navigationType === 'POP') return

    if (!hash) {
      window.scrollTo({ top: 0 })
      return
    }

    const id = decodeURIComponent(hash.slice(1))
    document.getElementById(id)?.scrollIntoView()
    // `key` re-runs this when the same link is followed twice.
  }, [hash, key, navigationType])
}
