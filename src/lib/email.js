import { brand } from '../data/site'

// What the visitor has typed in the contact form so far. Every email link
// on the page reads it, so the footer and menu links carry the message too.
let draft = { name: '', email: '', subject: '', message: '' }

export function setDraft(values) {
  draft = { ...draft, ...values }
}

// Collapses runs of blank lines and trims, so pasted text stays tidy.
const clean = (s) => s.trim().replace(/\n{3,}/g, '\n\n')

/** Subject and plain-text letter built from the form, or a short greeting when it is empty. */
export function composeEmail(v = draft) {
  const name = v.name.trim()
  const email = v.email.trim()
  const message = clean(v.message)
  const subject = v.subject.trim() ? `Project Enquiry: ${v.subject.trim()}` : 'Project Enquiry'
  const lines = ['Dear Hussnain,', '', message || '']
  if (name || email) lines.push('', 'Kind regards,', ...[name, email].filter(Boolean))
  if (message) lines.push('', '—', 'Sent via the contact form on sparkscale.online')
  return { subject, body: lines.join('\n') }
}

/** Gmail's compose window, addressed to SparkScale. It sends from the visitor's own signed-in account. */
export function gmailUrl({ subject, body } = composeEmail()) {
  const q = new URLSearchParams({ view: 'cm', fs: '1', to: brand.email, su: subject, body })
  return `https://mail.google.com/mail/?${q}`
}

export function mailtoUrl({ subject, body } = composeEmail()) {
  return `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
}

// Gmail's web compose window doesn't work well on phones; there mailto opens the Gmail (or default mail) app.
const isPhone = () =>
  typeof navigator !== 'undefined' &&
  (/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (navigator.maxTouchPoints > 1 && /Macintosh/.test(navigator.userAgent)))

/** Opens a new email to SparkScale with the current draft filled in. Returns 'gmail' or 'app'. */
export function openEmail(values) {
  const mail = composeEmail(values ? { ...draft, ...values } : draft)
  if (isPhone()) {
    window.location.href = mailtoUrl(mail)
    return 'app'
  }
  window.open(gmailUrl(mail), '_blank', 'noopener,noreferrer')
  return 'gmail'
}
