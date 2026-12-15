import { brand } from '../data/site'
import { gmailUrl, openEmail } from '../lib/email'

/**
 * A link that opens a new email to SparkScale: Gmail's compose window on computers,
 * the email app on phones. Whatever the visitor typed in the contact form is filled in.
 */
export default function EmailLink({ children, ...props }) {
  return (
    <a
      href={gmailUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Email ${brand.email}`}
      {...props}
      onClick={(e) => {
        e.preventDefault()
        openEmail()
      }}
    >
      {children}
    </a>
  )
}
