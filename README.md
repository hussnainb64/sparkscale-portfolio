# SparkScale — Hussnain Ali

Portfolio site for SparkScale. Built with React, Vite, Tailwind CSS v4, Three.js, React Three Fiber, Drei, GSAP (ScrollTrigger), Framer Motion and Lenis.

## Run it

```bash
npm install
npm run dev       # local development
npm run build     # production build → dist/
npm run preview   # serve the production build
```

## Editing content

All text, links and project data are in [`src/data/site.js`](src/data/site.js).

- **Project links:** fill in `liveUrl` / `sourceUrl` for a project. The Live Demo and Source Code buttons only appear once a URL is set.
- **Social links:** fill in `brand.socials.linkedin` / `brand.socials.github`. Empty values stay hidden.
- **New project:** add an entry to `projects`. To give it its own illustrated preview, add a component in `src/sections/ProjectPreviews.jsx` and register it in `previews` in `Projects.jsx`.

## Domain and SEO

The domain isn't decided yet, so the build doesn't make one up. Once it is, build with:

```bash
SITE_URL=https://your-domain.com npm run build
```

That build adds canonical/`og:url` tags, absolute Open Graph image URLs, `sitemap.xml`, and a `Sitemap:` line in `robots.txt`. Without `SITE_URL`, those tags are left out and `robots.txt` simply allows all crawlers.

## Deployment (GitHub → Hostinger)

1. Every push to `main` runs `.github/workflows/deploy.yml`. It builds the site and publishes `dist/` to the `deploy` branch.
2. In Hostinger (hPanel → Advanced → Git), the repository is connected with branch **`deploy`** and an empty install directory, so it lands in `public_html`.
3. The Git page shows an auto-deployment webhook URL. Adding it to the GitHub repo (Settings → Webhooks) makes Hostinger pull each new build automatically.
4. Set the repo variable `SITE_URL` (Settings → Secrets and variables → Actions → Variables) to the domain, e.g. `https://yourdomain.com`.

`public/.htaccess` forces HTTPS, compresses files and sets caching on Hostinger.

## Contact form

There is no backend or email service yet, so the form never claims to send anything by itself. It checks the input, then opens a new email to the SparkScale Gmail with the message already filled in: Gmail's compose window in a new tab on computers (sent from the visitor's own Gmail account), or the email app on phones. Every email link on the page (contact section, footer, mobile menu) does the same and carries over whatever the visitor has typed in the form. The logic is in `src/lib/email.js` and `src/components/EmailLink.jsx`. Email is the only contact channel on the site. To switch to a real backend later, replace `submit()` in `src/sections/Contact.jsx`.

## Brand assets

`public/brand/` holds the official SparkScale logo files, copied unchanged. `og-card-2.jpg` is the 1200×630 link-preview card for WhatsApp, LinkedIn and Facebook. Everything on it sits in the centre square, because WhatsApp shows a square thumbnail cropped from the middle. It is built around an exact vector trace of the mark; its source is `og-card.html` in the SparkScale Promo folder. The favicons (`favicon.ico`, `favicon-96.png`, `favicon-192.png`, `apple-touch-icon.png`, `icon-512.png`) are the official dark mark, re-framed so it fits inside a circle. The icons Google Search uses (`favicon.ico` at 48px, plus 96px and 192px) are multiples of 48px, which Google requires. The preloader animates an exact vector trace of the mark (`AnimatedMark` in `src/components/Logo.jsx`), measured from the original PNG, so the three bars and the star can move separately.

## Design system

- **Colours** are tokens in `src/index.css` (`@theme`). The logo keeps its own silver and red; red (`spark`) is reserved for the mark and for form errors. The ambient "aurora" colours (`rose`, `violet`, `azure`, `mint`) light everything else, and `glow` is the single accent for small marks such as section numbers.
- **Utilities:** `.glass` (translucent surface), `.glass-blur` (adds backdrop blur, used only where content scrolls behind), `.edge` (animated gradient border that lights on hover/focus; `.edge-on` keeps it lit, `.edge-soft` keeps it faint), `.text-aurora` / `.bg-aurora` (the brand gradient).
- **Headline accents:** give a `RevealWords` part `accent: true` to paint its words with the gradient.
- **Light:** `src/components/Aurora.jsx` has the fixed page backdrop and `Glow`, a soft pool of colour that each section places for depth. The 3D scenes take the same palette from `AURORA` in `src/three/shared.jsx`.
- **Hero cards** (`src/sections/HeroCards.jsx`) take their text from `site.js`, so they update with the content. They only show on large landscape windows.

## Performance and accessibility notes

- The page backdrop and glows are plain CSS gradients that move with transforms only (no canvas, no blur filters). The gradient borders animate only while hovered or focused.

- The 3D scenes are code-split and lazy-loaded. The About scene only mounts when you scroll near it, and both scenes stop rendering when off-screen.
- The hero drops to lower resolution and turns off its contact shadow if the device can't hold its frame rate. Phones get fewer particles and no shadows.
- If WebGL isn't available, the static logo is shown instead.
- With `prefers-reduced-motion`, smooth scrolling, the custom cursor, parallax and scroll-scrubbed effects are all off, and the preloader is shortened.
