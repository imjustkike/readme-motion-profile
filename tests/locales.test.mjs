import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { runInNewContext } from 'node:vm'
const site = 'https://readmemotion.imjustkike.com'
const read = (path) => readFileSync('dist/' + path, 'utf8')
const sitemap = read('sitemap.xml')
const routes = [
  '',
  'demos/',
  'docs/',
  'docs/workflow/',
  'docs/configuration/',
  'docs/design/',
  'docs/requirements/',
  'docs/deployment/',
  'docs/troubleshooting/',
]
test('sitemap has exactly the localized canonical pages', () => {
  const urls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
  assert.deepEqual(
    urls.sort(),
    routes.flatMap((route) => [site + '/' + route, site + '/es/' + route]).sort(),
  )
  assert.ok(read('robots.txt').includes('Sitemap: ' + site + '/sitemap.xml'))
})
for (const lang of ['en', 'es']) {
  const prefix = lang === 'es' ? 'es/' : ''
  for (const path of routes)
    test(lang + ' /' + path, () => {
      const html = read(prefix + path + 'index.html')
      assert.ok(html.includes('<html lang="' + lang + '">'))
      if (path) assert.ok(html.match(/<h2>/g)?.length >= 4)
      assert.equal(html.match(/<h1\b/g)?.length, 1)
      assert.ok(html.includes('rel="canonical" href="' + site + '/' + prefix + path + '"'))
      for (const [language, base] of [
        ['es', '/es/'],
        ['en', '/'],
        ['x-default', '/'],
      ]) {
        assert.ok(html.includes('hreflang="' + language + '" href="' + site + base + path + '"'))
        if (language !== 'x-default')
          assert.ok(
            html.includes(
              'href="' + base + path + '" lang="' + language + '" hreflang="' + language + '"',
            ),
          )
      }
      for (const [, url] of html.matchAll(/<(?:a|img|link)\b[^>]*?\s(?:href|src)="(\/[^"]*)"/g)) {
        const local = url.split('#')[0].slice(1)
        assert.ok(read(local + (!local || local.endsWith('/') ? 'index.html' : '')).length)
      }
      for (const key of ['system', 'light', 'dark', 'forest'])
        assert.ok(html.includes('<option value="' + key + '"'))
      assert.ok(html.includes(lang === 'es' ? 'Bosque' : 'Forest'))
      const mainNav = html.match(/<nav[\s\S]*?<\/nav>/)[0]
      assert.doesNotMatch(mainNav, /docs\/requirements/)
      const current = path.startsWith('docs/') ? 'docs/' : path
      assert.ok(mainNav.includes('href="/' + prefix + current + '" aria-current="page"'))
      assert.match(html, /aria-controls="site-menu"/)
      const star = html.match(/<a class="action star"[^>]*>.*?<\/a>/s)?.[0]
      assert.ok(star?.includes('href="https://github.com/imjustkike/readme-motion-profile"'))
      assert.match(star, /Star on GitHub/)
      assert.ok(star.includes(lang === 'es' ? 'darle una estrella' : 'give README Motion a star'))
      const footer = html.match(/<footer>[\s\S]*?<\/footer>/)[0]
      assert.ok(footer.includes('href="/' + prefix + 'docs/workflow/"'))
      assert.ok(footer.includes('download="SKILL.md"'))
      assert.ok(footer.includes('href="#top"'))
      if (path.startsWith('docs/'))
        assert.ok(html.includes('href="/' + prefix + 'docs/requirements/"'))
    })
  test(
    lang + ' complete profiles include navigation, stack, social links and dated repository charts',
    () => {
      const gallery = read(prefix + 'demos/index.html')
      const profiles = gallery.split('<section class="profile ').slice(1)
      assert.equal(profiles.length, 12)
      for (const profile of profiles) {
        const design = profile.split('"')[0]
        const path = 'examples/profiles/' + design + (prefix ? '/README.es.md' : '/README.md')
        assert.ok(readFileSync(path, 'utf8').trim())
        const github = 'https://github.com/imjustkike/readme-motion-profile/blob/main/' + path
        assert.ok(profile.includes('href="' + github + '"'))
        assert.ok(profile.includes(lang === 'es' ? 'Ver en GitHub' : 'View on GitHub'))
        assert.doesNotMatch(profile, /imjustkike.com\/work\/|class="alternate"|class="logos"/)
        for (const token of [
          'linkedin.com/in/imjustkike',
          'instagram.com/kike.dev',
          'React Native',
          'Firebase',
          'github.com/imjustkike',
          'class="metrics"',
          '2026',
        ]) {
          assert.ok(profile.includes(token), token)
        }
        for (const theme of ['light', 'dark']) {
          for (const chart of ['files', 'commits']) {
            const file = 'svg/' + (prefix ? 'es-' : '') + chart + '-' + theme + '.svg'
            assert.ok(profile.includes('src="/' + file + '"'))
            const svg = read(file)
            assert.match(svg, /prefers-reduced-motion/)
            assert.doesNotMatch(svg, /<script|NaN|undefined/)
            assert.ok(svg.includes(chart === 'files' ? '>58<' : '>37 commits<'))
          }
        }
      }
    },
  )
  test(lang + ' landing compares profiles and gallery exposes both SVG themes', () => {
    const html = read(prefix + 'index.html')
    const gallery = read(prefix + 'demos/index.html')
    assert.ok(html.includes(lang === 'es' ? 'Antes' : 'Before'))
    assert.ok(html.includes(lang === 'es' ? 'Después' : 'After'))
    assert.ok(html.includes('href="/' + prefix + 'demos/"'))
    assert.ok(html.includes('href="/' + prefix + 'demos/#orbit"'))
    assert.ok(html.includes('type="range" min="0" max="100" value="100"'))
    assert.ok(html.includes(lang === 'es' ? 'Repetir transformación' : 'Replay transformation'))
    const history = html.match(/<a class="history"[^>]*>.*?<\/a>/s)[0]
    assert.equal(history.match(/<rect\b/g)?.length, 91)
    assert.match(html, /23 commits/)
    for (const mode of ['light', 'dark']) {
      for (const asset of ['brand-orbit', 'about', 'github', 'stack', 'contact', 'tools']) {
        assert.ok(html.includes('src="/svg/profile-' + lang + '-' + asset + '-' + mode + '.svg"'))
      }
    }
    assert.doesNotMatch(html + gallery, /<form|#studio|id="editor"/)
    for (const theme of ['light', 'dark']) {
      for (const template of [
        'orbit',
        'editorial',
        'bento',
        'terminal',
        'pixel-art',
        'kawaii',
        'windows-xp',
        'minimalist',
        'cyberpunk',
        'chinoiserie',
        'ios',
        'ai-chat',
      ]) {
        const path = 'svg/profile-' + lang + '-brand-' + template + '-' + theme + '.svg'
        assert.ok(gallery.includes('src="/' + path + '"'))
        const svg = read(path)
        assert.doesNotMatch(svg, /<script/i)
        assert.ok(svg.includes(lang === 'es' ? 'Desarrollador full stack' : 'Full-stack developer'))
        assert.ok(svg.includes('prefers-reduced-motion'))
      }
    }
  })
}
test('saved themes apply before paint with safe fallback', () => {
  const html = read('index.html')
  const script = [...html.matchAll(/<script[^>]*>(.*?)<\/script>/gs)].find(([, content]) =>
    content.includes('localStorage.getItem'),
  )[1]
  assert.ok(html.indexOf(script) < html.indexOf('<body'))
  for (const value of ['forest', 'dark', 'light', 'obsolete', null, 'blocked']) {
    const document = { documentElement: { dataset: {} } }
    const localStorage = {
      getItem() {
        if (value === 'blocked') throw Error('disabled')
        return value
      },
    }
    runInNewContext(script, { document, localStorage })
    assert.equal(
      document.documentElement.dataset.theme,
      ['forest', 'light', 'dark'].includes(value) ? value : undefined,
    )
  }
})

