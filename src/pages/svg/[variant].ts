import { insights } from '../../shared/insights'
import { orbit } from '../../shared/orbit'
import {
  demo,
  render,
  templates,
  themes,
} from '../../../skills/readme-motion-profile/scripts/render.mjs'
import { languages, messages, type Locale } from '../../shared/messages'
export function getStaticPaths() {
  return languages.flatMap((locale) =>
    ['commits', 'files', 'orbit', ...templates].flatMap((template) =>
      themes.map((theme) => ({
        params: { variant: (locale === 'es' ? 'es-' : '') + template + '-' + theme + '.svg' },
        props: { locale, template, theme },
      })),
    ),
  )
}
export function GET({ props }: { props: { locale: Locale; template: string; theme: string } }) {
  const { locale, template, theme } = props
  return new Response(
    template === 'commits' || template === 'files'
      ? insights(locale, theme, template)
      : template === 'orbit'
        ? orbit(locale, theme)
        : render({ ...demo, locale, role: messages[locale].demoRole }, template, theme),
    { headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' } },
  )
}
