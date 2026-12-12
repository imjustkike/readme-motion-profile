# README Motion Profile

[English](README.md) · [Skill](skills/readme-motion-profile/SKILL.md) · [Requisitos](REQUIREMENTS.es.md) · [Créditos](CREDITS.md)

Una skill para que tu IA cree un perfil de GitHub con tu voz y tu estilo. El agente lee lo que compartes, pregunta por los detalles que faltan y diseña el texto, la composición y las animaciones a partir de tu historia.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./examples/editorial-dark.svg">
  <img src="./examples/editorial-light.svg" width="100%" height="260" alt="Demo Editorial de Kike García, desarrollador full stack en Madrid">
</picture>

## Empieza en la carpeta de tu perfil

Ejecuta este comando una vez y elige tu agente. Añade `-g` para usar la skill en todos tus proyectos.

```sh
npx skills add imjustkike/readme-motion-profile --skill readme-motion-profile
```

Abre tu agente en la misma carpeta y prueba con este mensaje.

> Usa readme-motion-profile. Lee mi README y conserva mi humor seco. En mi tiempo libre dibujo mapas. ¿Puedes llevar esa afición al diseño? Deja fuera los proyectos de clientes. Muéstrame ambos temas antes de publicar.

En Codex puedes invocarla con `$readme-motion-profile` y en Claude Code con `/readme-motion-profile`. La [guía por agente](https://readmemotion.imjustkike.com/es/docs/workflow/) también cubre Cursor, GitHub Copilot y Gemini CLI.

**¿Prefieres usar el chat?** Descarga [SKILL.md](skills/readme-motion-profile/SKILL.md), adjúntalo con tu README actual o una presentación breve y pide a la IA que siga sus instrucciones durante la conversación.

## Explora perfiles completos

[Orbit](examples/profiles/orbit/README.md) · [Editorial](examples/profiles/editorial/README.md) · [Terminal](examples/profiles/terminal/README.md) · [Bento](examples/profiles/bento/README.md) · [Pixel Art](examples/profiles/pixel-art/README.md) · [Kawaii](examples/profiles/kawaii/README.md) · [Windows XP](examples/profiles/windows-xp/README.md) · [Minimalista](examples/profiles/minimalist/README.md) · [Cyberpunk](examples/profiles/cyberpunk/README.md) · [Chinoiserie](examples/profiles/chinoiserie/README.md) · [iOS](examples/profiles/ios/README.md) · [Chat IA](examples/profiles/ai-chat/README.md)

Las demos muestran composiciones distintas. Tu agente puede guardar las imágenes junto al README o crear rutas públicas en tu web. Cada SVG contiene su propia animación.

## Desarrollo de la web de demos

Con Node.js 24 o superior, ejecuta `npm ci` y luego `npm run dev`. Usa `npm run verify` para comprobar tipos, compilar y ejecutar las pruebas.

Inspirado en [terkelg](https://github.com/terkelg/terkelg/blob/main/readme.md). Creado por [Kike García](https://www.imjustkike.com/). [MIT](LICENSE)
