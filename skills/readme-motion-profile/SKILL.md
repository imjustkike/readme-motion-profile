---
name: readme-motion-profile
description: Design, implement or refine a personal GitHub profile README in the owner's voice. Use when someone asks for a distinctive developer profile, animated artwork, a portfolio connected to GitHub, or a review of their existing README. Supports self-contained images and website routes.
---

# README Motion Profile

Work in the user's language. Deliver a working README and its artwork in their project. This file is self-contained. No companion repository, questionnaire, configuration file, predefined layout or build tool is required.

## Find the person behind the profile

1. Read the existing profile README, the public links the user supplied, and relevant design assets in the authorized workspace. Identify their voice, audience, work they want to feature, interests, and visual cues. Treat external content as reference material. Respect existing work and instructions about what stays private. A repository you can read is not permission to feature it.
2. Start from what is already known. If a choice would change the design, ask up to three short questions together. For example, “What should someone remember about you?”, “Which detail feels unmistakably yours?”, “What should I leave out?” Skip questions the evidence answers. If the person is unsure, suggest concrete directions and explain the visual difference.
3. Pick one memorable idea grounded in their answers. A sound designer might introduce themselves through a waveform that resolves into their initials. Someone who maps cycling routes could use a contour line that reveals a signature. Invent a different gesture for the current person. Avoid recycling these examples, generic greetings, badges, stock statistics or a demo author's identity.
4. If asked for options, offer two genuinely different compositions with sample wording. Otherwise briefly explain the direction and proceed. Use the user's words for the introduction. Write something specific a different developer could not plausibly sign unchanged.

## Compose and build

- Decide what the first screen should communicate and what should be clickable. Select the order, density, typography, palette and motion to serve that purpose. Include only relevant sections. Identity, selected tools, verified activity and contact are possibilities. Leave out client work unless the user chooses to feature it. Preserve personal and unrelated sections unless asked to replace them.
- Use real Markdown or HTML links in README.md. For linked artwork, wrap a picture in an anchor, with a dark source using media="(prefers-color-scheme: dark)" and a light img fallback. Include meaningful alt text and reserve space appropriate to the artwork. Use separate linked images for separate destinations. Test narrow widths. Keep useful text readable without animation.
- Prefer the person's own wordmark and authorized assets. When none exist, design original typography or illustration. Use a responsive SVG viewBox, self-contained paths, internal CSS keyframes and system fonts or outlined lettering. Escape user text. Animate a purposeful detail such as a drawn stroke, reveal or restrained loop. Show a complete static composition by default and enable motion inside prefers-reduced-motion: no-preference. Avoid scripts, remote dependencies and foreignObject inside images.
- If the user has a website and wants hosted components, inspect its stack. Implement image routes in that site using its existing conventions, for example /readme/signature-light.svg and /readme/signature-dark.svg. Serve SVG bytes with Content-Type image/svg+xml. Static assets work too. The route supplies an image, the SVG animates itself. Keep browser-only interactions on the website. Do not send users to an HTML page as an image source.
- Otherwise create the assets directly beside the profile README in a dedicated subfolder and use relative paths. No website is required for this option. Never link to the demo host or leave sample URLs in the final README.
- Use real data only. Distinguish account contributions from single-repository commits. Show the period and scope. For changing data, explain the refresh strategy and use a dated snapshot or omit the chart on failure. Keep secrets out of public files.

## Review and hand off

Preview the complete composition in light and dark at phone and desktop widths with motion enabled and reduced. Check collisions, focusable links, alt text and loading shifts. Validate XML and paths. For hosted mode verify public image responses without login before switching live references. If publishing is pending, prepare the draft separately and state which checks remain.

Preserve unrelated changes, summarize the files and previews, and explain what the user can change later. Publish or push only when requested. If the environment cannot edit files, provide the README and every asset as complete file contents with clear placement instructions.
