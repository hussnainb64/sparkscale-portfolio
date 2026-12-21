import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { brand, navLinks } from '../data/site'
import { lockScroll, scrollToId } from '../lib/scroll'
import { LogoMark } from './Logo'
import EmailLink from './EmailLink'
import Button from './Button'
import { Glow } from './Aurora'

export default function Navbar({ show }) {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const toggleRef = useRef(null)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Highlight the section occupying the middle of the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    navLinks.forEach(({ id }) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [show])

  useEffect(() => {
    if (!open) return
    lockScroll(true)
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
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
        initial={{ y: -40, opacity: 0 }}
        animate={show ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4"
      >
        <nav
          aria-label="Primary"
          className={`mx-auto flex max-w-[1360px] items-center justify-between rounded-full border py-2 pl-3 pr-2 transition-all duration-500 sm:pl-4 ${
            scrolled ? 'edge edge-soft glass glass-blur border-white/10 bg-ink/80' : 'border-transparent bg-transparent'
          }`}
        >
          <a href="#home" onClick={go('home')} className="flex items-center gap-2.5" aria-label="SparkScale — back to top">
            <LogoMark size={34} />
            <span className="font-display text-[13px] font-semibold uppercase tracking-[0.16em] sm:text-[15px] sm:tracking-[0.2em]">{brand.name}</span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  onClick={go(id)}
                  aria-current={active === id ? 'true' : undefined}
                  className={`group relative isolate block rounded-full px-4 py-2 text-[13px] tracking-wide transition-colors duration-300 ${
                    active === id ? 'text-bone' : 'text-mute hover:text-bone'
                  }`}
                >
                  <span className="relative block overflow-hidden">
                    <span className="block transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-full">
                      {label}
                    </span>
                    <span aria-hidden className="absolute inset-0 translate-y-full text-bone transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0">
                      {label}
                    </span>
                  </span>
                  {active === id && (
                    <motion.span
                      layoutId="nav-active"
                      aria-hidden
                      className="absolute inset-0 -z-10 rounded-full border border-white/10 bg-white/[0.06]"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    >
                      <span className="absolute -bottom-px left-1/2 h-px w-6 -translate-x-1/2 bg-aurora" />
                    </motion.span>
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <div className="hidden sm:block">
              <Button as="a" href="#contact" onClick={go('contact')} variant="small">
                Let&rsquo;s Talk
              </Button>
            </div>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? 'Close menu' : 'Open menu'}
              className="glass inline-flex h-11 w-11 items-center justify-center rounded-full text-bone lg:hidden"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="glass-blur fixed inset-0 z-40 flex flex-col overflow-hidden bg-ink/90 px-6 pb-10 pt-28 lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <Glow tone="violet" alpha={0.3} className="-right-1/3 -top-1/4 h-[80vw] w-[80vw]" />
            <Glow tone="mint" alpha={0.14} className="-bottom-1/4 -left-1/3 h-[90vw] w-[90vw]" />
            <ul className="relative flex flex-1 flex-col justify-center gap-1">
              {navLinks.map(({ id, label }, i) => (
                <li key={id} className="overflow-hidden">
                  <motion.a
                    href={`#${id}`}
                    onClick={go(id)}
                    autoFocus={i === 0}
                    className="flex items-baseline gap-4 py-2 font-display text-[clamp(2.4rem,11vw,4rem)] font-medium leading-none"
                    initial={{ y: '100%' }}
                    animate={{ y: 0 }}
                    exit={{ y: '100%' }}
                    transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 + i * 0.05 }}
                  >
                    <span className="font-mono text-xs text-glow">0{i + 1}</span>
                    <span className={active === id ? 'text-aurora' : 'text-bone/70'}>{label}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1, transition: { delay: 0.5 } }}
              exit={{ opacity: 0 }}
              className="relative flex flex-col gap-4 border-t border-line pt-6 text-sm text-mute"
            >
              <EmailLink className="text-bone">{brand.email}</EmailLink>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
