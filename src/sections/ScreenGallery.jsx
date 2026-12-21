import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from '../hooks/useMedia'
import { journey } from '../world/journey'

const INTERVAL = 4500

/**
 * Real product screenshots with tabs to switch views. Cycles on its own while visible;
 * pauses on hover/focus and under reduced motion.
 *
 * `spatial`: the screenshots are shown by the 3D world instead, so the tabs become a
 * list of screens that drive it, and the images stay in the page only for screen
 * readers and search engines.
 */
export default function ScreenGallery({ id, title, screens, size = [1096, 569], spatial = false }) {
  const [w, h] = size
  const [active, setActive] = useState(0)
  const [paused, setPaused] = useState(false)
  const root = useRef(null)
  const list = useRef(null)
  const inView = useInView(root, '0px')
  const reduced = useReducedMotion()
  const auto = inView && !paused && !reduced

  useEffect(() => {
    journey.screens[id] = active
  }, [id, active])

  useEffect(() => {
    if (!auto) return
    const t = setInterval(() => setActive((i) => (i + 1) % screens.length), INTERVAL)
    return () => clearInterval(t)
  }, [auto, screens.length])

  // Keep the active tab visible in the scrollable tab row (without moving the page).
  useEffect(() => {
    if (spatial) return
    const tab = list.current?.children[active]
    if (!tab) return
    const l = list.current
    if (tab.offsetLeft < l.scrollLeft || tab.offsetLeft + tab.offsetWidth > l.scrollLeft + l.clientWidth) {
      l.scrollTo({ left: tab.offsetLeft - 8, behavior: reduced ? 'auto' : 'smooth' })
    }
  }, [active, reduced, spatial])

  const onKey = (e) => {
    const keys = spatial ? ['ArrowDown', 'ArrowUp'] : ['ArrowRight', 'ArrowLeft']
    if (!keys.includes(e.key)) return
    e.preventDefault()
    const next = (active + (e.key === keys[0] ? 1 : -1) + screens.length) % screens.length
    setActive(next)
    root.current.querySelectorAll('[role=tab]')[next]?.focus()
  }

  const panel = (
    <div
      id={`${id}-panel`}
      role="tabpanel"
      aria-label={screens[active].label}
      className={spatial ? 'sr-only' : 'relative bg-[#f6f6f4]'}
      style={spatial ? undefined : { aspectRatio: `${w} / ${h}` }}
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
  )

  return (
    <div
      ref={root}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      {spatial ? (
        panel
      ) : (
        <div className="overflow-hidden rounded-xl border border-white/10 bg-ink-3 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.95)]">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span className="h-2.5 w-2.5 rounded-full bg-rose/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-violet/50" />
            <span className="h-2.5 w-2.5 rounded-full bg-mint/50" />
            <span className="ml-3 truncate font-mono text-[10px] text-mute">
              {title} — {screens[active].label}
            </span>
          </div>
          {panel}
        </div>
      )}

      <div
        ref={list}
        role="tablist"
        aria-label={`${title} screens`}
        aria-orientation={spatial ? 'vertical' : 'horizontal'}
        onKeyDown={onKey}
        className={
          spatial
            ? 'grid grid-cols-2 gap-x-6'
            : 'relative mt-4 flex gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden'
        }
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
            className={
              spatial
                ? `group relative flex items-center gap-3 overflow-hidden border-b py-2.5 text-left text-sm transition-colors duration-300 ${
                    i === active ? 'border-white/25 text-bone' : 'border-white/[0.07] text-mute hover:text-bone'
                  }`
                : `relative shrink-0 overflow-hidden rounded-full border px-3.5 py-1.5 text-xs transition-colors duration-300 ${
                    i === active ? 'border-violet/40 bg-violet/10 text-bone' : 'border-line bg-white/[0.02] text-mute hover:text-bone'
                  }`
            }
          >
            {spatial && (
              <span aria-hidden className={`font-mono transition-transform duration-300 ${i === active ? 'text-glow' : 'text-white/30 group-hover:translate-x-0.5'}`}>
                →
              </span>
            )}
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
