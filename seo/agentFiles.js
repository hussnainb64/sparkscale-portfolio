// Agent-readable files generated at build time from src/data/site.js, so the
// homepage, llms.txt, the Markdown homepage and the static pages never drift
// from the content the React app shows.
import { aboutPoints, brand, navLinks, philosophy, projects, services, technologies } from '../src/data/site.js'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const socials = () => Object.values(brand.socials).filter(Boolean)

export const summary =
  'SparkScale is the software development and AI engineering brand of Hussnain Ali: modern websites, full-stack web applications, business management systems and AI-powered digital solutions.'

// Contact policy shared by every page and file. Nothing here collects data.
const contactNote =
  'The contact form on the homepage does not store or send anything by itself: it opens Gmail (or the email app on your phone) with your message filled in, so you review it and press send.'

/** JSON-LD for the homepage: Person, Organization, WebSite and the services offered. */
export function jsonLd(url) {
  const org = `${url}/#organization`
  const person = `${url}/#person`
  const sameAs = socials()
  const graph = [
    {
      '@type': 'Organization',
      '@id': org,
      name: brand.name,
      url: `${url}/`,
      logo: `${url}/brand/sparkscale-logo.png`,
      image: `${url}/og-card-2.jpg`,
      slogan: brand.tagline,
      description: summary,
      email: `mailto:${brand.email}`,
      founder: { '@id': person },
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: brand.email, url: `${url}/contact/` },
      ...(sameAs.length && { sameAs }),
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: `${brand.name} services`,
        itemListElement: services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, description: s.items.join(', '), provider: { '@id': org } },
        })),
      },
    },
    {
      '@type': 'Person',
      '@id': person,
      name: brand.founder,
      jobTitle: 'Software Developer & AI Engineer',
      knowsAbout: ['Software Engineering', 'Full-Stack Development', 'AI Engineering'],
      email: `mailto:${brand.email}`,
      worksFor: { '@id': org },
      ...(sameAs.length && { sameAs }),
    },
    {
      '@type': 'WebSite',
      '@id': `${url}/#website`,
      name: brand.name,
      url: `${url}/`,
      description: summary,
      publisher: { '@id': org },
      inLanguage: 'en',
    },
  ]
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)
}

/**
 * Plain HTML for the homepage's #root. Crawlers and agents read it without
 * running JavaScript; React replaces it as soon as the app mounts.
 */
export function homeFallback() {
  return `<main class="static-home">
        <h1>${esc(brand.name)}: Turning Ideas Into Digital Reality</h1>
        <p>${esc(summary)}</p>
        <h2>Services</h2>
        <ul>
          ${services.map((s) => `<li>${esc(s.title)}: ${esc(s.items.join(', '))}</li>`).join('\n          ')}
        </ul>
        <h2>Projects</h2>
        <ul>
          ${projects.map((p) => `<li>${esc(p.title)} (${esc(p.category)}): ${esc(p.description)}</li>`).join('\n          ')}
        </ul>
        <nav aria-label="Site">
          <a href="/about/">About</a> · <a href="/contact/">Contact</a> · <a href="/privacy/">Privacy</a> ·
          <a href="mailto:${esc(brand.email)}">${esc(brand.email)}</a>
        </nav>
      </main>`
}

const pages = [
  { path: '/', title: 'Home', text: 'what SparkScale does, its services, projects, skills and contact form' },
  { path: '/about/', title: 'About', text: `who ${brand.founder} is and how SparkScale works` },
  { path: '/contact/', title: 'Contact', text: 'how to get in touch about a project' },
  { path: '/privacy/', title: 'Privacy', text: 'what the site does, and does not do, with your data' },
]
export const sitemapPaths = pages.map((p) => p.path)

