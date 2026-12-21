/*
 * Ambient light for the whole page. Pure CSS: a few large radial gradients drifting on
 * the compositor (transform only — no filters, no canvas), so it costs almost nothing.
 * Reduced motion freezes them via the global rule in index.css.
 */

const tones = {
  gold: '212 168 87',
  champagne: '241 220 168',
  pearl: '246 234 208',
  ember: '255 74 61',
}

const glowBg = (tone, alpha) => `radial-gradient(closest-side, rgb(${tones[tone]} / ${alpha}), transparent)`

const blobs = [
  { tone: 'gold', a: 0.22, style: { left: '-18vw', top: '-22vh', width: '70vw', height: '70vw' }, dur: '34s', dx: '8vw', dy: '6vh' },
  { tone: 'champagne', a: 0.16, style: { right: '-22vw', top: '18vh', width: '62vw', height: '62vw' }, dur: '40s', dx: '-7vw', dy: '8vh' },
  { tone: 'pearl', a: 0.09, style: { left: '20vw', bottom: '-36vh', width: '58vw', height: '58vw' }, dur: '46s', dx: '6vw', dy: '-6vh' },
  { tone: 'ember', a: 0.1, style: { right: '6vw', bottom: '-20vh', width: '40vw', height: '40vw' }, dur: '38s', dx: '-5vw', dy: '-5vh' },
]

export default function AuroraBackdrop() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {blobs.map((b, i) => (
        <div
          key={b.tone}
          className={`aurora-blob ${i > 1 ? 'hidden md:block' : ''}`}
          style={{ ...b.style, background: glowBg(b.tone, b.a), '--dur': b.dur, '--dx': b.dx, '--dy': b.dy }}
        />
      ))}
      {/* Fine dot lattice, faded toward the edges */}
      <div className="absolute inset-0 opacity-60 [background-image:radial-gradient(rgb(255_255_255/0.07)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:radial-gradient(ellipse_at_50%_30%,#000_10%,transparent_70%)]" />
    </div>
  )
}

/** A local pool of coloured light, placed per section to add depth as you scroll. */
export function Glow({ tone = 'violet', alpha = 0.18, className = '' }) {
  return <div aria-hidden className={`pointer-events-none absolute rounded-full ${className}`} style={{ background: glowBg(tone, alpha) }} />
}
