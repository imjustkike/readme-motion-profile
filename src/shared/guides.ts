import type { Locale, Route } from './messages'

export type Chapter = Exclude<Route, ''>
export type Sample = {
  title: string
  code: string
  lang: 'bash' | 'html' | 'xml' | 'typescript' | 'text'
}
export type Step = {
  id: string
  title: string
  text: string
  samples?: Sample[]
  note?: string
  checklist?: string[]
  link?: Chapter | 'demos'
  agents?: boolean
  preview?: boolean
}
const check = ['light', 'dark']
  .map((mode) => 'curl -sS -D - -o /dev/null https://example.com/readme/signature-' + mode + '.svg')
  .join('\n')
const shell = (code: string): Sample => ({ title: 'Terminal · Bash / Zsh', lang: 'bash', code })
const prompt = (code: string): Sample => ({ title: 'Prompt', lang: 'text', code })
export const repo = 'https://github.com/imjustkike/readme-motion-profile/blob/main/'

export const install =
  'npx skills add imjustkike/readme-motion-profile --skill readme-motion-profile'
export const kickoff = (es: boolean) =>
  es
    ? 'Diseña mi README de GitHub. Lee mi perfil, descubre mi estilo y pregúntame solo lo que te falte. Quiero algo que suene a mí.'
    : 'Design my GitHub README. Read my profile, discover my style and ask only what you still need. Make it sound like me.'
