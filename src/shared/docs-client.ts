const root = document.querySelector<HTMLElement>('.docs')!
const currentPage = root.querySelector<HTMLElement>('.chapter-list [aria-current]')!
const chapterNav = currentPage.parentElement!
const revealChapter = () => {
  if (chapterNav.scrollWidth > chapterNav.clientWidth)
    chapterNav.scrollLeft =
      currentPage.offsetLeft - (chapterNav.clientWidth - currentPage.offsetWidth) / 2
}
new ResizeObserver(revealChapter).observe(chapterNav)
const openSearch = root.querySelector<HTMLButtonElement>('.open-search')!
const dialog = root.querySelector('dialog')!
const search = dialog.querySelector('input')!
const results = Array.from(dialog.querySelectorAll('a'))
const normalize = (value: string) => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
const terms = results.map((link) => normalize(link.textContent + ' ' + link.dataset.keywords))
const filter = () => {
  const query = normalize(search.value.trim()).split(/\s+/)
  results.forEach((link, i) => (link.hidden = !query.every((word) => terms[i].includes(word))))
  dialog.querySelector('p')!.hidden = results.some((link) => !link.hidden)
}
openSearch.hidden = false
openSearch.addEventListener('click', () => {
  search.value = ''
  filter()
  dialog.showModal()
  search.focus()
  dialog.querySelector('.results')!.scrollTop = 0
})
search.addEventListener('input', filter)
dialog.querySelector('button')!.addEventListener('click', () => dialog.close())
dialog.addEventListener('click', (event) => {
  const link = (event.target as Element).closest('a')
  if (link?.hash === '#assistant') {
    const agent = Object.entries({
      codex: 'codex',
      claude: 'claude-code',
      antigravity: 'antigravity',
      cursor: 'cursor',
      copilot: 'github-copilot',
      gemini: 'gemini-cli',
    }).find(([name]) => normalize(search.value).includes(name))
    if (agent) {
      try {
        sessionStorage.setItem('motion-assistant', agent[1])
      } catch {}
      const input = root.querySelector<HTMLInputElement>(
        '.agent-options input[value="' + agent[1] + '"]',
      )
      input?.click()
    }
  }
  if (event.target === dialog || link) dialog.close()
})
document.addEventListener('keydown', (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey || event.isComposing) return
  if (
    event.key === '/' &&
    !dialog.open &&
    !(event.target as Element).closest('input,textarea,[contenteditable]')
  ) {
    event.preventDefault()
    openSearch.click()
  }
  if (!dialog.open) return
  const matches = results.filter((a) => !a.hidden)
  if (event.key === 'Enter' && document.activeElement === search) matches[0]?.click()
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    event.preventDefault()
    const i = matches.indexOf(document.activeElement as HTMLAnchorElement)
    if (event.key === 'ArrowDown') matches[Math.min(i + 1, matches.length - 1)]?.focus()
    else if (i <= 0) search.focus()
    else matches[i - 1].focus()
  }
})
const links = root.querySelectorAll<HTMLAnchorElement>('.section-list a')
const sections = Array.from(root.querySelectorAll('article section'))
const bar = root.querySelector<HTMLElement>('.reading')!
let current = -1
function update() {
  const end = document.documentElement.scrollHeight - window.innerHeight
  bar.style.transform = 'scaleX(' + Math.min(1, Math.max(0, scrollY / (end || 1))) + ')'
  const index =
    scrollY >= end - 2
      ? sections.length - 1
      : Math.max(
          0,
          sections.findLastIndex((s) => s.getBoundingClientRect().top <= 120),
        )
  if (current === index) return
  links[current]?.removeAttribute('aria-current')
  links[index]?.setAttribute('aria-current', 'location')
  current = index
}
let queued = false
function schedule() {
  if (queued) return
  queued = true
  requestAnimationFrame(() => {
    queued = false
    update()
  })
}
window.addEventListener('scroll', schedule, { passive: true })
window.addEventListener('resize', schedule)
new ResizeObserver(schedule).observe(root)
update()
