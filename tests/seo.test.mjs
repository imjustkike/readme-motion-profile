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

for (const lang of ['en', 'es']) {
  test(lang + ' homepage connects README Motion to localized agent instructions', () => {
    const base = lang === 'es' ? '/es/' : '/'
    const home = readFileSync('dist' + base + 'index.html', 'utf8')
    const guide = readFileSync('dist' + base + 'docs/workflow/index.html', 'utf8')
    const visible = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
    assert.match(home, /<title>README Motion — /)
    assert.equal(visible(home.match(/<h1>.*?<\/h1>/s)[0]), 'README Motion.')
    const intro = visible(home.match(/<p class="intro">.*?<\/p>/s)[0])
    assert.ok(intro.includes(lang === 'es'
      ? 'con Claude Code, Codex o Antigravity. Destaca'
      : 'with Claude Code, Codex or Antigravity. Showcase'))
    for (const id of ['claude-code', 'codex', 'antigravity']) {
      assert.ok(home.includes('href="' + base + 'docs/workflow/#' + id + '"'))
      assert.ok(guide.includes('id="' + id + '" data-agent="' + id + '"'))
    }
  })
}

for (const lang of ['en', 'es']) {
  test(lang + ' FAQ answers and guide links are available without JavaScript', () => {
    const base = lang === 'es' ? '/es/' : '/'
    const home = readFileSync('dist' + base + 'index.html', 'utf8')
    const section = home.match(/<section [^>]*id="faq"[^>]*>(.*?)<\/section>/s)[1]
    const entries = [...section.matchAll(/<details\b([^>]*)>(.*?)<\/details>/gs)]
    assert.ok(entries.length >= 9)
    assert.equal(entries.filter(([, attrs]) => attrs.includes('open')).length, 1)
    assert.match(entries[0][1], /\bopen\b/)
    for (const [, , body] of entries) {
      assert.match(body, /<summary[^>]*><h3[^>]*>[^<]+\?<\/h3><\/summary>/)
      assert.match(body, /<p[^>]*>[^<]+<\/p>/)
      const [path, fragment] = body.match(/href="([^"]+)"/)[1].split('#')
      assert.ok(path.startsWith(base + 'docs/') || path === base + 'demos/')
      const target = readFileSync('dist' + path + 'index.html', 'utf8')
      if (fragment) assert.ok(target.includes('id="' + fragment + '"'), path + '#' + fragment)
    }
    for (const { html } of pages.filter(({ html }) => html.includes('<html lang="' + lang + '"'))) {
      assert.ok(html.includes('href="' + base + '#faq"'))
    }
  })
}

test('both homepages show the two Orbit themes and link to the localized README example', () => {
  for (const lang of ['en', 'es']) {
    const base = lang === 'es' ? '/es/' : '/'
    const home = readFileSync('dist' + base + 'index.html', 'utf8')
    const preview = home.match(/<section class="theme-preview"[^>]*>(.*?)<\/section>/s)[1]
    for (const mode of ['light', 'dark']) {
      const file = '/svg/profile-' + lang + '-brand-orbit-' + mode + '.svg'
      assert.ok(preview.includes('src="' + file + '"'))
      assert.ok(statSync('dist' + file).size > 0)
    }
    assert.ok(preview.includes('href="' + base + 'docs/deployment/#relative"'))
  }
})
