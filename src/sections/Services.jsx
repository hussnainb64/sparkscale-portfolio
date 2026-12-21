import { AnimatePresence, motion } from 'framer-motion'
import { RevealWords, SectionLabel } from '../components/Reveal'
import { services } from '../data/site'
import { scrollToY } from '../lib/scroll'
import { scrollToStep, stepOf, useJourney } from '../world/journey'

const ease = [0.16, 1, 0.3, 1]
const N = services.length

/*
 * CAPABILITIES. On large screens the section pins and each service takes a beat of
 * scrolling while the glass slabs turn to face you. Smaller screens get a plain list.
 * The full list is always in the document for assistive tech and search engines.
 */
function Items({ items, compact }) {
  return (
    <ul className={compact ? 'mt-[2.2vh] space-y-[0.9vh] text-[clamp(0.85rem,2.1vh,1rem)]' : 'mt-6 space-y-2.5'}>
      {items.map((item) => (
        <li key={item} className="flex items-center gap-3 text-bone/75">
          <span aria-hidden className="font-mono text-glow">→</span>
          {item}
        </li>
      ))}
    </ul>
  )
}

export default function Services() {
  const active = useJourney(stepOf('services', N))
  const s = services[active]

  return (
    <section id="services" aria-labelledby="services-title" className="relative pin:h-[560vh]">
      <div className="shell over-world py-28 pin:sticky pin:top-0 pin:flex pin:h-screen pin:flex-col pin:pb-[max(3vh,3.25rem)] pin:pt-[max(5.5rem,11vh)]">
        <div className="flex flex-col gap-6 pin:flex-row pin:items-end pin:justify-between">
          <div>
            <SectionLabel index="02">Services</SectionLabel>
            <RevealWords
              id="services-title"
              className="heading text-[clamp(2.4rem,min(5.6vw,9.5vh),5.2rem)]"
              parts={[{ text: 'What I' }, { text: 'Build.', accent: true }]}
            />
          </div>
          <p className="max-w-sm leading-relaxed text-bone/65 pin:text-[clamp(0.85rem,2.2vh,1rem)]">
            From a single landing page to a complete business platform — design, development, deployment and the care that follows.
          </p>
        </div>

        {/* Pinned stage (large screens): one service at a time, in step with the 3D arc */}
        <div aria-hidden className="relative hidden min-h-0 flex-1 items-center py-[2vh] pin:flex">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.6, ease }}
              className="max-w-[460px]"
            >
              <div className="flex items-end gap-3">
                <span className="font-display font-semibold leading-[0.85] tracking-[-0.06em] text-gradient text-[clamp(3.5rem,15vh,8.5rem)]">0{active + 1}</span>
                <span className="mb-[1vh] font-mono text-sm text-mute">/ 0{N}</span>
              </div>
              <h3 className="mt-[2vh] font-display text-[clamp(1.4rem,4.4vh,2.25rem)] font-semibold leading-tight">{s.title}</h3>
              <Items items={s.items} compact />
            </motion.div>
          </AnimatePresence>
        </div>

        <nav aria-label="Services" className="hidden pin:block">
          <ol className="grid grid-cols-6 gap-3">
            {services.map((sv, i) => (
              <li key={sv.title}>
                <button
                  type="button"
                  onClick={() => scrollToY(scrollToStep('services', i, N))}
                  aria-current={active === i ? 'step' : undefined}
                  className="group w-full text-left"
                >
                  <span className="block h-px w-full bg-white/15">
                    <span className={`block h-full origin-left bg-aurora transition-transform duration-700 ${active === i ? 'scale-x-100' : 'scale-x-0'}`} />
                  </span>
                  <span className={`mt-3 block font-mono text-[10px] uppercase tracking-[0.18em] transition-colors ${active === i ? 'text-bone' : 'text-mute group-hover:text-bone/80'}`}>
                    0{i + 1} · {sv.title}
                  </span>
                </button>
              </li>
            ))}
          </ol>
        </nav>

        {/* Full list: visible below large screens, kept for assistive tech above */}
        <ol className="mt-14 space-y-4 pin:sr-only">
          {services.map((sv, i) => (
            <li key={sv.title} className="bracket bg-ink/55 p-6 backdrop-blur-md">
              <span className="font-display font-semibold leading-none tracking-[-0.06em] text-gradient text-5xl">0{i + 1}</span>
              <h3 className="mt-3 font-display text-2xl font-semibold">{sv.title}</h3>
              <Items items={sv.items} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
