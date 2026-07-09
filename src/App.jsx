import { Routes, Route, useLocation, useNavigate } from 'react-router-dom'
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

import HomePage from './pages/HomePage'
import GameChangersPage from './pages/GameChangersPage'
import ValorantPage from './pages/ValorantPage'
import MarvelRivalsPage from './pages/MarvelRivalsPage'
import ContentCreatorsPage from './pages/ContentCreatorsPage'
import CounterStrikePage from './pages/CounterStrikePage'
import StorePage from './pages/StorePage'
import SiteLayout from './components/SiteLayout'
import logo from './assets/finishers-logo.png'
import RocketLeaguePage from './pages/RocketLeaguePage'

const PageTransitionContext = createContext(null)

export function usePageTransition() {
  return useContext(PageTransitionContext)
}

function ScrollToHash() {
  const location = useLocation()

  useEffect(() => {
    const { pathname, hash } = location

    if (pathname !== '/') {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    if (!hash) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }

    const timeout = setTimeout(() => {
      const element = document.querySelector(hash)
      if (!element) return

      const headerOffset = 90
      const elementTop = element.getBoundingClientRect().top + window.pageYOffset

      window.scrollTo({
        top: elementTop - headerOffset,
        behavior: 'smooth',
      })
    }, 150)

    return () => clearTimeout(timeout)
  }, [location])

  return null
}

function PageTransitionProvider({ children }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [active, setActive] = useState(false)
  const timers = useRef([])

  const clearTimers = () => {
    timers.current.forEach(clearTimeout)
    timers.current = []
  }

  useEffect(() => {
    return clearTimers
  }, [])

  function transitionTo(to) {
    const currentPath = `${location.pathname}${location.hash}`

    if (to === currentPath || active) return

    clearTimers()
    setActive(true)

    timers.current.push(
      setTimeout(() => {
        navigate(to)
      }, 250)
    )

    timers.current.push(
      setTimeout(() => {
        setActive(false)
      }, 450)
    )
  }

  return (
    <PageTransitionContext.Provider value={{ transitionTo }}>
      {children}

      <AnimatePresence>
        {active && (
          <motion.div
            className="pointer-events-none fixed inset-0 z-[9999] flex items-center justify-center bg-abyss"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
          >
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(77,185,255,0.08),transparent_55%)]" />
            <motion.img
              src={logo}
              alt="Finishers"
              className="h-24 w-auto brightness-200 drop-shadow-[0_0_30px_rgba(77,185,255,0.4)] md:h-32"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{
                opacity: [0, 1, 1, 0],
                scale: [0.9, 1, 0.9],
              }}
              transition={{
                duration: 0.8,
                ease: 'easeInOut',
              }}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </PageTransitionContext.Provider>
  )
}

export default function App() {
  return (
    <PageTransitionProvider>
      <ScrollToHash />

      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/store" element={<StorePage />} />
          <Route path="/teams/valorant" element={<ValorantPage />} />
          <Route path="/teams/marvel-rivals" element={<MarvelRivalsPage />} />
          <Route path="/teams/game-changers" element={<GameChangersPage />} />
          <Route path="/content-creators" element={<ContentCreatorsPage />} />
          <Route path="/teams/counter-strike" element={<CounterStrikePage />} />
          <Route path="/teams/rocket-league" element={<RocketLeaguePage />} />
        </Route>
      </Routes>
    </PageTransitionProvider>
  )
}