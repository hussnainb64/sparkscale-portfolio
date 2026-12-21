/*
 * The scroll journey: one shared, render-free state object that both the DOM sections
 * and the WebGL world read. Section positions are measured from the real DOM, so the
 * camera arrives at a station exactly as its section reaches the top of the viewport.
 */
import { useEffect, useState } from 'react'
import { projects, technologies } from '../data/site'

export const STATIONS = ['home', 'about', 'services', 'projects', 'skills', 'philosophy', 'contact']
export const STATION_LABELS = ['Origin', 'The Engine', 'Capabilities', 'Selected Works', 'The Stack', 'Principles', 'Contact']

export const journey = {
  /** Continuous station index: 0 = home … 6 = contact. Fractions mean "in flight". */
  s: 0,
  /** 0→1 progress through each section while it fills the viewport. */
  local: STATIONS.map(() => 0),
  /** Index of the section under the middle of the viewport. */
  active: 0,
  reduced: false,
  /** Interaction state set by the DOM and read by the world. */
  tech: null, // highlighted technology name (hover/focus in the Skills list)
  techAuto: 0, // auto-cycling index for the LED wall
  screens: Object.fromEntries(projects.map((p) => [p.id, 0])), // active screenshot per project
  pointer: { x: 0, y: 0 },
  intro: 0, // 0→1 once the preloader lifts
}

let bounds = STATIONS.map(() => ({ top: 0, height: 1 }))
const listeners = new Set()

const clamp01 = (v) => Math.min(1, Math.max(0, v))
const smoothstep = (a, b, v) => {
  const t = clamp01((v - a) / (b - a))
  return t * t * (3 - 2 * t)
}

export function measure() {
  bounds = STATIONS.map((id) => {
    const el = document.getElementById(id)
    if (!el) return { top: 0, height: 1 }
    const r = el.getBoundingClientRect()
    return { top: r.top + window.scrollY, height: el.offsetHeight }
  })
  update()
}

export function update() {
  const y = window.scrollY
  const vh = window.innerHeight
  let s = 0
  for (let j = 1; j < bounds.length; j++) {
    const b = bounds[j].top
    // Reduced motion: cut between stations instead of flying.
    s += journey.reduced ? (y >= b - vh * 0.5 ? 1 : 0) : smoothstep(b - vh * 0.85, b - vh * 0.05, y)
  }
  journey.s = s
  let active = 0
  for (let i = 0; i < bounds.length; i++) {
    const { top, height } = bounds[i]
    journey.local[i] = clamp01((y - top) / Math.max(height - vh, 1))
    if (y + vh * 0.5 >= top) active = i
  }
  if (active !== journey.active) journey.active = active
  listeners.forEach((fn) => fn())
}

/** Tell DOM subscribers that something other than scrolling changed. */
export const notify = () => listeners.forEach((fn) => fn())

export function subscribe(fn) {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

let started = false
/** Wires measurement to scroll, resize and layout changes. Safe to call more than once. */
export function startJourney(reduced) {
  journey.reduced = reduced
  if (started) return measure()
  started = true
  const onScroll = () => update()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', measure)
  new ResizeObserver(() => measure()).observe(document.body)
  window.addEventListener(
    'pointermove',
    (e) => {
      journey.pointer.x = (e.clientX / window.innerWidth) * 2 - 1
      journey.pointer.y = -((e.clientY / window.innerHeight) * 2 - 1)
    },
    { passive: true },
  )
  document.fonts?.ready.then(measure)
  measure()
}

/** React hook: re-renders only when the selected value changes. */
export function useJourney(select) {
  const [value, setValue] = useState(() => select(journey))
  useEffect(() => {
    const fn = () => setValue((prev) => {
      const next = select(journey)
      return Object.is(prev, next) ? prev : next
    })
    fn()
    return subscribe(fn)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return value
}

/** Step within a pinned section: 0…count-1 from its local progress. */
export const stepOf = (station, count) => (j) => Math.min(count - 1, Math.floor(j.local[STATIONS.indexOf(station)] * count))

export function scrollToStep(station, step, count) {
  const b = bounds[STATIONS.indexOf(station)]
  const vh = window.innerHeight
  const y = b.top + ((step + 0.5) / count) * Math.max(b.height - vh, 1)
  return y
}

export const techCount = technologies.length
