import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowUpRight, Code2, Plus } from 'lucide-react'
import { FadeIn, RevealWords, SectionLabel } from '../components/Reveal'
import Button from '../components/Button'
import { projects } from '../data/site'
import { scrollToId } from '../lib/scroll'
import { useReducedMotion } from '../hooks/useMedia'
import { InventoryPreview, LegalPreview } from './ProjectPreviews'
import ScreenGallery from './ScreenGallery'

const previews = { inventory: InventoryPreview, legal: LegalPreview }

/** Real screenshots: no tilt (keeps text crisp) and no "illustration" caption. */
function ScreenshotStage({ children }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [16, -16])
  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden rounded-[26px] border border-line bg-ink-2 hairline-grid"
      initial={{ clipPath: 'inset(12% 12% 12% 12% round 26px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 26px)', opacity: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div style={{ y }} className="p-3 sm:p-8">
        {children}
      </motion.div>
    </motion.div>
  )
}

function PreviewStage({ children, reversed }) {
  const ref = useRef(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [24, -24])
  const rotate = useTransform(scrollYProgress, [0, 1], reduced ? [0, 0] : [reversed ? -2 : 2, reversed ? 2 : -2])

  return (
    <motion.div
      ref={ref}
      className="relative overflow-hidden rounded-[26px] border border-line bg-ink-2 hairline-grid"
      initial={{ clipPath: 'inset(12% 12% 12% 12% round 26px)', opacity: 0.4 }}
      whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 26px)', opacity: 1 }}
      viewport={{ once: true, margin: '-10% 0px' }}
      transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="aspect-[4/4] p-4 pb-10 sm:aspect-[4/3.1] sm:p-10">
        <motion.div style={{ y, rotate }} className="h-full">
          {children}
        </motion.div>
      </div>
      <span className="absolute bottom-4 right-5 font-mono text-[9px] uppercase tracking-[0.22em] text-mute/70">
        Interface illustration
      </span>
    </motion.div>
  )
}

function ProjectRow({ project, index }) {
  const Preview = previews[project.preview]
  const reversed = index % 2 === 1
  return (
    <article
      aria-labelledby={`${project.id}-title`}
      className="grid items-center gap-10 border-t border-line py-16 md:py-24 lg:grid-cols-12 lg:gap-16"
    >
      <div className={`min-w-0 lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
        {project.screens?.length ? (
          <ScreenshotStage>
            <ScreenGallery id={project.id} title={project.title} screens={project.screens} size={project.screenSize} />
          </ScreenshotStage>
        ) : (
          <PreviewStage reversed={reversed}>
            <Preview />
          </PreviewStage>
        )}
      </div>

      <div className={`min-w-0 lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
        <FadeIn y={16} className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11px] uppercase tracking-[0.22em]">
          <span className="text-spark">Project {project.number}</span>
          <span className="h-px w-6 bg-line" aria-hidden />
          <span className="text-mute">{project.category}</span>
        </FadeIn>
        <RevealWords
          as="h3"
          id={`${project.id}-title`}
          className="mt-5 font-display text-[clamp(2rem,4vw,3.4rem)] font-semibold leading-[1]"
          parts={project.title}
        />
        <FadeIn delay={0.1}>
          <p className="mt-6 leading-relaxed text-mute">{project.description}</p>

          <h4 className="mt-8 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/70">Features</h4>
          <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-center gap-2.5 text-sm text-bone/85">
                <span className="h-1 w-1 rounded-full bg-spark" aria-hidden />
                {f}
              </li>
            ))}
          </ul>

          <h4 className="mt-8 font-mono text-[10px] uppercase tracking-[0.22em] text-bone/70">Built with</h4>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Technologies">
            {project.tech.map((t) => (
              <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-xs text-mute">
                {t}
              </li>
            ))}
          </ul>

          {(project.liveUrl || project.sourceUrl) && (
            <div className="mt-9 flex flex-wrap gap-3">
              {project.liveUrl && (
                <Button as="a" href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                  Visit Live Site
                </Button>
              )}
              {project.sourceUrl && (
                <Button as="a" href={project.sourceUrl} target="_blank" rel="noopener noreferrer" variant="ghost">
                  <span className="inline-flex items-center gap-2">
                    <Code2 className="h-4 w-4" aria-hidden /> Source Code
                  </span>
                </Button>
              )}
            </div>
          )}
        </FadeIn>
      </div>
    </article>
  )
}

function NextProject() {
  return (
    <FadeIn>
      <article
        aria-labelledby="next-title"
        className="group relative mt-4 overflow-hidden rounded-[26px] border border-dashed border-white/15 p-8 transition-colors duration-500 hover:border-white/30 sm:p-14"
      >
        <div className="flex flex-col gap-10 md:flex-row md:items-center md:justify-between">
          <div className="flex items-start gap-6">
            <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-line text-mute transition-all duration-700 group-hover:rotate-90 group-hover:border-spark group-hover:text-spark">
              <Plus className="h-6 w-6" aria-hidden />
            </span>
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-spark">Project {String(projects.length + 1).padStart(2, '0')} — In the making</p>
              <h3 id="next-title" className="mt-3 font-display text-[clamp(1.8rem,3.6vw,3rem)] font-semibold leading-[1.02]">
                This space is reserved for <span className="font-serif-i text-[1.08em] text-spark">what&rsquo;s next.</span>
              </h3>
              <p className="mt-3 max-w-lg text-mute">New work is on the way. If you have an idea worth building, it could be the next project here.</p>
            </div>
          </div>
          <Button
            as="a"
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('contact')
            }}
          >
            Start a Project
          </Button>
        </div>
      </article>
    </FadeIn>
  )
}

export default function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="relative bg-ink py-28 md:py-40">
      <div className="shell">
        <div className="mb-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel index="03">Projects</SectionLabel>
            <RevealWords
              id="projects-title"
              className="font-display text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.95]"
              parts={[{ text: 'Selected' }, { text: 'Works.', className: 'font-serif-i text-spark text-[1.08em]' }]}
            />
          </div>
          <FadeIn delay={0.15} className="flex items-center gap-2 text-sm text-mute">
            <ArrowUpRight className="h-4 w-4 text-spark" aria-hidden />
            Real products, built end to end.
          </FadeIn>
        </div>

        {projects.map((p, i) => (
          <ProjectRow key={p.id} project={p} index={i} />
        ))}
        <NextProject />
      </div>
    </section>
  )
}
