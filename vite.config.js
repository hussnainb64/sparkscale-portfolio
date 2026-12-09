import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

/**
 * SEO helper.
 * Set SITE_URL (e.g. SITE_URL=https://sparkscale.dev) when the domain is known.
 * - With SITE_URL: absolute canonical / og:url / og:image, sitemap.xml and a Sitemap line in robots.txt.
 * - Without it: tags marked data-optional are dropped and no sitemap is emitted (no invented domain).
 */
function siteMeta(siteUrl) {
  const url = (siteUrl || '').replace(/\/$/, '')
  return {
    name: 'sparkscale-site-meta',
    transformIndexHtml(html) {
      if (!url) html = html.replace(/\s*<[^>]*%SITE_URL%[^>]*data-optional[^>]*>/g, '')
      return html.replace(/ data-optional/g, '').replace(/%SITE_URL%/g, url)
    },
    generateBundle() {
      const robots = ['User-agent: *', 'Allow: /']
      if (url) {
        robots.push('', `Sitemap: ${url}/sitemap.xml`)
        this.emitFile({
          type: 'asset',
          fileName: 'sitemap.xml',
          source: `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${url}/</loc>
    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
`,
        })
      }
      this.emitFile({ type: 'asset', fileName: 'robots.txt', source: robots.join('\n') + '\n' })
    },
  }
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    // The live domain; override with SITE_URL if the site ever moves.
    plugins: [react(), tailwindcss(), siteMeta(env.SITE_URL || 'https://sparkscale.online')],
    build: { chunkSizeWarningLimit: 1200 },
  }
})
