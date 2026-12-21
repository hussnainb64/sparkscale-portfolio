import { motion } from 'framer-motion'

const ease = [0.16, 1, 0.3, 1]

/**
 * Word-by-word masked reveal. `parts` lets a phrase be styled differently:
 * [{ text: 'Turning Ideas Into' }, { text: 'Digital Reality.', className: 'font-serif-i', accent: true }]
 * `accent` paints each word with the aurora gradient (set per word: background-clip on a
 * parent doesn't survive the transformed children).
 */
export function RevealWords({ parts, as: Tag = 'h2', id, className = '', delay = 0, play, stagger = 0.06 }) {
  const list = typeof parts === 'string' ? [{ text: parts }] : parts
  let index = 0
  const animateProps =
    play === undefined
      ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, margin: '-10% 0px' } }
      : { initial: 'hidden', animate: play ? 'show' : 'hidden' }

  const label = list.map((p) => p.text).join(' ')
  return (
    <Tag id={id} className={className}>
      <span className="sr-only">{label}</span>
      <motion.span className="block" aria-hidden {...animateProps}>
        {list.map((part, pi) => (
          <span key={pi} className={part.className}>
            {part.text.split(' ').map((word) => {
              const i = index++
              return (
                <span key={i} className="inline-block overflow-hidden pb-[0.12em] -mb-[0.12em] align-top">
                  <motion.span
                    className={`inline-block will-change-transform ${part.accent ? 'text-aurora' : ''}`}
                    variants={{
                      hidden: { y: '110%' },
                      show: { y: '0%', transition: { duration: 1, ease, delay: delay + i * stagger } },
                    }}
                  >
                    {word}
                  </motion.span>
                  {' '}
                </span>
              )
            })}
            {part.break && <br />}
          </span>
        ))}
      </motion.span>
    </Tag>
  )
}

/** Simple fade-up on scroll. */
export function FadeIn({ children, delay = 0, y = 28, className = '', as = 'div', ...rest }) {
  const Comp = motion[as] ?? motion.div
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-8% 0px' }}
      transition={{ duration: 0.9, ease, delay }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

export function SectionLabel({ index, children }) {
  return (
    <FadeIn y={12} className="mb-6 flex">
      <span className="glass inline-flex items-center gap-3 rounded-full py-1.5 pl-1.5 pr-4 font-mono text-[10px] uppercase tracking-[0.25em] text-mute sm:text-[11px]">
        <span className="rounded-full bg-white/[0.06] px-2.5 py-1 text-glow">{index}</span>
        <span className="text-bone/80">{children}</span>
      </span>
    </FadeIn>
  )
}
