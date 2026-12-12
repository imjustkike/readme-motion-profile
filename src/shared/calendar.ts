type Day = { date: string; count: number }
const dayMs = 86400000
// Daily author dates in imjustkike/imjustkike at df83d42, including zero days.
const snapshot: Record<string, number> = {
  '2025-12-20': 1,
  '2025-12-22': 1,
  '2025-12-25': 1,
  '2026-09-13': 1,
  '2026-09-20': 3,
  '2026-10-03': 1,
  '2026-10-04': 1,
  '2026-10-10': 1,
  '2026-10-16': 2,
  '2026-12-12': 14,
}
export const repoDays = Array.from({ length: 364 }, (_, i) => {
  const date = new Date(Date.UTC(2025, 11, 14) + i * dayMs).toISOString().slice(0, 10)
  return { date, count: snapshot[date] ?? 0 }
})
export function validateDays(data: unknown): Day[] {
  if (!Array.isArray(data) || data.length < 364 || data.length > 371)
    throw Error('Incomplete contribution calendar')
  return data.map(({ date, count }, i) => {
    if (
      typeof date !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(date) ||
      new Date(date).toISOString().slice(0, 10) !== date ||
      !Number.isSafeInteger(count) ||
      count < 0 ||
      count > 1000000 ||
      (i && Date.parse(date) - Date.parse(data[i - 1].date) !== dayMs)
    )
      throw Error('Invalid contribution day')
    return { date, count }
  })
}
export async function fetchDays() {
  const res = await fetch('https://github-contributions-api.jogruber.de/v4/imjustkike?y=last', {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    signal: AbortSignal.timeout(4500),
  })
  if (!res.ok) throw Error('Contribution calendar unavailable')
  return validateDays((await res.json()).contributions)
}
export function activity(days: Day[], es: boolean, dark: boolean, live: boolean) {
  const colors = dark
    ? ['#352839', '#784469', '#b45795', '#f979c8', '#ffbde8']
    : ['#f1e8f0', '#ffc5e8', '#ff83ce', '#da409b', '#92165f']
  const ink = dark ? '#fff' : '#201524'
  const offset = new Date(days[0].date).getUTCDay()
  const width = Math.ceil((days.length + offset) / 7) * 16
  const month = new Intl.DateTimeFormat(es ? 'es' : 'en', { month: 'short', timeZone: 'UTC' })
  const count = days.reduce((sum, d) => sum + d.count, 0)
  const heading = count + ' ' + (live ? (es ? 'contribuciones' : 'contributions') : 'commits')
  const context = live ? '@imjustkike' : 'imjustkike/imjustkike'
  const dates = days[0].date + ' — ' + days[days.length - 1].date
  const cells = days
    .map(({ count, date }, i) => {
      const x = Math.floor((offset + i) / 7) * 16,
        y = ((offset + i) % 7) * 16
      const level = count >= 15 ? 4 : count >= 8 ? 3 : count >= 4 ? 2 : count ? 1 : 0
      const label =
        date.endsWith('-01') && x + 38 < width
          ? `<text x="${x}" y="-10" font-size="15">${month.format(new Date(date))}</text>`
          : ''
      return (
        label +
        `<rect x="${x}" y="${y}" width="13" height="13" rx="3" fill="${colors[level]}"><title>${date} · ${count}</title></rect>`
      )
    })
    .join('')
  const title = heading + ' · ' + context + ' · ' + dates
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 218" font-family="Arial, Helvetica,sans-serif" fill="${ink}" role="img">
 <title>${title}</title>
 <style>@media(prefers-reduced-motion:no-preference){.scan{animation:scan 1.8s ease-out backwards}}@keyframes scan{from{transform:scaleX(0)}}</style>
 <text y="29" font-size="30" font-weight="700" letter-spacing="-1">${heading}</text>
 <text x="${width - 4}" y="27" text-anchor="end" font-family="monospace" font-size="18">${context} ↗</text>
 <defs><clipPath id="window"><rect class="scan" y="-28" width="${width}" height="149"/></clipPath></defs>
 <g transform="translate(0 70)"><g clip-path="url(#window)">${cells}</g></g>
 <text y="210" font-size="16">${dates}</text>
 <g transform="translate(${width - 150} 196)" font-size="15"><text x="-10" y="13" text-anchor="end">${es ? 'Menos' : 'Less'}</text>${colors.map((c, i) => `<rect x="${i * 17}" width="14" height="14" rx="3" fill="${c}"/>`).join('')}<text x="92" y="13">${es ? 'Más' : 'More'}</text></g></svg>`
  return { title, svg }
}

// Apply the same frame to the dated GitHub snapshot and live browser updates.
export function calendarFrame(key: string, svg: string, dark: boolean, es: boolean) {
  if (key === 'activity') return svg
  const line = dark ? '#493d4f' : '#e5dce5'
  const title = svg.match(/<title>(.*?)<\/title>/)![1]
  const chat = key === 'activity-ai-chat',
    terminal = key === 'activity-terminal'
  const top = chat ? 68 : terminal ? 40 : 18
  const label = es ? '¿Qué actividad tienes en GitHub?' : 'How active are you on GitHub?'
  const frame = chat
    ? `<rect x="424" width="408" height="48" rx="23" fill="#6145d8"/><text x="628" y="32" fill="#fff" text-anchor="middle" font-family="Arial,sans-serif" font-size="21">${label}</text>`
    : terminal
      ? `<text x="18" y="19" font-family="monospace" font-size="16" font-weight="bold" fill="${dark ? '#ff9dda' : '#9a1564'}">$ git log --graph</text>`
      : `<rect x="1" y="1" width="830" height="248" rx="${key === 'activity-ios' ? 32 : 16}" fill="${dark ? '#18131c' : '#fff'}" stroke="${line}"/>`
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 832 ${top + 232}"><title>${title}</title>${frame}${svg.replace('<svg ', `<svg x="${terminal ? 0 : 18}" y="${top}" width="${terminal ? 832 : 796}" height="218" `)}</svg>`
}
