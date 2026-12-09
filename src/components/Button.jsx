import { ArrowUpRight } from 'lucide-react'
import Magnetic from './Magnetic'

const base =
  'group relative inline-flex items-center gap-3 overflow-hidden rounded-full text-sm font-medium tracking-wide transition-colors duration-500 select-none'

const variants = {
  primary: 'bg-spark text-bone px-7 py-4 hover:text-ink',
  ghost: 'border border-line text-bone px-7 py-4 hover:border-bone/40 hover:text-ink',
  small: 'bg-spark text-bone px-5 py-2.5 hover:text-ink',
}

/** Pill CTA: fill wipes up on hover, label + arrow swap, magnetic on desktop. */
export default function Button({ as = 'button', variant = 'primary', icon = true, children, className = '', magnetic = true, ...props }) {
  const Tag = as
  const content = (
    <Tag className={`${base} ${variants[variant]} ${className}`} data-cursor={variant === 'ghost' ? undefined : 'accent'} {...props}>
      <span
        aria-hidden
        className={`absolute inset-0 translate-y-[101%] rounded-full bg-bone transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0`}
      />
      <span className="relative">{children}</span>
      {icon && (
        <span className="relative inline-flex h-4 w-4 overflow-hidden" aria-hidden>
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-4 group-hover:translate-x-4" />
          <ArrowUpRight className="absolute h-4 w-4 -translate-x-4 translate-y-4 transition-transform duration-500 group-hover:translate-x-0 group-hover:translate-y-0" />
        </span>
      )}
    </Tag>
  )
  return magnetic ? <Magnetic strength={0.25}>{content}</Magnetic> : content
}
