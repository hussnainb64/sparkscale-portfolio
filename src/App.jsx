import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import JourneyHud from './components/JourneyHud'
import AuroraBackdrop from './components/Aurora'
import Footer from './components/Footer'
import SceneBoundary, { webglAvailable } from './components/SceneBoundary'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Philosophy from './sections/Philosophy'
import Contact from './sections/Contact'
import { ScrollTrigger, initSmoothScroll, lockScroll, scrollToId } from './lib/scroll'
import { markHeroReady } from './lib/ready'
import { useFinePointer, useIsMobile, useReducedMotion } from './hooks/useMedia'
import { journey, startJourney } from './world/journey'
import { WorldContext } from './world/mode'

const World = lazy(() => import('./world/World'))

export default function App() {
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const mobile = useIsMobile()
  const [loading, setLoading] = useState(true)
  const [gl] = useState(webglAvailable)
  const [failed, setFailed] = useState(false)
  const live = gl && !failed
  const done = useCallback(() => setLoading(false), [])
  const world = useMemo(() => ({ live }), [live])

  useEffect(() => initSmoothScroll(reduced), [reduced])
  useEffect(() => startJourney(reduced), [reduced])
  useEffect(() => {
    if (!live) markHeroReady()
  }, [live])

  // Hold scroll while the preloader is up; afterwards honour any #hash in the URL.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    lockScroll(loading)
    if (!loading) {
      journey.intro = 1
      ScrollTrigger.refresh()
      const hash = location.hash.slice(1)
      if (hash && document.getElementById(hash)) setTimeout(() => scrollToId(hash), 300)
    } else {
      window.scrollTo(0, 0)
    }
  }, [loading])

  // Fonts change line heights — re-measure trigger positions once they land.
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh())
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <WorldContext.Provider value={world}>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-bone focus:px-5 focus:py-3 focus:text-ink"
        >
          Skip to content
        </a>

        <AnimatePresence>{loading && <Preloader key="preloader" onDone={done} reduced={reduced} />}</AnimatePresence>

        {/* The 3D world: one fixed canvas behind everything, never taking pointer input. */}
        {live ? (
          <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
            <SceneBoundary
              onError={() => {
                setFailed(true)
                markHeroReady()
              }}
            >
              <Suspense fallback={null}>
                <World mobile={mobile} />
              </Suspense>
            </SceneBoundary>
          </div>
        ) : (
          <AuroraBackdrop />
        )}

        {fine && !reduced && <Cursor />}
        <JourneyHud show={!loading} />
        <Navbar show={!loading} />

        <main id="main" className="grain relative z-10">
          <Hero ready={!loading} />
          <About />
          <Services />
          <Projects />
          <Skills />
          <Philosophy />
          <Contact />
        </main>
        <Footer />
      </WorldContext.Provider>
    </MotionConfig>
  )
}
