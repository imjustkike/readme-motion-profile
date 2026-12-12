import { layouts, menuAsset } from '../src/shared/layouts.mjs'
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
    const md = read('examples/profiles/' + design + '/README.md')
    for (const part of [
      'brand-' + design,
      design === 'ios' ? 'ios-tools' : 'tools',
      ...['about', 'github', 'stack', 'contact'].map((key) => menuAsset(design, key)),
      'activity',
    ]) {
      for (const mode of ['light', 'dark']) {
        const file = part + '-' + mode + '.svg'
        assert.ok(md.includes('../assets/' + file))
        const svg = read('examples/profiles/assets/' + file)
        if (part !== 'activity') assert.equal(svg, read('dist/svg/profile-en-' + file))
        assert.doesNotMatch(svg, /<script|<foreignObject|<image\b|NaN|undefined/)
        assert.match(svg, /prefers-reduced-motion/)
        for (const locale of ['en', 'es']) {
          const src = 'profile-' + locale + '-' + file
          assert.ok(
            read('dist/' + (locale === 'es' ? 'es/' : '') + 'demos/index.html').includes(
              '/svg/' + src,
            ),
          )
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
