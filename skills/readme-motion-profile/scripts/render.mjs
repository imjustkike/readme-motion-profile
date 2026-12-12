export const templates = ['editorial', 'terminal', 'bento']
export const themes = ['light', 'dark']
export const demo = {
  name: 'Kike García',
  role: 'Full-stack developer',
  location: 'Madrid, ES',
  website: 'https://www.imjustkike.com/',
}
const xml = (s) =>
  s
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
function https(value) {
  const url = new URL(value)
  if (
    url.protocol !== 'https:' ||
    url.username ||
    url.password ||
    url.search ||
    url.hash ||
    /^(localhost|127\.|0\.0\.0\.0|\[::1\])/i.test(url.hostname)
  )
    throw Error('Use a public HTTPS URL without credentials, query or fragment')
  return url.href
}
export function normalize(input) {
  const profile = {}
  for (const [key, limit] of Object.entries({ name: 24, role: 34, location: 20 })) {
    const value = input[key]
    if (
      typeof value !== 'string' ||
      !value.trim() ||
      [...value].length > limit ||
      /[\x00-\x1f]/.test(value)
    )
      throw Error(key + ' must contain 1–' + limit + ' printable characters')
    profile[key] = xml(value.trim())
  }
  return profile
}
export function snippet(input, template, base) {
  if (!templates.includes(template)) throw Error('Unknown template')
  const { name, role, location } = normalize(input)
  const root = base === './assets/' ? base : https(base).replace(/\/?$/, '/')
  return `<a href="${https(input.website)}">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="${root}${template}-dark.svg">
    <img src="${root}${template}-light.svg" width="100%" height="260" alt="${name} · ${role} · ${location}">
  </picture>
</a>`
}
export function render(input, template, theme) {
  if (!templates.includes(template) || !themes.includes(theme)) throw Error('Invalid variant')
  const { name, role, location } = normalize(input)
  const dark = theme === 'dark'
  const [ink, paper, accent, soft] = dark
    ? ['#faf7ed', '#191917', '#ff6037', '#323230']
    : ['#191917', '#f9f7ef', '#ff5127', '#e8e5da']
  const text = (x, y, size, value, extra = '') =>
    `<text x="${x}" y="${y}" font-size="${size}" ${extra}>${value}</text>`
  const shapes = Array.from(
    { length: 16 },
    (_, i) =>
      `<rect x="-9" y="-109" width="18" height="76" rx="3" transform="rotate(${i * 22.5})"/>`,
  ).join('')
  const art = `<g transform="translate(658 172)"><g class="spin" fill="${accent}">${shapes}</g><circle r="19"/></g>`
  const large = Math.min(94, Math.floor(800 / [...input.name].length))
  const editorial = `
    <path d="M32 61H768M32 282H768" opacity=".4" stroke="currentColor"/>
    ${text(32, 40, 18, input.locale === 'es' ? '01 / PERFIL' : '01 / PROFILE', 'class="mono"')}
    ${text(768, 40, 18, location, 'text-anchor="end" class="mono"')}
    ${art}
    <g class="rise">${text(27, 182, large, name, 'font-weight="700" letter-spacing="-0.05em"')}
    ${text(32, 236, 26, role)}</g>
    <path d="M33 311h430" stroke="${accent}" stroke-width="8" class="line" pathLength="1"/>
    ${text(768, 319, 20, '↗', 'text-anchor="end"')}`
  const terminal = `
    <rect x="28" y="24" width="744" height="292" rx="14" fill="${soft}"/>
    <g fill="${accent}"><circle cx="60" cy="55" r="7"/><circle cx="85" cy="55" r="7" opacity=".65"/><circle cx="110" cy="55" r="7" opacity=".3"/></g>
    <g class="mono">
    ${text(741, 62, 18, location, 'text-anchor="end"')}
    ${text(56, 112, 22, '$ whoami')}
    <g class="rise">${text(54, 181, Math.min(59, 1050 / input.name.length), name, 'font-weight="bold"')}
    ${text(56, 232, 26, role)}</g>
    ${text(56, 284, 24, '&gt;')}<rect class="blink" x="85" y="262" width="14" height="26" fill="${accent}"/></g>`
  const bento = `
    <rect x="16" y="16" width="507" height="194" rx="24" fill="${soft}"/>
    <rect x="16" y="222" width="507" height="102" rx="24" fill="${accent}"/>
    <rect x="535" y="16" width="249" height="308" rx="24" fill="${soft}"/>
    <g class="rise">${text(44, 68, 20, location, 'class="mono"')}
    ${text(40, 158, Math.min(76, 720 / input.name.length), name, 'font-weight="bold" letter-spacing="-0.045em"')}
    ${text(44, 282, Math.min(28, 720 / input.role.length), role, 'fill="#161616" font-weight="bold"')}</g>
    ${art}`
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 800 340" color="${ink}" fill="currentColor" font-family="Arial, Helvetica, sans-serif">
  <title>${name} · ${role} · ${location}</title>
  <style>
  .mono{font-family:monospace}
  @media (prefers-reduced-motion:no-preference) {
    .spin{animation:spin 24s linear infinite}
    .rise{animation:rise .75s cubic-bezier(.16,1,.3,1)}
    .blink{animation:blink 1.25s steps(2) infinite}
    .line{stroke-dasharray:1;animation:draw 1.2s ease-out}
  }
  @keyframes spin{to{transform:rotate(360deg)}}
  @keyframes rise{from{transform:translateY(12px);opacity:0}}
  @keyframes blink{50%{opacity:0}}
  @keyframes draw{from{stroke-dashoffset:1}}
  </style>
  <rect width="800" height="340" rx="12" fill="${paper}"/>
  ${{ editorial, terminal, bento }[template].trim()}
</svg>`
}
