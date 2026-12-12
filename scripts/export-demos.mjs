// Run after astro build. Keep the GitHub examples self-contained.
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { layouts } from '../src/shared/layouts.mjs'
const root = 'examples/profiles'
mkdirSync(root + '/assets', { recursive: true })
const host = 'https://imjustkike.com/'
function tile(name, href, alt, width = '100%', align = '') {
  for (const mode of ['light', 'dark']) {
    const file = name + '-' + mode + '.svg'
    copyFileSync('dist/svg/profile-en-' + file, root + '/assets/' + file)
  }
  return `<a href="${href.startsWith('https://') ? href : host + href}">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="../assets/${name}-dark.svg">
      <img src="../assets/${name}-light.svg" width="${width}"${align ? ' align="' + align + '"' : ''} alt="${alt}">
    </picture>
  </a>`
}
const menu = ['About', 'GitHub', 'Stack', 'Contact'].map((name) =>
  tile(
    name.toLowerCase(),
    name === 'GitHub' ? 'https://github.com/imjustkike' : name.toLowerCase() + '/',
    name + ' ↗',
    '23%',
  ),
)
const links = menu.join('<br>\n')
const tools = tile(
  'tools',
  'stack/',
  'TypeScript · React Native · Expo · Firebase · Node.js · JavaScript',
)
const activity = tile('activity', '#github', 'GitHub activity · imjustkike')
const contact = `<a href="mailto:imjustkike@gmail.com">imjustkike@gmail.com</a><br>
  <a href="https://github.com/imjustkike">GitHub</a> ·
  <a href="https://linkedin.com/in/imjustkike">LinkedIn</a> ·
  <a href="https://x.com/imjustkike">X</a> ·
  <a href="https://instagram.com/kike.dev">Instagram</a>`
const bio =
  'I started in **graphic design** in Venezuela. Now I build **web and mobile apps** in Madrid.'
const clear = '<br clear="both">'
for (const [design, order] of Object.entries(layouts)) {
  const dir = root + '/' + design
  mkdirSync(dir, { recursive: true })
  const title = (width = '100%', align = '') =>
    tile('brand-' + design, '', 'Kike García · Full-stack developer in Madrid', width, align)
  const parts = {
    brand: title(),
    tools,
    activity,
    contact: `<p align="center">${contact}</p>`,
    bio: '## I’m Kike García.\n\n' + bio,
    menu: links,
  }
  switch (design) {
    case 'orbit':
      parts.menu = `<p>${title('72%', 'right')}\n${links}</p>\n\n${clear}`
      parts.brand = ''
      break
    case 'editorial':
      parts.bio = '## I’m Kike García.\n\n> ' + bio
      parts.menu = '<p align="center">' + menu.join('\n') + '</p>'
      parts.contact = '<hr>\n' + parts.contact + '\n<hr>'
      break
    case 'terminal':
      for (const [key, command] of Object.entries({
        activity: 'git log --graph',
        tools: 'ls stack/',
        bio: 'cat about.md',
        contact: 'cat links.txt',
      })) {
        parts[key] = '`$ ' + command + '`\n\n' + parts[key]
      }
      parts.menu = menu.join('\n')
      break
    case 'bento':
      parts.brand = `<p>${title('72%', 'left')}\n${links}</p>\n\n${clear}`
      parts.menu = ''
      parts.bio = `<table><tr><td width="58%"><strong>I’m Kike García.</strong><br>${bio.replaceAll('**', '')}</td><td>${contact}</td></tr></table>`
      parts.contact = ''
      break
  }
  writeFileSync(
    dir + '/README.md',
    order
      .map((key) => parts[key])
      .filter(Boolean)
      .join('\n\n') + '\n',
  )
}
