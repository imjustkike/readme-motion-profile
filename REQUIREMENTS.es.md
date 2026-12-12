# Requisitos

## Perfil de GitHub

Usa un repositorio público con el mismo nombre que tu usuario de GitHub y un README.md con contenido en la raíz. Consulta la [guía de GitHub](https://docs.github.com/es/account-and-profile/how-tos/profile-customization/managing-your-profile-readme).

## Componentes alojados en tu web

Necesitas una web o alojamiento estático con una dirección HTTPS pública y estable. Puedes usar el subdominio de tu proveedor. No necesitas contratar un dominio ni mantener un backend para los SVG estáticos.

1. Define assetBase como la URL pública de la carpeta de imágenes. El campo website controla el enlace que se abre al pulsar la cabecera.
2. En Astro, copia los dos archivos generados desde assets/ a public/readme/ para servirlos en /readme/. Publica la web antes de cambiar el README.
3. Comprueba los dos enlaces sin iniciar sesión. Ambos deben responder con HTTP 200 y el tipo image/svg+xml. Revisa que el cuerpo sea un SVG y no la página de inicio.
4. Si necesitas actualizar recursos en caché, publícalos en otra ruta, por ejemplo /readme/v2/, y cambia las dos URL del README.

```sh
curl -sS -D - -o /dev/null https://example.com/readme/editorial-light.svg
curl -sS -D - -o /dev/null https://example.com/readme/editorial-dark.svg
```

## Recursos locales

Omite assetBase y guarda assets/ junto al README.md. Si no tienes portfolio, puedes enlazar a tu perfil público de GitHub con website.

## Herramientas

Para generar por terminal usa Node 24. Para la web usa también npm. No introduzcas credenciales en las URL o en los SVG. Los datos en vivo requerirán una tarea programada o un servicio adicional.