/** llms.txt: a short Markdown map of the site for language models. */
export function llmsTxt(url) {
  return `# ${brand.name}

> ${summary}

${brand.name} is run by ${brand.founder}. Contact: ${brand.email}. ${contactNote}

## Pages

${pages.map((p) => `- [${p.title}](${url}${p.path}): ${p.text}`).join('\n')}
- [Homepage as Markdown](${url}/index.md): the full homepage content in plain Markdown

## Services

${services.map((s) => `- ${s.title}: ${s.items.join(', ')}`).join('\n')}

## Projects

${projects.map((p) => `- ${p.liveUrl ? `[${p.title}](${p.liveUrl})` : p.title} (${p.category}): ${p.description}`).join('\n')}
`
}

/** The homepage as Markdown, served for Accept: text/markdown. */
export function homeMarkdown(url) {
  return `# ${brand.name}: Turning Ideas Into Digital Reality

${brand.tagline}

${summary}

Website: ${url}/ · Email: [${brand.email}](mailto:${brand.email})

## About

${aboutPoints.map((a) => `- **${a.title}**: ${a.text}`).join('\n')}

## Services

${services.map((s) => `### ${s.title}\n\n${s.items.map((i) => `- ${i}`).join('\n')}`).join('\n\n')}

## Projects

${projects
  .map(
    (p) => `### ${p.title}

${p.category}. ${p.description}

- Built with: ${p.tech.join(', ')}
- Features: ${p.features.join('; ')}${p.liveUrl ? `\n- Live: ${p.liveUrl}` : ''}`,
  )
  .join('\n\n')}

## Skills

${technologies.map((t) => t.name).join(', ')}

## Approach

${philosophy.map((p) => `${p.number}. **${p.title}**: ${p.text}`).join('\n')}

## Contact

Email [${brand.email}](mailto:${brand.email}). ${contactNote}

More: [About](${url}/about/) · [Contact](${url}/contact/) · [Privacy](${url}/privacy/)
`
}

// ---------- Static pages (/about/, /contact/, /privacy/) ----------

function page(url, { path, title, description, body }) {
  const nav = navLinks.filter((l) => l.id !== 'home')
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${esc(title)} | ${esc(brand.name)}</title>
    <meta name="description" content="${esc(description)}" />
    <meta name="theme-color" content="#060504" />
    <meta name="color-scheme" content="dark" />
    <link rel="canonical" href="${url}${path}" />
    <link rel="icon" href="/favicon.ico" sizes="48x48" />
    <link rel="icon" type="image/png" sizes="192x192" href="/favicon-192.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Inter:wght@300..700&family=Space+Grotesk:wght@400..700&display=swap" />
    <style>
      :root { color-scheme: dark; }
      * { box-sizing: border-box; }
      body { margin: 0; background: #060504; color: #f6f3ec; font: 17px/1.7 Inter, system-ui, sans-serif; }
      a { color: #f6f3ec; text-decoration-color: rgb(212 168 87 / 0.6); text-underline-offset: 4px; }
      a:hover { color: #ef2929; }
      .wrap { max-width: 760px; margin: 0 auto; padding: 32px 24px 80px; }
      header { display: flex; flex-wrap: wrap; gap: 12px 24px; align-items: center; justify-content: space-between; padding-bottom: 24px; border-bottom: 1px solid rgb(255 255 255 / 0.1); }
      .brand { display: inline-flex; gap: 12px; align-items: center; font: 600 18px/1 'Space Grotesk', sans-serif; letter-spacing: 0.22em; text-transform: uppercase; text-decoration: none; }
      header nav { display: flex; flex-wrap: wrap; gap: 6px 18px; font-size: 14px; }
      header nav a { text-decoration: none; color: rgb(246 243 236 / 0.75); }
      h1 { font: 600 clamp(2.4rem, 6vw, 3.6rem)/1.05 'Space Grotesk', sans-serif; letter-spacing: -0.03em; margin: 56px 0 24px; }
      h2 { font: 600 1.35rem/1.3 'Space Grotesk', sans-serif; margin: 40px 0 8px; color: #d4a857; }
      p, li { color: rgb(246 243 236 / 0.8); }
      footer { margin-top: 64px; padding-top: 24px; border-top: 1px solid rgb(255 255 255 / 0.1); font-size: 13px; color: rgb(246 243 236 / 0.55); }
      footer a { color: inherit; }
    </style>
  </head>
  <body>
    <div class="wrap">
      <header>
        <a class="brand" href="/"><img src="/favicon-96.png" width="32" height="32" alt="" />${esc(brand.name)}</a>
        <nav aria-label="Site">
          ${nav.map((l) => `<a href="/#${l.id}">${esc(l.label)}</a>`).join('\n          ')}
        </nav>
      </header>
      <main>
        <h1>${esc(title)}</h1>
        ${body.trim()}
      </main>
      <footer>
        © ${new Date().getFullYear()} ${esc(brand.name)} · ${esc(brand.founder)} ·
        <a href="/about/">About</a> · <a href="/contact/">Contact</a> · <a href="/privacy/">Privacy</a>
      </footer>
    </div>
  </body>
</html>
`
}