test('theme picker updates the page, persists choices and restores system mode', () => {
  const script = [...read('es/index.html').matchAll(/<script[^>]*>(.*?)<\/script>/gs)].find(
    ([, content]) => content.includes('#theme_picker'),
  )[1]
  const root = { dataset: { theme: 'dark' } }
  const storage = new Map()
  let change
  const picker = {
    parentElement: { hidden: true },
    addEventListener(event, callback) {
      if (event === 'change') change = callback
    },
  }
  runInNewContext(script, {
    document: { documentElement: root, querySelector: () => picker },
    localStorage: {
      setItem: (key, value) => storage.set(key, value),
      removeItem: (key) => storage.delete(key),
    },
  })
  assert.equal(picker.value, 'dark')
  assert.equal(picker.parentElement.hidden, false)
  for (const value of ['forest', 'light', 'dark', 'system']) {
    picker.value = value
    change()
    const expected = value === 'system' ? undefined : value
    assert.equal(root.dataset.theme, expected)
    assert.equal(storage.get('readme_motion_theme'), expected)
  }
})

test('mobile menu opens and closes with Escape, outside click or layout change', () => {
  const script = [...read('index.html').matchAll(/<script[^>]*>(.*?)<\/script>/gs)].find(
    ([, content]) => content.includes('.menu-toggle'),
  )[1]
  const events = {}
  let expanded = 'false',
    focused = false
  const listen = (name, callback) => (events[name] = callback)
  const button = {
    hidden: true,
    addEventListener: listen,
    getAttribute: () => expanded,
    setAttribute: (_, value) => (expanded = value),
    focus: () => (focused = true),
  }
  const header = { contains: (el) => el === button, addEventListener: listen }
  runInNewContext(script, {
    document: {
      querySelector: (q) => (q === '.menu-toggle' ? button : header),
      addEventListener: (_, fn) => (events.outside = fn),
    },
    matchMedia: () => ({ addEventListener: listen }),
  })
  assert.equal(button.hidden, false)
  events.click()
  events.outside({ target: button })
  assert.equal(expanded, 'true')
  events.keydown({ key: 'Escape' })
  assert.ok(focused)
  assert.equal(expanded, 'false')
  events.click()
  events.outside({ target: null })
  assert.equal(expanded, 'false')
  events.click()
  events.change()
  assert.equal(expanded, 'false')
})
