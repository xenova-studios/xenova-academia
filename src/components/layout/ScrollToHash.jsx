import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * On every route change:
 *  - If there is a hash (#about), scroll the matching element into view.
 *  - Otherwise, scroll to the top of the page.
 * Uses requestAnimationFrame so the target element exists before scrolling.
 */
export default function ScrollToHash() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '')
      const raf = requestAnimationFrame(() => {
        const el = document.getElementById(id)
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
      })
      return () => cancelAnimationFrame(raf)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  }, [pathname, hash])

  return null
}