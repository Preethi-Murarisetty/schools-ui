import { useEffect } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Outlet, useLocation } from 'react-router-dom'
import MainNavbar from './MainNavbar.jsx'
import SiteFooter from './SiteFooter.jsx'

function PublicLayout() {
  const { pathname, hash } = useLocation()
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    const target = document.getElementById(decodeURIComponent(hash.slice(1)))
    if (target) {
      const animationFrame = window.requestAnimationFrame(() => {
        target.scrollIntoView({ block: 'start' })
      })
      return () => window.cancelAnimationFrame(animationFrame)
    }
  }, [pathname, hash])

  return (
    <>
      <MainNavbar />
      <AnimatePresence initial={false} mode="sync">
        <motion.div
          className="public-route"
          key={pathname}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={prefersReducedMotion ? undefined : { opacity: 0, y: -3 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.18, ease: 'easeOut' }}
        >
          <Outlet />
        </motion.div>
      </AnimatePresence>
      <SiteFooter />
    </>
  )
}

export default PublicLayout
