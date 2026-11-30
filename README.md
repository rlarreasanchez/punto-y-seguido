<p align="center">
  <img src=".github/assets/header.png" alt="Punto y seguido en ordenador, tableta y móvil" width="100%">
</p>

<h1 align="center">Punto y seguido · Jornadas y concurso literario</h1>

<p align="center">
  Sitio web de <strong>Punto y seguido</strong>, unas jornadas y concurso literario, creado para la PEC 2 de <em>Herramientas HTML y CSS II</em> (UOC).
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/Sass-CC6699?logo=sass&logoColor=white" alt="Sass">
  <img src="https://img.shields.io/badge/Bootstrap_5-7952B3?logo=bootstrap&logoColor=white" alt="Bootstrap 5">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Parcel-21374B?logo=parcel&logoColor=white" alt="Parcel">
  <img src="https://github.com/rlarreasanchez/punto-y-seguido/actions/workflows/lint.yml/badge.svg" alt="Lint">
</p>

---

Sitio web de **Punto y seguido**, unas jornadas y concurso literario. Es la PEC 2 de la asignatura Herramientas HTML y CSS II del [Máster Universitario en Desarrollo de Sitios y Aplicaciones Web](https://estudis.uoc.edu/es/masters-universitarios/desarrollo-sitios-aplicaciones-web/presentacion) de la [UOC](https://www.uoc.edu).

El proyecto parte del [UOC Boilerplate](https://github.com/uoc-advanced-html-css/uoc-boilerplate) (Parcel + Sass) y añade Bootstrap 5 organizado en capas de cascada para evitar conflictos de especificidad con los estilos propios.

## Páginas

| Página    | Archivo              | Contenido                                                                                     |
| --------- | -------------------- | --------------------------------------------------------------------------------------------- |
| Portada   | `src/index.html`     | Presentación, agenda, banda del concurso con cuenta atrás, cita de la directora y galería.    |
| Ponentes  | `src/ponentes.html`  | Introducción, detalle de cada sesión con enlaces de calendario y guía para elegir ponente según dónde se atasca el texto. |
| Artículo  | `src/articulo.html`  | «Lo que viene después del punto», con pasos, citas y componentes centrados.                   |
| Participa | `src/participa.html` | Programa por días en pestañas con enlaces de calendario, bases del concurso en un acordeón y formulario de inscripción. |

## Características

- **Bootstrap 5** (pestañas, acordeón, validación de formularios) y **Swiper** importados en capas `@layer` (`bootstrap, swiper, components, page`), de modo que los estilos propios siempre ganan.
- **BEM + Sass**: un bloque por fichero con `/** @define bloque */`, validado con `stylelint-selector-bem-pattern`.
- **Formulario de inscripción** validado con los estilos de Bootstrap y enviado a [Netlify Forms](https://docs.netlify.com/forms/setup/) sin salir de la página (`src/assets/scripts/signup.js`). Sin JavaScript, el formulario se envía de la forma habitual.
- **Parciales HTML** (`src/views/`) para cabecera, pie y logotipo, con `posthtml-include`.
- **Galería de la portada** con Swiper (`src/assets/scripts/gallery.js`): sin autoplay, se maneja con botones, puntos, teclado o gesto táctil. Sin JavaScript se muestra como una lista de imágenes (`_no-js.scss`).
- **Cuenta atrás** del concurso (`countdown.js`): sin JavaScript queda la fecha escrita en el HTML.
- **Añadir al calendario**: cada sesión de Ponentes y Participa enlaza a un evento de Google Calendar y a un archivo `.ics` descargable (Apple, Outlook y otros) en `src/assets/calendar/`.
- **Pie en banda azul** con logotipo, aviso de evento y autoría.
- Tipografías autoalojadas con Fontsource (Bricolage Grotesque y Schibsted Grotesk).
- **Iconos** de Font Awesome como SVG sueltos incrustados en el CSS con `data-url:` y aplicados como máscara en el componente `icon` (`<span class="icon icon--nombre">`), sin cargar sus webfonts. Toman el color del texto (`currentcolor`) y se mantienen visibles en alto contraste.
- **CSS moderno**: propiedades lógicas en todo el SCSS, unidades `cqi`, `lh` y `svh`, y colores derivados con la sintaxis relativa de `oklch` (estados hover de las pestañas y bases de Participa a partir de su color de acento).
- **Rendimiento**: la parte visible al abrir Ponentes se carga sin animación ni `loading="lazy"` para mejorar su LCP.
- Transpilación y minificación de CSS, HTML y JS con Parcel, y transformación de imágenes con `sharp`.
- **Movimiento**: AOS al hacer scroll, entrada escalonada y cinta de texto con pausa y póster que sigue al puntero en la portada, y efectos hover solo con puntero. Todo respeta `prefers-reduced-motion`.

## Linting de estilos

Stylelint (`.stylelintrc.json`) parte de `stylelint-config-standard-scss` y `stylelint-config-recess-order`, y añade reglas propias con mensajes de error en español:

- **BEM**: `stylelint-selector-bem-pattern` valida un bloque por fichero.
- **Especificidad** máxima limitada, con excepciones justificadas por fichero.
- **Sin sobrescribir clases de Bootstrap**, salvo la excepción documentada del menú sin JavaScript.
- **Colores hexadecimales** solo en variables, sin píxeles en `font-size` y con una lista cerrada de unidades.
- **Mobile first**: se prohíben las media queries `max-width`.
- **Sass moderno**: `@use` en lugar de `@import` (salvo Bootstrap) y nombres en kebab-case para variables, mixins, funciones y placeholders.
- **Propiedades lógicas** obligatorias con `stylelint-use-logical`.
- **Animaciones eficientes**: `stylelint-high-performance-animation` solo permite animar `transform` y `opacity`.

Una GitHub Action (`.github/workflows/lint.yml`) ejecuta `npm run lint:css` en cada push y pull request.

## Dependencias

- **Bootstrap 5**: navbar, pestañas, acordeón, formularios, botones, badges y alertas, importando solo esas partes.
- **Font Awesome Free**: SVG de iconos de redes, flechas, calendario y controles.
- **AOS**: animaciones de aparición al hacer scroll.
- **Swiper**: carrusel de la galería de la portada (módulos A11y, Navigation y Pagination).
- **@fontsource-variable**: Bricolage Grotesque y Schibsted Grotesk autoalojadas.

## Requisitos

[Node.js](https://nodejs.org/) >= 18 (el archivo `.nvmrc` indica la versión usada en desarrollo).

## Puesta en marcha

```bash
git clone https://github.com/rlarreasanchez/punto-y-seguido.git
cd punto-y-seguido
npm install
npm run dev
```

El servidor de desarrollo se abre en <http://localhost:8123> con recarga automática.

## Comandos

| Comando            | Descripción                                                            |
| ------------------ | ---------------------------------------------------------------------- |
| `npm run dev`      | Limpia cachés y arranca el servidor de desarrollo con recarga en vivo. |
| `npm run build`    | Genera la versión optimizada en `dist/`, lista para publicar.          |
| `npm run clean`    | Elimina `dist/` y las carpetas de caché.                               |
| `npm run lint:css` | Revisa los archivos `.scss` con Stylelint.                             |
| `npm run lint:css:fix` | Corrige automáticamente los errores de Stylelint que lo permiten.  |
| `npm test`         | Muestra un mensaje si el entorno funciona correctamente.               |

## Estructura

```text
src/
├── index.html · ponentes.html · articulo.html · participa.html
├── views/                 # Parciales HTML (header, footer, logo)
└── assets/
    ├── calendar/          # Archivos .ics de cada sesión
    ├── images/
    ├── scripts/           # main.js · countdown · gallery · marquee · nav · poster · signup
    └── styles/
        ├── main.scss      # Punto de entrada
        ├── base/          # Fuentes y estilos de página
        ├── components/    # Cabecera, pie, iconos, agenda, concurso, galería, programa, sesión, ponentes, inscripción…
        └── layouts/       # Portada, ponentes, artículo y participa
```

Todo el contenido vive en `src/`; `dist/` se genera al compilar y no se versiona.

## Despliegue

Ejecuta `npm run build` y publica el contenido de `dist/`. El formulario de inscripción está pensado para [Netlify](https://www.netlify.com), que detecta el formulario en el HTML compilado. Como comando de build usa `npm run build` y como directorio de publicación `dist`.

## Créditos y licencia

Proyecto desarrollado por Rafael Larrea a partir del UOC Boilerplate de Jordi Tarrida, publicado bajo licencia MIT. Este proyecto se distribuye también bajo licencia MIT (ver [LICENSE](LICENSE)).
