import { AnimatePresence, motion } from 'framer-motion'
import { RevealWords, SectionLabel } from '../components/Reveal'
import { philosophy } from '../data/site'
import { stepOf, useJourney } from '../world/journey'

const ease = [0.16, 1, 0.3, 1]
const N = philosophy.length

/*
 * PRINCIPLES. Three principles, three bars of the mark: on large screens the section
 * pins and each principle lights its pillar in the 3D world. Smaller screens stack them.
 */
export default function Philosophy() {
  const active = useJourney(stepOf('philosophy', N))
  const p = philosophy[active]

  return (
    <section id="philosophy" aria-labelledby="philosophy-title" className="relative lg:h-[380vh]">
      <div className="shell over-world py-28 lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:justify-between lg:py-24">
        <div>
          <SectionLabel index="05">Philosophy</SectionLabel>
          <RevealWords
            id="philosophy-title"
            className="heading max-w-4xl text-[clamp(2.4rem,5vw,4.75rem)]"
            parts={[
              { text: 'Not Just Code.', break: true },
              { text: 'Solutions That Matter.', accent: true },
            ]}
          />
        </div>

        {/* Pinned stage (large screens) */}
        <div aria-hidden className="relative hidden h-[42vh] lg:block">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
              transition={{ duration: 0.7, ease }}
              className="absolute bottom-0 left-0 max-w-[560px]"
            >
              <span className="font-display font-semibold leading-none tracking-[-0.06em] text-gradient text-[7.5rem]">{p.number}</span>
              <h3 className="mt-4 font-display text-5xl font-semibold leading-none">{p.title}</h3>
              <p className="mt-5 text-xl leading-relaxed text-bone/70">{p.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div aria-hidden className="hidden gap-3 lg:flex">
          {philosophy.map((x, i) => (
            <span key={x.number} className="h-px w-24 bg-white/15">
              <span className={`block h-full origin-left bg-aurora transition-transform duration-700 ${i <= active ? 'scale-x-100' : 'scale-x-0'}`} />
            </span>
          ))}
        </div>

        {/* Full list: visible below large screens, kept for assistive tech above */}
        <ol className="mt-16 space-y-14 lg:sr-only">
          {philosophy.map((x) => (
            <li key={x.number}>
              <span className="font-display font-semibold leading-none tracking-[-0.06em] text-gradient text-7xl">{x.number}</span>
              <h3 className="mt-4 font-display text-3xl font-semibold">{x.title}</h3>
              <p className="mt-3 text-lg leading-relaxed text-bone/70">{x.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
