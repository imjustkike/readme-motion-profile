import { cards, card } from '../../shared/profile-cards'
import { artwork, components } from '../../shared/profile-art'
import { calendarAsset, layouts } from '../../shared/layouts.mjs'
import { activity, calendarFrame, repoDays } from '../../shared/calendar'
import { languages, type Locale } from '../../shared/messages'
const calendars = new Set(Object.keys(layouts).map(calendarAsset))
export function getStaticPaths() {
  return languages.flatMap((locale) =>
    [...components, ...cards, ...calendars].flatMap((key) =>
      ['light', 'dark'].map((mode) => ({
        params: { part: [locale, key, mode].join('-') + '.svg' },
        props: { key, locale, mode },
      })),
    ),
  )
}
export async function GET({ props }: { props: { locale: Locale; key: string; mode: string } }) {
  const { key, locale, mode } = props
  let svg: string
  if (calendars.has(key)) {
    const es = locale === 'es',
      dark = mode === 'dark'
    svg = calendarFrame(key, activity(repoDays, es, dark, false).svg, dark, es)
  } else if (cards.includes(key)) svg = card(locale, mode, key)
  else svg = artwork(locale, mode, key)
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } })
}
