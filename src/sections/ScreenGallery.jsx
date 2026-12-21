import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from '../hooks/useMedia'

const INTERVAL = 4500

/**
 * Real product screenshots in a browser frame, with tabs to switch views.
 * Cycles on its own while visible; pauses on hover/focus and under reduced motion.
 */
export default function ScreenGallery({ id, title, screens, size = [1096, 569] }) {
  const [w, h] = size
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const root = useRef(null)
  const list = useRef(null)
  const inView = useInView(root, '0px')
  const reduced = useReducedMotion()
  const auto = inView && !paused && !reduced

  useEffect(() => {
    if (!auto) return
    const id = setInterval(() => setActive((i) => (i + 1) % screens.length), INTERVAL)
    return () => clearInterval(id)
  }, [auto, screens.length])

  // Keep the active tab visible in the scrollable tab row (without moving the page).
  useEffect(() => {
    const tab = list.current?.children[active]
    if (!tab) return
    const l = list.current
    if (tab.offsetLeft < l.scrollLeft || tab.offsetLeft + tab.offsetWidth > l.scrollLeft + l.clientWidth) {
      l.scrollTo({ left: tab.offsetLeft - 8, behavior: reduced ? 'auto' : 'smooth' })
    }
  }, [active, reduced])

  const onKey = (e) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    e.preventDefault()
    const next = (active + (e.key === 'ArrowRight' ? 1 : -1) + screens.length) % screens.length
    setActive(next)
    root.current.querySelectorAll('[role=tab]')[next]?.focus()
  }

  return (
    <div
      ref={root}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-3 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95),0_0_0_1px_rgba(155,133,255,0.06)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-rose/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-violet/50" />
          <span className="h-2.5 w-2.5 rounded-full bg-mint/50" />
          <span className="ml-3 truncate font-mono text-[10px] text-mute">
            {title} — {screens[active].label}
          </span>
        </div>

        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-label={screens[active].label}
          className="relative bg-[#f6f6f4]"
          style={{ aspectRatio: `${w} / ${h}` }}
        >
          {screens.map((s, i) => (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              width={w}
              height={h}
              loading="lazy"
              decoding="async"
              aria-hidden={i !== active}
              className={`absolute inset-0 h-full w-full object-cover object-top transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                i === active ? 'scale-100 opacity-100' : 'scale-[1.02] opacity-0'
              }`}
            />
          ))}
        </div>
      </div>

      <div
        ref={list}
        role="tablist"
        aria-label={`${title} screens`}
        onKeyDown={onKey}
        className="relative mt-4 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {screens.map((s, i) => (
          <button
            key={s.src}
            type="button"
            role="tab"
            aria-selected={i === active}
            aria-controls={`${id}-panel`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            className={`relative shrink-0 overflow-hidden rounded-full border px-3.5 py-1.5 text-xs transition-colors duration-300 ${
              i === active ? 'border-violet/40 bg-violet/10 text-bone' : 'border-line bg-white/[0.02] text-mute hover:text-bone'
            }`}
          >
            {s.label}
            {/* Progress line for the auto-advance */}
            {i === active && auto && (
              <span
                key={`${active}-${auto}`}
                aria-hidden
                className="absolute bottom-0 left-0 h-px w-full origin-left bg-aurora"
                style={{ animation: `galleryprogress ${INTERVAL}ms linear forwards` }}
              />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}
