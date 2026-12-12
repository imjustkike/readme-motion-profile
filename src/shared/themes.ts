const colors = {
  light: {
    scheme: 'light',
    paper: '#f8f8f3',
    ink: '#191916',
    line: '#c9c9bf',
    muted: '#51514c',
    surface: '#ffffff',
    stage: '#e6e5dd',
    red: '#ff572d',
    focus: '#373dbb',
  },
  dark: {
    scheme: 'dark',
    paper: '#151513',
    ink: '#faf8ee',
    line: '#474744',
    muted: '#c9c9c1',
    surface: '#20201e',
    stage: '#30302c',
    red: '#ff7954',
    focus: '#aaaaff',
  },
  forest: {
    scheme: 'dark',
    paper: '#07332c',
    ink: '#f1fff5',
    line: '#417269',
    muted: '#c0dfd4',
    surface: '#0b4035',
    stage: '#165446',
    red: '#ceff8a',
    focus: '#bcffdf',
  },
} as const
export const ids = Object.keys(colors) as (keyof typeof colors)[]
function rules({ scheme, ...palette }: (typeof colors)[keyof typeof colors]) {
  return (
    'color-scheme:' +
    scheme +
    ';' +
    Object.entries(palette)
      .map(([k, v]) => '--' + k + ':' + v + ';')
      .join('')
  )
}
export const theme_styles =
  ':root{' +
  rules(colors.light) +
  '}@media(prefers-color-scheme:dark){:root:not([data-theme]){' +
  rules(colors.dark) +
  '}}' +
  ids.map((id) => ':root[data-theme="' + id + '"]{' + rules(colors[id]) + '}').join('')
