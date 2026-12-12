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
for (const design of ['orbit', 'editorial', 'terminal', 'bento']) {
  test(design + ' README has all linked artwork in both color schemes', () => {
    const md = read('examples/profiles/' + design + '/README.md')
    for (const part of [
      'brand-' + design,
      'tools',
      'about',
      'github',
      'stack',
      'contact',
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
