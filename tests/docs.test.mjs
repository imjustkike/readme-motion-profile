import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { stripTypeScriptTypes } from 'node:module'
const read = (path) => readFileSync(path, 'utf8')
function samples(html, lang) {
  return Array.from(html.matchAll(/<pre [^>]*data-language="([^"]+)"[^>]*>([\s\S]*?)<\/pre>/g))
    .filter((match) => match[1] === lang)
    .map((match) =>
      match[2]
        .replace(/<[^>]*>/g, '')
        .replaceAll('&lt;', '<')
        .replaceAll('&#x3C;', '<')
        .replaceAll('&gt;', '>')
        .replaceAll('&quot;', '"')
        .replaceAll('&#39;', "'")
        .replaceAll('&amp;', '&'),
    )
}
test('the download matches the standalone skill', () => {
  const folder = 'skills/readme-motion-profile/'
  assert.deepEqual(readdirSync(folder), ['SKILL.md'])
  const skill = read(folder + 'SKILL.md')
  assert.match(skill, /^---\nname: readme-motion-profile\ndescription: .+\n---/)
  assert.equal(read('dist/SKILL.md'), skill)
})
for (const lang of ['en', 'es']) {
  const base = lang === 'es' ? 'dist/es/docs/' : 'dist/docs/'
  const html = read(base + 'index.html')
  test(lang + ' installation snippets target the selected agent', () => {
    const command = 'npx skills add imjustkike/readme-motion-profile --skill readme-motion-profile'
    assert.ok(samples(html, 'bash').includes(command))
    assert.ok(html.includes('href="/SKILL.md"'))
    const guide = read(base + 'workflow/index.html')
    const installs = samples(guide, 'bash')
    for (const id of ['codex', 'claude-code', 'antigravity', 'cursor', 'github-copilot', 'gemini-cli']) {
      assert.ok(installs.includes(command + ' -a ' + id), id)
    }
    const prompts = samples(guide, 'text')
    for (const prefix of [
      '$skill-installer install ',
      '$readme-motion-profile ',
      '/readme-motion-profile ',
    ]) {
      assert.ok(
        prompts.some((text) => text.startsWith(prefix)),
        prefix,
      )
    }
  })
  test(lang + ' Astro example returns animated images for both themes', async () => {
    const [typescript] = samples(read(base + 'deployment/index.html'), 'typescript')
    const endpoint = await import(
      'data:text/javascript,' + encodeURIComponent(stripTypeScriptTypes(typescript))
    )
    const paths = endpoint.getStaticPaths()
    assert.deepEqual(
      paths.map((path) => path.params.mode),
      ['light', 'dark'],
    )
    for (const path of paths) {
      const response = endpoint.GET(path)
      assert.match(response.headers.get('content-type'), /^image\/svg\+xml/)
      const svg = await response.text()
      assert.match(svg, /@keyframes pulse/)
      assert.match(svg, /prefers-reduced-motion/)
      assert.ok(svg.includes(path.params.mode === 'dark' ? '#fff' : '#17151a'))
    }
  })
  test(lang + ' documentation links resolve to real sections', () => {
    const results = html.split('class="results"')[1].split('</dialog>')[0]
    const links = Array.from(results.matchAll(/href="([^"#]+)#([^"]+)"/g))
    assert.ok(links.length >= 30)
    for (const [, path, id] of links)
      assert.ok(read('dist' + path + 'index.html').includes('id="' + id + '"'), path + id)
  })
}

test('standalone skill links resolve and each design reference exists in the gallery', () => {
  const skill = read('dist/SKILL.md')
  const sections = new Set(
    Array.from(skill.matchAll(/^##+ (.+)$/gm), ([, h]) => h.toLowerCase().replaceAll(' ', '-')),
  )
  const links = Array.from(skill.matchAll(/\]\(#([\w-]+)\)/g), ([, id]) => id)
  assert.ok(links.length > 0)
  for (const id of links) assert.ok(sections.has(id), id)

  const examples = read('dist/demos/index.html').split('<section class="profile ').slice(1)
  for (const example of examples) {
    const [slug] = example.split('"')
    const name = slug.replaceAll('-', ' ')
    assert.ok(skill.toLowerCase().includes('| ' + name + ' |'), slug)
  }
})

test('the skill demonstrates a linked theme pair and a standalone motion-safe SVG', () => {
  const skill = read('dist/SKILL.md')
  const html = skill.match(/```html\n([\s\S]*?)\n```/)[1]
  assert.match(html, /<a href="https:\/\/[^"]+">\s*<picture>/)
  assert.match(
    html,
    /<source media="\(prefers-color-scheme: dark\)" srcset="([^"]+)-dark.svg">\s*<img src="\1-light.svg"[^>]+alt="[^"]+">/,
  )
  const svg = skill.match(/```svg\n([\s\S]*?)\n```/)[1]
  assert.match(svg, /<svg [^>]*viewBox="0 0 \d+ \d+"/)
  assert.match(svg, /@media\s*\(prefers-reduced-motion:\s*no-preference\)\s*\{[^}]*animation:/)
  assert.doesNotMatch(svg, /<script|<foreignObject|<image\b|(?:href|src)=|@import|\binfinite\b/i)
})
