import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Mail } from 'lucide-react'
import { FadeIn, RevealWords, SectionLabel } from '../components/Reveal'
import Button from '../components/Button'
import Magnetic from '../components/Magnetic'
import EmailLink from '../components/EmailLink'
import { brand } from '../data/site'
import { openEmail, setDraft } from '../lib/email'
import { Glow } from '../components/Aurora'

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
            className="mt-2 text-xs text-[#ff7a7a]"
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
  const [sent, setSent] = useState(null) // 'gmail' | 'app'

  const set = (k) => (e) => {
    setValues((v) => ({ ...v, [k]: e.target.value }))
    // Every email link on the page fills in what has been typed so far.
    setDraft({ [k]: e.target.value })
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }))
  }

  const submit = () => {
    const e = validate(values)
    setErrors(e)
    if (Object.keys(e).length) {
      document.getElementById(Object.keys(e)[0])?.focus()
      return
    }
    setSent(openEmail(values))
  }

  const details = [
    { k: 'Developer', v: brand.founder },
    { k: 'Brand', v: brand.name },
    { k: 'Email', v: brand.email, email: true },
  ]

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden py-28 md:py-40">
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent" />
      <Glow tone="violet" alpha={0.22} className="-z-10 right-[-10vw] top-[10%] h-[70vw] w-[70vw] max-w-[1100px] max-h-[1100px]" />
      <Glow tone="azure" alpha={0.12} className="-z-10 -left-[15vw] bottom-[-10%] h-[50vw] w-[50vw]" />
      <div className="shell grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
        <div>
          <SectionLabel index="06">Contact</SectionLabel>
          <RevealWords
            id="contact-title"
            className="font-display text-[clamp(2.5rem,6.2vw,5.4rem)] font-semibold leading-[0.95]"
            parts={[
              { text: 'Have an Idea?', break: true },
              { text: 'Let’s Build It.', className: 'font-serif-i text-[1.08em]', accent: true },
            ]}
          />
          <FadeIn delay={0.1}>
            <p className="mt-8 max-w-md text-lg leading-relaxed text-mute">
              Every great digital product starts with a conversation. Tell me what you&rsquo;re planning, and let&rsquo;s turn it into
              something real.
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <dl className="glass mt-12 overflow-hidden rounded-2xl px-5">
              {details.map((d) => (
                <div key={d.k} className="flex items-center justify-between gap-6 border-b border-white/[0.06] py-4 last:border-b-0">
                  <dt className="font-mono text-[10px] uppercase tracking-[0.22em] text-mute">{d.k}</dt>
                  <dd className="text-right text-bone">
                    {d.email ? (
                      <EmailLink className="break-all underline decoration-white/20 underline-offset-4 transition-colors hover:text-glow hover:decoration-violet">
                        {d.v}
                      </EmailLink>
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
              <EmailLink
                data-cursor="accent"
                className="edge glass group inline-flex items-center gap-4 rounded-full py-2 pl-2 pr-6"
              >
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-aurora text-ink shadow-[0_8px_30px_-8px_rgb(155_133_255/0.8)] transition-transform duration-500 group-hover:rotate-[-12deg]">
                  <Mail className="h-5 w-5" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-medium">Email me</span>
                  <span className="block text-xs text-mute">{brand.email}</span>
                </span>
              </EmailLink>
            </Magnetic>
          </FadeIn>
        </div>

        <FadeIn delay={0.1}>
          <form
            noValidate
            onSubmit={(e) => {
              e.preventDefault()
              submit()
            }}
            className="edge edge-soft glass glass-blur relative rounded-[28px] p-6 sm:p-10"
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
              <Button type="submit">Send with Gmail</Button>
            </div>

            <p id="form-note" className="mt-6 text-xs leading-relaxed text-mute/80">
              This form doesn&rsquo;t store or send anything by itself — it opens Gmail (or the email app on your phone) with your message
              pre-filled, so you can review it and press send.
            </p>

            <AnimatePresence>
              {sent && (
                <motion.p
                  role="status"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="mt-5 flex items-start gap-2 rounded-xl border border-mint/25 bg-mint/[0.06] p-4 text-sm text-bone"
                >
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-mint" aria-hidden />
                  {sent === 'gmail'
                    ? 'Gmail opened in a new tab with your message filled in. Press Send there to deliver it.'
                    : 'Your email app opened with your message filled in. Press Send there to deliver it.'}
                </motion.p>
              )}
            </AnimatePresence>
          </form>
        </FadeIn>
      </div>
    </section>
  )
}
