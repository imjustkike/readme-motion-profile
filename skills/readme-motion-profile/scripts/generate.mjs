import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve, join } from 'node:path'
import { snippet, render, themes } from './render.mjs'

const [, , config, destination = 'output'] = process.argv
if (!config) throw Error('Usage: node generate.mjs profile.json [new-directory]')
const input = JSON.parse(await readFile(config, 'utf8'))
const base = input.assetBase ?? './assets/'
const markdown = snippet(input, input.template, base)
const out = resolve(destination)
await mkdir(out)
await mkdir(join(out, 'assets'))
for (const theme of themes) {
  await writeFile(
    join(out, 'assets', input.template + '-' + theme + '.svg'),
    render(input, input.template, theme),
  )
}
await writeFile(join(out, 'README.md'), markdown + '\n')
console.log(
  'Generated',
  out,
  base === './assets/'
    ? 'Keep assets beside README.md'
    : 'Upload the contents of assets/ to ' + base,
)
