# Portafolio personal — SOY DRAKITO

Sitio de portafolio de una sola página, con tema oscuro moderno, totalmente adaptable y sin dependencias de compilación. Basta con abrir `index.html` en el navegador.

**Sitio en vivo:** <https://drako6666.github.io/soydrakito-portfolio/>
**Repositorio:** <https://github.com/DRAKO6666/soydrakito-portfolio>

## Cómo abrirlo

- **Directamente:** haz doble clic en `index.html`.
- **Con servidor local (recomendado):**
  ```bash
  # Python
  python -m http.server 5500
  # o npx
  npx serve .
  ```
  Después accede a `http://localhost:5500`.

## Estructura

```
.
├── index.html        # Toda la estructura y el contenido (en español)
├── css/styles.css    # Tema, diseño, animaciones y adaptabilidad
├── js/
│   ├── config.js     # Correo y endpoint del formulario (edita esto primero)
│   └── main.js       # Tema, menú, animaciones, filtros y envío del formulario
├── assets/
│   ├── logo.png      # Logotipo (cabecera, pie de página y avatar)
│   └── favicon.png   # Icono del sitio
├── 404.html          # Página de error personalizada
├── robots.txt        # Directivas para buscadores
├── sitemap.xml       # Mapa del sitio
├── netlify.toml      # Publicación y cabeceras de seguridad (Netlify)
├── vercel.json       # Cabeceras de seguridad (Vercel)
├── _headers          # Cabeceras de seguridad (Cloudflare Pages)
├── DEPLOY.md         # Guía de publicación, seguridad y mantenimiento
└── README.md
```

## Personalización rápida

1. **Nombre, cargo y textos:** edita `index.html` (hero, sección «Sobre mí», pie de página y `<title>`). El idioma del documento está definido por `lang="es"` en `<html>`.
2. **Logo:** el logotipo aparece en la cabecera y en el pie de página desde `assets/logo.png`. Sustituye ese archivo por tu imagen (cuadrada, idealmente 320×320 px o más) manteniendo el nombre, o actualiza la ruta en `index.html`.
3. **Favicon:** `assets/favicon.png` (128×128 px) es el icono de la pestaña. Reemplázalo por tu propio icono.
4. **Redes sociales:** actualiza los enlaces `href` en `.socials` (TikTok, Instagram, Facebook y correo).
5. **Proyectos:** cada `<article class="card project">` tiene `data-category` (`web`, `mobile`, `ui`). Duplica un bloque para añadir un proyecto. Los enlaces «Demo» y «Código» apuntan a `#`: sustitúyelos por las URLs reales.
6. **Experiencia:** edita los bloques `.timeline-card`.
7. **Proceso de trabajo:** las cuatro tarjetas `.process-step` (etapas y plazos).
8. **Contacto:** cambia el correo y la ubicación en `#contato` y en el `mailto:`.
9. **Año del pie de página:** se actualiza automáticamente con JavaScript.

> **Caché de estilos:** el `<link>` del CSS lleva `?v=2`. Si editas `css/styles.css`
> y los visitantes siguen viendo el diseño anterior, sube el número (`?v=3`).

### Colores y tipografía

Todos los colores están en variables CSS al inicio de `css/styles.css`:

```css
:root {
  --accent: #7c5cff;   /* violeta principal */
  --accent-2: #22d3ee; /* cian de acento */
  --accent-3: #ff5c8a; /* rosa del fondo */
}
```

El tema claro/oscuro se controla con `data-theme` en `<html>` y las variables de
`:root[data-theme="dark"]` / `:root[data-theme="light"]`. La preferencia del visitante se guarda en `localStorage`.

Las fuentes son **Space Grotesk** (títulos) e **Inter** (texto), cargadas desde Google Fonts.

### Formulario de contacto

El formulario valida los campos, incluye una trampa anti-spam (*honeypot*) y
envía los mensajes a un servicio externo. Configúralo en `js/config.js`:

```js
window.SITE_CONFIG = {
  email: "juancarlospopa09@gmail.com",
  formEndpoint: "https://formspree.io/f/TU_ID", // vacío = respaldo por correo
  formSubject: "Nuevo mensaje desde el portafolio",
};
```

- **Con `formEndpoint`:** hace `POST` en JSON y muestra confirmación solo si el
  servicio responde correctamente.
- **Sin `formEndpoint`:** abre el cliente de correo del visitante con el
  mensaje ya redactado (`mailto:`), sin fingir un envío.

Alternativas al endpoint: Getform, Basin, Netlify Forms, Resend, EmailJS o una
ruta de tu propia API (debe permitir CORS). Recuerda añadir el dominio del
servicio a la política CSP si cambias de proveedor.

## Publicación

Guía completa en **[DEPLOY.md](DEPLOY.md)** (publicación, dominio, seguridad,
monitorización y mantenimiento).

- **Netlify:** arrastra la carpeta en <https://app.netlify.com/drop> o conecta el
  repositorio (sin build; directorio de publicación = `.`).
- **Vercel / Cloudflare Pages:** conecta el repositorio, sin build, salida `.`.
- **GitHub Pages:** sube los archivos y activa Pages en la rama `main` (raíz).

## Funcionalidades incluidas

- Tema claro/oscuro con persistencia
- Menú móvil accesible (Esc, `aria-expanded`, bloqueo de scroll)
- Animaciones de entrada con `IntersectionObserver`
- Barras de habilidades y contadores animados
- Filtro de proyectos por categoría
- Formulario con validación y feedback visual
- Diseño adaptable (escritorio, tableta y móvil)
- Respeto a `prefers-reduced-motion`, foco visible y enlace «saltar al contenido»
- SEO básico: `title`, `description`, Open Graph y `theme-color`
