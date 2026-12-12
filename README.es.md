# README Motion Profile

[English](README.md) · [Requisitos](REQUIREMENTS.es.md) · [Créditos](CREDITS.md)

Crea una cabecera animada para tu perfil de GitHub con diseños Editorial, Terminal y Bento. Cada diseño incluye una versión clara y otra oscura.

## Prueba la web con Astro

**Perfiles completos de GitHub** · [Orbit](examples/profiles/orbit/README.md) · [Editorial](examples/profiles/editorial/README.md) · [Terminal](examples/profiles/terminal/README.md) · [Bento](examples/profiles/bento/README.md)

Usa Node 24 y npm. En la terminal, desde la raíz del proyecto, ejecuta:

```sh
npm ci
npm run dev
```

Entra en /es/demos/ para ver Orbit, Editorial, Terminal y Bento en los dos temas de GitHub. Sigue el [flujo para agentes](workflows/create-profile.md) para crear tu propio diseño.

## Genera el README con tu agente

Pega esta instrucción en tu agente desde el repositorio clonado.

> Lee skills/readme-motion-profile/SKILL.md. Genera una cabecera animada con mis datos confirmados y locale es. Prepara las versiones clara y oscura. Conserva mi README actual y enséñame el resultado antes de publicar.

Para hacerlo desde la terminal copia examples/profile.json a profile.json. Cambia tus datos, añade el campo "locale" con valor "es" y revisa assetBase. Usa una carpeta de salida nueva.

```sh
npm run profile -- profile.json mi-perfil
```

## Verifica y publica

Ejecuta `npm run verify` y luego `npm run preview`. Para alojar la web completa, despliega dist/ en la raíz del dominio configurado en astro.config.mjs. Las demos están en /svg/ y la documentación en /es/docs/.

Inspirado en [terkelg](https://github.com/terkelg/terkelg/blob/main/readme.md). Creado por [Kike García](https://www.imjustkike.com/).
