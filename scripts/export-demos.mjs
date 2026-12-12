// Run after astro build. Only copy the artwork used by the profile, never HTML or CSS from the site.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { layouts, menuAsset, calendarAsset } from '../src/shared/layouts.mjs'

const root = 'examples/profiles'
const site = 'https://imjustkike.com/'
const check = process.argv.includes('--check')
function save(path, content) {
  if (!check) writeFileSync(path, content)
  else if (readFileSync(path, 'utf8') !== content)
    throw Error(path + ' is out of sync. Run npm run export:demos')
}

function profile(design, locale) {
  const es = locale === 'es'
  const prefix = es ? 'es-' : ''
  const gallery = readFileSync('dist/' + (es ? 'es/' : '') + 'demos/index.html', 'utf8')
  const revision = gallery.match(/imjustkike\/imjustkike\/tree\/([a-f0-9]{40})/)[1]
  function tile(name, href, width = 100, align = '') {
    const chart = ['files', 'commits'].includes(name)
    const source = chart ? prefix : 'profile-' + locale + '-'
    let alt
    for (const mode of ['light', 'dark']) {
      const file = name + '-' + mode + '.svg'
      const path = root + '/assets/' + prefix + file
      const svg = readFileSync('dist/svg/' + source + file, 'utf8')
      alt = svg.match(/<title>(.*?)<\/title>/)[1]
      save(path, svg)
    }
    const asset = '../assets/' + prefix + name
    return `<a href="${href}"><picture><source media="(prefers-color-scheme: dark)" srcset="${asset}-dark.svg"><img src="${asset}-light.svg" width="${width}%"${align ? ' align="' + align + '"' : ''} alt="${alt}"></picture></a>`
  }
  const brand = (width, align) => tile('brand-' + design, site, width, align)
  const bio = (width, align) => tile('bio-card-' + design, site + 'about/', width, align)
  const tools = (width, align) => tile('tools-card-' + design, site + 'stack/', width, align)
  const contact = (width, align) =>
    tile('contact-card-' + design, 'mailto:imjustkike@gmail.com', width, align)
  const menu = (width, vertical = false) =>
    ['about', 'github', 'stack', 'contact']
      .map((key) =>
        tile(
          menuAsset(design, key),
          key === 'github' ? 'https://github.com/imjustkike' : site + key + '/',
          width,
        ),
      )
      .join(vertical ? '<br>\n' : design === 'ios' ? '' : '\n')
  const blocks = {
    brand: brand(),
    bio: bio(),
    contact: contact(),
    tools: tools(),
    activity: tile(calendarAsset(design), site + '#github'),
    menu: menu(design === 'ios' ? 17.5 : 23),
  }
  // Floats keep each menu item individually clickable without GitHub's table borders.
  function column(key, image, width) {
    blocks[key] = image + '\n' + menu(width, true) + '<br clear="both">'
    blocks.menu = ''
  }
  function pair(right) {
    const first = ['bento', 'terminal'].includes(design) ? 57 : 49
    blocks.bio = bio(first) + '\n' + right(98 - first)
    blocks[right === tools ? 'tools' : 'contact'] = ''
  }
  switch (design) {
    case 'orbit':
      column('brand', brand(74, 'right'), 23)
      break
    case 'bento':
      column('brand', brand(74, 'left'), 23)
      pair(contact)
      break
    case 'terminal':
    case 'cyberpunk':
    case 'kawaii':
      pair(contact)
      break
    case 'ios':
      pair(tools)
      break
    case 'editorial':
      column('bio', bio(74, 'left'), 23)
      break
    case 'pixel-art':
      column('bio', bio(66, 'left'), 31)
      break
    case 'chinoiserie':
      column('contact', contact(66, 'right'), 31)
      break
    case 'windows-xp': {
      const links = menu(23, true).split('<br>\n')
      blocks.menu =
        tools(74, 'right') +
        '\n' +
        links.slice(0, 2).join('<br>\n') +
        '<br clear="both">\n' +
        bio(74, 'right') +
        '\n' +
        links.slice(2).join('<br>\n') +
        '<br clear="both">'
      blocks.tools = blocks.bio = ''
      break
    }
  }
  const lines = layouts[design]
    .filter((k) => blocks[k])
    .map((k) => {
      const row = '<p align="center">\n' + blocks[k] + '\n</p>'
      if (design !== 'ai-chat' || ['brand', 'menu'].includes(k)) return row
      const question = gallery
        .match(new RegExp('aria-controls="answer-' + k + '"[^>]*>([^<]+)<'))[1]
        .trim()
      return (
        '<details' +
        (k === 'bio' ? ' open' : '') +
        '>\n<summary>' +
        question +
        '</summary>\n\n' +
        row +
        '\n\n</details>'
      )
    })
  const repo = 'https://github.com/imjustkike/imjustkike/tree/' + revision
  lines.push(`<details>
<summary>${es ? 'Detalles del repositorio' : 'Repository details'} · imjustkike/imjustkike</summary>

<p align="center">
${tile('commits', repo, 47)}
${tile('files', repo, 50)}
</p>

[imjustkike/imjustkike ↗](${repo}) · ${es ? 'Datos del 12 dic 2026' : 'Snapshot · Dec 12, 2026'}

</details>`)
  lines.push(`<details>
<summary>${es ? 'Contacto y redes' : 'Contact and social links'}</summary>

[imjustkike@gmail.com](mailto:imjustkike@gmail.com) · [${es ? 'Portafolio' : 'Portfolio'}](${site}) · [GitHub](https://github.com/imjustkike) · [LinkedIn](https://linkedin.com/in/imjustkike) · [X](https://x.com/imjustkike) · [Instagram](https://instagram.com/kike.dev)

</details>`)
  return lines.join('\n\n') + '\n'
}
for (const design of Object.keys(layouts)) {
  const dir = root + '/' + design
  if (!check) mkdirSync(dir, { recursive: true })
  for (const locale of ['en', 'es'])
    save(dir + (locale === 'es' ? '/README.es.md' : '/README.md'), profile(design, locale))
}
