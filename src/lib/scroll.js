import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

let lenis = null

/** Shared, render-free state read by the 3D scenes inside useFrame. */
export const scrollState = { hero: 0 }

export function initSmoothScroll(reducedMotion) {
  if (reducedMotion || lenis) return () => {}
  lenis = new Lenis({ duration: 1.15, easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
  lenis.on('scroll', ScrollTrigger.update)
  const tick = (time) => lenis && lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return () => {
    gsap.ticker.remove(tick)
    lenis?.destroy()
    lenis = null
  }
}

export function scrollToId(id) {
  const el = id === 'home' ? 0 : document.getElementById(id)
  if (el === null) return
  if (lenis) {
    lenis.scrollTo(el, { duration: 1.4 })
  } else {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (el === 0) window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    else el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' })
  }
  // Keep the URL shareable without triggering a native jump.
  history.replaceState(null, '', id === 'home' ? location.pathname : `#${id}`)
}

export function scrollToY(y) {
  if (lenis) lenis.scrollTo(y, { duration: 1.2 })
  else {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' })
  }
}

export function lockScroll(locked) {
  if (lenis) locked ? lenis.stop() : lenis.start()
  document.documentElement.style.overflow = locked ? 'hidden' : ''
}

export { gsap, ScrollTrigger }
