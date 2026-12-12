# README Motion Profile · Traspaso al nuevo chat

**Kike García (@imjustkike) · 12 de diciembre de 2026**

## Encargo inmediato

Continúa el desarrollo en el clon de README Motion Profile. Kike quiere que tú hagas la integración, la instalación, las pruebas y la revisión visual. Trabaja en español con él. Mantén Astro y una experiencia tan cuidada como la de su portfolio, con traducciones completas y temas. Primero recupera el trabajo ya hecho. Comprueba el estado real antes de editar porque el usuario ya ha empezado a usar el clon.

- Proyecto [imjustkike/readme-motion-profile](https://github.com/imjustkike/readme-motion-profile).
- Clon de destino en macOS, `/Users/kike/Documents/repositorios/readme-motion-profile`.
- Portfolio de referencia en `/Users/kike/Documents/repositorios/imjustkike`. Es un repositorio independiente. Conserva su README, sus recursos y su código.
- Dominio previsto para las demos y la documentación, `https://readmemotion.imjustkike.com`. No se ha confirmado el despliegue ni la configuración DNS.
- La conversación anterior podía leer el clon pero tenía bloqueada la escritura. Comprueba los permisos de esta sesión. El usuario abrió este chat específicamente para trabajar dentro del proyecto correcto.
- No hay un encargo pendiente de publicar, hacer push ni cambiar el DNS. Los pedidos de Git del chat antiguo correspondían al portfolio.

## Estado comprobado y recuperación

**El clon ya tiene la v0.1.0, en inglés, con archivos sin seguimiento y sin primer commit en main en la última inspección.** La v0.2.0 bilingüe se desarrolló y probó en otra copia. No asumas que los cambios ya llegaron a GitHub. Los archivos sin seguimiento son trabajo válido.

Se preparó un parche incremental específico para el contenido del clon. Pasó `git apply --check` contra el clon real. En un repositorio de prueba, aplicar el parche sobre v0.1 reprodujo exactamente el árbol de v0.2.

### 1. Inspecciona antes de integrar

```sh
cd /Users/kike/Documents/repositorios/readme-motion-profile
pwd
git remote -v
git status --short --branch
cat package.json
ls -la
```

Lee AGENTS.md y las reglas locales si existen. Comprueba si hay cambios posteriores, especialmente archivos sin seguimiento. Si ya hay v0.2 o un desarrollo posterior, compara las funciones y continúa desde ese estado. Si aún está la v0.1, usa el parche incremental. El parche completo v0.2 fue creado para un repositorio vacío y entraría en conflicto con la v0.1.

### 2. Integra únicamente sobre una base compatible

El parche está en el mismo Mac. Si viene adjunto al chat, usa la ruta real del adjunto cuando sea necesario. Los archivos de /tmp son temporales.

```sh
patch=/tmp/readme-motion.TcRGlm/upgrade-0.1-to-0.2.patch
shasum -a 256 "$patch"
git apply --check "$patch" && git apply "$patch"
```

SHA-256 esperado del parche incremental:

```text
8d1afa1dfeeb6715fea15cc473339a69fc9d56b73f201d3d1333296d93bb3dee
```

Si el hash no coincide o la comprobación falla, revisa las diferencias y fusiona selectivamente. Conserva las ediciones del usuario. Evita reset, clean y sobrescrituras masivas. La v0.2 sustituye las antiguas páginas fijas por una ruta multilingüe. No dejes ambas implementaciones compitiendo por las mismas URL.

Alternativas de recuperación, por orden de utilidad:

- Copia de trabajo v0.2 en `/tmp/readme-motion.TcRGlm/readme-motion-profile`. Contiene sus propios metadatos Git. Nunca copies .git, node_modules, .astro, dist ni output al clon.
- Parche completo en `/tmp/readme-motion.TcRGlm/readme-motion-profile-v0.2.patch`. Se puede aplicar en una carpeta vacía auxiliar para comparar con el clon. El antiguo `readme-motion-profile.patch` corresponde a v0.1.
- El árbol Git de la v0.2 probada es `514d6c1107a3916dda6e830ea2451a8a7e8461ac`. Es un identificador de árbol, no un commit remoto.
- Si los temporales ya no existen, busca el parche adjunto en el chat anterior o reconstruye lo necesario a partir de la v0.1 y los contratos descritos abajo.

### 3. Ejecuta las comprobaciones

Usa Node 24, npm y el lockfile del proyecto. En el Mac anterior la versión global de Node era otra. Comprueba la versión activa. Si hace falta, hay un Node 24 en `$HOME/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/bin`.

```sh
node -v
npm ci
npm run verify
npm run dev
```

Tras la compilación, revisa también `npm run preview` en otra terminal o tras detener tu propio servidor de desarrollo. Usa los puertos que indique Astro. El generador se puede probar con `npm run profile -- examples/profile.json mi-prueba`. Elige siempre una carpeta de salida nueva.

Resultado anterior en la copia v0.2 con Node 24.24: 27 pruebas superadas, 0 errores, 0 advertencias y 0 avisos de Astro. Se generaron 12 páginas y 12 SVG válidos como XML. **Falta la revisión visual real**. Los servidores dev y preview devolvían EPERM en la sesión anterior. Tampoco se verificaron GitHub en producción, la instalación en distintos agentes ni el subdominio.

## Visión y decisiones de producto

README Motion es un proyecto open source de Kike García para ayudar a crear perfiles personales de GitHub con identidad visual propia, SVG animados, temas adaptativos y asistencia de agentes. El objetivo es que un desarrollador vea un ejemplo convincente y pueda crear el suyo enseguida. Kike busca adopción y estrellas mediante calidad, facilidad de uso y buenas demos. No prometas resultados de crecimiento.

- Nombre del repositorio y de la skill, `readme-motion-profile`. Marca corta, **README Motion**. Lema en inglés, *Your GitHub profile, in motion.*
- Inspiración explícita en [el README de terkelg](https://github.com/terkelg/terkelg/blob/main/readme.md) y experiencia práctica con [el perfil de Kike](https://github.com/imjustkike). Mantén créditos en README, CREDITS.md y web. Usa diseños originales y revisa licencias antes de incorporar código o recursos externos. Se incluyó licencia MIT.
- La web del proyecto sirve documentación y ejemplos oficiales. Cada usuario puede alojar sus propios componentes desde su web. No dependas de un servicio central que genere perfiles de terceros.
- La modalidad alojada requiere una URL HTTPS pública, estable, sin autenticación, que devuelva HTTP 200 e image/svg+xml. Puede ser alojamiento estático. En Astro, public/readme/ se sirve como /readme/. Publicar ambos SVG antes de actualizar el perfil. Versionar rutas cuando sea necesario por caché.
- También hay modo repositorio. Al omitir assetBase se usan rutas relativas ./assets/ junto al README. No requiere web externa. El campo website controla el enlace al pulsar y puede apuntar a GitHub.
- Para un perfil personal, el repositorio público debe llamarse como el usuario y tener README.md con contenido en la raíz. El repositorio de esta herramienta es distinto del perfil personal.

## Qué implementa la v0.2

| Área | Archivos y comportamiento |
| --- | --- |
| Sitio | Astro 6.4.8, TypeScript, CSS y JavaScript del navegador. Salida estática. Se optó por documentación propia en Astro. No hay Starlight, React ni GSAP instalados en este proyecto. |
| Rutas | `src/pages/[...locale].astro` genera /, /docs/, /docs/requirements/, /docs/workflow/, /docs/deployment/ y /docs/troubleshooting/ más sus equivalentes bajo /es/. Inglés por defecto. |
| Idiomas | `src/shared/locales.json`, `messages.ts` y `guides.ts`. Usa getRelativeLocaleUrl. Conserva la página al cambiar de idioma. Traduce controles, estados, mensajes de error, metadatos y documentación. |
| Layout y temas | `src/layouts/Page.astro`, `src/shared/themes.ts` y `src/styles/site.css`. Sistema, Claro, Oscuro y Bosque. Clave readme_motion_theme en localStorage, validación antes del primer pintado y alternativa si el almacenamiento falla. |
| Portada | `src/components/Home.astro`. Presentación editorial, marca naranja, tipografía expresiva, visor y editor. Alterna Editorial, Terminal y Bento. El tema claro u oscuro de la demo es independiente del tema de la web. |
| Editor | Personaliza nombre, profesión, ubicación, enlace y carpeta pública opcional. Genera en el navegador, descarga ambas imágenes, muestra el HTML y permite copiarlo. Incluye reinicio y alternativa si falla el portapapeles. |
| Documentación | `src/components/Guide.astro`, README.md, README.es.md, REQUIREMENTS.md, REQUIREMENTS.es.md y CREDITS.md. |
| SVG | `src/pages/svg/[variant].ts` produce 3 diseños × 2 temas × 2 idiomas. Ejemplos: /svg/editorial-light.svg y /svg/es-editorial-dark.svg. Las demos estáticas usan datos públicos de Kike. |
| Agentes | `skills/readme-motion-profile/SKILL.md`, `scripts/render.mjs` y `scripts/generate.mjs` dentro de esa carpeta. Flujo en `workflows/create-profile.md`. Es código distribuido con el proyecto. No se instaló como skill personal. |
| Calidad | `tests/build.test.mjs`, `tests/locales.test.mjs` y `.github/workflows/verify.yml`. npm run verify ejecuta astro check, compilación y pruebas de Node. La CI verifica, no despliega. |
| SEO | Canonical, hreflang, x-default, títulos y descripciones locales, Open Graph, sitemap.xml y robots.txt con el dominio previsto. |

### Contrato del generador

```json
{
  "name": "Alex Rivera",
  "role": "Desarrollador móvil",
  "location": "Madrid, ES",
  "locale": "es",
  "website": "https://example.com/",
  "template": "editorial",
  "assetBase": "https://example.com/readme/"
}
```

Límites actuales de 24 caracteres para nombre, 34 para profesión y 20 para ubicación. Las opciones de plantilla son editorial, terminal y bento. El generador crea README.md y assets/ en una carpeta nueva. Reutiliza el mismo motor en web y terminal. Si modificas el renderizador, sincroniza los ejemplos de examples/ con los SVG ingleses compilados, que se comparan byte a byte en las pruebas.

## Prioridades de la próxima sesión

1. Recuperar la v0.2 en el clon correcto, probar y comparar el estado final. No volver a comenzar desde cero.
2. Revisar visualmente móvil, tableta y escritorio. Probar 320, 390, 768 y 1440 px, ambos idiomas, los cuatro temas, navegación por teclado, foco, contraste y preferencias de movimiento reducido. Revisar especialmente el título español, la cabecera estrecha y los nombres largos.
3. Probar el editor de extremo a extremo. Cambiar diseño y tema, rellenar y borrar campos, usar caracteres acentuados y especiales, verificar descargas, restaurar la demo, copiar HTML y probar un portapapeles bloqueado. Comprobar si se pierden ediciones al cambiar de idioma y mejorar ese comportamiento si procede.
4. Validar el resultado en GitHub con ambos temas cuando se disponga de una prueba autorizada. El README del portfolio tenía saltos de carga. El marcado generado reserva el espacio con width y height. Revisar que no quede demasiado margen vertical en móvil.
5. Pulir el acabado y dar personalidad propia a cada plantilla. Los tres diseños actuales son cabeceras, todavía no son perfiles completos. Kike prefiere animaciones suaves y cuidadas, tipografía con carácter y jerarquía clara. Evita adornos genéricos, solapamientos y estados inicialmente invisibles.
6. Antes de un lanzamiento, revisar los comandos de instalación de la skill en cada agente y verificar físicamente los enlaces publicados. Mantén las demos compatibles con las limitaciones de GitHub. Usa SVG autónomo, CSS interno, fuentes de sistema, texto alternativo y enlaces HTML. Evita JavaScript dentro de los SVG, dependencias externas y datos inventados.

## Futuro propuesto, todavía pendiente

Ampliar las cabeceras a perfiles completos con biografía, navegación, contribuciones animadas, proyectos, tecnologías y enlaces. Añadir una biblioteca de componentes, modos de edición y revisión para agentes, más plantillas, actualización programada de datos con GitHub Actions y una galería de la comunidad. La CLI completa, una API pública y las integraciones con datos en vivo son propuestas futuras. Prioriza que la experiencia actual funcione bien antes de ampliar el alcance.

Al entregar, resume en español qué cambió en el clon, qué pruebas ejecutaste, qué se pudo observar en navegador y qué sigue pendiente. Kike prefiere que ejecutes tú las acciones autorizadas y que solo le pidas intervenir si existe un bloqueo real.
