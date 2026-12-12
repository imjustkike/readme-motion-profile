// Reading order is shared by the accessible web preview and the GitHub export.
export const layouts = {
  orbit: ['menu', 'brand', 'bio', 'tools', 'activity', 'contact'],
  editorial: ['brand', 'bio', 'menu', 'contact', 'activity', 'tools'],
  terminal: ['brand', 'activity', 'tools', 'bio', 'contact', 'menu'],
  bento: ['brand', 'menu', 'bio', 'contact', 'tools', 'activity'],
  'pixel-art': ['brand', 'tools', 'bio', 'menu', 'activity', 'contact'],
  kawaii: ['brand', 'bio', 'contact', 'menu', 'tools', 'activity'],
  'windows-xp': ['brand', 'menu', 'tools', 'bio', 'contact', 'activity'],
  minimalist: ['brand', 'contact', 'bio', 'tools', 'activity', 'menu'],
  cyberpunk: ['menu', 'brand', 'tools', 'activity', 'bio', 'contact'],
  chinoiserie: ['brand', 'bio', 'tools', 'activity', 'menu', 'contact'],
  ios: ['brand', 'bio', 'tools', 'contact', 'activity', 'menu'],
  'ai-chat': ['brand', 'bio', 'tools', 'activity', 'contact', 'menu'],
}
export const sceneNames = {
  'pixel-art': 'Pixel Art',
  kawaii: 'Kawaii',
  'windows-xp': 'Windows XP',
  minimalist: 'Minimalist',
  cyberpunk: 'Cyberpunk',
  chinoiserie: 'Chinoiserie',
  ios: 'iOS',
  'ai-chat': 'AI Chat',
}
export const menuAsset = (design, key) =>
  design in sceneNames || design === 'bento' ? design + '-' + key : key

export function previewUrl(href, design, dark) {
  const url = new URL(href)
  url.hash = design
  if (dark) url.searchParams.set('mode', 'dark')
  else url.searchParams.delete('mode')
  return url.href
}

export const calendarAsset = (design) =>
  ['ios', 'bento', 'terminal', 'ai-chat'].includes(design) ? 'activity-' + design : 'activity'
