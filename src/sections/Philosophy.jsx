import { useEffect, useRef } from 'react'
import { RevealWords, SectionLabel } from '../components/Reveal'
import { philosophy } from '../data/site'
import { gsap } from '../lib/scroll'
import { useReducedMotion } from '../hooks/useMedia'
import { Glow } from '../components/Aurora'

export default function Philosophy() {
  const root = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.utils.toArray('[data-phil]').forEach((block) => {
        const st = { trigger: block, start: 'top 85%', end: 'top 25%', scrub: 0.6 }
        gsap.fromTo(block.querySelector('[data-line]'), { scaleX: 0 }, { scaleX: 1, ease: 'none', scrollTrigger: st })
        gsap.fromTo(
          block.querySelector('[data-fill]'),
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', ease: 'none', scrollTrigger: st },
        )
        gsap.fromTo(block.querySelector('[data-num]'), { xPercent: -8 }, { xPercent: 0, ease: 'none', scrollTrigger: st })
        gsap.fromTo(
          block.querySelectorAll('[data-copy]'),
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, ease: 'power2.out', scrollTrigger: { ...st, end: 'top 45%' } },
        )
      })
    }, root)
    return () => ctx.revert()
  }, [reduced])

  return (
    <section ref={root} aria-labelledby="philosophy-title" className="relative isolate overflow-hidden py-28 md:py-40">
      <Glow tone="rose" alpha={0.1} className="-z-10 -left-[15vw] top-[35%] h-[55vw] w-[55vw]" />
      <Glow tone="mint" alpha={0.08} className="-z-10 -right-[15vw] bottom-[5%] h-[50vw] w-[50vw]" />
      <div className="shell">
        <SectionLabel index="05">Philosophy</SectionLabel>
        <RevealWords
          id="philosophy-title"
          className="max-w-5xl font-display text-[clamp(2.5rem,6.4vw,5.6rem)] font-semibold leading-[0.95]"
          parts={[
            { text: 'Not Just Code.', break: true },
            { text: 'Solutions That Matter.', className: 'font-serif-i text-[1.08em]', accent: true },
          ]}
        />

        <div className="mt-20 md:mt-28">
          {philosophy.map((p) => (
            <article key={p.number} data-phil className="relative py-12 md:py-16">
              <div data-line className="absolute inset-x-0 top-0 h-px origin-left bg-gradient-to-r from-violet/70 via-azure/30 to-transparent" aria-hidden />
              <div className="grid items-end gap-6 md:grid-cols-12 md:gap-10">
                <div data-num className="relative md:col-span-5" aria-hidden>
                  <span className="outline-num block font-display text-[clamp(6rem,17vw,15rem)] font-bold leading-[0.8]">
                    {p.number}
                  </span>
                  <span
                    data-fill
                    className="absolute inset-0 block font-display text-[clamp(6rem,17vw,15rem)] font-bold leading-[0.8] text-aurora"
                  >
                    {p.number}
                  </span>
                </div>
                <div className="md:col-span-7 md:pb-4">
                  <h3 data-copy className="font-display text-[clamp(2rem,4.4vw,3.8rem)] font-semibold leading-[1]">
                    <span className="sr-only">{p.number} — </span>
                    {p.title}
                  </h3>
                  <p data-copy className="mt-5 max-w-xl text-lg leading-relaxed text-mute md:text-xl">
                    {p.text}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
