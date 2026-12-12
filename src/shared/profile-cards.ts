import { artwork } from './profile-art'
import type { Locale } from './messages'
import { layouts } from './layouts.mjs'

export const questions = {
  bio: ['How did you start?', '¿Cómo empezaste?'],
  tools: ['What do you use?', '¿Con qué trabajas?'],
  activity: ['How active are you on GitHub?', '¿Qué actividad tienes en GitHub?'],
  contact: ['Where can I find you?', '¿Dónde te encuentro?'],
}

// Dimensions use an 800-unit canvas. Adjacent cards share a baseline on GitHub.
const sizes: Record<string, number[]> = {
  orbit: [800, 166, 800, 94],
  editorial: [594, 208, 800, 78],
  terminal: [456, 178, 328, 178],
  bento: [456, 190, 328, 190],
  'pixel-art': [526, 266, 800, 114],
  kawaii: [392, 186, 392, 186],
  'windows-xp': [592, 158, 800, 104],
  minimalist: [800, 216, 800, 70],
  cyberpunk: [392, 178, 392, 178],
  chinoiserie: [800, 156, 526, 267],
  ios: [392, 268, 800, 94],
  'ai-chat': [800, 236, 800, 202],
}
export const cards = Object.keys(layouts).flatMap((d) =>
  ['bio', 'contact', 'tools'].map((k) => k + '-card-' + d),
)

export function cardMeta(locale: Locale, design: string, part: string) {
  const es = locale === 'es'
  const [bw, bh, cw, ch] = sizes[design]
  const tools: Record<string, number[]> = {
    ios: [392, 268],
    'windows-xp': [592, 118],
    'ai-chat': [800, 208],
    terminal: [800, 136],
    editorial: [800, 90],
    minimalist: [800, 90],
    chinoiserie: [800, 90],
  }
  const [width, height] =
    part === 'bio' ? [bw, bh] : part === 'contact' ? [cw, ch] : (tools[design] ?? [800, 124])
  const name = es ? 'Soy Kike García.' : 'I’m Kike García.'
  const bioText = es
    ? 'Empecé en el diseño gráfico en Venezuela. Hoy creo apps web y móviles en Madrid.'
    : 'I started in graphic design in Venezuela. Now I build web and mobile apps in Madrid.'
  const email = 'imjustkike@gmail.com'
  const sites = [es ? 'Portafolio' : 'Portfolio', 'GitHub', 'LinkedIn', 'X', 'Instagram'].map(
    (s) => s + ' ↗',
  )
  let title =
    part === 'bio'
      ? name + ' ' + bioText
      : part === 'tools'
        ? 'TypeScript · React Native · Expo · Firebase · Node.js · JavaScript'
        : email + ' · ' + sites.join(' · ')
  if (design === 'ai-chat')
    title = questions[part as keyof typeof questions][Number(es)] + ' · ' + title
  return { name, email, sites, title, width, height }
}

