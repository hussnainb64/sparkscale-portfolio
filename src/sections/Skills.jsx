import { useEffect, useMemo, useRef, useState } from 'react'
import { Bot, FileText, Network } from 'lucide-react'
import { FadeIn, RevealWords, SectionLabel } from '../components/Reveal'
import { technologies } from '../data/site'
import { brandIcons as icons } from '../data/techIcons'
import { useReducedMotion } from '../hooks/useMedia'
import { journey, useJourney } from '../world/journey'
import { useWorld } from '../world/mode'

// Generic icons for tools without a brand icon.
const lucide = { rest: Network, ai: Bot, pdf: FileText }

function TechIcon({ icon, className = 'h-6 w-6' }) {
  const Generic = lucide[icon]
  if (Generic) return <Generic className={className} strokeWidth={1.5} aria-hidden />
  const si = icons[icon]
  if (!si) return null
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d={si.path} />
    </svg>
  )
}

/** Fibonacci-distributed sphere of glass tiles, rotated in JS and projected with CSS transforms. */
function TechSphere({ highlight, setHighlight }) {
  const wrap = useRef(null)
  const tiles = useRef([])
  const reduced = useReducedMotion()
  const n = technologies.length

  const base = useMemo(
    () =>
      technologies.map((_, i) => {
        const y = 1 - (i / (n - 1)) * 2
        const r = Math.sqrt(1 - y * y)
        const th = Math.PI * (3 - Math.sqrt(5)) * i
        return [Math.cos(th) * r, y, Math.sin(th) * r]
      }),
    [n],
  )

  useEffect(() => {
    const el = wrap.current
    const pts = base.map((p) => [...p])
    let radius = 200
    let vx = reduced ? 0 : 0.0028 // rotation about Y
    let vy = reduced ? 0 : -0.0012 // rotation about X
    const auto = { x: vx, y: vy }
    let dragging = false
    let hovered = false
    let last = null
    let visible = false
    let raf

    const resize = () => (radius = Math.min(el.clientWidth, el.clientHeight) * 0.36)
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    resize()

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible) raf = raf || requestAnimationFrame(loop)
    })
    io.observe(el)

    const rotate = (ay, ax) => {
      const cy = Math.cos(ay),
        sy = Math.sin(ay),
        cx = Math.cos(ax),
        sx = Math.sin(ax)
      for (const p of pts) {
        const x = p[0] * cy + p[2] * sy
        let z = -p[0] * sy + p[2] * cy
        const y = p[1] * cx - z * sx
        z = p[1] * sx + z * cx
        p[0] = x
        p[1] = y
        p[2] = z
      }
    }

    function loop() {
      if (!dragging) {
        const target = hovered ? { x: 0, y: 0 } : auto
        vx += (target.x - vx) * 0.04
        vy += (target.y - vy) * 0.04
      }
      rotate(vx, vy)
      pts.forEach((p, i) => {
        const t = tiles.current[i]
        if (!t) return
        const depth = (p[2] + 1) / 2 // 0 back → 1 front
        const s = 0.55 + depth * 0.55
        t.style.transform = `translate3d(${p[0] * radius}px, ${p[1] * radius}px, 0) translate(-50%, -50%) scale(${s})`
        t.style.opacity = String(0.25 + depth * 0.75)
        t.style.zIndex = String(Math.round(depth * 100))
        t.style.filter = depth < 0.35 ? 'blur(1px)' : 'none'
      })
      raf = visible ? requestAnimationFrame(loop) : 0
    }

    const down = (e) => {
      dragging = true
      last = { x: e.clientX, y: e.clientY }
      el.setPointerCapture?.(e.pointerId)
    }
    const move = (e) => {
      if (!dragging || !last) return
      vx = (e.clientX - last.x) * 0.006
      vy = -(e.clientY - last.y) * 0.006
      last = { x: e.clientX, y: e.clientY }
    }
    const up = () => {
      dragging = false
      last = null
    }
    const enter = () => (hovered = true)
    const leave = () => (hovered = false)
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)
    el.addEventListener('pointerenter', enter)
    el.addEventListener('pointerleave', leave)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      el.removeEventListener('pointerenter', enter)
      el.removeEventListener('pointerleave', leave)
    }
  }, [base, reduced])

  return (
    <div
      ref={wrap}
      aria-hidden
      className="relative mx-auto aspect-square w-full max-w-[560px] touch-pan-y select-none"
      data-cursor
    >
      {/* Core light and orbital guides */}
      <div className="pointer-events-none absolute inset-[18%] rounded-full bg-[radial-gradient(closest-side,rgb(155_133_255/0.28),rgb(90_168_255/0.08)_55%,transparent)]" />
      <div className="pointer-events-none absolute inset-[14%] rounded-full border border-violet/15" />
      <div className="pointer-events-none absolute inset-[30%] rounded-full border border-azure/10" />
      <div className="pointer-events-none absolute inset-[4%] rounded-full border border-dashed border-white/[0.05]" />

      {technologies.map((t, i) => (
        <div
          key={t.name}
          ref={(el) => (tiles.current[i] = el)}
          className="absolute left-1/2 top-1/2 will-change-transform"
          onPointerEnter={() => setHighlight(t.name)}
          onPointerLeave={() => setHighlight(null)}
        >
          <div
            className={`glass-tile group flex h-[68px] w-[68px] flex-col items-center justify-center gap-1 rounded-2xl text-bone transition-[border-color,color,transform] duration-300 sm:h-20 sm:w-20 ${
              highlight === t.name ? '!border-violet/80 text-glow scale-110 shadow-[0_0_30px_-4px_rgb(155_133_255/0.7)]' : ''
            }`}
          >
            <TechIcon icon={t.icon} className="h-6 w-6 sm:h-7 sm:w-7" />
            <span className="max-w-full truncate px-1 text-[8px] tracking-wide text-mute sm:text-[9px]">{t.name}</span>
          </div>
        </div>
      ))}
    </div>
  )
}

