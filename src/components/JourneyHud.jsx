import { motion } from 'framer-motion'
import { STATIONS, STATION_LABELS, useJourney } from '../world/journey'
import { scrollToId } from '../lib/scroll'

/**
 * Where you are in the journey: a rail of stations on the left (desktop) and a
 * station read-out at the bottom right. Each tick jumps to its section.
 */
export default function JourneyHud({ show }) {
  const active = useJourney((j) => j.active)
  const progress = useJourney((j) => Math.round((j.s / (STATIONS.length - 1)) * 100))
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={show ? { opacity: 1 } : {}}
      transition={{ duration: 1, delay: 0.8 }}
      className="pointer-events-none fixed inset-0 z-40"
    >
      {/* Top progress line (all sizes) */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-[2px] bg-white/[0.04]">
        <div className="h-full origin-left bg-aurora" style={{ transform: `scaleX(${progress / 100})` }} />
      </div>

      <nav aria-label="Journey" className="pointer-events-auto absolute left-5 top-1/2 hidden -translate-y-1/2 xl:block">
        <ol className="flex flex-col gap-3">
          {STATIONS.map((id, i) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToId(id)
                }}
                aria-current={active === i ? 'true' : undefined}
                className="group flex items-center gap-3 py-0.5 font-mono text-[10px] uppercase tracking-[0.2em]"
              >
                <span
                  className={`h-px transition-all duration-500 ${active === i ? 'w-8 bg-aurora' : 'w-3 bg-white/30 group-hover:w-5 group-hover:bg-white/60'}`}
                  aria-hidden
                />
                <span
                  className={`transition-opacity duration-500 ${active === i ? 'text-bone' : 'text-mute'} opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100`}
                >
                  {STATION_LABELS[i]}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div aria-hidden className="absolute bottom-5 right-5 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.22em] text-mute md:flex">
        <span className="text-bone">{String(active).padStart(2, '0')}</span>
        <span className="h-px w-8 bg-white/20" />
        <span>{String(STATIONS.length - 1).padStart(2, '0')}</span>
        <span className="ml-2 text-glow">{STATION_LABELS[active]}</span>
      </div>
    </motion.div>
  )
}
