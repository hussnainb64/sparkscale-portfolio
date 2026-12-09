import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Mail, MessageCircle } from 'lucide-react'
import { FadeIn, RevealWords, SectionLabel } from '../components/Reveal'
import Button from '../components/Button'
import Magnetic from '../components/Magnetic'
import { brand } from '../data/site'

const empty = { name: '', email: '', subject: '', message: '' }
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)

function validate(v) {
  const e = {}
  if (!v.name.trim()) e.name = 'Please enter your name.'
  if (!v.email.trim()) e.email = 'Please enter your email.'
  else if (!emailOk(v.email.trim())) e.email = 'That email doesn’t look right.'
  if (!v.subject.trim()) e.subject = 'Please add a subject.'
  if (v.message.trim().length < 10) e.message = 'Tell me a little more (at least 10 characters).'
  return e
}

// Collapses runs of blank lines and trims, so pasted text stays tidy.
const clean = (s) => s.trim().replace(/\n{3,}/g, '\n\n')

/** WhatsApp: structured enquiry using WhatsApp formatting (*bold*, _italic_). */
function composeWhatsApp(v) {
  return [
    `*New Project Enquiry — SparkScale*`,
    ``,
    `*Name:* ${v.name.trim()}`,
    `*Email:* ${v.email.trim()}`,
    `*Subject:* ${v.subject.trim()}`,
    ``,
    `*Message:*`,
    clean(v.message),
    ``,
    `_Sent via the contact form on sparkscale.online_`,
  ].join('\n')
}

/** Email: plain-text letter (email clients don't render WhatsApp markup). */
function composeEmail(v) {
  return [
    `Dear Hussnain,`,
    ``,
    clean(v.message),
    ``,
    `Kind regards,`,
    v.name.trim(),
    v.email.trim(),
    ``,
    `—`,
    `Sent via the contact form on sparkscale.online`,
  ].join('\n')
}

function Field({ id, label, error, textarea, ...props }) {
  const Comp = textarea ? 'textarea' : 'input'
  return (
    <div className="relative">
      <label htmlFor={id} className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">
        {label}
      </label>
      <Comp
        id={id}
        name={id}
        className={`field ${textarea ? 'min-h-[130px] resize-y' : ''}`}
        aria-invalid={error ? 'true' : 'false'}
        aria-describedby={error ? `${id}-error` : undefined}
        {...props}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            id={`${id}-error`}
            role="alert"
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 text-xs text-spark"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(null) // 'whatsapp' | 'email'

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = (channel) => {
    const e = validate(values)
    setErrors(e)
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0])?.focus()
      return
    }
    if (channel === 'whatsapp') {
      window.open(`${brand.whatsappUrl}?text=${encodeURIComponent(composeWhatsApp(values))}`, '_blank', 'noopener,noreferrer')
    } else {
      const subject = `Project Enquiry: ${values.subject.trim()}`
      window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composeEmail(values))}`
    }
    setSent(channel)
  }

  const details = [
    { k: 'Developer', v: brand.founder },
    { k: 'Brand', v: brand.name },
    { k: 'WhatsApp', v: brand.phoneDisplay, href: brand.whatsappUrl, external: true },
    { k: 'Email', v: brand.email, href: `mailto:${brand.email}` },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-line bg-ink-2 py-28 md:py-40">
      <div className="shell grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <div>
          <SectionLabel index="06">Contact</SectionLabel>
          <RevealWords
            id="contact-title"
            className="font-display text-[clamp(2.5rem,6.2vw,5.4rem)] font-semibold leading-[0.95]"
            parts={[
              { text: 'Have an Idea?', break: true },
              { text: 'Let’s Build It.', className: 'font-serif-i text-spark text-[1.08em]' },
            ]}
          />
          <FadeIn delay={0.1}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-mute">
              Every great digital product starts with a conversation. Tell me what you&rsquo;re planning, and let&rsquo;s turn it into
              something real.
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <dl className="mt-12 border-t border-line">
              {details.map((d) => (
                <div key={d.k} className="flex items-center justify-between gap-6 border-b border-line py-4">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">{d.k}</dt>
                  <dd className="text-right text-bone">
                    {d.href ? (
                      <a
                        href={d.href}
                        {...(d.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                        className="break-all underline decoration-white/20 underline-offset-4 transition-colors hover:text-spark hover:decoration-spark"
                      >
                        {d.v}
                      </a>
                    ) : (
                      d.v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </FadeIn>

          <FadeIn delay={0.2} className="mt-10">
            <Magnetic strength={0.2}>
              <a
                href={brand.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="accent"
                className="group inline-flex items-center gap-4 rounded-full border border-line py-2 pl-2 pr-6 transition-colors duration-500 hover:border-spark"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-spark text-bone transition-transform duration-500 group-hover:rotate-[-12deg]">
                  <MessageCircle className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-medium">Chat on WhatsApp</span>
                  <span className="block text-xs text-mute">{brand.phoneDisplay}</span>
                </span>
              </a>
            </Magnetic>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault()
              submit('whatsapp')
            }}
            className="rounded-[26px] border border-line bg-ink p-6 sm:p-10"
            aria-describedby="form-note"
          >
            <div className="grid gap-7 sm:grid-cols-2">
              <Field id="name" label="Name" autoComplete="name" placeholder="Your name" value={values.name} onChange={set('name')} error={errors.name} />
              <Field
                id="email"
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={set('email')}
                error={errors.email}
              />
            </div>
            <div className="mt-7">
              <Field id="subject" label="Subject" placeholder="What’s it about?" value={values.subject} onChange={set('subject')} error={errors.subject} />
            </div>
            <div className="mt-7">
              <Field
                id="message"
                label="Message"
                textarea
                placeholder="Tell me about your project, goals and timeline."
                value={values.message}
                onChange={set('message')}
                error={errors.message}
              />
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button type="submit">Send via WhatsApp</Button>
              <button
                type="button"
                onClick={() => submit('email')}
                className="inline-flex items-center gap-2 rounded-full px-4 py-3 text-sm text-mute transition-colors hover:text-bone"
              >
                <Mail className="h-4 w-4" aria-hidden /> or send by email
              </button>
            </div>

            <p id="form-note" className="mt-6 text-xs leading-relaxed text-mute/80">
              This form doesn&rsquo;t store or send anything by itself — it opens WhatsApp (or your email app) with your message
              pre-filled, so you can review it and press send.
            </p>

            <AnimatePresence>
              {sent && (
                <motion.p
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 flex items-start gap-2 rounded-xl border border-line bg-ink-2 p-4 text-sm text-bone"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-spark" aria-hidden />
                  {sent === 'whatsapp'
                    ? 'WhatsApp opened with your message. Press send there to deliver it.'
                    : 'Your email app opened with the message drafted. Press send there to deliver it.'}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </FadeIn>
      </div>
    </section>
  )
}
