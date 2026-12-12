<a href="#gallery">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme-motion-dark.svg">
    <img src="./assets/readme-motion-light.svg" width="100%" alt="README Motion · Explore all 12 profiles">
  </picture>
</a>

<p align="center">
  <strong>Your GitHub profile, in motion.</strong><br>
  <a href="README.es.md">Español</a> ·
  <a href="#quick-start">Get started</a> ·
  <a href="#gallery">12 profiles</a> ·
  <a href="https://readmemotion.imjustkike.com/docs/">Docs</a> ·
  <a href="skills/readme-motion-profile/SKILL.md">SKILL.md</a>
</p>

I started in graphic design in Venezuela. Today I build web and mobile apps in Madrid. In [Orbit](examples/profiles/orbit/README.md), I brought those two worlds together in a signature that comes alive with CSS.

**README Motion** is a single file that teaches your AI agent to design a GitHub profile around a detail like that. It reads what you share, asks up to three short questions when needed, then writes your `README.md` and draws the animated SVGs to go with it.

## Quick start

Open your **profile repository** (`username/username`) and run this command with Node.js and npx. Choose your agent when prompted. Add `-g` to install across projects.

```sh
npx skills add imjustkike/readme-motion-profile --skill readme-motion-profile
```

Use `$readme-motion-profile` in Codex or `/readme-motion-profile` in Claude Code. The [agent guide](https://readmemotion.imjustkike.com/docs/workflow/) also covers Cursor, GitHub Copilot and Gemini CLI.

**Prefer chat?** [Save SKILL.md](https://raw.githubusercontent.com/imjustkike/readme-motion-profile/main/skills/readme-motion-profile/SKILL.md) and attach it to a conversation along with your README or a few lines about yourself. Ask the assistant to follow the file.

### Give it a detail to design around

> Use readme-motion-profile. I build transit apps and sketch imaginary subway maps on weekends. Make my two open source projects stops on the same line. Keep the dry humor in my intro and leave out client work. Show me both themes before publishing.

That gives the agent a visual idea, two destinations and a boundary. The train line can draw itself across the header while each station links to a real project. If you already like your profile, ask for a smaller change.

> Keep my writing and links. Review my README on mobile and animate just my signature.

## Gallery

One developer, twelve ways to introduce him. Open any preview to see the **full README on GitHub**, or [compare the light and dark versions on the website](https://readmemotion.imjustkike.com/demos/).

<table>
  <tr>
    <td align="center"><a href="examples/profiles/orbit/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./examples/profiles/assets/brand-orbit-dark.svg"><img src="./examples/profiles/assets/brand-orbit-light.svg" width="100%" alt="Orbit"></picture><br><strong>Orbit</strong></a></td>
    <td align="center"><a href="examples/profiles/pixel-art/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./examples/profiles/assets/brand-pixel-art-dark.svg"><img src="./examples/profiles/assets/brand-pixel-art-light.svg" width="100%" alt="Pixel Art"></picture><br><strong>Pixel Art</strong></a></td>
  </tr>
  <tr>
    <td align="center"><a href="examples/profiles/terminal/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./examples/profiles/assets/brand-terminal-dark.svg"><img src="./examples/profiles/assets/brand-terminal-light.svg" width="100%" alt="Terminal"></picture><br><strong>Terminal</strong></a></td>
    <td align="center"><a href="examples/profiles/editorial/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./examples/profiles/assets/brand-editorial-dark.svg"><img src="./examples/profiles/assets/brand-editorial-light.svg" width="100%" alt="Editorial"></picture><br><strong>Editorial</strong></a></td>
  </tr>
  <tr>
    <td align="center"><a href="examples/profiles/ios/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./examples/profiles/assets/brand-ios-dark.svg"><img src="./examples/profiles/assets/brand-ios-light.svg" width="100%" alt="iOS"></picture><br><strong>iOS</strong></a></td>
    <td align="center"><a href="examples/profiles/kawaii/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./examples/profiles/assets/brand-kawaii-dark.svg"><img src="./examples/profiles/assets/brand-kawaii-light.svg" width="100%" alt="Kawaii"></picture><br><strong>Kawaii</strong></a></td>
  </tr>
  <tr>
    <td align="center"><a href="examples/profiles/windows-xp/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./examples/profiles/assets/brand-windows-xp-dark.svg"><img src="./examples/profiles/assets/brand-windows-xp-light.svg" width="100%" alt="Windows XP"></picture><br><strong>Windows XP</strong></a></td>
    <td align="center"><a href="examples/profiles/chinoiserie/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./examples/profiles/assets/brand-chinoiserie-dark.svg"><img src="./examples/profiles/assets/brand-chinoiserie-light.svg" width="100%" alt="Chinoiserie"></picture><br><strong>Chinoiserie</strong></a></td>
  </tr>
  <tr>
    <td align="center"><a href="examples/profiles/cyberpunk/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./examples/profiles/assets/brand-cyberpunk-dark.svg"><img src="./examples/profiles/assets/brand-cyberpunk-light.svg" width="100%" alt="Cyberpunk"></picture><br><strong>Cyberpunk</strong></a></td>
    <td align="center"><a href="examples/profiles/minimalist/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./examples/profiles/assets/brand-minimalist-dark.svg"><img src="./examples/profiles/assets/brand-minimalist-light.svg" width="100%" alt="Minimalist"></picture><br><strong>Minimalist</strong></a></td>
  </tr>
  <tr>
    <td align="center"><a href="examples/profiles/bento/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./examples/profiles/assets/brand-bento-dark.svg"><img src="./examples/profiles/assets/brand-bento-light.svg" width="100%" alt="Bento"></picture><br><strong>Bento</strong></a></td>
    <td align="center"><a href="examples/profiles/ai-chat/README.md"><picture><source media="(prefers-color-scheme: dark)" srcset="./examples/profiles/assets/brand-ai-chat-dark.svg"><img src="./examples/profiles/assets/brand-ai-chat-light.svg" width="100%" alt="AI Chat"></picture><br><strong>AI Chat</strong></a></td>
  </tr>
</table>

The examples use my name and artwork. Your agent starts with your story and can invent a different layout from scratch.

## What goes in your repository?

The banner above is a working example. [Its SVG](assets/readme-motion-dark.svg) draws the orbit with CSS. GitHub selects the artwork for your theme, and the lettering stays visible with reduced motion.

- **Without a website**, commit the images alongside `README.md` and use relative paths like `./assets/signature-light.svg`. The animation travels with the file.
- **With your own website**, serve both images over public HTTPS. In Astro, `public/readme/signature-dark.svg` becomes `/readme/signature-dark.svg`. Check that both URLs return `200` and `image/svg+xml` before updating the README.

Before publishing, check your links, alt text and both themes on mobile and desktop. Your [public profile repository](REQUIREMENTS.md) needs a nonempty `README.md` at the root of its default branch.

<details>
<summary><strong>Contribute to the demo website</strong></summary>

The bilingual Astro site lives in this repository. To run it locally, use Node.js 24 or later.

```sh
npm ci
npm run dev
```

After changing a demo, run `npm run export:demos` to refresh the local GitHub examples in both languages. Run `npm run verify` to check types, build the site and run the tests. The skill itself only needs [SKILL.md](skills/readme-motion-profile/SKILL.md).

</details>

---

Created by [Kike García](https://www.imjustkike.com/) · Inspired by [terkelg](https://github.com/terkelg/terkelg/blob/main/readme.md) · [Credits](CREDITS.md) · [MIT](LICENSE)
