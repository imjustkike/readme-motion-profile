import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { spawnSync } from 'node:child_process'
import {
  demo,
  render,
  snippet,
  templates,
  themes,
} from '../skills/readme-motion-profile/scripts/render.mjs'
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
  for (const s of [render(input, 'bento', 'light'), snippet(input, 'bento', './assets/')]) {
    assert.ok(s.includes('A &amp; B &lt;script&gt;&quot;'))
  }
})
test('rejects invalid URLs, templates and excessive text', () => {
  for (const url of [
    'http://example.org',
    'https://localhost/',
    'https://me:password@example.org',
    'javascript:alert(1)',
  ]) {
    assert.throws(() => snippet(demo, 'terminal', url))
    assert.throws(() => snippet({ ...demo, website: url }, 'terminal', './assets/'))
  }
  assert.throws(() => snippet(demo, '../file', './assets/'))
  assert.throws(() => render({ ...demo, name: 'a'.repeat(25) }, 'terminal', 'light'))
})
test('hosted and local output keep existing files intact', (t) => {
  const dir = mkdtempSync(join(tmpdir(), 'motion-test-'))
  t.after(() => rmSync(dir, { recursive: true, force: true }))
  for (const hosted of [true, false]) {
    const out = join(dir, hosted ? 'hosted' : 'local')
    const config = join(dir, 'profile.json')
    const assetBase = hosted ? 'https://example.org/readme' : undefined
    writeFileSync(config, JSON.stringify({ ...demo, assetBase, template: 'bento' }))
    const run = () =>
      spawnSync(process.execPath, [
        'skills/readme-motion-profile/scripts/generate.mjs',
        config,
        out,
      ])
    assert.equal(run().status, 0)
    const md = read(join(out, 'README.md'))
    assert.ok(md.includes('width="100%" height="260"'))
    for (const theme of themes) {
      const file = 'bento-' + theme + '.svg'
      assert.ok(md.includes((hosted ? assetBase + '/' : './assets/') + file))
      assert.equal(read(join(out, 'assets', file)), render(demo, 'bento', theme))
    }
    writeFileSync(join(out, 'README.md'), 'preserve')
    assert.notEqual(run().status, 0)
    assert.equal(read(join(out, 'README.md')), 'preserve')
  }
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
