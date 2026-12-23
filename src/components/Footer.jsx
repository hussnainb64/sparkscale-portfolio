import { ArrowUp } from 'lucide-react'
import { brand, navLinks } from '../data/site'
import { scrollToId } from '../lib/scroll'
import { LogoMark } from './Logo'
import EmailLink from './EmailLink'
import Magnetic from './Magnetic'
import { Glow } from './Aurora'

export default function Footer() {
  const year = new Date().getFullYear()
  const go = (id) => (e) => {
    e.preventDefault()
    scrollToId(id)
  }
  const socials = Object.entries(brand.socials).filter(([, url]) => url)

  return (
    <footer className="relative z-10 overflow-hidden border-t border-white/10 bg-ink/70 backdrop-blur-md">
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/60 to-transparent" />
      <Glow tone="gold" alpha={0.2} className="-bottom-1/2 left-1/2 h-[80vh] w-[120vw] -translate-x-1/2" />
      <div className="shell relative pb-10 pt-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#home" onClick={go('home')} className="inline-flex items-center gap-3" aria-label="SparkScale — back to top">
              <LogoMark size={52} />
              <span className="font-display text-xl font-semibold uppercase tracking-[0.22em]">{brand.name}</span>
            </a>
            <p className="mt-6 max-w-xs font-display text-2xl font-medium leading-snug tracking-[-0.02em] text-bone/90">{brand.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Navigate</h2>
            <ul className="mt-5 grid grid-cols-2 gap-y-2.5">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={go(id)} className="text-sm text-bone/80 transition-colors hover:text-glow">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Get in touch</h2>
            <ul className="mt-5 space-y-2.5 text-sm">
              <li>
                <EmailLink className="text-bone/80 transition-colors hover:text-glow">{brand.email}</EmailLink>
              </li>
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="capitalize text-bone/80 transition-colors hover:text-glow">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div aria-hidden className="pointer-events-none mt-20 select-none overflow-hidden">
          <div className="whitespace-nowrap text-center font-display text-[min(16.5vw,236px)] font-bold leading-[0.85] tracking-[-0.06em] text-gradient opacity-70">
            SparkScale
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-mute sm:flex-row sm:items-center">
          <p>
            © {year} {brand.name} · {brand.founder}. All rights reserved.
            {[
              ['/about/', 'About'],
              ['/contact/', 'Contact'],
              ['/privacy/', 'Privacy'],
            ].map(([href, label]) => (
              <span key={href}>
                {' · '}
                <a href={href} className="transition-colors hover:text-bone">
                  {label}
                </a>
              </span>
            ))}
          </p>
          <Magnetic strength={0.3}>
            <a
              href="#home"
              onClick={go('home')}
              className="edge glass inline-flex items-center gap-2 rounded-full px-4 py-2 transition-colors hover:text-bone"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden />
            </a>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}
