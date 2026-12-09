import { ArrowUp } from 'lucide-react'
import { brand, navLinks } from '../data/site'
import { scrollToId } from '../lib/scroll'
import { LogoMark } from './Logo'
import Magnetic from './Magnetic'

export default function Footer() {
  const year = new Date().getFullYear()
  const go = (id) => (e) => {
    e.preventDefault()
    scrollToId(id)
  }
  const socials = Object.entries(brand.socials).filter(([, url]) => url)

  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <div className="shell pb-10 pt-20">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#home" onClick={go('home')} className="inline-flex items-center gap-3" aria-label="SparkScale — back to top">
              <LogoMark size={52} />
              <span className="font-display text-xl font-semibold uppercase tracking-[0.22em]">{brand.name}</span>
            </a>
            <p className="mt-6 max-w-xs font-serif-i text-2xl leading-snug text-bone/90">{brand.tagline}</p>
          </div>

          <nav aria-label="Footer">
            <h2 className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">Navigate</h2>
            <ul className="mt-5 grid grid-cols-2 gap-y-2.5">
              {navLinks.map(({ id, label }) => (
                <li key={id}>
                  <a href={`#${id}`} onClick={go(id)} className="text-sm text-bone/80 transition-colors hover:text-spark">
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
                <a href={brand.whatsappUrl} target="_blank" rel="noopener noreferrer" className="text-bone/80 transition-colors hover:text-spark">
                  WhatsApp — {brand.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${brand.email}`} className="text-bone/80 transition-colors hover:text-spark">
                  {brand.email}
                </a>
              </li>
              {socials.map(([name, url]) => (
                <li key={name}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className="capitalize text-bone/80 transition-colors hover:text-spark">
                    {name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div aria-hidden className="pointer-events-none mt-20 select-none overflow-hidden">
          <div className="whitespace-nowrap text-center font-display text-[min(12.4vw,172px)] font-bold uppercase leading-[0.78] tracking-[-0.04em] text-white/[0.04]">
            SparkScale
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-mute sm:flex-row sm:items-center">
          <p>
            © {year} {brand.name} · {brand.founder}. All rights reserved.
          </p>
          <Magnetic strength={0.3}>
            <a
              href="#home"
              onClick={go('home')}
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 transition-colors hover:border-bone/40 hover:text-bone"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" aria-hidden />
            </a>
          </Magnetic>
        </div>
      </div>
    </footer>
  )
}
