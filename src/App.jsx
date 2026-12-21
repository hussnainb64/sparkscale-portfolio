import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Cursor from './components/Cursor'
import ScrollProgress from './components/ScrollProgress'
import AuroraBackdrop from './components/Aurora'
import Footer from './components/Footer'
import Hero from './sections/Hero'
import About from './sections/About'
import Services from './sections/Services'
import Projects from './sections/Projects'
import Skills from './sections/Skills'
import Philosophy from './sections/Philosophy'
import Contact from './sections/Contact'
import { ScrollTrigger, initSmoothScroll, lockScroll, scrollToId } from './lib/scroll'
import { useFinePointer, useReducedMotion } from './hooks/useMedia'

export default function App() {
  const reduced = useReducedMotion()
  const fine = useFinePointer()
  const [loading, setLoading] = useState(true)
  const done = useCallback(() => setLoading(false), [])

  useEffect(() => initSmoothScroll(reduced), [reduced])

  // Hold scroll while the preloader is up; afterwards honour any #hash in the URL.
  useEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    lockScroll(loading)
    if (!loading) {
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
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:rounded-full focus:bg-bone focus:px-5 focus:py-3 focus:text-ink"
      >
        Skip to content
      </a>

      <AnimatePresence>{loading && <Preloader key="preloader" onDone={done} reduced={reduced} />}</AnimatePresence>

      {fine && !reduced && <Cursor />}
      <AuroraBackdrop />
      <ScrollProgress />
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
    </MotionConfig>
  )
}
