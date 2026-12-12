import { calendarAsset, layouts, menuAsset, previewUrl } from '../src/shared/layouts.mjs'
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { activity, repoDays, validateDays } from '../src/shared/calendar.ts'
const read = (file) => readFileSync(file, 'utf8')
test('daily calendar distinguishes one repository from profile contributions', () => {
  const snapshot = activity(repoDays, true, false, false)
  assert.match(snapshot.title, /26 commits · imjustkike\/imjustkike/)
  assert.equal(snapshot.svg.match(/<rect [^>]+><title>/g).length, 364)
  assert.match(
    activity(validateDays(repoDays), true, true, true).title,
    /26 contribuciones · @imjustkike/,
  )
  assert.throws(() => validateDays(repoDays.slice(1)))
  assert.throws(() => validateDays(repoDays.with(8, repoDays[2])))
  assert.throws(() => validateDays(repoDays.with(0, { ...repoDays[0], count: -1 })))
})
for (const design of Object.keys(layouts)) {
  test(design + ' README has all linked artwork in both color schemes', () => {
    for (const lang of ['en', 'es']) {
      const prefix = lang === 'es' ? 'es-' : ''
      const md = read('examples/profiles/' + design + (prefix ? '/README.es.md' : '/README.md'))
      const gallery = read('dist/' + (prefix ? 'es/' : '') + 'demos/index.html')
      const profile = gallery
        .split('<section class="profile ' + design + '">')[1]
        .split('</section>')[0]
      const parts = [
        'brand-' + design,
        ...['bio', 'tools', 'contact'].map((p) => p + '-card-' + design),
        ...['about', 'github', 'stack', 'contact'].map((k) => menuAsset(design, k)),
        calendarAsset(design),
        'commits',
        'files',
      ]
      assert.equal(md.match(/<picture>/g).length, parts.length)
      assert.doesNotMatch(md, /<table|<script|<style|^## |^\*\*/m)
      for (const part of parts) {
        for (const mode of ['light', 'dark']) {
          const file = part + '-' + mode + '.svg'
          const src =
            (['commits', 'files'].includes(part) ? prefix : 'profile-' + lang + '-') + file
          assert.ok(profile.includes('/svg/' + src), src)
          assert.ok(
            md.includes(
              (mode === 'dark' ? 'srcset' : 'src') + '="../assets/' + prefix + file + '"',
            ),
            file,
          )
          const svg = read('examples/profiles/assets/' + prefix + file)
          assert.equal(svg, read('dist/svg/' + src))
          assert.doesNotMatch(svg, /<script|<foreignObject|<image\b|NaN|undefined/)
          assert.match(svg, /prefers-reduced-motion/)
        }
      }
    }
  })
}

test('each gallery layout has its own reading order in both languages', () => {
  const expected = [
    'index-links wordmark identity toolbelt calendar connections',
    'wordmark identity index-links connections calendar toolbelt',
    'wordmark calendar toolbelt identity connections index-links',
    'wordmark index-links identity connections toolbelt calendar',
    'wordmark toolbelt identity index-links calendar connections',
    'wordmark identity connections index-links toolbelt calendar',
    'wordmark index-links toolbelt identity connections calendar',
    'wordmark connections identity toolbelt calendar index-links',
    'index-links wordmark toolbelt calendar identity connections',
    'wordmark identity toolbelt calendar index-links connections',
    'wordmark identity toolbelt connections calendar index-links',
    'wordmark identity toolbelt calendar connections index-links',
  ]
  for (const prefix of ['', 'es/']) {
    const gallery = read('dist/' + prefix + 'demos/index.html')
    const orders = gallery
      .split('<section class="profile ')
      .slice(1)
      .map((profile) => {
        assert.equal(profile.match(/<details class="metrics"/g)?.length, 1)
        return Array.from(
          profile.matchAll(
            /class="(index-links|wordmark|identity|toolbelt|calendar|connections)"/g,
          ),
          (m) => m[1],
        ).join(' ')
      })
    assert.deepEqual(orders, expected)
  }
})

test('chat questions target distinct answers and remain readable on GitHub', () => {
  const md = read('examples/profiles/ai-chat/README.md')
  for (const prefix of ['', 'es/']) {
    const html = read('dist/' + prefix + 'demos/index.html')
    const questions = Array.from(
      html.matchAll(/aria-controls="(answer-[a-z]+)"[^>]*>([^<]+)<\/button>/g),
    )
    assert.equal(new Set(questions.map((q) => q[1])).size, 4)
    for (const [, id, question] of questions) {
      assert.equal(html.split('id="' + id + '"').length, 2)
      if (!prefix) assert.ok(md.includes(question.trim()))
    }
  }
})

test('gallery links preserve the locale path and encode the active design and preview mode', () => {
  for (const prefix of ['', 'es/']) {
    const base = 'https://example.com/' + prefix + 'demos/?ref=home'
    for (const design of Object.keys(layouts)) {
      const dark = previewUrl(base + '#orbit', design, true)
      assert.equal(dark, base + '&mode=dark#' + design)
      assert.equal(previewUrl(dark, design, false), base + '#' + design)
    }
  }
})
