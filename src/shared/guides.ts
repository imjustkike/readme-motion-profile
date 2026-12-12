import type { Locale, Route } from './messages'
const clone = `git clone https://github.com/imjustkike/readme-motion-profile.git
cd readme-motion-profile
cp examples/profile.json profile.json`
const build = 'npm run profile -- profile.json my-profile'
const config = (locale: Locale) =>
  JSON.stringify(
    {
      name: 'Alex Rivera',
      role: locale === 'es' ? 'Desarrollador móvil' : 'Mobile developer',
      location: 'Madrid, ES',
      locale,
      website: 'https://example.com/',
      template: 'editorial',
      assetBase: 'https://example.com/readme/',
    },
    null,
    2,
  )
const check = ['light', 'dark']
  .map(
    (theme) => 'curl -sS -D - -o /dev/null https://example.com/readme/editorial-' + theme + '.svg',
  )
  .join('\n')
const deploy = 'npm ci\nnpm run dev\n\n# Ctrl+C\nnpm run verify\nnpm run preview'
type Guide = Record<Exclude<Route, ''>, [string, string, string?][]>
export const guides: Record<Locale, Guide> = {
  en: {
    docs: [
      [
        'Start in the browser',
        'Open Customize profile in the demo. Try the three layouts, enter your details and download both SVGs. Copy the HTML into your README. Leave the image folder empty if you plan to commit the assets with your profile.',
      ],
      [
        'Generate locally',
        'Prefer working in your editor? Use Node.js 24 and npm. The generator runs without installing the website dependencies.',
        clone,
      ],
      [
        'Describe your profile',
        'Edit profile.json. Choose editorial, terminal or bento. Your website is the click destination. The optional assetBase is the folder that serves both images. Replace the sample URLs with your own.',
        config('en'),
      ],
      [
        'Review the result',
        'Generate into a fresh directory. Check my-profile/README.md and my-profile/assets/. Merge the snippet into your existing profile once the images are in place.',
        build,
      ],
    ],
    'docs/requirements': [
      [
        'A public profile',
        'Use a public repository named exactly like your GitHub username. Put a nonempty README.md in its root. Other repositories can also display the animation in their own READMEs.',
      ],
      [
        'Hosting your own components',
        'To use your own image URLs you need a website or a static hosting account with public HTTPS access. A provider subdomain works. Each file must return HTTP 200 and image/svg+xml without a login, cookies or temporary signatures.',
        check,
      ],
      [
        'Keeping assets in GitHub',
        'Omit assetBase. Copy the generated assets directory next to README.md. Both files must be committed with their original names. You can point website to your GitHub profile.',
      ],
      [
        'Tools and limits',
        'The editor runs locally in the browser. Node 24 and npm are for the generator and docs. No database or API key is required. These examples use static files. Updating live data requires scheduled generation or a separate service.',
      ],
    ],
    'docs/workflow': [
      [
        'Give your agent a brief',
        'Open the cloned repository in a coding agent. Point it at the bundled instructions and describe your identity, visual direction and hosting choice.',
        `Read skills/readme-motion-profile/SKILL.md.
Design a Bento profile for Alex Rivera, a mobile developer in Madrid.
Use https://example.com/ as the destination. Keep the SVGs in GitHub.
Show both themes and preserve my README. Stop before publishing.`,
      ],
      [
        'For hosted images',
        'Give the agent the path to your website project and your public image folder. Have it check the mapping between the two before copying files.',
      ],
      [
        'Review together',
        'Check every personal detail, the destination link and the hosting path. Inspect light and dark variants at 320 and 830 pixels with motion on and off. Keep the original assets until the new ones work.',
      ],
    ],
    'docs/deployment': [
      [
        'Publish your header',
        'For an existing Astro site, put the two generated SVGs in public/readme/. Set assetBase to the matching public folder, such as https://example.com/readme/. Deploy the site before changing your README.',
      ],
      [
        'Check both variants',
        'Replace example.com with your host and editorial with your template. Open each address while signed out and check the response headers.',
        check,
      ],
      [
        'Publish this documentation site',
        'To host the full demo site, set site in astro.config.mjs, build with Node 24 and deploy dist/ at the domain root. Attach your subdomain in your hosting dashboard and follow its DNS instructions. Wait for HTTPS before sharing links.',
        deploy,
      ],
      [
        'Keep a rollback path',
        'When changing artwork, use a new folder such as /readme/v2/. Test both URLs before replacing the old pair.',
      ],
    ],
    'docs/troubleshooting': [
      [
        'The header is missing',
        'Check file names and case. A public SVG address must return the actual image. If you see HTML, check your host’s fallback routes and authentication.',
        check,
      ],
      [
        'The old artwork is still visible',
        'Publish both variants under a fresh versioned path and update both references. Check the original URLs before diagnosing an image cache.',
      ],
      [
        'The colors look wrong',
        'The site theme controls the documentation. The preview switch changes only the example. Keep the dark source and light fallback in the same picture element.',
      ],
      [
        'The text is clipped',
        'Use up to 24 characters for the name, 34 for the role and 20 for the location. Wide letters can take more space. Shorten the line or adjust the renderer and generate again.',
      ],
      [
        'Motion is off',
        'Check your device’s reduced motion setting. The final composition remains visible without animation.',
      ],
    ],
  },
  es: {
    docs: [
      [
        'Empieza en el navegador',
        'Abre Personalizar perfil en la demo. Prueba los tres diseños, escribe tus datos y descarga los dos SVG. Copia el HTML en tu README. Deja vacía la carpeta web si vas a guardar las imágenes en el repositorio.',
      ],
      [
        'Genera los archivos en local',
        'Si prefieres trabajar desde tu editor, usa Node.js 24 y npm. El generador funciona sin instalar las dependencias de la web.',
        clone,
      ],
      [
        'Describe tu perfil',
        'Edita profile.json. Elige editorial, terminal o bento. El campo website define adónde lleva el enlace. El campo opcional assetBase indica dónde se publican las dos imágenes. Sustituye las URL de ejemplo por las tuyas.',
        config('es'),
      ],
      [
        'Revisa el resultado',
        'Genera los archivos en una carpeta nueva. Revisa my-profile/README.md y my-profile/assets/. Cuando las imágenes estén disponibles, integra el fragmento en tu perfil actual.',
        build,
      ],
    ],
    'docs/requirements': [
      [
        'Un perfil público',
        'Usa un repositorio público con el mismo nombre que tu usuario de GitHub. Coloca un README.md con contenido en la raíz. También puedes mostrar la animación en el README de cualquier otro repositorio.',
      ],
      [
        'Componentes desde tu web',
        'Para usar tus propias URL necesitas una web o un alojamiento estático con acceso público por HTTPS. Sirve un subdominio del proveedor. Cada archivo debe responder con HTTP 200 e image/svg+xml sin iniciar sesión, usar cookies ni firmas temporales.',
        check,
      ],
      [
        'Imágenes dentro de GitHub',
        'Omite assetBase y copia la carpeta assets junto al README.md. Incluye los dos archivos en el commit con sus nombres originales. Puedes usar tu perfil de GitHub como destino en website.',
      ],
      [
        'Herramientas y límites',
        'El editor funciona en tu navegador. Usa Node 24 y npm para el generador y la web. No necesitas base de datos ni claves de API. Estos ejemplos son archivos estáticos. Para actualizar datos en vivo necesitas una tarea programada o un servicio adicional.',
      ],
    ],
    'docs/workflow': [
      [
        'Dale contexto a tu agente',
        'Abre el repositorio clonado en tu agente de programación. Indícale dónde están las instrucciones y describe tu identidad, estilo visual y alojamiento.',
        `Lee skills/readme-motion-profile/SKILL.md.
Crea un perfil Bento para Alex Rivera, desarrollador móvil en Madrid.
Usa https://example.com/ como destino y guarda los SVG en GitHub.
Muéstrame ambos temas, conserva mi README y espera antes de publicar.`,
      ],
      [
        'Si usas tu web',
        'Indica la ruta local del proyecto y la URL pública de las imágenes. Pide al agente que compruebe cómo se corresponden antes de copiar los archivos.',
      ],
      [
        'Revisión conjunta',
        'Comprueba tus datos, el destino del enlace y la ruta de alojamiento. Revisa las versiones clara y oscura a 320 y 830 píxeles, con y sin movimiento. Conserva los archivos anteriores hasta comprobar los nuevos.',
      ],
    ],
    'docs/deployment': [
      [
        'Publica tu cabecera',
        'En una web con Astro, coloca los dos SVG en public/readme/. Define assetBase con la carpeta pública correspondiente, por ejemplo https://example.com/readme/. Despliega la web antes de cambiar tu README.',
      ],
      [
        'Comprueba ambas versiones',
        'Cambia example.com por tu dominio y editorial por tu plantilla. Abre cada dirección sin iniciar sesión y revisa las cabeceras de respuesta.',
        check,
      ],
      [
        'Publica esta web de documentación',
        'Para alojar todas las demos, configura site en astro.config.mjs, compila con Node 24 y publica dist/ en la raíz del dominio. Vincula el subdominio en el panel del alojamiento y sigue sus instrucciones de DNS. Espera a que HTTPS esté activo antes de compartir enlaces.',
        deploy,
      ],
      [
        'Conserva una copia anterior',
        'Para actualizar tus diseños usa una carpeta nueva como /readme/v2/. Verifica las dos URL antes de sustituir las anteriores.',
      ],
    ],
    'docs/troubleshooting': [
      [
        'No aparece la cabecera',
        'Comprueba las mayúsculas y los nombres de archivo. Cada URL pública debe devolver la imagen. Si recibes HTML, revisa las redirecciones y la autenticación del alojamiento.',
        check,
      ],
      [
        'Sigue apareciendo el diseño anterior',
        'Publica las dos versiones en una ruta nueva y actualiza ambos enlaces. Revisa las URL originales antes de atribuir el problema a la caché.',
      ],
      [
        'Los colores no coinciden',
        'El tema de la web cambia la documentación. El selector de la demo solo afecta al ejemplo. Conserva la fuente oscura y la imagen clara dentro del mismo elemento picture.',
      ],
      [
        'Se corta el texto',
        'Usa hasta 24 caracteres para el nombre, 34 para la profesión y 20 para la ubicación. Algunas letras ocupan más ancho. Acorta el texto o ajusta el generador y vuelve a crear los archivos.',
      ],
      [
        'No se mueve la imagen',
        'Comprueba si tienes activada la reducción de movimiento en el dispositivo. La composición final sigue visible sin animaciones.',
      ],
    ],
  },
}
