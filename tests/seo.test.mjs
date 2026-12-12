import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, statSync } from 'node:fs'

const sitemap = readFileSync('dist/sitemap.xml', 'utf8')
const pages = [...sitemap.matchAll(/<url><loc>(.*?)<\/loc>(.*?)<\/url>/gs)].map(
  ([, url, links]) => ({
    url,
    links,
    html: readFileSync('dist' + new URL(url).pathname + 'index.html', 'utf8'),
  }),
)

test('each page has unique search metadata and matching localized social cards', () => {
  const titles = new Set()
  const descriptions = new Set()
  for (const { url, html } of pages) {
    const title = html.match(/<title>(.+?)<\/title>/)?.[1]
    const meta = Object.fromEntries(
      [...html.matchAll(/<meta (?:name|property)="([^"]+)" content="([^"]*)"/g)].map(
        ([, key, value]) => [key, value],
      ),
    )
    assert.ok(title && meta.description, url)
    assert.doesNotMatch(meta.robots, /noindex|nofollow/)
    titles.add(title)
    descriptions.add(meta.description)
    assert.equal(meta['og:url'], url)
    assert.equal(meta['og:title'], title)
    assert.equal(meta['og:description'], meta.description)
    const lang = html.match(/<html lang="(.*?)"/)[1]
    const image = new URL('/social/' + lang + '.png', url)
    assert.equal(meta['og:image'], image.href)
    assert.equal(meta['twitter:image'], image.href)
    assert.ok(meta['og:image:alt'])
    const png = readFileSync('dist' + image.pathname)
    assert.deepEqual([png.readUInt32BE(16), png.readUInt32BE(20)], [1200, 630])
  }
  assert.ok(pages.length)
  assert.equal(titles.size, pages.length)
  assert.equal(descriptions.size, pages.length)
})

test('translated sitemaps and JSON-LD resolve to canonical pages', () => {
  const urls = new Set(pages.map(({ url }) => url))
  for (const { url, links, html } of pages) {
    const alternates = /hreflang="([^"]+)" href="([^"]+)"/g
    const tags = (text) => [...text.matchAll(alternates)].map(([tag]) => tag).sort()
    assert.equal(tags(links).length, 3)
    assert.deepEqual(tags(links), tags(html), url)
    const data = JSON.parse(
      html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1],
    )
    const graph = data['@graph']
    const page = graph.find((entry) => entry['@id'] === url + '#page')
    assert.equal(page.url, url)
    assert.ok(html.includes('lang="' + page.inLanguage + '"'))
    if (page.mainEntity) {
      assert.equal(page.mainEntity['@type'], 'SoftwareSourceCode')
    } else {
      const trail = graph.find((entry) => entry['@id'] === page.breadcrumb['@id'])
      assert.equal(trail.itemListElement.at(-1).item, url)
      for (const crumb of trail.itemListElement) assert.ok(crumb.name && urls.has(crumb.item))
    }
  }
})

test('keep section styles separate and hidden gallery images deferred', () => {
  for (const { html, url } of pages) {
    const css = [...html.matchAll(/href="(\/_astro\/[^"]+\.css)"/g)].reduce(
      (sum, [, path]) => sum + statSync('dist' + path).size,
      0,
    )
    const budget = url.endsWith('/demos/') ? 42 : 30
    assert.ok(css > 0 && css <= budget * 1024, url + ' CSS bytes ' + css)
    const eager = [...html.matchAll(/<img [^>]*src="[^"]+"[^>]*>/g)].filter(
      ([tag]) => !tag.includes('loading="lazy"'),
    )
    const assets = new Set(eager.map(([tag]) => tag.match(/src="([^"]+)"/)[1]))
    assert.ok(assets.size <= 5, url + ' distinct eager images ' + assets.size)
  }
})
