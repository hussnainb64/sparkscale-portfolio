import { useEffect } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Layers, Sparkles } from 'lucide-react'
import { projects, services } from '../data/site'

const ease = [0.16, 1, 0.3, 1]
const ai = services.find((s) => s.icon === 'Sparkles')
const stack = services.find((s) => s.icon === 'Layers')

/**
 * Glass cards floating around the hero scene (large landscape windows only).
 * Their text comes from the site data, so nothing here is invented. Decorative: the
 * same content appears in its own section, so they are hidden from assistive tech.
 */
export default function FloatingCards({ ready, reduced }) {
  const px = useMotionValue(0)
  const py = useMotionValue(0)
  const sx = useSpring(px, { stiffness: 60, damping: 18 })
  const sy = useSpring(py, { stiffness: 60, damping: 18 })

  useEffect(() => {
    if (reduced) return
    const onMove = (e) => {
      px.set(e.clientX / innerWidth - 0.5)
      py.set(e.clientY / innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [reduced, px, py])

  // Each card sits at a different depth: nearer cards move further.
  const useDepth = (d) => ({
    x: useTransform(sx, (v) => v * d),
    y: useTransform(sy, (v) => v * d),
  })
  const near = useDepth(-34)
  const mid = useDepth(-22)
  const far = useDepth(-14)

  const enter = (delay) => ({
    initial: { opacity: 0, y: 30, scale: 0.96 },
    animate: ready ? { opacity: 1, y: 0, scale: 1 } : {},
    transition: { duration: 1.2, ease, delay },
  })

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 z-[5] hidden wide:block">
      {ai && (
        <motion.div style={near} className="absolute right-[2.5%] top-[13%]">
          <motion.div {...enter(1.3)}>
            <div className="edge edge-on glass glass-blur animate-float w-[230px] rounded-2xl p-4">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-aurora text-ink">
                  <Sparkles className="h-4 w-4" strokeWidth={1.8} />
                </span>
                <span className="text-sm font-medium text-bone">{ai.title}</span>
              </div>
              <ul className="mt-3 space-y-1.5 text-[12px] text-mute">
                {ai.items.slice(0, 2).map((t) => (
                  <li key={t} className="flex items-center gap-2">
                    <span className="h-1 w-1 rounded-full bg-mint" /> {t}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </motion.div>
      )}

      <motion.div style={mid} className="absolute bottom-[9%] left-[45%]">
        <motion.div {...enter(1.5)}>
          <div className="glass glass-blur animate-float w-[200px] rounded-2xl p-4 [animation-delay:-2.5s]">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Selected works</p>
            <p className="mt-1 font-display text-4xl font-semibold leading-none">
              <span className="text-aurora">{String(projects.length).padStart(2, '0')}</span>
            </p>
            <p className="mt-2 text-[12px] leading-snug text-mute">Real products, built end to end.</p>
          </div>
        </motion.div>
      </motion.div>

      {stack && (
        <motion.div style={far} className="absolute bottom-[30%] right-[3%]">
          <motion.div {...enter(1.7)}>
            <div className="glass glass-blur animate-float flex items-center gap-3 rounded-full py-2 pl-2 pr-4 [animation-delay:-4.5s]">
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-azure">
                <Layers className="h-3.5 w-3.5" strokeWidth={1.8} />
              </span>
              <span className="text-[12px] text-bone/85">{stack.title}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  )
}
