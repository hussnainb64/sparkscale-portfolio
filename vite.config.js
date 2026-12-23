import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { homeFallback, homeMarkdown, jsonLd, llmsTxt, sitemapPaths, staticPages } from './seo/agentFiles.js'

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
      return html
        .replace('<!--%JSON_LD%-->', jsonLd(url))
        .replace('<!--%HOME_FALLBACK%-->', homeFallback())
        .replace(/ data-optional/g, '')
        .replace(/%SITE_URL%/g, url)
    },
    generateBundle() {
      // Content-Signal (contentsignals.org): search engines and AI assistants may
      // read and cite the site; it may not be used to train AI models.
      const robots = ['User-agent: *', 'Content-Signal: search=yes, ai-input=yes, ai-train=no', 'Allow: /']
      const emit = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
      if (url) {
        const today = new Date().toISOString().slice(0, 10)
        robots.push('', `Sitemap: ${url}/sitemap.xml`)
        const entries = sitemapPaths.map(
          (path) => `  <url>
    <loc>${url}${path}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>${path === '/' ? '1.0' : '0.5'}</priority>
  </url>`,
        )
        emit(
          'sitemap.xml',
          `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.join('\n')}
</urlset>
`,
        )
        // Agent-readable copies of the site, built from src/data/site.js (see seo/agentFiles.js).
        emit('llms.txt', llmsTxt(url))
        emit('index.md', homeMarkdown(url))
        for (const [fileName, source] of Object.entries(staticPages(url))) emit(fileName, source)
      }
      emit('robots.txt', robots.join('\n') + '\n')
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
