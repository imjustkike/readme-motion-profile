import { artwork, components } from '../../shared/profile-art'
import { activity, fetchDays, repoDays } from '../../shared/calendar'
import { languages, type Locale } from '../../shared/messages'
let request: ReturnType<typeof fetchDays> | undefined
export function getStaticPaths() {
  return languages.flatMap((locale) =>
    [...components, 'activity'].flatMap((key) =>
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
  if (key === 'activity') {
    const days = await (request ??= fetchDays()).catch(() => repoDays)
    svg = activity(days, locale === 'es', mode === 'dark', days !== repoDays).svg
  } else svg = artwork(locale, mode, key)
  return new Response(svg, { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } })
}
