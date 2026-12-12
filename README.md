# README Motion Profile

[Español](README.es.md)

**Your GitHub profile, in motion.** Generate a pair of animated SVG headers, preview both themes and publish from your own site or profile repository.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./examples/editorial-dark.svg">
  <img src="./examples/editorial-light.svg" width="100%" height="260" alt="Editorial demo featuring Kike García, full-stack developer in Madrid">
</picture>

[Requirements](REQUIREMENTS.md) · [Agent workflow](workflows/create-profile.md) · [Skill](skills/readme-motion-profile/SKILL.md) · [Credits](CREDITS.md)

## Explore the demos

**Full GitHub profiles** · [Orbit](examples/profiles/orbit/README.md) · [Editorial](examples/profiles/editorial/README.md) · [Terminal](examples/profiles/terminal/README.md) · [Bento](examples/profiles/bento/README.md)

Run the site locally and open /demos/ for Orbit, Editorial, Terminal and Bento in both GitHub themes. Use the [agent workflow](workflows/create-profile.md) to create your own artwork.

## Generate a profile

Use Node.js 24. Copy the example and edit all personal fields first. Choose editorial, terminal or bento. Set locale to es for Spanish artwork. Set assetBase to an HTTPS directory on your own site, or remove that field to use repository assets.

```sh
cp examples/profile.json profile.json
# Edit profile.json before running the generator.
npm run profile -- profile.json my-profile
```

Open my-profile/README.md and both SVGs in my-profile/assets/. Each run needs a fresh output directory. Merge the fragment into your existing README after reviewing both themes. Hosted users should upload the contents of assets/ first.

## Try the demos

| Editorial | Terminal | Bento |
| --- | --- | --- |
| [Light](examples/editorial-light.svg) · [Dark](examples/editorial-dark.svg) | [Light](examples/terminal-light.svg) · [Dark](examples/terminal-dark.svg) | [Light](examples/bento-light.svg) · [Dark](examples/bento-dark.svg) |

## Use an AI agent

Open this project in your coding agent and paste the following prompt.

> Read skills/readme-motion-profile/SKILL.md. Build an animated GitHub profile header using my confirmed identity and public website. Prepare both GitHub themes and show me the output before publishing.

## Run the documentation site

```sh
npm ci
npm run dev
npm run verify
npm run preview
```

Deploy the generated dist/ directory to the planned host `readmemotion.imjustkike.com`. It includes the docs, template switcher and twelve static SVG endpoints under /svg/. The demo HTML points to that host and will work externally once deployed. To fork the site update the canonical origin.

The first release focuses on headers. Live activity feeds, a full profile editor and scheduled data updates are outside this version.

## Inspiration

Thanks to [terkelg](https://github.com/terkelg/terkelg/blob/main/readme.md) for the inspiration behind hosted README artwork. Built by [Kike García](https://www.imjustkike.com/).

[MIT](LICENSE)
