import { Code2, Plus } from 'lucide-react'
import { FadeIn, RevealWords, SectionLabel } from '../components/Reveal'
import Button from '../components/Button'
import { projects } from '../data/site'
import { scrollToId } from '../lib/scroll'
import { useWideHero } from '../hooks/useMedia'
import { useWorld } from '../world/mode'
import { InventoryPreview, LegalPreview } from './ProjectPreviews'
import ScreenGallery from './ScreenGallery'

const previews = { inventory: InventoryPreview, legal: LegalPreview }

/*
 * SELECTED WORKS. Each project is a chapter. On large screens with the 3D world
 * running, its real screenshots float as glass panels to the right and the screen
 * list here drives them; otherwise the framed gallery sits in the page.
 */
function Chapter({ project, spatial }) {
  const Preview = previews[project.preview]
  const hasScreens = project.screens?.length > 0
  return (
    <article aria-labelledby={`${project.id}-title`} className={`relative ${spatial ? 'flex min-h-[150vh] items-center' : 'py-20'}`}>
      <div className={spatial ? 'w-full max-w-[520px]' : ''}>
        <FadeIn y={14} className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[10px] uppercase tracking-[0.24em]">
          <span className="text-glow">Project {project.number}</span>
          <span className="h-px w-8 bg-white/25" aria-hidden />
          <span className="text-mute">{project.category}</span>
        </FadeIn>
        <RevealWords
          as="h3"
          id={`${project.id}-title`}
          className="mt-5 font-display text-[clamp(2.2rem,4.4vw,4rem)] font-semibold leading-[0.98]"
          parts={project.title}
        />
        <FadeIn delay={0.08}>
          <p className="mt-6 leading-relaxed text-bone/70">{project.description}</p>

          <h4 className="mt-8 font-mono text-[10px] uppercase tracking-[0.24em] text-mute">Features</h4>
          <ul className="mt-3 grid grid-cols-1 gap-x-6 gap-y-1.5 sm:grid-cols-2">
            {project.features.map((f) => (
              <li key={f} className="flex items-baseline gap-2.5 text-sm text-bone/85">
                <span className="font-mono text-[11px] text-glow" aria-hidden>
                  +
                </span>
                {f}
              </li>
            ))}
          </ul>

          <h4 className="mt-8 font-mono text-[10px] uppercase tracking-[0.24em] text-mute">Built with</h4>
          <p className="mt-3 font-mono text-xs leading-relaxed text-bone/70" aria-label="Technologies">
            {project.tech.join('  /  ')}
          </p>

          {hasScreens && (
            <div className="mt-9">
              {spatial && <h4 className="mb-2 font-mono text-[10px] uppercase tracking-[0.24em] text-mute">Screens</h4>}
              <ScreenGallery id={project.id} title={project.title} screens={project.screens} size={project.screenSize} spatial={spatial} />
            </div>
          )}
          {!hasScreens && Preview && (
            <div className="bracket mt-9 aspect-[4/3] p-4">
              <Preview />
            </div>
          )}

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
      <article aria-labelledby="next-title" className="bracket group relative flex flex-col gap-8 p-8 sm:p-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-start gap-6">
          <span className="inline-flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-white/15 text-mute transition-all duration-700 group-hover:rotate-90 group-hover:border-violet/60 group-hover:text-glow">
            <Plus className="h-6 w-6" aria-hidden />
          </span>
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-glow">
              Project {String(projects.length + 1).padStart(2, '0')} — In the making
            </p>
            <h3 id="next-title" className="mt-3 font-display text-[clamp(1.8rem,3.4vw,2.8rem)] font-semibold leading-[1.05]">
              This space is reserved for <span className="font-serif-i text-aurora text-[1.08em]">what&rsquo;s next.</span>
            </h3>
            <p className="mt-3 max-w-lg text-bone/65">New work is on the way. If you have an idea worth building, it could be the next project here.</p>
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
      </article>
    </FadeIn>
  )
}

export default function Projects() {
  const { live } = useWorld()
  const wide = useWideHero()
  const spatial = live && wide

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative py-28 md:py-36">
      <div aria-hidden className="pointer-events-none absolute inset-y-0 left-0 hidden w-[62%] bg-gradient-to-r from-ink/80 via-ink/40 to-transparent lg:block" />
      <div className="shell over-world relative">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <SectionLabel index="03">Projects</SectionLabel>
            <RevealWords
              id="projects-title"
              className="font-dot text-[clamp(3rem,9vw,8.6rem)]"
              parts={[{ text: 'Selected', break: true }, { text: 'Works.', accent: true }]}
            />
          </div>
          <FadeIn delay={0.15} className="font-mono text-[11px] uppercase tracking-[0.22em] text-bone/70">
            → Real products, built end to end.
          </FadeIn>
        </div>

        {projects.map((p) => (
          <Chapter key={p.id} project={p} spatial={spatial} />
        ))}
        <div className="mt-10">
          <NextProject />
        </div>
      </div>
    </section>
  )
}
