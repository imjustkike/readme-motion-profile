import { messages, type Locale } from './messages'

// Git snapshot of imjustkike/imjustkike. Counts from git log --format=%as
// (author year) and git ls-files src/ (.ts and .tsx grouped together).
export const revision = 'df83d4278865029c30c0f40a62ccb24f4d6e3cba'
const commits = [2, 8, 0, 4, 23]
const files = [
  ['Astro', 31, '#ff78ca'],
  ['TS / TSX', 22, '#9462ec'],
  ['CSS', 4, '#47b9ad'],
  ['JSON', 1, '#e79539'],
] as const
const total = files.reduce((n, [, count]) => n + count, 0)

export const totalFiles = total
export const totalCommits = commits.reduce((sum, n) => sum + n, 0)

export function insights(locale: Locale, theme: string, chartName: string) {
  const t = messages[locale]
  const dark = theme === 'dark'
  const ink = dark ? '#fff' : '#1b1520'
  const bg = dark ? '#241d29' : '#fff3fa'
  const accent = dark ? '#ff93d6' : '#ff78ca'
  const bars = commits
    .map((count, i) => {
      const h = Math.round(count * 4.8)
      return `<g transform="translate(${52 + i * 69} 198)">
    <rect x="-18" y="-112" width="36" height="112" rx="6" fill="${ink}" opacity=".06"/>
    <rect class="bar" style="animation-delay:${i * 85}ms" x="-18" y="-${h}" width="36" height="${h}" rx="6" fill="${accent}"/>
    <text y="-${h + 9}" font-weight="bold">${count}</text><text y="29">${2022 + i}</text></g>`
    })
    .join('')
  const circumference = 2 * Math.PI * 63
  let offset = 0
  const arcs: string[] = []
  const chart = files
    .map(([label, count, color], i) => {
      const length = (count / total) * circumference
      const arc = `<circle transform="rotate(-90 508 143)" cx="508" cy="143" r="63" stroke="${color}" stroke-dasharray="${length} ${circumference}" stroke-dashoffset="-${offset}" stroke-width="21" fill="none"/>`
      offset += length
      arcs.push(arc)
      return `<g transform="translate(614 ${95 + 35 * i})"><circle r="7" fill="${color}"/><text x="17" y="6">${label}</text><text x="157" y="6" font-weight="bold" text-anchor="end">${count}</text></g>`
    })
    .join('')
  const history = chartName === 'commits'
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${history ? '0 0 380 254' : '394 0 406 254'}" font-family="Arial, Helvetica, sans-serif" font-size="19" role="img" fill="${ink}">
    <title>${history ? t.altCommits : t.altFiles}</title>
    <style>
    @media(prefers-reduced-motion:no-preference){
      .bar{transform-box:fill-box;transform-origin:bottom;animation:grow .8s cubic-bezier(.16,1,.3,1) backwards}
      .ring{transform-origin:508px 143px;animation:turn 1.15s cubic-bezier(.16,1,.3,1)}
    }
    @keyframes grow{from{transform:scaleY(.08)}}
    @keyframes turn{from{transform:rotate(-110deg)}}
    </style>
    <rect x="${history ? 0 : 394}" width="${history ? 380 : 406}" height="254" rx="18" fill="${bg}"/>
    <text x="${history ? 24 : 419}" y="41" font-size="24" font-weight="bold">${history ? totalCommits + ' commits' : t.files}</text>
    ${
      history
        ? `<g text-anchor="middle">${bars}</g>`
        : `<g class="ring">${arcs.join('')}</g>
    ${chart}
    <text x="508" y="155" text-anchor="middle" font-weight="bold" font-size="36">${total}</text>`
    }
  </svg>`
}
