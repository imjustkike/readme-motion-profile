import skill from '../../skills/readme-motion-profile/SKILL.md?raw'

export function GET() {
  return new Response(skill, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } })
}
