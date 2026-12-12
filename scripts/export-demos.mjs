// Run after astro build. Keep the GitHub examples self-contained.
import { copyFileSync, mkdirSync, writeFileSync } from 'node:fs'
import { layouts, menuAsset } from '../src/shared/layouts.mjs'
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
const menuFor = (design) =>
  ['About', 'GitHub', 'Stack', 'Contact'].map((name) =>
    tile(
      menuAsset(design, name.toLowerCase()),
      name === 'GitHub' ? 'https://github.com/imjustkike' : name.toLowerCase() + '/',
      name + ' ↗',
      design === 'ios' ? '17%' : '23%',
    ),
  )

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
  const menu = menuFor(design)
  const links = menu.join('<br>\n')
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
    menu: menu.join('\n'),
  }
  switch (design) {
    case 'ios':
      parts.tools = tile(
        'ios-tools',
        'stack/',
        'TypeScript · React Native · Expo · Firebase · Node.js · JavaScript',
      )
      parts.bio =
        '<table><tr><td width="45%"><strong>Notes</strong><br>' +
        bio.replaceAll('**', '') +
        '</td><td><strong>Tools</strong><br>' +
        parts.tools +
        '</td></tr></table>'
      parts.tools = ''
      parts.menu = '<p align="center">' + parts.menu + '</p>'
      break
    case 'ai-chat':
      for (const [key, question] of Object.entries({
        bio: 'How did you start?',
        tools: 'What do you use?',
        activity: 'How active are you on GitHub?',
        contact: 'Where can I find you?',
      })) {
        parts[key] =
          '<p align="right"><strong>' +
          question +
          '</strong></p>\n\n' +
          (key === 'bio' ? '> ' + bio : key === 'contact' ? contact : parts[key])
      }
      parts.menu = '<hr>\n' + parts.menu
      break
    case 'pixel-art':
      parts.tools = '**01 · INVENTORY**\n\n' + tools
      parts.bio = '**02 · PLAYER**\n\n' + bio
      parts.activity = '**03 · PROGRESS**\n\n' + activity
      break
    case 'kawaii':
      parts.bio =
        '<p align="center"><strong>♡ Kike García ♡</strong><br>' + bio.replaceAll('**', '') + '</p>'
      parts.menu = '<p align="center">' + parts.menu + '</p>'
      break
    case 'windows-xp':
      parts.tools = '**My tools**\n\n' + tools
      parts.bio =
        '<table><tr><td width="55%"><strong>About.txt</strong><br>' +
        bio.replaceAll('**', '') +
        '</td><td><strong>Contacts</strong><br>' +
        contact +
        '</td></tr></table>'
      parts.contact = ''
      break
    case 'minimalist':
      parts.contact = contact.replace('<br>', ' · ')
      parts.bio = '> ' + bio
      break
    case 'cyberpunk':
      parts.activity = '`// ACTIVITY`\n\n' + activity
      parts.bio = '**ID / KIKE GARCÍA**\n\n' + bio
      parts.contact = '<hr>\n' + contact
      break
    case 'chinoiserie':
      parts.bio = '<p align="center"><em>' + bio.replaceAll('**', '') + '</em></p>'
      parts.menu = '<p align="center">' + parts.menu + '</p>'
      parts.contact = '<hr>\n' + parts.contact
      break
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
