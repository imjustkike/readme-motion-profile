const colors = {
  light: {
    scheme: 'light',
    paper: '#ffffff',
    ink: '#1b1520',
    line: '#e5dce5',
    muted: '#5f5561',
    surface: '#ffffff',
    stage: '#fff0f8',
    accent: '#ff78ca',
    focus: '#ad126c',
  },
  dark: {
    scheme: 'dark',
    paper: '#121016',
    ink: '#ffffff',
    line: '#453b48',
    muted: '#d5cad8',
    surface: '#1e1922',
    stage: '#332437',
    accent: '#ff93d6',
    focus: '#ffbfe7',
  },
  forest: {
    scheme: 'dark',
    paper: '#07332c',
    ink: '#ffffff',
    line: '#417269',
    muted: '#c0dfd4',
    surface: '#0b4035',
    stage: '#165446',
    accent: '#ff93d6',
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