function chapters(locale: Locale): Record<Chapter, Step[]> {
  const es = locale === 'es'
  const html = (base: string): Sample => ({
    title: 'README.md · HTML',
    lang: 'html',
    code: `<a href="https://example.com/">
  <picture>
    <source media="(prefers-color-scheme: dark)"
            srcset="${base}signature-dark.svg">
    <img src="${base}signature-light.svg" width="100%"
         alt="${es ? 'Firma de Alex Rivera' : 'Alex Rivera’s signature'}">
  </picture>
</a>`,
  })
  const brief = es
    ? `Soy Alex Rivera, desarrollo apps móviles en Madrid.
Lee mi README y propón dos composiciones antes de editar.
Usa mi logo SVG y una brújula inspirada en mi trabajo con mapas.
Quiero tipografía grande, fondo blanco y un acento rosa.
Incluye solo tecnologías y enlaces que yo confirme.
Guarda ambas variantes en assets/ y enlaza a https://example.com/.
Enséñame la propuesta en claro y oscuro. No publiques nada.`
    : `I’m Alex Rivera, a mobile developer in Madrid.
Read my README and propose two layouts before editing.
Use my SVG logo and a compass inspired by my work with maps.
Use large type, a white background and one pink accent.
Include only technologies and links I confirm.
Keep both variants in assets/ and link to https://example.com/.
Show light and dark previews. Stop before publishing.`
  return {
    docs: [
      {
        id: 'start',
        title: es ? 'Empieza en tu perfil' : 'Start in your own profile',
        text: es
          ? 'Abre la carpeta donde está tu README de GitHub. Instala la skill desde esa carpeta o adjunta el archivo de instrucciones a un chat. README Motion funciona sin instalar la web de las demos.'
          : 'Open the folder containing your GitHub profile README. Install the skill there or attach its instructions to a chat. You can use README Motion without installing the demo website.',
      },
      {
        id: 'install',
        title: es ? 'Instala la skill una vez' : 'Install the skill once',
        text: es
          ? 'Con Node.js y npx disponibles, ejecuta este comando en la terminal y elige tu asistente. La instalación se aplica al proyecto actual. Añade -g si quieres usarla en todos tus proyectos.'
          : 'With Node.js and npx available, run this command in the terminal and choose your assistant. Installation is scoped to this project. Add -g to use the skill across projects.',
        samples: [shell(install)],
        link: 'docs/workflow',
      },
      {
        id: 'ask',
        title: es ? 'Inicia la conversación' : 'Start the conversation',
        text: es
          ? 'Escribe esto en el chat del agente. Si elegiste la descarga directa, adjunta SKILL.md y tu README actual. Puedes empezar sin logo, web ni una estética decidida.'
          : 'Send this to your agent. If you chose the direct download, attach SKILL.md and your existing README. A logo, website and finished visual direction are all optional.',
        samples: [prompt('readme-motion-profile — ' + kickoff(es))],
        link: 'docs/configuration',
      },
      {
        id: 'preview',
        title: es ? 'Revisa el resultado' : 'Review the result',
        text: es
          ? 'Pide una vista previa del perfil completo en ambos temas. Esta es la firma de Kike en Orbit. Tu agente debería crear una composición que solo tenga sentido para ti.'
          : 'Ask for light and dark previews of the entire profile. This is Kike’s signature in Orbit. Your agent should create a composition that makes sense for you alone.',
        preview: true,
        link: 'demos',
      },
      {
        id: 'handoff',
        title: es ? 'Decide dónde guardar las piezas' : 'Choose where the artwork lives',
        text: es
          ? 'Con una web propia, el agente puede crear rutas de imagen en ella. Si prefieres usar solo GitHub, guarda los SVG junto al README. Revisa los enlaces antes de publicar.'
          : 'With a website, your agent can create image routes there. For GitHub alone, keep SVGs beside the README. Check your links before publishing.',
        link: 'docs/deployment',
      },
    ],
    'docs/requirements': [
      {
        id: 'profile-repo',
        title: es ? 'Prepara el repositorio de perfil' : 'Prepare your profile repository',
        text: es
          ? 'Para mostrar la presentación en tu perfil personal, crea un repositorio público con el mismo nombre que tu usuario de GitHub. Coloca un README.md con contenido en la raíz de la rama predeterminada.'
          : 'For a personal profile, create a public repository with the same name as your GitHub username. Put a nonempty README.md at the root of its default branch.',
        samples: [
          {
            title: es ? 'Ejemplo para @alexrivera' : 'Example for @alexrivera',
            lang: 'text',
            code: 'alexrivera/alexrivera\n  README.md\n  assets/signature-light.svg\n  assets/signature-dark.svg',
          },
        ],
      },
      {
        id: 'environment',
        title: es ? 'Acceso del asistente' : 'Assistant access',
        text: es
          ? 'Un agente con acceso a tu proyecto puede crear y revisar los archivos. Si solo tienes un chat, adjunta SKILL.md y el contenido público que quieras usar. Pide los archivos completos con sus rutas.'
          : 'An agent with project access can create and review files. In a chat, attach SKILL.md and the public materials you want to use. Ask for complete files with their paths.',
        link: 'docs/workflow',
      },
      {
        id: 'hosting',
        title: es ? 'Decide dónde vivirán los SVG' : 'Choose where the SVGs live',
        text: es
          ? 'Usa assets/ para mantener imágenes y README en el mismo commit. Elige alojamiento HTTPS si ya publicas recursos desde tu web o actualizas un calendario por separado. Un subdominio del proveedor sirve.'
          : 'Use assets/ to keep images and README in the same commit. Choose HTTPS hosting when your website already serves assets or you update a calendar independently. A hosting provider’s subdomain works.',
        note: es
          ? 'En modo web, cada URL debe devolver HTTP 200 e image/svg+xml sin sesión, cookies ni firmas temporales.'
          : 'For hosted assets each URL must return HTTP 200 and image/svg+xml without a session, cookies or expiring signatures.',
        link: 'docs/deployment',
      },
      {
        id: 'inputs',
        title: es ? 'Reúne tu material' : 'Gather your material',
        text: es
          ? 'Dale a tu agente solo datos que quieras hacer públicos. Si te falta un logo, una composición tipográfica también funciona.'
          : 'Give your agent only information you want to make public. If you have no logo, a type-led layout also works.',
        checklist: es
          ? [
              'Nombre, profesión y ubicación pública.',
              'Destino HTTPS y perfiles sociales verificados.',
              'Logo propio o con licencia y colores de marca.',
              'Lista de secciones del README que quieres conservar.',
            ]
          : [
              'Name, role and public location.',
              'HTTPS destination and verified social profiles.',
              'Your own or licensed logo and brand colors.',
              'README sections you want to preserve.',
            ],
      },
    ],
    'docs/workflow': [
      {
        id: 'assistant',
        title: es ? 'Configura la skill en tu agente de IA' : 'Set up the skill in your AI agent',
        text: es
          ? 'Abre la carpeta de tu perfil. Ejecuta el comando de instalación una vez en la terminal y luego escribe el mensaje en tu agente. También puedes usar solo el archivo SKILL.md.'
          : 'Open your profile folder. Run the install command once in the terminal, then send the message to your agent. You can also use the standalone SKILL.md file.',
        agents: true,
      },
      {
        id: 'brief',
        title: es ? 'Describe el resultado que buscas' : 'Describe the result you want',
        text: es
          ? 'Adjunta el logo o indica su ruta. Cambia la identidad, el enlace y la metáfora visual del ejemplo. Pide una propuesta antes de generar archivos.'
          : 'Attach your logo or provide its path. Replace the identity, link and visual idea below. Ask for a proposal before generating files.',
        samples: [prompt(brief)],
      },
      {
        id: 'iterate',
        title: es ? 'Refina una decisión por vez' : 'Refine one decision at a time',
        text: es
          ? 'Elige la composición más legible. En la segunda pasada, especifica qué conservar, qué cambiar y cómo comprobar el resultado.'
          : 'Pick the most legible layout. In the second pass, specify what to keep, what to change and how to verify the result.',
        samples: [
          prompt(
            es
              ? `Conserva el logo y la paleta. A 320 px la profesión se corta.
Pásala a una segunda línea y reduce solo el margen lateral.
Muéstrame el resultado a 320 y 830 px en ambos temas.
Comprueba que al desactivar el movimiento siga visible todo el texto.`
              : `Keep the logo and palette. The role clips at 320 px.
Move it to a second line and reduce only the side padding.
Show the result at 320 and 830 px in both themes.
Check that all text remains visible with motion disabled.`,
          ),
        ],
        link: 'docs/design',
      },
      {
        id: 'review',
        title: es ? 'Revisa lo que cambió' : 'Review the changes',
        text: es
          ? 'Desde el repositorio de perfil, revisa los cambios y abre también los archivos nuevos. Si tu agente trabaja por chat sin acceso a archivos, comparte SKILL.md y las referencias públicas y ejecuta tú los comandos en local.'
          : 'From the profile repository, review the changes and open new files too. If your assistant is chat-only, share SKILL.md and public references and run the commands locally.',
        samples: [shell('git status --short\ngit diff -- README.md')],
        note: es
          ? 'git diff no muestra archivos sin seguimiento. Revisa los SVG y decide si quieres compartir también la carpeta de la skill.'
          : 'git diff omits untracked files. Inspect the SVGs and decide whether to share the skill folder too.',
      },
    ],
    'docs/configuration': [
      {
        id: 'voice',
        title: es ? 'Haz que se reconozca tu voz' : 'Make it sound like you',
        text: es
          ? 'Comparte una frase que sí usarías y otra que nunca dirías. Explica a quién quieres llegar y qué debería recordar de ti.'
          : 'Share a sentence you would use and one you would never say. Describe your audience and what they should remember.',
        samples: [
          prompt(
            es
              ? 'Me gusta contar cómo resuelvo problemas. Escribo con humor seco. Evita las frases de venta. Quiero que alguien que lea mi perfil me pregunte por mis experimentos con audio.'
              : 'I like explaining how I solve problems. I write with dry humor. Skip sales pitches. I want readers to ask about my audio experiments.',
          ),
        ],
      },
      {
        id: 'references',
        title: es ? 'Convierte un interés en movimiento' : 'Turn an interest into motion',
        text: es
          ? 'Dale a tu IA una pista personal. Una afición puede decidir la forma del gráfico, el ritmo del movimiento o el orden de lectura.'
          : 'Give your AI a personal cue. A hobby can shape the artwork, its rhythm or the reading order.',
        samples: [
          prompt(
            es
              ? 'Grabo sonidos de mi barrio. Haz que una onda se transforme en mi firma y se quede quieta. En móvil, prioriza mi nombre y el enlace a mis grabaciones.'
              : 'I record sounds in my neighborhood. Let a waveform settle into my signature. On mobile prioritize my name and the link to my recordings.',
          ),
        ],
      },
      {
        id: 'boundaries',
        title: es ? 'Aclara qué debe quedar fuera' : 'Set boundaries',
        text: es
          ? 'El agente puede encontrar archivos que no quieras mostrar. Indica qué cuentas, datos y proyectos estás dispuesto a publicar.'
          : 'An agent may see files you want to keep private. Specify which accounts, personal details and work can appear.',
        samples: [
          prompt(
            es
              ? 'Usa mi alias y mi web. Omite clientes, ciudad, correo y proyectos de trabajo. No inventes métricas.'
              : 'Use my handle and website. Omit clients, city, email and professional projects. Never invent metrics.',
          ),
        ],
      },
      {
        id: 'choice',
        title: es ? 'Compara propuestas' : 'Compare directions',
        text: es
          ? 'Pide dos ideas con diferente jerarquía. Elige la que más te represente y señala un detalle que quieras conservar.'
          : 'Ask for two ideas with different hierarchies. Choose the one that feels right and point out a detail worth keeping.',
        samples: [
          prompt(
            es
              ? 'Conserva el tono de la primera versión y la navegación de la segunda. Ahora implementa el README con ambas variantes de color.'
              : 'Keep the first version’s voice and the second version’s navigation. Now build the README in both color schemes.',
          ),
        ],
        link: 'docs/design',
      },
    ],
    'docs/design': [
      {
        id: 'hierarchy',
        title: es ? 'Organiza la primera pantalla' : 'Plan the first screen',
        text: es
          ? 'Empieza por nombre, especialidad y un enlace. Deja las herramientas y la actividad para después. Abre los ejemplos completos del repositorio para comparar el orden de lectura de Orbit, Editorial, Terminal y Bento.'
          : 'Start with a name, specialty and one link. Place tools and activity further down. Open the complete repository examples to compare the reading order of Orbit, Editorial, Terminal and Bento.',

        link: 'demos',
      },
      {
        id: 'modules',
        title: es ? 'Construye por secciones' : 'Build in sections',
        text: es
          ? 'Añade los enlaces como HTML en el README para que sigan siendo interactivos. Coloca este fragmento debajo de tu cabecera y cambia los destinos.'
          : 'Add links as HTML in the README to keep them interactive. Place this fragment below the header and replace the destinations.',
        samples: [
          {
            title: 'README.md · HTML',
            lang: 'html',
            code: `<p align="center">
  <a href="https://example.com/">${es ? 'Portafolio' : 'Portfolio'}</a> ·
  <a href="https://example.com/stack/">Stack</a> ·
  <a href="https://example.com/contact/">${es ? 'Contacto' : 'Contact'}</a>
</p>`,
          },
        ],
      },
      {
        id: 'motion',
        title: es ? 'Anima un solo detalle' : 'Animate one detail',
        text: es
          ? 'Guarda este SVG autónomo en assets/pulse.svg. El círculo permanece visible cuando se reduce el movimiento. Mantén GSAP en tu web y usa CSS interno para los archivos del README.'
          : 'Save this self-contained SVG in assets/pulse.svg. The circle stays visible when motion is reduced. Keep GSAP on your site and use internal CSS for README images.',
        samples: [
          {
            title: 'assets/pulse.svg',
            lang: 'xml',
            code: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 24">
  <title>${es ? 'Línea de actividad' : 'Activity line'}</title>
  <style>
    @media (prefers-reduced-motion: no-preference) {
      circle { animation: pulse 2s ease-in-out infinite }
    }
    @keyframes pulse { 50% { opacity: .45 } }
  </style>
  <path d="M12 12H114" stroke="#ff78ca" stroke-width="2"/>
  <circle cx="12" cy="12" r="7" fill="#ff78ca"/>
</svg>`,
          },
          {
            title: 'README.md · HTML',
            lang: 'html',
            code: '<img src="./assets/pulse.svg" width="120" height="24" alt=""/>',
          },
        ],
      },
      {
        id: 'activity',
        title: es ? 'Añade actividad verificable' : 'Add verifiable activity',
        text: es
          ? 'Distingue los commits de un repositorio de las contribuciones de todo el perfil. Indica la fuente y el periodo. Para actualizar una imagen estática hay que regenerarla. Si falla la consulta, conserva la última captura fechada.'
          : 'Distinguish repository commits from account-wide contributions. Label the source and period. Static images require regeneration to stay current. If a request fails, retain the last dated snapshot.',
        samples: [
          prompt(
            es
              ? 'Añade un calendario SVG con los datos públicos de mi usuario. Muestra las fechas y enlaza la fuente. Si faltan datos, deja solo el enlace.'
              : 'Add an SVG calendar using my public account data. Show the dates and link to the source. If data is missing, display only the link.',
          ),
        ],
      },
      {
        id: 'quality',
        title: es ? 'Comprueba la lectura' : 'Check readability',
        text: es
          ? 'Revisa el README completo en lugar de aprobar cada imagen por separado.'
          : 'Review the complete README as one page before accepting the individual assets.',
        checklist: es
          ? [
              'El nombre se lee a 320 px y a 830 px.',
              'Los enlaces funcionan con teclado y apuntan a páginas públicas.',
              'Ambos temas mantienen contraste y texto alternativo.',
              'Sin animación se entiende el contenido.',
            ]
          : [
              'The name is legible at 320 and 830 px.',
              'Links work by keyboard and point to public pages.',
              'Both themes preserve contrast and alternative text.',
              'The content is clear without animation.',
            ],
      },
    ],
    'docs/deployment': [
      {
        id: 'relative',
        title: es ? 'Opción A · Solo GitHub' : 'Option A · GitHub only',
        text: es
          ? 'Pide al agente que guarde las imágenes en assets/ junto a README.md. Con un solo README, GitHub muestra la firma que corresponde al tema de cada visitante. Sustituye el destino y los nombres por los de tu diseño.'
          : 'Ask the agent to keep the images in assets/ beside README.md. With a single README, GitHub displays the signature that matches each visitor’s theme. Replace the destination and file names with your own.',
        samples: [html('./assets/')],
      },
      {
        id: 'hosted',
        title: es ? 'Opción B · Rutas de tu web' : 'Option B · Website routes',
        text: es
          ? 'La ruta entrega la imagen. El CSS del SVG anima sus elementos. En Astro, public/readme/signature-light.svg se publica en /readme/signature-light.svg. También puedes generar la respuesta con un endpoint, como en el ejemplo siguiente.'
          : 'The route delivers the image. CSS inside the SVG animates its elements. In Astro, public/readme/signature-light.svg is served at /readme/signature-light.svg. You can also generate a response with an endpoint as shown below.',
        samples: [
          prompt(
            es
              ? 'Usa la web que tengo abierta. Crea rutas para mi firma en claro y oscuro, comprueba los SVG y prepara el README con las URL públicas. Mantén mi navegación y espera antes de desplegar.'
              : 'Use my open website project. Create light and dark signature routes, verify the SVGs and prepare my README with public URLs. Keep my navigation and wait before deploying.',
          ),
          html('https://example.com/readme/'),
        ],
      },
      {
        id: 'endpoint',
        title: es ? 'Ejemplo técnico · Astro' : 'Technical example · Astro',
        text: es
          ? 'Este endpoint opcional crea dos rutas al compilar. El punto pulsa dentro de la imagen. Pide a la IA que lo sustituya por tu ilustración y que use tu dominio.'
          : 'This optional endpoint builds two routes. The dot pulses inside the image. Ask the agent to replace it with your illustration and use your domain.',
        samples: [
          {
            title: 'src/pages/readme/signature-[mode].svg.ts',
            lang: 'typescript',
            code: `export function getStaticPaths() {
  return ['light', 'dark'].map(mode => ({ params: { mode } }))
}

export function GET({ params }: { params: { mode: string } }) {
  const ink = params.mode === 'dark' ? '#fff' : '#17151a'
  const svg = \`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 240 60">
    <style>
      @media (prefers-reduced-motion:no-preference) {
        circle { animation: pulse 2s ease-in-out infinite }
      }
      @keyframes pulse { 50% { opacity: .4 } }
    </style>
    <circle cx="18" cy="30" r="9" fill="#ff78ca"/>
    <text x="40" y="39" font-size="28" fill="\${ink}">Alex Rivera</text>
  </svg>\`
  return new Response(svg, {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' }
  })
}`,
          },
        ],
      },
      {
        id: 'verify',
        title: es ? 'Verifica las rutas públicas' : 'Verify the public routes',
        text: es
          ? 'Despliega la web antes de cambiar el README. Sustituye example.com por tu host. Comprueba HTTP 200, image/svg+xml y la imagen sin iniciar sesión.'
          : 'Deploy the website before changing your README. Replace example.com with your host. Check for HTTP 200, image/svg+xml and a working image while signed out.',
        samples: [shell(check)],
      },
      {
        id: 'publish',
        title: es ? 'Publica cuando esté listo' : 'Publish when ready',
        text: es
          ? 'Comprueba el diff y los archivos nuevos antes de hacer commit. Prueba los enlaces y los dos temas en GitHub. Guarda las imágenes anteriores hasta validar las nuevas.'
          : 'Check your diff and new files before committing. Try the links and both themes on GitHub. Keep the old images until you verify the new ones.',
        samples: [shell('git status --short\ngit diff -- README.md')],
      },
    ],
    'docs/troubleshooting': [
      {
        id: 'generic',
        title: es ? 'El resultado parece genérico' : 'The result feels generic',
        text: es
          ? 'Señala qué podría pertenecer a cualquier persona. Pide al agente que lo cambie por algo concreto de tu historia y que elimine las secciones sin propósito.'
          : 'Identify what could belong to anyone. Ask the agent to replace it with something specific to your story and remove sections that serve no purpose.',
        link: 'docs/configuration',
      },
      {
        id: 'missing',
        title: es ? 'No aparece la cabecera' : 'Missing header',
        text: es
          ? 'Desde el repositorio de perfil, comprueba los nombres exactos y las mayúsculas de los archivos versionados. En modo web revisa si la respuesta es HTML de una redirección o página de acceso.'
          : 'From your profile repository, check the exact names and case of tracked files. For hosted images check for HTML redirects or sign-in pages.',
        samples: [shell('git ls-files README.md assets/'), shell(check)],
      },
      {
        id: 'cache',
        title: es ? 'Se ve una versión anterior' : 'Stale artwork',
        text: es
          ? 'Abre primero la URL original. Si allí está la versión nueva, publica las dos imágenes en /readme/v2/. Regenera el fragmento y sustituye las dos rutas a la vez.'
          : 'Open the origin URL first. If it is current, publish both images under /readme/v2/. Regenerate the snippet and replace both paths together.',
      },
      {
        id: 'theme',
        title: es ? 'Aparece el tema incorrecto' : 'Wrong theme',
        text: es
          ? 'Revisa que source apunte al archivo oscuro e img al claro dentro del mismo picture. El selector de la galería es independiente del tema de esta web.'
          : 'Check that source points to the dark image and img to the light one inside the same picture. Gallery and documentation themes are independent.',
        samples: [html('./assets/')],
      },
      {
        id: 'clipping',
        title: es ? 'El texto se corta o no hay movimiento' : 'Clipped text or missing motion',
        text: es
          ? 'Pide ajustar la tipografía y los saltos de línea a tu nombre. Si no hay movimiento, revisa las preferencias del dispositivo y abre el SVG directamente. Una imagen estática con movimiento reducido es el resultado esperado.'
          : 'Adjust typography and line breaks to fit your name. For missing motion, inspect device preferences and open the SVG directly. Static artwork is expected with reduced motion.',
        link: 'docs/design',
      },
      {
        id: 'discovery',
        title: es ? 'El agente no encuentra la skill' : 'Agent cannot find the skill',
        text: es
          ? 'Abre la raíz correcta y comprueba que la carpeta contiene SKILL.md. Si tu cliente no detecta skills, indica la ruta de SKILL.md en el prompt o adjunta el archivo al chat.'
          : 'Open the correct project root and check for SKILL.md. If your client does not discover skills, point the prompt at SKILL.md or attach it to the conversation.',
        link: 'docs/workflow',
      },
    ],
  }
}
export const guides = { en: chapters('en'), es: chapters('es') }
