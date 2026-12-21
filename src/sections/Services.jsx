import { useRef } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'
import { Globe, Layers, LayoutDashboard, PenTool, Rocket, Sparkles } from 'lucide-react'
import { FadeIn, RevealWords, SectionLabel } from '../components/Reveal'
import { services } from '../data/site'
import { useFinePointer, useReducedMotion } from '../hooks/useMedia'
import { Glow } from '../components/Aurora'

const icons = { Globe, Layers, LayoutDashboard, PenTool, Rocket, Sparkles }

function ServiceCard({ service, index }) {
  const ref = useRef(null)
  const fine = useFinePointer()
  const reduced = useReducedMotion()
  const tilt = fine && !reduced
  const rx = useSpring(0, { stiffness: 180, damping: 18 })
  const ry = useSpring(0, { stiffness: 180, damping: 18 })
  const mx = useMotionValue(50)
  const my = useMotionValue(50)
  const light = useMotionTemplate`radial-gradient(420px circle at ${mx}% ${my}%, rgba(155,133,255,0.16), rgba(90,168,255,0.06) 40%, transparent 70%)`
  const Icon = icons[service.icon]

  const onMove = (e) => {
    if (!tilt) return
    const r = ref.current.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width
    const py = (e.clientY - r.top) / r.height
    ry.set((px - 0.5) * 10)
    rx.set(-(py - 0.5) * 10)
    mx.set(px * 100)
    my.set(py * 100)
  }
  const onLeave = () => {
    rx.set(0)
    ry.set(0)
  }

  return (
    <FadeIn delay={(index % 3) * 0.08} className="[perspective:1000px]">
      <motion.article
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d' }}
        className="edge glass group relative flex h-full min-h-[320px] flex-col overflow-hidden rounded-[24px] p-7 sm:p-8"
      >
        <motion.div aria-hidden className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100" style={{ background: light }} />

        <div className="flex items-start justify-between" style={{ transform: 'translateZ(30px)' }}>
          <span className="relative inline-flex h-12 w-12 items-center justify-center overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] text-bone transition-colors duration-500 group-hover:border-transparent group-hover:text-ink">
            <span aria-hidden className="absolute inset-0 bg-aurora opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
            <Icon className="relative h-5 w-5" strokeWidth={1.5} aria-hidden />
          </span>
          <span className="font-mono text-[11px] text-mute">0{index + 1}</span>
        </div>

        <h3 className="mt-auto pt-14 font-display text-2xl font-medium leading-tight" style={{ transform: 'translateZ(40px)' }}>
          {service.title}
        </h3>
        <ul className="mt-5 space-y-2 border-t border-white/[0.07] pt-5" style={{ transform: 'translateZ(20px)' }}>
          {service.items.map((item) => (
            <li key={item} className="flex items-center gap-3 text-sm text-mute">
              <span className="h-px w-3 bg-gradient-to-r from-violet to-azure transition-all duration-500 group-hover:w-5" aria-hidden />
              {item}
            </li>
          ))}
        </ul>
      </motion.article>
    </FadeIn>
  )
}

export default function Services() {
  return (
    <section id="services" aria-labelledby="services-title" className="relative isolate overflow-x-clip py-28 md:py-40">
      <Glow tone="violet" alpha={0.16} className="-z-10 -right-[15vw] top-[20%] h-[60vw] w-[60vw] max-w-[1000px] max-h-[1000px]" />
      <Glow tone="mint" alpha={0.08} className="-z-10 left-[10%] bottom-0 h-[40vw] w-[40vw]" />
      <div className="shell">
        <div className="mb-16 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <SectionLabel index="02">Services</SectionLabel>
            <RevealWords
              id="services-title"
              className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.95]"
              parts={[{ text: 'What I' }, { text: 'Build.', className: 'font-serif-i text-[1.08em]', accent: true }]}
            />
          </div>
          <FadeIn delay={0.15}>
            <p className="max-w-sm leading-relaxed text-mute">
              From a single landing page to a complete business platform — design, development, deployment and the care that
              follows.
            </p>
          </FadeIn>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <ServiceCard key={s.title} service={s} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
