import { writeFile } from 'node:fs/promises'
import { defineConfig } from 'astro/config'
import locales from './src/shared/locales.json' with { type: 'json' }
const site = 'https://readmemotion.imjustkike.com'
export default defineConfig({
  site,
  output: 'static',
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
          const entries = pages.map(
            ({ pathname }) => '<url><loc>' + new URL(pathname, site).href + '</loc></url>',
          )
          await writeFile(
            new URL('sitemap.xml', dir),
            '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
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
