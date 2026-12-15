import { useEffect, useMemo, useRef, useState } from 'react'
import {
  siReact,
  siJavascript,
  siTypescript,
  siNodedotjs,
  siExpress,
  siMongodb,
  siMysql,
  siPrisma,
  siTailwindcss,
  siHtml5,
  siCss,
  siGit,
  siGithub,
  siThreedotjs,
  siElectron,
  siPostgresql,
  siZod,
  siMongoose,
  siJsonwebtokens,
  siLeaflet,
  siAxios,
} from 'simple-icons'
import { Bot, FileText, Network } from 'lucide-react'
import { FadeIn, RevealWords, SectionLabel } from '../components/Reveal'
import { technologies } from '../data/site'
import { useReducedMotion } from '../hooks/useMedia'

// Named imports keep the bundle to these icons only.
const icons = {
  siReact,
  siJavascript,
  siTypescript,
  siNodedotjs,
  siExpress,
  siMongodb,
  siMysql,
  siPrisma,
  siTailwindcss,
  siHtml5,
  siCss,
  siGit,
  siGithub,
  siThreedotjs,
  siElectron,
  siPostgresql,
  siZod,
  siMongoose,
  siJsonwebtokens,
  siLeaflet,
  siAxios,
}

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
      {/* Orbital guides */}
      <div className="pointer-events-none absolute inset-[14%] rounded-full border border-white/[0.06]" />
      <div className="pointer-events-none absolute inset-[30%] rounded-full border border-white/[0.04]" />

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
              highlight === t.name ? '!border-spark text-spark scale-110' : ''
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

export default function Skills() {
  const [highlight, setHighlight] = useState(null)

  return (
    <section id="skills" aria-labelledby="skills-title" className="relative overflow-hidden border-t border-line bg-ink-2 py-28 md:py-40">
      <div className="shell">
        <SectionLabel index="04">Skills</SectionLabel>
        <RevealWords
          id="skills-title"
          className="max-w-4xl font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.95]"
          parts={[{ text: 'Technologies Behind' }, { text: 'The Work.', className: 'font-serif-i text-spark text-[1.08em]' }]}
        />

        <div className="mt-14 grid items-center gap-12 lg:grid-cols-[1fr_1.15fr]">
          <FadeIn>
            <p className="max-w-md leading-relaxed text-mute">
              The languages, frameworks and tools I use day to day to design, build and ship products. Drag the sphere to explore.
            </p>
            <ul className="mt-10 grid grid-cols-2 border-t border-line sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3">
              {technologies.map((t) => (
                <li
                  key={t.name}
                  onPointerEnter={() => setHighlight(t.name)}
                  onPointerLeave={() => setHighlight(null)}
                  className={`flex items-center gap-3 border-b border-line py-3.5 pr-3 text-sm transition-colors duration-300 ${
                    highlight === t.name ? 'text-bone' : 'text-mute'
                  }`}
                >
                  <TechIcon icon={t.icon} className={`h-4 w-4 shrink-0 ${highlight === t.name ? 'text-spark' : ''}`} />
                  {t.name}
                </li>
              ))}
            </ul>
          </FadeIn>

          <FadeIn delay={0.1}>
            <TechSphere highlight={highlight} setHighlight={setHighlight} />
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