/*
 * THE STACK. The technologies are a list you can point at; the 3D world renders the
 * one you choose on a curved LED wall (and cycles through them on its own).
 * Without WebGL the original drag-to-rotate sphere of glass tiles stands in.
 */
export default function Skills() {
  const { live } = useWorld()
  const [highlight, setHighlight] = useState(null)
  const auto = useJourney((j) => j.techAuto)
  const shown = highlight ?? (live ? technologies[auto]?.name : null)

  const pick = (name) => {
    setHighlight(name)
    journey.tech = name
  }

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative min-h-[170vh] py-28 md:py-36">
      <div className="shell over-world">
        <SectionLabel index="04">Skills</SectionLabel>
        <RevealWords
          id="skills-title"
          className="max-w-5xl font-dot text-[clamp(2.6rem,6.4vw,6rem)]"
          parts={[{ text: 'Technologies Behind', break: true }, { text: 'The Work.', accent: true }]}
        />

        {live ? (
          <div className="mt-[48vh] lg:mt-[56vh]">
            <FadeIn className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <p className="max-w-md leading-relaxed text-bone/70">
                The languages, frameworks and tools I use day to day to design, build and ship products. Point at one to put it on the wall.
              </p>
              <p aria-live="polite" className="font-mono text-[11px] uppercase tracking-[0.22em] text-mute">
                On the wall: <span className="text-bone">{shown}</span>
              </p>
            </FadeIn>
            <ul className="mt-8 grid grid-cols-2 gap-px overflow-hidden border border-white/[0.07] bg-white/[0.07] sm:grid-cols-3 lg:grid-cols-6">
              {technologies.map((t) => (
                <li key={t.name} className="bg-ink/85">
                  <button
                    type="button"
                    onPointerEnter={() => pick(t.name)}
                    onPointerLeave={() => pick(null)}
                    onFocus={() => pick(t.name)}
                    onBlur={() => pick(null)}
                    onClick={() => pick(t.name)}
                    aria-pressed={shown === t.name}
                    className={`flex w-full items-center gap-3 px-4 py-4 text-left text-sm transition-colors duration-300 ${
                      shown === t.name ? 'bg-white/[0.06] text-bone' : 'text-bone/60 hover:text-bone'
                    }`}
                  >
                    <TechIcon icon={t.icon} className={`h-4 w-4 shrink-0 ${shown === t.name ? 'text-glow' : ''}`} />
                    {t.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : (
          <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
            <FadeIn>
              <p className="max-w-md leading-relaxed text-mute">
                The languages, frameworks and tools I use day to day to design, build and ship products. Drag the sphere to explore.
              </p>
              <ul className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
                {technologies.map((t) => (
                  <li
                    key={t.name}
                    onPointerEnter={() => setHighlight(t.name)}
                    onPointerLeave={() => setHighlight(null)}
                    className={`flex min-w-0 items-center gap-3 rounded-xl border px-3 py-2.5 text-sm transition-colors duration-300 ${
                      highlight === t.name ? 'border-violet/40 bg-violet/10 text-bone' : 'border-white/[0.06] bg-white/[0.02] text-mute'
                    }`}
                  >
                    <TechIcon icon={t.icon} className={`h-4 w-4 shrink-0 ${highlight === t.name ? 'text-glow' : ''}`} />
                    {t.name}
                  </li>
                ))}
              </ul>
            </FadeIn>
            <FadeIn delay={0.1}>
              <TechSphere highlight={highlight} setHighlight={setHighlight} />
            </FadeIn>
          </div>
        )}
      </div>
    </section>
  )
}
