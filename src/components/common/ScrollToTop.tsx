import { useEffect } from 'react'
import { useLocation } from 'react-router'

/** Scrolls to the top when the route path changes (BrowserRouter has no built-in restoration). */
export const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return null
}
