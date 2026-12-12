import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { demo, render, templates, themes } from '../src/shared/demo-render.mjs'
const read = (p) => readFileSync(p, 'utf8')
for (const template of templates)
  for (const theme of themes)
    test(template + ' ' + theme, () => {
      const svg = read('dist/svg/' + template + '-' + theme + '.svg')
      assert.equal(svg, render(demo, template, theme))
      assert.equal(svg, read('examples/' + template + '-' + theme + '.svg'))
      assert.match(svg, /prefers-reduced-motion/)
      assert.doesNotMatch(svg, /<script|<foreignObject|<image\b|(?:href|src)=|undefined|NaN/i)
      assert.ok(svg.length < 10000)
    })
test('untrusted profile text is encoded', () => {
  const input = { ...demo, name: 'A & B <script>"' }
  assert.ok(render(input, 'bento', 'light').includes('A &amp; B &lt;script&gt;&quot;'))
})
test('gallery renderer validates its variants', () => {
  assert.throws(() => render(demo, '../file', 'light'))
  assert.throws(() => render(demo, 'bento', 'invalid'))
  assert.throws(() => render({ ...demo, name: 'a'.repeat(25) }, 'terminal', 'light'))
})
test('site links resolve and each page has a single heading', () => {
  for (const path of ['', 'docs/', 'docs/workflow/', 'docs/requirements/']) {
    const html = read('dist/' + path + 'index.html')
    assert.equal(html.match(/<h1\b/g)?.length, 1)
    assert.ok(html.includes('https://readmemotion.imjustkike.com/' + path))
    for (const [, url] of html.matchAll(/<(?:a|img|link)\b[^>]*?\s(?:href|src)="(\/[^"]*)"/g)) {
      const local = url.split('#')[0]
      assert.ok(read('dist' + local + (local.endsWith('/') ? 'index.html' : '')).length)
    }
  }
})
