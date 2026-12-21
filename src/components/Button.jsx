import { ArrowUpRight } from 'lucide-react'
import Magnetic from './Magnetic'

const base =
  'group relative inline-flex items-center gap-3 rounded-full text-sm font-medium tracking-wide transition-[color,box-shadow] duration-500 select-none'

const variants = {
  primary:
    'bg-bone text-ink px-7 py-4 shadow-[0_10px_40px_-12px_rgb(155_133_255/0.55)] hover:shadow-[0_14px_50px_-10px_rgb(155_133_255/0.8)]',
  ghost: 'edge glass glass-blur text-bone px-7 py-4',
  small:
    'bg-bone text-ink px-5 py-2.5 shadow-[0_8px_30px_-12px_rgb(155_133_255/0.6)] hover:shadow-[0_10px_36px_-10px_rgb(155_133_255/0.85)]',
}

const fills = {
  primary: 'bg-aurora',
  small: 'bg-aurora',
  ghost: 'bg-white/[0.07]',
}

/** Pill CTA: a fill wipes up on hover (aurora on solid pills), label + arrow swap, magnetic on desktop. */
export default function Button({ as = 'button', variant = 'primary', icon = true, children, className = '', magnetic = true, ...props }) {
  const Tag = as
  const content = (
    <Tag className={`${base} ${variants[variant]} ${className}`} data-cursor={variant === 'ghost' ? undefined : 'accent'} {...props}>
      <span aria-hidden className="absolute inset-0 overflow-hidden rounded-full">
        <span
          className={`absolute inset-0 translate-y-[101%] rounded-full ${fills[variant]} transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0`}
        />
      </span>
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
