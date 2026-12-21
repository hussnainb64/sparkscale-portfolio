# SparkScale — Hussnain Ali

Portfolio site for SparkScale: a scroll-driven journey through a single 3D world. Built with React, Vite, Tailwind CSS v4, Three.js, React Three Fiber, Drei, Framer Motion, GSAP and Lenis.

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

## The 3D journey

The whole page sits in front of one continuous WebGL world (`src/world/`). Every section is a station in it, and scrolling flies the camera from one to the next:

| Section | Station | File |
|---|---|---|
| Home | **Origin**: the SparkScale mark (silver bars, red star) inside a polished gold ring, with light filaments | `stations/Origin.jsx` |
| About | **The Engine**: a reactor chamber with canopy rings, cables and a particle portal | `stations/Chamber.jsx` |
| Services | **Capabilities**: six glass slabs on an arc that turns as you scroll | `stations/Monoliths.jsx` |
| Projects | **Selected Works**: each project's real screenshots on floating panels; the page's screen tabs drive them | `stations/Screens.jsx` |
| Skills | **The Stack**: a curved glass display that shows the technology you point at | `stations/TechWall.jsx` |
| Philosophy | **Principles**: three glass pillars (the logo's bars) that ignite one per principle | `stations/Pillars.jsx` |
| Contact | Back to the Origin | `stations/Origin.jsx` |

- `journey.js` measures the real section positions and turns the scroll position into a station index, plus each section's progress. The DOM and the world both read it.
- `World.jsx` holds the camera rig (framing, flights between stations, pointer parallax), per-station fog and light colours, station culling, bloom, and the shader precompile step.
- `materials.jsx` holds the shared glass, light cones, filaments, dust, and canvas text textures.
- The canvas is fixed behind the page with `pointer-events: none`, so it never blocks clicks, selection or scrolling.

**Adding a section:** add its id to `STATIONS` in `journey.js`, give it a position and a `pose` case in `World.jsx`, and wrap its scene in `<Station index={…}>`.

### Quality tiers

`tier.js` picks a tier from the GPU the browser reports. `PerformanceMonitor` steps down a tier if frames drop after a warm-up.

- **high** (discrete GPUs, Apple silicon): reflective glass, mirror floors, bloom.
- **mid** (integrated laptop GPUs): the same without mirror floors.
- **low** (phones and tablets under 768px, software renderers): a lightweight fresnel glass shader, no bloom, fewer particles.

To force a tier for testing, add `?tier=high`, `?tier=mid` or `?tier=low` to the URL.

### Loading

The world is a separate lazy chunk. Before the first frame, it builds the studio environment map, creates the fog, and compiles every station's shaders (scene and bloom passes) in parallel with `compileAsync`, while the canvas stays paused behind the preloader. Without that step, each station would stall the page the first time it scrolled into view. Shader error checking is turned off in production builds, because it makes the page wait for the GPU driver.

### Fallbacks

- **No WebGL, or the world fails:** the CSS aurora backdrop and the official mark show instead. Projects show the framed screenshot gallery, and Skills shows the drag-to-rotate sphere of glass tiles. All content and every feature still work.
- **Reduced motion:** the camera cuts between stations instead of flying. Idle animation, parallax, smooth scrolling and the custom cursor are off.
- **Narrow or portrait screens:** Services and Philosophy are stacked lists instead of pinned sequences, and Projects uses the framed gallery.

## Design system

- **Type:** Space Grotesk for headings (`.heading` for large headings with balanced wrapping, `.font-display` elsewhere), Inter for text, JetBrains Mono for small HUD labels. Accent words use `.text-gradient`.
- **Colours:** black, white, red and gold. Tokens are in `src/index.css`: warm blacks (`ink`), warm white (`bone`), `ember` (red), `gold`, `champagne` (light gold) and `pearl` (warm white glint). The logo keeps its own silver and red. The 3D world uses the same palette (`PALETTE` in `src/world/materials.jsx`); `.bg-flare` is the red-into-gold brand gradient and `.text-gradient` the gold heading accent.
- **HUD details:** `.bracket` (corner brackets), `SectionLabel`, the journey rail and the station read-out (`JourneyHud.jsx`).
- **Headline accents:** give a `RevealWords` part `accent: true` to paint its words with the brand gradient.

## Performance and accessibility notes

- On an Intel UHD 620 laptop (mid tier) the production build becomes interactive in about 4.5 s and holds about 60 fps at every station.
- Copy that sits over the world has a soft shadow, and the About and Projects columns have a dark veil on large screens.
- Pinned sections keep their full content in the page for screen readers and search engines. Only the visual stage is hidden from assistive tech.
- The menu is a modal dialog: focus moves into it, Escape closes it, and focus returns to the toggle.
