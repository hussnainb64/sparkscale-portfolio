import { motion } from 'framer-motion'
import { RevealWords } from '../components/Reveal'
import Button from '../components/Button'
import { scrollToId } from '../lib/scroll'
import { useWorld } from '../world/mode'
import { brand } from '../data/site'

const ease = [0.16, 1, 0.3, 1]

/** Shown only when the 3D world can't run: the official mark, untouched. */
function HeroFallback() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 flex items-start justify-center pt-24 wide:items-center wide:justify-end wide:pr-[10vw] wide:pt-0">
      <img src="/brand/sparkscale-mark.png" alt="" className="h-[38vh] w-auto opacity-90 wide:h-[56vh]" />
    </div>
  )
}

export default function Hero({ ready }) {
  const { live } = useWorld()
  const fade = (delay) => ({
    initial: { opacity: 0, y: 20 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.1, ease, delay },
  })
  const go = (id) => (e) => {
    e.preventDefault()
    scrollToId(id)
  }

  return (
    <section id="home" aria-labelledby="hero-title" className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden">
      {!live && <HeroFallback />}

      <div className="shell over-world relative grid gap-8 pb-28 pt-[50svh] wide:max-w-[1360px] wide:pb-28 wide:pt-32">
        <div className="wide:max-w-[54%]">
          <RevealWords
            as="h1"
            id="hero-title"
            play={ready}
            delay={0.5}
            stagger={0.06}
            className="heading text-[clamp(2.75rem,6.2vw,6.25rem)]"
            parts={[
              { text: 'Turning Ideas Into' },
              { text: 'Digital Reality.', accent: true },
            ]}
          />
        </div>

        <div className="max-w-[440px]">
          <motion.p {...fade(0.9)} className="mb-5 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.24em] text-bone/80 sm:text-[11px]">
            <span className="relative inline-flex h-2 w-2" aria-hidden>
              <span className="absolute inset-0 animate-[ping-soft_2.4s_ease-out_infinite] rounded-full bg-pearl" />
              <span className="relative inline-block h-2 w-2 rounded-full bg-pearl" />
            </span>
            {/* Non-breaking spaces keep each role whole and each dot with the role before it, so a wrapped line never starts with a dot */}
            Independent Software&nbsp;Developer&nbsp;· AI&nbsp;Engineer&nbsp;· Digital&nbsp;Creator
          </motion.p>
          <motion.p {...fade(1)} className="text-[15px] leading-relaxed text-bone/75 sm:text-base">
            I&rsquo;m <span className="text-bone">Hussnain Ali</span>, the software developer and AI engineer behind SparkScale. I build modern
            websites, intelligent web applications, AI‑powered products and scalable digital solutions that help businesses grow.
          </motion.p>
          <motion.div {...fade(1.1)} className="mt-8 flex flex-wrap items-center gap-3">
            <Button as="a" href="#projects" onClick={go('projects')}>
              Explore My Work
            </Button>
            <Button as="a" href="#contact" onClick={go('contact')} variant="ghost">
              Let&rsquo;s Collaborate
            </Button>
          </motion.div>
        </div>
      </div>

      {/* HUD strip */}
      <motion.div
        {...fade(1.4)}
        className="shell absolute inset-x-0 bottom-0 flex items-center justify-between pb-6 font-mono text-[10px] uppercase tracking-[0.22em] text-mute"
      >
        <span className="hidden sm:inline">
          {brand.name} <span className="text-white/25">/</span> Software Development
        </span>
        <a href="#about" onClick={go('about')} className="flex items-center gap-3 transition-colors hover:text-bone sm:absolute sm:left-1/2 sm:-translate-x-1/2" aria-label="Scroll to About section">
          Scroll to begin
          <span className="relative h-8 w-px overflow-hidden bg-white/10" aria-hidden>
            <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_cubic-bezier(0.76,0,0.24,1)_infinite] bg-gradient-to-b from-gold to-pearl" />
          </span>
        </a>
      </motion.div>
    </section>
  )
}
