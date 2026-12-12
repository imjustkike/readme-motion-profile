import { scenes, sceneLink } from './scenes'
import { layouts, menuAsset } from './layouts.mjs'
import { messages, type Locale } from './messages'

const assets = import.meta.glob<string>('../artwork/*.svg', {
  query: '?raw',
  import: 'default',
  eager: true,
})
function asset(name: string, x: number, y: number, w: number, h: number) {
  return assets['../artwork/' + name + '.svg'].replace(/<svg\b[^>]*>/, (tag) =>
    tag
      .replace(/ (width|height)="[^"]*"/g, '')
      .replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" `),
  )
}
export const menu = {
  about: ['About', 'Sobre mí'],
  github: ['GitHub', 'GitHub'],
  stack: ['Stack', 'Stack'],
  contact: ['Contact', 'Contacto'],
}
export const styles = Object.keys(layouts)
export const components = [
  ...styles.map((s) => 'brand-' + s),
  ...new Set(styles.flatMap((design) => Object.keys(menu).map((k) => menuAsset(design, k)))),
  'tools',
  'ios-tools',
]
export function artwork(locale: Locale, mode: string, key: string): string {
  const dark = mode === 'dark'
  const ink = dark ? '#ffffff' : '#1b1520',
    bg = dark ? '#18131c' : '#ffffff',
    line = dark ? '#534258' : '#e4d7e3',
    pink = dark ? '#ff93d6' : '#ff78ca',
    link = dark ? '#ff9dda' : '#9a1564'
  const role = messages[locale].demoRole
  const frame = (
    w: number,
    h: number,
    title: string,
    body: string,
  ) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" fill="${ink}" font-family="Arial, Helvetica, sans-serif">
 <title>${title}</title>
 <style>
 @media(prefers-reduced-motion:no-preference){
 .swirl{animation:swirl 14s linear infinite}
 .drift{animation:drift 4s ease-in-out infinite}
 .pulse{animation:pulse 2.4s ease-in-out infinite}
 .draw{animation:draw 1.5s cubic-bezier(.16,1,.3,1) backwards;stroke-dasharray:1100}
 .enter{animation:enter .72s cubic-bezier(.16,1,.3,1) backwards}
 }
 @keyframes swirl{to{transform:rotate(360deg)}}
 @keyframes drift{50%{transform:translate(5px,-5px)}}
 @keyframes pulse{50%{opacity:.3}}
 @keyframes draw{from{stroke-dashoffset:1100}}
 @keyframes enter{from{transform:translateY(9px);opacity:.45}}
 </style>${body}</svg>`
  const arrow = (x: number, y: number, color: string) =>
    `<g transform="translate(${x} ${y})"><path class="drift" d="M0 19 19 0M1 0h18v18" stroke="${color}" stroke-width="3.5" fill="none"/></g>`
  if (key === 'ios-tools') {
    const apps = [
      ['typescript', 'TypeScript'],
      ['react', 'React Native'],
      ['expo', 'Expo'],
      ['firebase', 'Firebase'],
      ['node', 'Node.js'],
      ['javascript', 'JavaScript'],
    ]
    return frame(
      360,
      200,
      apps.map(([, label]) => label).join(' · '),
      apps
        .map(
          ([icon, label], i) =>
            `<g transform="translate(${60 + 120 * (i % 3)} ${35 + Math.floor(i / 3) * 102})">
       <g class="enter" style="animation-delay:${i * 85}ms"><rect x="-32" y="-32" width="64" height="64" rx="16" stroke="#dedfee" fill="#fff"/>
       ${asset(icon, -21, -21, 42, 42)}
       <text y="54" text-anchor="middle" font-size="15" font-weight="600">${label}</text></g></g>`,
        )
        .join(''),
    )
  }
  if (key.startsWith('ios-') || key.startsWith('bento-')) {
    const [design, item] = key.split('-')
    const part = item as keyof typeof menu
    const index = Object.keys(menu).indexOf(part)
    const label = menu[part][Number(locale === 'es')]
    // Slice the dock into four individually linked images, including the home indicator.
    if (design === 'ios')
      return frame(
        200,
        204,
        label,
        `
      <rect x="${-index * 200}" width="800" height="204" rx="44" fill="${dark ? '#172746' : '#eaf1ff'}"/>
      <g transform="translate(20 12)">${sceneLink('ios', label, dark, index)}</g>
      <rect x="${292 - index * 200}" y="187" width="216" height="6" rx="3" fill="${ink}"/>`,
      )
    const inner = artwork(locale, mode, part).replace(
      '<svg ',
      '<svg x="14" y="5" width="212" height="56" ',
    )
    return frame(
      240,
      68,
      label,
      `<rect y="${-68 * index}" width="240" height="272" rx="18" fill="${dark ? '#2d2431' : '#fff0f8'}"/>${inner}`,
    )
  }
  const scene = Object.keys(scenes).find((name) => key.startsWith(name + '-'))
  if (scene) {
    const part = key.slice(scene.length + 1) as keyof typeof menu
    const label = menu[part][locale === 'es' ? 1 : 0]
    return frame(
      scene === 'ios' ? 160 : 240,
      scene === 'ios' ? 158 : 64,
      label,
      sceneLink(scene, label, dark, Object.keys(menu).indexOf(part)),
    )
  }
  if (key in menu) {
    const label = menu[key as keyof typeof menu][locale === 'es' ? 1 : 0]
    return frame(
      240,
      64,
      label,
      `<text x="1" y="44" font-size="38" font-weight="700" letter-spacing="-1.7" fill="${link}">${label}</text><path d="M1 63H239" stroke="${line}" stroke-width="2"/>${arrow(210, 23, link)}`,
    )
  }
  if (key === 'tools') {
    const tools = ['typescript', 'react', 'expo', 'firebase', 'node', 'javascript']
    return frame(
      720,
      80,
      'TypeScript · React Native · Expo · Firebase · Node.js · JavaScript',
      tools
        .map(
          (name, i) =>
            `<g transform="translate(${i * 120 + 60} 40)"><g class="enter" style="animation-delay:${i * 65}ms">${asset(name, -23, -32, 46, 46)}<text text-anchor="middle" y="36" font-size="15" font-weight="600">${['TypeScript', 'React Native', 'Expo', 'Firebase', 'Node.js', 'JavaScript'][i]}</text></g></g>`,
        )
        .join(''),
    )
  }
  const logo = (x: number, y: number, w: number, color = ink) =>
    `<g class="enter">${asset('logo_dark', x, y, w, (w * 32) / 125).replaceAll('#171717', color)}</g>`
  const star = `<path class="swirl" d="M0-39Q5-5 39 0Q5 5 0 39Q-5 5-39 0Q-5-5 0-39Z" fill="${pink}" stroke="#201420" stroke-width="3"/>`
  const meta = `<g font-family="monospace" font-size="19" font-weight="bold"><circle class="pulse" cx="11" cy="18" r="8" fill="${pink}"/><text x="32" y="25">${role.toUpperCase()}</text><text x="792" y="25" text-anchor="end">MADRID, ES</text></g>`
  const draw = scenes[key.slice('brand-'.length)]
  if (draw)
    return frame(
      800,
      290,
      'Kike García · ' + role + ' · Madrid, ES',
      draw({ role, logo, dark, es: locale === 'es' }),
    )
  let body = ''
  switch (key) {
    case 'brand-orbit':
      body = `${meta}<path d="M0 77H800M0 225H800M110 42V267M690 42V267" stroke="${line}" stroke-dasharray="5 6" stroke-width="2"/>
 <g fill="${pink}" stroke="${ink}">${[110, 690].map((x) => [77, 225].map((y) => `<rect x="${x - 6}" y="${y - 6}" width="12" height="12"/>`).join('')).join('')}</g>
 <path d="M45 218C-28 91 745-22 751 102" fill="none" stroke="${pink}" stroke-width="3"/>
 ${logo(110, 77, 580)}
 <g fill="none" stroke-linecap="round"><path d="M45 218C83 345 772 198 751 102" stroke="#201420" stroke-width="12"/><path class="draw" d="M45 218C83 345 772 198 751 102" stroke="${pink}" stroke-width="7"/></g>
 <g transform="translate(630 180)">${star}</g><g class="drift" stroke="#201420" stroke-width="3" fill="${pink}"><path d="M147 205l18 47 8-18 20-7Z"/><rect x="179" y="236" width="82" height="40" rx="10"/><path d="m205 246-10 10 10 10m12 1 7-22m10 1 10 10-10 10" fill="none"/></g>${arrow(760, 244, ink)}`
      break
    case 'brand-editorial':
      body = `<path d="M0 2H800M0 242H800" stroke="${ink}" stroke-width="4"/>${logo(2, 35, 690)}
 <g transform="translate(742 72)">${star}</g><text x="0" y="279" font-family="Georgia,serif" font-style="italic" font-size="32">${role}</text><text x="797" y="278" text-anchor="end" font-family="monospace" font-size="20">MADRID / ES</text><path class="draw" d="M0 219Q314 198 645 217" stroke="${pink}" stroke-width="7" fill="none"/>`
      break
    case 'brand-terminal':
      body = `<rect width="800" height="290" rx="18" fill="#17101e"/><g fill="${pink}"><circle cx="32" cy="27" r="7"/><circle cx="55" cy="27" r="7" opacity=".7"/><circle cx="78" cy="27" r="7" opacity=".4"/></g>
 <g fill="#fff" font-family="monospace" font-size="23"><text x="765" y="35" text-anchor="end">~/imjustkike</text><text x="32" y="87" fill="${pink}">$ whoami</text>${logo(32, 109, 435, '#fff')}<text x="32" y="264">${role} · Madrid, ES</text></g><path d="M598 111l61 52-61 51" stroke="${pink}" stroke-width="17" fill="none"/><rect class="pulse" x="669" y="207" width="83" height="14" fill="${pink}"/>`
      break
    default:
      body = `<rect width="553" height="212" rx="20" fill="${pink}"/>${logo(30, 43, 492, '#1b1520')}<rect y="224" width="553" height="66" rx="16" fill="${ink}"/><text x="24" y="266" fill="${bg}" font-size="26" font-weight="bold">${role}</text><rect x="565" width="235" height="290" rx="20" fill="${dark ? '#362845' : '#efe6ff'}"/><g transform="translate(682 124)"><g class="swirl">${Array.from({ length: 12 }, (_, i) => `<ellipse rx="92" ry="33" fill="none" stroke="${ink}" stroke-width="2" transform="rotate(${i * 15})"/>`).join('')}</g><circle r="23" fill="${pink}"/></g><text x="682" y="264" font-size="22" text-anchor="middle" font-family="monospace">MADRID, ES</text>`
  }
  return frame(800, 290, 'Kike García · ' + role + ' · Madrid, ES', body)
}
