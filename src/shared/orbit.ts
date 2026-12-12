import { messages, type Locale } from './messages'

// Standalone artwork for GitHub. All copy comes from the site's translations.
export function orbit(locale: Locale, theme: string) {
  const dark = theme === 'dark'
  const ink = dark ? '#ffffff' : '#121016'
  const paper = dark ? '#121016' : '#ffffff'
  const accent = dark ? '#ff93d6' : '#ff78ca'
  const role = messages[locale].demoRole
  const lines = Array.from(
    { length: 17 },
    (_, i) => `<ellipse rx="101" ry="39" transform="rotate(${i * 10.588})"/>`,
  ).join('')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 340" role="img" aria-labelledby="title" font-family="Arial, Helvetica, sans-serif" fill="${ink}">
  <title id="title">Kike García · ${role} · Madrid, ES</title>
  <style>
    @media (prefers-reduced-motion:no-preference) {
      .rosette {animation:turn 30s linear infinite}
      .satellite {animation:travel 9s linear infinite reverse}
      .trace {animation:draw 1.4s cubic-bezier(.2,.8,.2,1)}
    }
    @keyframes travel {from {transform:rotate(0deg) translateX(171px) rotate(0deg)} to {transform:rotate(360deg) translateX(171px) rotate(-360deg)}}
    @keyframes turn {to {transform:rotate(360deg)}}
    @keyframes draw {from {stroke-dashoffset:405}}
  </style>
  <rect width="800" height="340" fill="${paper}"/>
  <g font-family="monospace" font-size="18" letter-spacing="1">
    <text x="40" y="52">@imjustkike</text>
    <text x="40" y="301">Madrid, ES</text>
  </g>
  <text x="35" y="161" font-size="83" font-weight="700" letter-spacing="-5">Kike García</text>
  <text x="40" y="211" font-size="29" letter-spacing="-1">${role}</text>
  <path class="trace" d="M40 251H445" stroke="${ink}" stroke-width="2" stroke-dasharray="405"/>
  <g transform="translate(618 170)">
    <circle r="116" fill="${accent}"/>
    <g class="rosette" stroke="#211522" stroke-width="1.8" fill="none">${lines}</g>
    <circle r="18" fill="#211522"/>
    <g transform="rotate(-38)"><ellipse rx="171" ry="65" fill="none" stroke="${ink}" stroke-width="2"/>
      <g transform="scale(1 .38)"><g class="satellite" transform="translate(171 0)"><circle r="8" transform="scale(1 2.63)"/></g></g>
    </g>
  </g>
</svg>`
}
