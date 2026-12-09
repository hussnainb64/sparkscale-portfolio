import { Suspense, lazy, useEffect, useRef, useState } from 'react'
import { Move3d } from 'lucide-react'
import { FadeIn, RevealWords, SectionLabel } from '../components/Reveal'
import { aboutPoints } from '../data/site'
import { useInView, useIsMobile, useReducedMotion } from '../hooks/useMedia'
import SceneBoundary from '../components/SceneBoundary'
import { LogoMark } from '../components/Logo'

const AboutScene = lazy(() => import('../three/AboutScene'))

export default function About() {
  const visualRef = useRef(null)
  const near = useInView(visualRef, '400px')
  const visible = useInView(visualRef, '0px')
  const [mounted, setMounted] = useState(false)
  const reduced = useReducedMotion()
  const mobile = useIsMobile()

  // Mount the WebGL scene only once the visitor approaches it.
  useEffect(() => {
    if (near) setMounted(true)
  }, [near])

  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 md:py-40">
      <div className="shell grid items-start gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        {/* Interactive visual */}
        <FadeIn className="order-2 lg:sticky lg:top-28 lg:order-1">
          <div
            ref={visualRef}
            className="relative aspect-square w-full overflow-hidden rounded-[28px] border border-line bg-ink-2 hairline-grid"
          >
            {mounted && (
              <SceneBoundary
                fallback={
                  <div className="absolute inset-0 flex items-center justify-center">
                    <LogoMark size={200} />
                  </div>
                }
              >
                <Suspense fallback={null}>
                  <AboutScene active={visible} reduced={reduced} mobile={mobile} />
                </Suspense>
              </SceneBoundary>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between p-5 font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
              <span>Interface · Logic · Data</span>
              <span className="flex items-center gap-2">
                <Move3d className="h-3.5 w-3.5" aria-hidden /> Drag to rotate
              </span>
            </div>
            <div className="pointer-events-none absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
              Fig. 01 — Full-stack
            </div>
          </div>
        </FadeIn>

        {/* Copy */}
        <div className="order-1 lg:order-2">
          <SectionLabel index="01">About</SectionLabel>
          <RevealWords
            id="about-title"
            className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.95]"
            parts={[{ text: 'Behind the' }, { text: 'Scale.', className: 'font-serif-i text-spark text-[1.08em]' }]}
          />
          <FadeIn delay={0.1}>
            <p className="mt-8 text-lg leading-relaxed text-bone/90">
              Hussnain Ali is a software developer and the founder of SparkScale.
            </p>
            <p className="mt-4 leading-relaxed text-mute">
              I&rsquo;m passionate about transforming complex ideas into practical digital products. From business management
              platforms to modern web applications, I focus on creating solutions that combine functionality, performance, and
              exceptional user experience.
            </p>
          </FadeIn>

          <ul className="mt-10 border-t border-line">
            {aboutPoints.map((p, i) => (
              <FadeIn as="li" key={p.title} delay={0.05 * i} y={16} className="group border-b border-line">
                <div className="flex gap-5 py-5">
                  <span className="pt-1 font-mono text-[11px] text-spark">0{i + 1}</span>
                  <div>
                    <h3 className="font-medium text-bone transition-transform duration-500 group-hover:translate-x-1">{p.title}</h3>
                    <p className="mt-1 text-sm leading-relaxed text-mute">{p.text}</p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
