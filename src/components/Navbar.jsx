import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { brand, navLinks } from '../data/site'
import { lockScroll, scrollToId } from '../lib/scroll'
import { STATIONS, useJourney } from '../world/journey'
import { LogoMark } from './Logo'
import EmailLink from './EmailLink'
import { Glow } from './Aurora'

const ease = [0.16, 1, 0.3, 1]

/**
 * Minimal chrome: the mark on the left, one glass pill on the right — Menu and Contact.
 * The menu opens a full-screen index of every section on all screen sizes.
 */
export default function Navbar({ show }) {
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)
  const activeIndex = useJourney((j) => j.active)
  const active = STATIONS[activeIndex]

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    // Move focus into the dialog once it has mounted.
    const raf = requestAnimationFrame(() => document.querySelector('#site-menu a')?.focus({ preventScroll: true }))
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      cancelAnimationFrame(raf)
      lockScroll(false)
      window.removeEventListener('keydown', onKey)
      toggleRef.current?.focus()
    }
  }, [open])

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    // Let the menu close (and scroll unlock) before scrolling.
    requestAnimationFrame(() => scrollToId(id))
  }

  return (
    <>
      <motion.header
        initial={{ y: -30, opacity: 0 }}
        animate={show ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease, delay: 0.3 }}
        className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6 sm:pt-5"
      >
        {/* Soft fade so copy scrolling underneath never collides with the mark */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-ink/85 via-ink/40 to-transparent" />
        <nav aria-label="Primary" className="flex items-center justify-between">
          <a href="#home" onClick={go('home')} className="pointer-events-auto flex items-center gap-2.5" aria-label="SparkScale — back to top">
            <LogoMark size={36} />
            <span className="font-display text-[13px] font-semibold uppercase tracking-[0.2em] sm:text-[14px]">{brand.name}</span>
          </a>

          <div className="edge edge-soft glass glass-blur pointer-events-auto flex items-center rounded-full bg-ink/60 p-1 font-mono text-[11px] uppercase tracking-[0.2em]">
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="site-menu"
              className="flex h-10 items-center gap-2.5 rounded-full px-4 text-bone transition-colors hover:bg-white/[0.07]"
            >
              <span className="relative flex h-2.5 w-3.5 flex-col justify-between" aria-hidden>
                <span className={`h-px w-full bg-current transition-transform duration-500 ${open ? 'translate-y-[4.5px] rotate-45' : ''}`} />
                <span className={`h-px w-full bg-current transition-transform duration-500 ${open ? '-translate-y-[4.5px] -rotate-45' : ''}`} />
              </span>
              {open ? 'Close' : 'Menu'}
            </button>
            <span aria-hidden className="mx-1 hidden h-px w-8 bg-gradient-to-r from-white/10 via-white/40 to-white/10 sm:block" />
            <a
              href="#contact"
              onClick={go('contact')}
              data-cursor="accent"
              className="flex h-10 items-center rounded-full bg-bone px-4 text-ink transition-shadow hover:shadow-[0_0_30px_-4px_rgb(155_133_255/0.8)]"
            >
              Contact
            </a>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="glass-blur fixed inset-0 z-40 flex flex-col overflow-hidden bg-ink/85 px-6 pb-10 pt-28 sm:px-12"
            initial={{ clipPath: 'circle(0% at calc(100% - 90px) 44px)' }}
            animate={{ clipPath: 'circle(150% at calc(100% - 90px) 44px)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 90px) 44px)', transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
            transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          >
            <Glow tone="violet" alpha={0.3} className="-right-1/4 -top-1/4 h-[90vmax] w-[90vmax]" />
            <Glow tone="mint" alpha={0.12} className="-bottom-1/3 -left-1/4 h-[80vmax] w-[80vmax]" />
            <ul className="relative mx-auto flex w-full max-w-[1360px] flex-1 flex-col justify-center">
              {navLinks.map(({ id, label }, i) => (
                <li key={id} className="overflow-hidden border-b border-white/[0.06]">
                  <motion.a
                    href={`#${id}`}
                    onClick={go(id)}
                    aria-current={active === id ? 'true' : undefined}
                    className="group flex items-baseline justify-between gap-6 py-3 sm:py-4"
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%', transition: { duration: 0.3 } }}
                    transition={{ duration: 0.8, ease, delay: 0.2 + i * 0.05 }}
                  >
                    <span className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-glow">0{i + 1}</span>
                      <span
                        className={`font-display text-[clamp(2.4rem,6vw,4.75rem)] font-semibold leading-[1.05] tracking-[-0.045em] transition-colors duration-300 ${
                          active === id ? 'text-gradient' : 'text-bone/75 group-hover:text-bone'
                        }`}
                      >
                        {label}
                      </span>
                    </span>
                    <span aria-hidden className="font-mono text-xl text-mute transition-transform duration-500 group-hover:translate-x-1 group-hover:text-bone">
                      →
                    </span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.6 } }}
              exit={{ opacity: 0 }}
              className="relative mx-auto flex w-full max-w-[1360px] flex-wrap items-center justify-between gap-4 pt-6 font-mono text-xs uppercase tracking-[0.2em] text-mute"
            >
              <span>{brand.tagline}</span>
              <EmailLink className="normal-case tracking-normal text-bone hover:text-glow">{brand.email}</EmailLink>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
