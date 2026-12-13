import type { Locale, Route } from './messages'

type Entry = {
  route: Route | 'demos'
  section?: string
} & Record<Locale, [question: string, answer: string, link: string]>

export const faq: Entry[] = [
  {
    route: 'docs/requirements',
    section: 'profile-repo',
    es: [
      '¿Cómo puedo tener un perfil animado en GitHub?',
      'Crea un repositorio público con tu nombre de usuario. Si eres @alex, el repositorio será alex/alex. Añade un README.md en la raíz y pídele a README Motion que diseñe una cabecera SVG animada. Guarda el SVG en el repositorio e insértalo como imagen en el README.',
      'Preparar mi repositorio de perfil',
    ],
    en: [
      'How do I make an animated GitHub profile?',
      'Create a public repository with your username. If you’re @alex, that’s alex/alex. Add a README.md at the root and ask README Motion to design an animated SVG header. Save the SVG in the repository and embed it as an image in your README.',
      'Set up my profile repository',
    ],
  },
  {
    route: 'docs',
    section: 'ask',
    es: [
      '¿Cómo creo un README con IA sin saber programar?',
      'Adjunta SKILL.md a un chat de IA junto con tu README actual, si lo tienes. Prueba este mensaje: «Diseña mi perfil de GitHub. Quiero destacar dos proyectos y animar mi nombre. Pregúntame qué necesitas y enséñame cómo subir los archivos».',
      'Ver el primer prompt',
    ],
    en: [
      'Can I create a GitHub README with AI without writing code?',
      'Attach SKILL.md to an AI chat along with your current README if you have one. Try this prompt: “Design my GitHub profile. I want to feature two projects and animate my name. Ask me what you need and show me how to upload the files.”',
      'See the starter prompt',
    ],
  },
  {
    route: 'docs/workflow',
    section: 'assistant',
    es: [
      '¿Cómo uso README Motion con Claude Code, Codex o Antigravity?',
      'Abre la carpeta de tu perfil, elige tu agente en la guía y ejecuta su comando de instalación. En Claude Code y Google Antigravity puedes invocar /readme-motion-profile. En Codex usa $readme-motion-profile. Añade qué quieres cambiar de tu perfil.',
      'Elegir mi agente e instalar la skill',
    ],
    en: [
      'How do I use README Motion with Claude Code, Codex or Antigravity?',
      'Open your profile folder, pick your agent in the guide and run its install command. In Claude Code and Google Antigravity, type /readme-motion-profile. In Codex, use $readme-motion-profile. Follow it with what you want to change about your profile.',
      'Choose my agent and install the skill',
    ],
  },
  {
    route: 'docs/deployment',
    section: 'relative',
    es: [
      '¿Necesito una web o pagar por el alojamiento?',
      'Puedes guardar las imágenes en el propio repositorio de GitHub. Por ejemplo, si el archivo está en assets/firma.svg, escribe ![Mi firma](./assets/firma.svg) en README.md. README Motion es de código abierto y gratuito. El asistente de IA que elijas puede tener un coste.',
      'Publicar solo con GitHub',
    ],
    en: [
      'Do I need a website or paid hosting?',
      'You can keep the artwork in your GitHub repository. For example, if the file is in assets/signature.svg, add ![My signature](./assets/signature.svg) to README.md. README Motion is free and open source. Your AI assistant may charge for usage.',
      'Publish with GitHub alone',
    ],
  },
  {
    route: 'demos',
    es: [
      '¿Dónde puedo ver ejemplos de README de perfil en GitHub?',
      'La galería reúne 12 perfiles animados. Prueba Terminal si te gusta la línea de comandos, Pixel Art para un estilo retro u Orbit para destacar tu logo. Puedes abrir el README de cada diseño en GitHub y ver cómo se montó.',
      'Explorar los 12 ejemplos',
    ],
    en: [
      'Where can I find GitHub profile README examples?',
      'The gallery includes 12 animated profiles. Try Terminal for a command-line look, Pixel Art for a retro feel or Orbit to put your logo front and center. Open any example on GitHub to see how its README fits together.',
      'Explore all 12 examples',
    ],
  },
  {
    route: 'docs/design',
    section: 'motion',
    es: [
      '¿Cómo animo mi nombre o mi logo sin usar un GIF?',
      'Pide un SVG con la animación CSS dentro del archivo. Por ejemplo, una línea puede dibujar tu firma y detenerse al terminar. Pide también que la firma se vea completa cuando el lector prefiera reducir el movimiento.',
      'Ver un SVG animado y su código',
    ],
    en: [
      'How can I animate my name or logo without a GIF?',
      'Ask for an SVG with CSS animation inside the file. For example, a line can trace your signature once and stop. Ask for the full signature to remain visible when readers prefer reduced motion.',
      'See an animated SVG and its code',
    ],
  },
  {
    route: 'docs/deployment',
    section: 'relative',
    es: [
      '¿Mi README cambia automáticamente entre el modo claro y oscuro de GitHub?',
      'Sí. Pide a README Motion un SVG para cada tema. En un único README.md, la etiqueta <picture> usa prefers-color-scheme para elegir la versión oscura y <img> como alternativa clara. Tus visitantes solo tienen que usar GitHub con su tema habitual.',
      'Copiar el ejemplo para dos temas',
    ],
    en: [
      'Does my README switch automatically between GitHub light and dark mode?',
      'Yes. Ask README Motion for an SVG for each theme. In a single README.md, the <picture> element uses prefers-color-scheme to select the dark version and <img> as the light fallback. Your visitors can keep using their usual GitHub theme.',
      'Copy the two-theme example',
    ],
  },
  {
    route: 'docs/design',
    section: 'activity',
    es: [
      '¿Se actualizan solas las estadísticas de GitHub en mi README?',
      'Un SVG guardado en el repositorio muestra los datos del día en que se generó. Para mantenerlo al día, programa una tarea que consulte la actividad y regenere la imagen. Indica si muestras los commits de un proyecto o las contribuciones de todo tu perfil.',
      'Añadir actividad de GitHub',
    ],
    en: [
      'Do GitHub stats in my README update automatically?',
      'An SVG saved in your repository shows a snapshot from the day you generated it. To keep it current, schedule a task to fetch the activity and regenerate the image. Label whether it shows commits to one project or contributions across your profile.',
      'Add GitHub activity',
    ],
  },
  {
    route: 'docs/troubleshooting',
    section: 'missing',
    es: [
      '¿Por qué no aparece mi README o su animación en GitHub?',
      'Si falta todo el README, comprueba que el repositorio sea público, se llame igual que tu usuario y tenga un README.md con contenido en la raíz de la rama predeterminada. Si solo falta la imagen, revisa que hayas subido el SVG y que la ruta coincida incluso en las mayúsculas.',
      'Revisar las rutas de las imágenes',
    ],
    en: [
      'Why is my README or animation missing from my GitHub profile?',
      'If the whole README is missing, check that the repository is public, matches your username and has a nonempty README.md at the root of the default branch. If only the image is missing, make sure you uploaded the SVG and the path matches the filename, including capitalization.',
      'Check image paths',
    ],
  },
]
