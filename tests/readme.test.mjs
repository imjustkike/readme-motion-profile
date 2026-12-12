import test from 'node:test'
import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import { layouts } from '../src/shared/layouts.mjs'

for (const file of ['README.md', 'README.es.md']) {
  test(file + ' links to every demo and its matching light and dark artwork', () => {
    const md = readFileSync(file, 'utf8')
    for (const [, htmlPath, markdownPath] of md.matchAll(
      /(?:href|src|srcset)="([^"]+)"|\]\(([^)]+)\)/g,
    )) {
      const path = htmlPath ?? markdownPath
      if (!/^(https:|#)/.test(path)) assert.ok(existsSync(path), path)
    }
    const prefix = file === 'README.es.md' ? 'es-' : ''
    const cells = [
      ...md.matchAll(
        /<td .*?<a href="examples\/profiles\/([\w-]+)\/README(?:\.es)?\.md".*?<\/td>/g,
      ),
    ]
    assert.deepEqual(cells.map(([, slug]) => slug).sort(), Object.keys(layouts).sort())
    for (const [html, slug] of cells) {
      assert.ok(html.includes('/' + slug + '/' + file + '"'))
      assert.ok(
        html.includes(
          'srcset="./examples/profiles/assets/' + prefix + 'brand-' + slug + '-dark.svg"',
        ),
      )
      assert.ok(
        html.includes(
          'src="./examples/profiles/assets/' + prefix + 'brand-' + slug + '-light.svg"',
        ),
      )
    }
  })
}
