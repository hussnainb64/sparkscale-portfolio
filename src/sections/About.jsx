import { FadeIn, RevealWords, SectionLabel } from '../components/Reveal'
import { aboutPoints } from '../data/site'

/*
 * THE ENGINE. The camera hangs inside the reactor chamber while this copy scrolls
 * past it: a statement up top, the working principles below as a HUD read-out.
 */
export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative min-h-[190vh] py-28 md:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-ink/80 via-ink/40 to-transparent lg:block" />
      <div className="shell over-world relative">
        <SectionLabel index="01">About</SectionLabel>
        <RevealWords
          id="about-title"
          className="heading max-w-5xl text-[clamp(3rem,8vw,8.5rem)]"
          parts={[{ text: 'Behind the' }, { text: 'Scale.', accent: true }]}
        />

        <div className="mt-[38vh] grid max-w-[640px] gap-14 lg:mt-[48vh]">
          <FadeIn>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-glow">The founder</p>
            <p className="mt-4 font-display text-2xl font-medium leading-snug text-bone sm:text-3xl">
              Hussnain Ali is a software developer, AI engineer and the founder of SparkScale.
            </p>
            <p className="mt-5 max-w-md leading-relaxed text-bone/70">
              I&rsquo;m passionate about transforming complex ideas into practical digital products. From business management
              platforms to modern web applications, I focus on creating solutions that combine functionality, performance, and
              exceptional user experience.
            </p>
          </FadeIn>

          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-glow">How the engine runs</p>
            <ol className="mt-4">
              {aboutPoints.map((p, i) => (
                <FadeIn as="li" key={p.title} delay={0.05 * i} y={14} className="group border-t border-white/10 last:border-b">
                  <div className="grid grid-cols-[3rem_1fr] gap-x-4 py-5 sm:grid-cols-[3rem_14rem_1fr]">
                    <span className="font-mono text-xs text-mute transition-colors group-hover:text-glow">0{i + 1}</span>
                    <h3 className="font-display font-medium text-bone">{p.title}</h3>
                    <p className="col-start-2 mt-1 text-sm leading-relaxed text-bone/60 sm:col-start-3 sm:mt-0">{p.text}</p>
                  </div>
                </FadeIn>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
