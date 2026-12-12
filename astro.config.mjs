import { writeFile } from 'node:fs/promises'
import { defineConfig, passthroughImageService } from 'astro/config'
import locales from './src/shared/locales.json' with { type: 'json' }
const site = 'https://readmemotion.imjustkike.com'
export default defineConfig({
  site,
  output: 'static',
  // The site serves prebuilt artwork. Preserve animated SVGs and skip Sharp transforms.
  image: { service: passthroughImageService() },
  devToolbar: { enabled: false },
  i18n: {
    defaultLocale: 'en',
    locales: Object.keys(locales),
    routing: { prefixDefaultLocale: false },
  },
  integrations: [
    {
      name: 'sitemap',
      hooks: {
        'astro:build:done': async ({ dir, pages }) => {
          const routes = new Set(pages.map(({ pathname }) => pathname))
          const entries = [...routes].sort().map((pathname) => {
            const route = pathname.replace(/^es\//, '')
            const links = ['en', 'es', 'x-default'].map((lang) => {
              const target = lang === 'es' ? 'es/' + route : route
              if (!routes.has(target)) throw Error('Missing translation for ' + pathname)
              return `<xhtml:link rel="alternate" hreflang="${lang}" href="${new URL(target, site).href}"/>`
            })
            return `<url><loc>${new URL(pathname, site).href}</loc>${links.join('')}</url>`
          })
          await writeFile(
            new URL('sitemap.xml', dir),
            '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">' +
              entries.join('\n') +
              '</urlset>',
          )
          await writeFile(
            new URL('robots.txt', dir),
            'User-agent: *\nAllow: /\nSitemap: ' + site + '/sitemap.xml\n',
          )
        },
      },
    },
  ],
})
