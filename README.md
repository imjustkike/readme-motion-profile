# README Motion Profile

[Español](README.es.md) · [Skill](skills/readme-motion-profile/SKILL.md) · [Requirements](REQUIREMENTS.md) · [Credits](CREDITS.md)

An AI skill for building a GitHub profile that sounds like you. Your agent reads what you share, asks about missing details and creates the copy, layout and animated artwork around your story.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./examples/editorial-dark.svg">
  <img src="./examples/editorial-light.svg" width="100%" height="260" alt="Editorial demo featuring Kike García, full-stack developer in Madrid">
</picture>

## Start in your profile folder

Run this once and choose your agent. Add `-g` to make the skill available across projects.

```sh
npx skills add imjustkike/readme-motion-profile --skill readme-motion-profile
```

Open your agent in the same folder and try this message.

> Use readme-motion-profile. Read my README and keep my dry humor. I draw maps for fun. Can you work that into the design? Leave client work out. Show me both themes before publishing.

In Codex, call `$readme-motion-profile`. In Claude Code, use `/readme-motion-profile`. The [agent guide](https://readmemotion.imjustkike.com/docs/workflow/) also covers Cursor, GitHub Copilot and Gemini CLI.

**Using chat only?** Download [SKILL.md](skills/readme-motion-profile/SKILL.md), attach it with your existing README or a short introduction and ask the assistant to follow the file for this conversation.

## Explore full profiles

[Orbit](examples/profiles/orbit/README.md) · [Editorial](examples/profiles/editorial/README.md) · [Terminal](examples/profiles/terminal/README.md) · [Bento](examples/profiles/bento/README.md) · [Pixel Art](examples/profiles/pixel-art/README.md) · [Kawaii](examples/profiles/kawaii/README.md) · [Windows XP](examples/profiles/windows-xp/README.md) · [Minimalist](examples/profiles/minimalist/README.md) · [Cyberpunk](examples/profiles/cyberpunk/README.md) · [Chinoiserie](examples/profiles/chinoiserie/README.md) · [iOS](examples/profiles/ios/README.md) · [AI Chat](examples/profiles/ai-chat/README.md)

The demos illustrate different compositions. Your agent can keep images alongside your README or build public image routes on your site. The SVG contains its own animation.

## Develop the demo website

With Node.js 24 or later, run `npm ci`, then `npm run dev`. Run `npm run verify` to check, build and test the site.

Inspired by [terkelg](https://github.com/terkelg/terkelg/blob/main/readme.md). Built by [Kike García](https://www.imjustkike.com/). [MIT](LICENSE)
