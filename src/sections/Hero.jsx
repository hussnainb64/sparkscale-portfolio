import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { RevealWords } from '../components/Reveal'
import Button from '../components/Button'
import { gsap, ScrollTrigger, scrollState, scrollToId } from '../lib/scroll'
import { useInView, useIsMobile, useReducedMotion, useWideHero } from '../hooks/useMedia'
import SceneBoundary, { webglAvailable } from '../components/SceneBoundary'
import { markHeroReady } from '../lib/ready'
import { Glow } from '../components/Aurora'
import FloatingCards from './HeroCards'

const HeroScene = lazy(() => import('../three/HeroScene'))
const ease = [0.16, 1, 0.3, 1]

/** Static fallback when WebGL is unavailable: the official mark, untouched. */
function HeroFallback() {
  return (
    <div className="absolute inset-0 flex items-center justify-center wide:justify-end wide:pr-[10vw]">
      <img src="/brand/sparkscale-mark.png" alt="" className="h-full max-h-[460px] w-auto opacity-90" />
    </div>
  )
}

export default function Hero({ ready }) {
  const section = useRef(null)
  const sceneWrap = useRef(null)
  const content = useRef(null)
  const reduced = useReducedMotion()
  const mobile = useIsMobile()
  const wideLayout = useWideHero()
  const inView = useInView(section, '100px')
  const [gl] = useState(webglAvailable)

  useEffect(() => {
    if (!gl) markHeroReady()
  }, [gl])

  // Scroll-driven transition: feed progress to the 3D scene and drift the copy away.
  useEffect(() => {
    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => (scrollState.hero = self.progress),
      })
      if (!reduced) {
        gsap.to(content.current, {
          yPercent: -18,
          opacity: 0,
          ease: 'none',
          scrollTrigger: { trigger: section.current, start: 'top top', end: '85% top', scrub: true },
        })
        gsap.to(sceneWrap.current, {
          opacity: 0.25,
          ease: 'none',
          scrollTrigger: { trigger: section.current, start: '40% top', end: 'bottom top', scrub: true },
        })
      }
    }, section)
    return () => ctx.revert()
  }, [reduced])

  const fade = (delay) => ({
    initial: { opacity: 0, y: 24 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.1, ease, delay },
  })

  return (
    <section
      id="home"
      ref={section}
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden wide:flex-row wide:items-center"
    >
      {/* 3D scene — its own block above the copy on phones/tablets/portrait windows,
          a full-bleed backdrop only on large landscape windows, so text never overlaps it. */}
      <div
        ref={sceneWrap}
        className="relative mt-16 h-[clamp(240px,42svh,520px)] w-full shrink-0 [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_78%,transparent)] wide:absolute wide:inset-0 wide:mt-0 wide:h-auto wide:[mask-image:none]"
      >
        {gl ? (
          <SceneBoundary fallback={<HeroFallback />} onError={markHeroReady}>
            <Suspense fallback={null}>
              <HeroScene ready={ready} reduced={reduced} mobile={mobile} stacked={!wideLayout} active={inView} />
            </Suspense>
          </SceneBoundary>
        ) : (
          <HeroFallback />
        )}
      </div>
      {/* Coloured light pooled behind the scene, and a legibility veil behind the copy */}
      <Glow tone="violet" alpha={0.32} className="-z-10 left-1/2 top-[8%] h-[70vh] w-[70vh] -translate-x-1/2 wide:left-auto wide:right-[4%] wide:top-[12%] wide:h-[80vh] wide:w-[80vh] wide:translate-x-0" />
      <Glow tone="azure" alpha={0.18} className="-z-10 right-[-10%] top-[40%] hidden h-[60vh] w-[60vh] wide:block" />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-ink/85 via-ink/25 to-transparent wide:block"
      />
      {gl && !mobile && wideLayout && <FloatingCards ready={ready} reduced={reduced} />}

      <div ref={content} className="shell relative z-10 pb-16 pt-4 sm:pb-20 wide:py-0">
        <div className="max-w-[780px]">
          <motion.p
            {...fade(0.2)}
            className="edge edge-soft glass glass-blur mb-8 inline-flex items-center gap-3 rounded-full py-2 pl-3 pr-4 font-mono text-[9.5px] uppercase tracking-[0.22em] text-bone/80 sm:text-[11px] sm:tracking-[0.26em]"
          >
            <span className="relative inline-flex h-2 w-2" aria-hidden>
              <span className="absolute inset-0 animate-[ping-soft_2.4s_ease-out_infinite] rounded-full bg-mint" />
              <span className="relative inline-block h-2 w-2 rounded-full bg-mint" />
            </span>
            Independent Software Developer &amp; Digital Creator
          </motion.p>

          <RevealWords
            as="h1"
            id="hero-title"
            play={ready}
            delay={0.3}
            stagger={0.07}
            className="font-display text-[clamp(2.75rem,8.4vw,7.25rem)] font-semibold leading-[0.95]"
            parts={[
              { text: 'Turning Ideas Into', break: true },
              { text: 'Digital Reality.', className: 'font-serif-i text-[1.08em]', accent: true },
            ]}
          />

          <motion.p {...fade(0.85)} className="mt-8 max-w-[560px] text-base leading-relaxed text-mute sm:text-lg">
            I&rsquo;m <span className="text-bone">Hussnain Ali</span>, the developer behind SparkScale. I build modern websites,
            intelligent web applications, and scalable digital solutions that help businesses grow.
          </motion.p>

          <motion.div {...fade(1)} className="mt-10 flex flex-wrap items-center gap-3">
            <Button
              as="a"
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('projects')
              }}
            >
              Explore My Work
            </Button>
            <Button
              as="a"
              href="#contact"
              variant="ghost"
              onClick={(e) => {
                e.preventDefault()
                scrollToId('contact')
              }}
            >
              Let&rsquo;s Collaborate
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        onClick={(e) => {
          e.preventDefault()
          scrollToId('about')
        }}
        initial={{ opacity: 0 }}
        animate={ready ? { opacity: 1 } : {}}
        transition={{ delay: 1.6, duration: 1 }}
        className="absolute bottom-8 right-[clamp(1.25rem,4vw,3.5rem)] z-10 hidden items-center gap-3 font-mono text-[10px] uppercase tracking-[0.25em] text-mute transition-colors hover:text-bone wide:flex"
        aria-label="Scroll to About section"
      >
        Scroll
        <span className="relative h-12 w-px overflow-hidden bg-white/10" aria-hidden>
          <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollcue_2s_cubic-bezier(0.76,0,0.24,1)_infinite] bg-gradient-to-b from-violet to-mint" />
        </span>
      </motion.a>
    </section>
  )
}
