import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { SITE_URL } from './src/config.js'
import { quizzes } from './src/data/quizzes/index.js'
import { articles } from './src/data/articles.js'

/**
 * Small build helpers:
 *  - replaces %SITE_URL% in index.html with SITE_URL from src/config.js
 *  - writes sitemap.xml and robots.txt into the build, listing every page automatically
 */
function siteFiles() {
  return {
    name: 'site-files',
    transformIndexHtml: (html) => html.replaceAll('%SITE_URL%', SITE_URL),
    generateBundle() {
      const today = new Date().toISOString().slice(0, 10)
      const pages = [
        { path: '/', priority: '1.0' },
        ...quizzes.map((q) => ({ path: q.path, priority: '0.9' })),
        { path: '/date-ideas', priority: '0.8' },
        { path: '/advice', priority: '0.8' },
        ...articles.map((a) => ({ path: `/advice/${a.slug}`, priority: '0.7', lastmod: a.date })),
        ...quizzes.flatMap((q) => q.results.map((r) => ({ path: `${q.path}/result/${r.key}`, priority: '0.5' }))),
        { path: '/links', priority: '0.4' },
      ]
      const urls = pages
        .map(
          (p) =>
            `  <url><loc>${SITE_URL}${p.path}</loc><lastmod>${p.lastmod || today}</lastmod><priority>${p.priority}</priority></url>`,
        )
        .join('\n')

      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      })
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      })
    },
  }
}

export default defineConfig({
  plugins: [react(), tailwindcss(), siteFiles()],
})