export function card(locale: Locale, mode: string, key: string) {
  const [part, d] = key.split('-card-')
  const es = locale === 'es',
    dark = mode === 'dark'
  const bio = part === 'bio',
    tools = part === 'tools'
  const xp = d === 'windows-xp',
    ios = d === 'ios',
    bento = d === 'bento',
    terminal = d === 'terminal',
    pixel = d === 'pixel-art',
    cyber = d === 'cyberpunk',
    cute = d === 'kawaii',
    chat = d === 'ai-chat',
    china = d === 'chinoiserie',
    minimal = d === 'minimalist',
    editorial = d === 'editorial'
  const base = dark ? '#18131c' : '#fff',
    ink = dark ? '#fff' : '#1b1520',
    edge = dark ? '#493d4f' : '#e5dce5'
  const palette: Record<string, string[]> = {
    'pixel-art': ['#6340af', '#e6deff', '#bfa8ff', '#36274e'],
    kawaii: ['#a42367', '#ffecf6', '#ffadd8', '#4b294f'],
    'windows-xp': ['#154caf', '#e5efff', '#98c9ff', '#122c58'],
    cyberpunk: ['#006477', '#dcfbff', '#73fffc', '#10263b'],
    chinoiserie: ['#254f80', '#e7f2fc', '#adcfe5', '#102943'],
    ios: ['#1654b4', '#eaf1ff', '#9fcaff', '#172746'],
    'ai-chat': ['#5842c6', '#f3f1ff', '#c9bdff', '#2b2243'],
  }
  const [accent, tint] = (palette[d] ?? ['#9a1564', '#fff0f8', '#ff9cd8', '#2d2431']).slice(
    dark ? 2 : 0,
  )
  const mono = terminal || pixel || cyber
  const family = mono
    ? 'monospace'
    : china || minimal || editorial
      ? 'Georgia,serif'
      : 'Arial,Helvetica,sans-serif'
  const { name, email, sites, title, width: w, height: h } = cardMeta(locale, d, part)
  let body = ''
  const box = (
    x: number,
    y: number,
    width: number,
    height: number,
    r: number,
    fill: string,
    stroke = 'none',
    sw = 1,
  ) =>
    (body += `<rect x="${x}" y="${y}" width="${width}" height="${height}" rx="${r}" fill="${fill}" stroke="${stroke}" stroke-width="${sw}"/>`)
  const text = (
    x: number,
    y: number,
    size: number,
    value: string,
    color = ink,
    weight = 400,
    center = false,
    extra = '',
  ) =>
    (body += `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" font-weight="${weight}" text-anchor="${center ? 'middle' : 'start'}" ${extra}>${value}</text>`)
  if (xp) {
    body +=
      '<defs><linearGradient id="bar" x2="0" y2="1"><stop stop-color="#69a9ff"/><stop offset=".24" stop-color="#0757e8"/><stop offset=".88" stop-color="#1050c4"/><stop offset="1" stop-color="#1973ff"/></linearGradient></defs>'
    box(1, 1, w - 2, h - 2, 8, base, '#1660cc', 2)
    box(1, 1, w - 2, 34, 7, 'url(#bar)')
    box(1, 23, w - 2, 12, 0, '#1050c4')
    text(
      14,
      24,
      16,
      bio
        ? es
          ? 'Sobre mí.txt'
          : 'About.txt'
        : tools
          ? es
            ? 'Mis herramientas'
            : 'My tools'
          : es
            ? 'Contactos'
            : 'Contacts',
      'white',
      700,
    )
  }
  if (terminal) {
    box(0, 0, 2, h, 0, edge)
    text(
      18,
      19,
      16,
      '$ ' + (bio ? 'cat about.md' : tools ? 'ls stack/' : 'cat links.txt'),
      accent,
      700,
    )
  }
  if (bento) box(1, 1, w - 2, h - 2, 17, bio ? tint : tools ? base : ink, edge)
  if (ios) {
    box(1, 1, w - 2, h - 2, 32, base, edge)
    if (bio || tools) {
      box(22, 20, 22, 22, 6, bio ? '#ffc634' : '#5666f7')
      box(24, 28, 18, 3, 1, 'white')
      box(24, 34, 18, 3, 1, 'white')
      text(52, 37, 16, bio ? (es ? 'Notas' : 'Notes') : es ? 'Herramientas' : 'Tools', ink, 700)
    }
  }
  if (chat) {
    const q = questions[part as keyof typeof questions][Number(es)]
    const width = q.length * 10.4 + 48
    box(w - width, 0, width, 48, 23, '#6145d8')
    box(w - 18, 30, 18, 18, 4, '#6145d8')
    text(w - width / 2, 31, 20, q, 'white', 500, true)
    box(0, 68, bio ? 582 : tools ? 730 : 330, bio || tools ? h - 68 : 58, 24, tint)
    box(0, 68, 24, 24, 5, tint)
  }
  if (tools) {
    if (pixel) {
      box(6, 6, w - 6, h - 6, 0, accent)
      box(2, 2, w - 10, h - 10, 0, base, ink, 3)
    }
    if (cyber) {
      box(0, 0, w, h, 0, tint)
      box(0, 0, 5, h, 0, '#00c6d6')
    }
    if (d === 'orbit') body += '<path d="M0 1H800M0 123H800" stroke="' + edge + '"/>'
    const pad = ios ? 20 : chat ? 22 : terminal ? 18 : 16
    const top = ios ? 54 : xp ? 44 : chat ? 84 : terminal ? 40 : 6
    const inner = artwork(locale, mode, ios ? 'ios-tools' : 'tools')
    body += inner.replace(
      '<svg ',
      `<svg x="${pad}" y="${top}" width="${w - pad * 2 - (chat ? 70 : 0)}" height="${h - top - 8}" `,
    )
  } else if (bio) {
    const centered = cute || china
    const x = centered ? w / 2 : minimal ? 130 : bento || ios || chat ? 22 : terminal || xp ? 16 : 1
    // Baseline and body size in each design's local coordinate system.
    const type: Record<string, number[]> = {
      ios: [92, 21],
      'windows-xp': [66, 19],
      terminal: [60, 17],
      'ai-chat': [111, 24],
      'pixel-art': [70, 22],
      editorial: [62, 29],
      cyberpunk: [37, 19],
      kawaii: [42, 20],
      chinoiserie: [34, 26],
      bento: [45, 21],
      minimalist: [50, 38],
      orbit: [50, 34],
    }
    const [y, fs] = type[d]
    const headline = mono || ios || chat || cute || xp
    if (!minimal)
      text(
        x,
        y,
        headline
          ? cute
            ? 30
            : mono
              ? fs * 1.22
              : 24
          : china
            ? 35
            : editorial
              ? 52
              : bento
                ? 32
                : 51,
        cute ? '♡ ' + name + ' ♡' : pixel || cyber ? name.toUpperCase() : name,
        headline && !cute ? ink : accent,
        headline ? 700 : 400,
        centered,
        headline ? '' : 'font-family="Georgia,serif" font-style="italic" letter-spacing="-1.8"',
      )
    const lines =
      minimal || w < 550 || editorial
        ? es
          ? [
              'Empecé en el diseño gráfico',
              'en Venezuela. Hoy creo apps',
              'web y móviles en Madrid.',
            ]
          : [
              'I started in graphic design',
              'in Venezuela. Now I build',
              'web and mobile apps in Madrid.',
            ]
        : es
          ? ['Empecé en el diseño gráfico en Venezuela.', 'Hoy creo apps web y móviles en Madrid.']
          : [
              'I started in graphic design in Venezuela.',
              'Now I build web and mobile apps in Madrid.',
            ]
    const color = ios || minimal ? ink : accent
    lines.forEach((line, i) => {
      const rich = line.replace(
        /graphic design|diseño gráfico|web and mobile apps|apps web y móviles|web y móviles|apps$|web and mobile/g,
        (m) =>
          '<tspan fill="' +
          color +
          '" font-weight="' +
          (minimal || china || editorial ? 400 : 600) +
          '">' +
          m +
          '</tspan>',
      )
      text(
        x,
        (minimal ? 53 : y + fs * 1.48) + i * fs * 1.32,
        fs,
        rich,
        ink,
        mono || cute || d === 'orbit' ? 600 : 400,
        centered,
        china ? 'font-style="italic"' : 'letter-spacing="-.45"',
      )
    })
  } else {
    if (cute) box(0, 0, w, h, 32, tint)
    if (cyber) box(0, 0, 3, h, 0, '#ff278f')
    if (pixel)
      body +=
        '<path d="M0 2H800" stroke="' + accent + '" stroke-width="4" stroke-dasharray="14 8"/>'
    if (china || editorial)
      body +=
        '<path d="M0 1H' +
        w +
        'M0 ' +
        (h - 1) +
        'H' +
        w +
        (china ? 'M0 5H526M0 262H526' : '') +
        '" stroke="' +
        (china ? accent : edge) +
        '"/>'
    const { inline, left, x, y, links } = contactLayout(d)
    const fg = bento ? base : ink
    text(x, y, mono ? 18 : 22, email, fg, 700, !inline && !left)
    links.forEach(({ cx, cy }, i) =>
      text(cx, cy, mono ? 14 : 16, sites[i], bento ? base : minimal ? ink : accent, 500, true),
    )
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" role="img" font-family="${family}"><title>${title}</title><style>@media(prefers-reduced-motion:no-preference){.card{animation:appear .5s ease-out}}@keyframes appear{from{opacity:.6}}</style><g class="card">${body}</g></svg>`
}

// Use the same coordinates for SVG captions and the web's real, focusable links.
export function contactLayout(d: string) {
  const [, , w, h] = sizes[d]
  const inline = ['windows-xp', 'ios', 'editorial', 'minimalist'].includes(d)
  const left = ['terminal', 'bento', 'cyberpunk', 'ai-chat'].includes(d)
  const x = inline ? 18 : left ? 20 : w / 2
  const y =
    ({ 'windows-xp': 76, 'ai-chat': 105, terminal: 70, 'pixel-art': 55 } as Record<string, number>)[
      d
    ] ?? (inline ? h / 2 + 7 : w < 600 ? h / 2 - 12 : 32)
  const widths = [104, 88, 100, 54, 112]
  const links = widths.map((width, i) => {
    const start = w < 420 && i >= 3 ? 3 : 0
    const total = widths.slice(start, w < 420 && !start ? 3 : 5).reduce((a, b) => a + b)
    const origin = inline ? 534 - total / 2 : left ? x : (w - total) / 2
    const cx = origin + widths.slice(start, i).reduce((a, b) => a + b, 0) + width / 2
    const cy = y + (inline ? 0 : 38) + (start ? 28 : 0)
    return {
      cx,
      cy,
      style: `--x:${(100 * (cx - width / 2)) / w}%;--y:${(100 * (cy - 20)) / h}%;--w:${(100 * width) / w}%;--h:${2800 / h}%`,
    }
  })
  return { x, y, left, inline, links }
}
