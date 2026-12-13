import { messages, paths, type Locale, type Route } from './messages'

export const repository = 'https://github.com/imjustkike/readme-motion-profile'
type Page = Route | 'demos'

const titles: Record<Locale, Record<Page, string>> = {
  en: {
    '': 'AI skill for animated GitHub profiles',
    demos: '12 animated GitHub profile README examples',
    docs: 'Install the skill and create a GitHub README',
    'docs/requirements': 'GitHub profile README requirements',
    'docs/workflow': 'AI skill for Claude Code, Codex and Antigravity',
    'docs/configuration': 'GitHub profile README prompts and examples',
    'docs/design': 'Design an animated GitHub profile with SVG',
    'docs/deployment': 'Publish README images with GitHub or Astro',
    'docs/troubleshooting': 'Fix GitHub README images and theme issues',
  },
  es: {
    '': 'Skill de IA para animar tu perfil de GitHub',
    demos: '12 ejemplos de README animados para GitHub',
    docs: 'Instala la skill y crea tu README de GitHub',
    'docs/requirements': 'Requisitos del README de perfil en GitHub',
    'docs/workflow': 'Skill para Claude Code, Codex y Antigravity',
    'docs/configuration': 'Prompts para tu README de perfil en GitHub',
    'docs/design': 'Diseña tu perfil de GitHub con SVG animados',
    'docs/deployment': 'Publica tus imágenes con GitHub o Astro',
    'docs/troubleshooting': 'Soluciona problemas de imágenes en GitHub',
  },
}

export function metadata(locale: Locale, path: Page, site: URL, url: (route: Page) => string) {
  const t = messages[locale]
  const es = locale === 'es'
  const canonical = url(path)
  const name = titles[locale][path]
  const title = path ? name + ' — README Motion' : 'README Motion — ' + name
  const description = path === 'demos' ? t.galleryIntro : t.descriptions[paths.indexOf(path)]
  const socialImage = new URL('/social/' + locale + '.png', site).href
  const website = { '@id': new URL('/#website', site).href }
  const crumbs: Page[] = path.startsWith('docs/') ? ['', 'docs', path] : ['', path]
  const structured = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        ...website,
        name: 'README Motion',
        alternateName: 'README Motion Profile',
        url: site.href,
        inLanguage: ['en', 'es'],
      },
      {
        '@type': path === 'demos' ? 'CollectionPage' : 'WebPage',
        '@id': canonical + '#page',
        url: canonical,
        name: path ? name : title,
        description,
        inLanguage: locale,
        image: socialImage,
        isPartOf: website,
        ...(path
          ? { breadcrumb: { '@id': canonical + '#breadcrumb' } }
          : {
              mainEntity: {
                '@type': 'SoftwareSourceCode',
                name: 'README Motion Profile',
                codeRepository: repository,
                license: repository + '/blob/main/LICENSE',
                author: {
                  '@type': 'Person',
                  name: 'Kike García',
                  url: 'https://www.imjustkike.com/',
                },
              },
            }),
      },
      ...(path
        ? [
            {
              '@type': 'BreadcrumbList',
              '@id': canonical + '#breadcrumb',
              itemListElement: crumbs.map((route, i) => ({
                '@type': 'ListItem',
                position: i + 1,
                name:
                  route === 'demos'
                    ? t.gallery
                    : route === 'docs' && path !== route
                      ? t.docs
                      : t.nav[paths.indexOf(route)],
                item: url(route),
              })),
            },
          ]
        : []),
    ],
  }
  return {
    canonical,
    description,
    socialImage,
    title,
    imageAlt: es
      ? 'README Motion · Tu perfil de GitHub, en movimiento.'
      : 'README Motion · Your GitHub profile, in motion.',
    json: JSON.stringify(structured).replaceAll('<', '\\u003c'),
  }
}
