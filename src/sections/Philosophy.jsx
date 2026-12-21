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
    <section id="philosophy" aria-labelledby="philosophy-title" className="relative pin:h-[380vh]">
      <div className="shell over-world py-28 pin:sticky pin:top-0 pin:flex pin:h-screen pin:flex-col pin:pb-[max(4vh,3.25rem)] pin:pt-[max(5.5rem,11vh)]">
        <div>
          <SectionLabel index="05">Philosophy</SectionLabel>
          <RevealWords
            id="philosophy-title"
            className="heading max-w-4xl text-[clamp(2.2rem,min(5vw,8vh),4.75rem)]"
            parts={[
              { text: 'Not Just Code.', break: true },
              { text: 'Solutions That Matter.', accent: true },
            ]}
          />
        </div>

        {/* Pinned stage (large screens) */}
        <div aria-hidden className="relative hidden min-h-0 flex-1 items-end pb-[3vh] pin:flex">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -30, filter: 'blur(8px)' }}
              transition={{ duration: 0.7, ease }}
              className="max-w-[560px]"
            >
              <span className="block font-display font-semibold leading-[0.85] tracking-[-0.06em] text-gradient text-[clamp(3.25rem,14vh,7.5rem)]">{p.number}</span>
              <h3 className="mt-[2vh] font-display text-[clamp(1.6rem,5.2vh,3rem)] font-semibold leading-none">{p.title}</h3>
              <p className="mt-[1.8vh] text-[clamp(1rem,2.6vh,1.25rem)] leading-relaxed text-bone/70">{p.text}</p>
            </motion.div>
          </AnimatePresence>
        </div>
        <div aria-hidden className="hidden gap-3 pin:flex">
          {philosophy.map((x, i) => (
            <span key={x.number} className="h-px w-24 bg-white/15">
              <span className={`block h-full origin-left bg-aurora transition-transform duration-700 ${i <= active ? 'scale-x-100' : 'scale-x-0'}`} />
            </span>
          ))}
        </div>

        {/* Full list: visible below large screens, kept for assistive tech above */}
        <ol className="mt-16 space-y-14 pin:sr-only">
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