const mail = `<a href="mailto:${esc(brand.email)}">${esc(brand.email)}</a>`

export function staticPages(url) {
  const sameAs = socials()
  return {
    'about/index.html': page(url, {
      path: '/about/',
      title: `About ${brand.name}`,
      description: `${brand.name} is the software development and AI engineering brand of ${brand.founder}.`,
      body: `
        <p>${esc(summary)}</p>
        <p>${esc(brand.name)} is run by ${esc(brand.founder)}, a software developer and AI engineer. ${esc(brand.tagline)}</p>
        <h2>What I bring</h2>
        <ul>
          ${aboutPoints.map((a) => `<li><strong>${esc(a.title)}</strong>: ${esc(a.text)}</li>`).join('\n          ')}
        </ul>
        <h2>How I work</h2>
        <ul>
          ${philosophy.map((p) => `<li><strong>${esc(p.title)}</strong>: ${esc(p.text)}</li>`).join('\n          ')}
        </ul>
        <h2>Services</h2>
        <ul>
          ${services.map((s) => `<li>${esc(s.title)}</li>`).join('\n          ')}
        </ul>
        <p>See the work on the <a href="/#projects">projects section</a>, or <a href="/contact/">get in touch</a>.</p>`,
    }),
    'contact/index.html': page(url, {
      path: '/contact/',
      title: `Contact ${brand.name}`,
      description: `Email ${brand.founder} at ${brand.email} about a website, web application, business system or AI project.`,
      body: `
        <p>Have an idea? Every great digital product starts with a conversation. Tell me what you&rsquo;re planning, and let&rsquo;s turn it into something real.</p>
        <h2>Email</h2>
        <p>${mail}</p>
        <p>Or use the <a href="/#contact">contact form on the homepage</a>. ${esc(contactNote)}</p>
        ${sameAs.length ? `<h2>Elsewhere</h2>\n        <ul>\n          ${sameAs.map((u) => `<li><a href="${esc(u)}" rel="me noopener">${esc(u.replace(/^https?:\/\//, ''))}</a></li>`).join('\n          ')}\n        </ul>` : ''}`,
    }),
    'privacy/index.html': page(url, {
      path: '/privacy/',
      title: 'Privacy',
      description: `How ${url.replace(/^https?:\/\//, '')} handles your data: no cookies, no analytics, no data stored.`,
      body: `
        <p>This page explains what ${esc(url.replace(/^https?:\/\//, ''))} does with information about you. In short: as little as possible.</p>
        <h2>No cookies, no tracking</h2>
        <p>The site sets no cookies and runs no analytics, advertising or tracking scripts.</p>
        <h2>The contact form</h2>
        <p>${esc(contactNote)} Nothing you type is sent to or kept on this website&rsquo;s server. If you send the email, it is handled by your email provider and reaches ${mail}, where it is used only to reply to you.</p>
        <h2>Third parties</h2>
        <p>Fonts are loaded from Google Fonts, so your browser connects to Google&rsquo;s servers, which see your IP address. The site is hosted by Hostinger, whose servers keep standard access logs (such as IP address, page and time) for security and operation.</p>
        <h2>Questions</h2>
        <p>Email ${mail} with any question about your data.</p>`,
    }),
  }
}
