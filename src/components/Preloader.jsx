import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { AnimatedMark } from './Logo'
import { heroReady } from '../lib/ready'
import { Glow } from './Aurora'

const MIN_TIME = 1500 // keeps the mark animation readable
const MAX_TIME = 6000 // never trap visitors behind a slow font, CDN or GPU

export default function Preloader({ onDone, reduced }) {
  const [pct, setPct] = useState(0)
  const doneRef = useRef(false)

  useEffect(() => {
    const start = performance.now()
    let ready = false
    let raf
    let value = 0

    const markReady = () => (ready = true)
    const fonts = document.fonts?.ready ?? Promise.resolve()
    const loaded =
      document.readyState === 'complete' ? Promise.resolve() : new Promise((r) => window.addEventListener('load', r, { once: true }))
    Promise.all([fonts, loaded, heroReady]).then(markReady)

    const minTime = reduced ? 400 : MIN_TIME
    const loop = (now) => {
      const elapsed = Math.max(0, now - start)
      const target = ready || elapsed > MAX_TIME ? 100 : Math.min(88, (elapsed / minTime) * 80)
      value += (target - value) * 0.09
      if (target === 100 && value > 99.4) value = 100
      setPct(Math.round(value))
      if (value === 100 && elapsed >= minTime) {
        if (!doneRef.current) {
          doneRef.current = true
          setTimeout(onDone, reduced ? 50 : 260)
        }
        return
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [onDone, reduced])

  return (
    <motion.div
      role="status"
      aria-live="polite"
      aria-label={`Loading SparkScale, ${pct} percent`}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-ink"
      initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
      exit={
        reduced
          ? { opacity: 0, transition: { duration: 0.3 } }
          : { clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 1, ease: [0.76, 0, 0.24, 1] } }
      }
    >
      <Glow tone="violet" alpha={0.28} className="left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2" />
      <Glow tone="azure" alpha={0.12} className="left-[60%] top-[55%] h-[50vmin] w-[50vmin] -translate-x-1/2 -translate-y-1/2" />
      <motion.div className="relative" exit={reduced ? {} : { y: -60, opacity: 0, transition: { duration: 0.6, ease: [0.76, 0, 0.24, 1] } }}>
        <AnimatedMark size={132} reduced={reduced} />
      </motion.div>

      <div className="absolute inset-x-0 bottom-0 shell flex items-end justify-between pb-8 font-mono text-[11px] uppercase tracking-[0.25em] text-mute">
        <span>SparkScale</span>
        <span className="tabular-nums text-bone">{String(pct).padStart(3, '0')}%</span>
      </div>
      <div className="absolute bottom-0 left-0 h-[2px] bg-aurora shadow-[0_0_18px_rgb(155_133_255/0.8)]" style={{ width: `${pct}%` }} aria-hidden />
    </motion.div>
  )
}
