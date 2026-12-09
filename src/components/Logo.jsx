import { motion } from 'framer-motion'

/** Official SparkScale mark (supplied PNG, transparent version). The source has
 *  generous padding, so it is framed with overflow-hidden — never stretched. */
export function LogoMark({ size = 40, className = '' }) {
  return (
    <span
      className={`relative inline-block shrink-0 overflow-hidden ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src="/brand/sparkscale-mark.png"
        alt="SparkScale logo"
        width={1024}
        height={1024}
        decoding="async"
        className="absolute left-1/2 top-1/2 h-[150%] w-[150%] max-w-none -translate-x-[54.6%] -translate-y-[47.8%]"
      />
    </span>
  )
}

/** Official full lockup (supplied PNG). */
export function LogoLockup({ className = '' }) {
  return (
    <img
      src="/brand/sparkscale-logo.png"
      alt="SparkScale — Software Development"
      width={2400}
      height={600}
      loading="lazy"
      decoding="async"
      className={className}
    />
  )
}

/**
 * Vector trace of the official mark, measured from the supplied 1024px PNG
 * (bars 43px wide on a 145px pitch, star centre one pitch right of the tallest bar;
 * colours #DFE7E0 / #E0231C). Used only where the parts must animate individually.
 */
const BARS = [
  { x: 273, y: 579, h: 188 },
  { x: 418, y: 470, h: 297 },
  { x: 563, y: 361, h: 406 },
]
const STAR = 'M730 212 L761 296 L846 327.5 L761 359 L730 443 L700 359 L614 327.5 L700 296 Z'

export function AnimatedMark({ size = 120, reduced = false, delay = 0 }) {
  return (
    <svg
      viewBox="250 190 620 600"
      width={size}
      height={size * (600 / 620)}
      role="img"
      aria-label="SparkScale logo"
      style={{ overflow: 'visible' }}
    >
      {BARS.map((b, i) => (
        <motion.rect
          key={i}
          x={b.x}
          y={b.y}
          width={43}
          height={b.h}
          rx={21.5}
          fill="#DFE7E0"
          style={{ transformBox: 'fill-box', transformOrigin: '50% 100%' }}
          initial={reduced ? { opacity: 0 } : { scaleY: 0, opacity: 0 }}
          animate={reduced ? { opacity: 1 } : { scaleY: 1, opacity: 1 }}
          transition={{ duration: 0.7, delay: delay + 0.12 + i * 0.16, ease: [0.16, 1, 0.3, 1] }}
        />
      ))}
      <motion.path
        d={STAR}
        fill="#E0231C"
        style={{ transformBox: 'fill-box', transformOrigin: '50% 50%' }}
        initial={reduced ? { opacity: 0 } : { scale: 0, rotate: -120, opacity: 0 }}
        animate={reduced ? { opacity: 1 } : { scale: 1, rotate: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: delay + 0.68, ease: [0.16, 1, 0.3, 1] }}
      />
    </svg>
  )
}
