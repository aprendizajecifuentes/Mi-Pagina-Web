# Mi Página Web — Portafolio Moderno

Sitio web personal moderno, rápido y responsive construido únicamente con **HTML5, CSS3 y JavaScript** (sin frameworks ni servidor), listo para publicarse directamente en **GitHub Pages**.

## Estructura de archivos

```text
Mi-Pagina-Web/
├── index.html                  # Página principal con todas las secciones
├── css/
│   ├── styles.css              # Diseño, colores, temas claro/oscuro y responsive
│   └── animations.css          # Animaciones suaves y transiciones de scroll
├── js/
│   └── main.js                 # Interactividad (menú, tema, filtros, modal, formulario)
├── assets/
│   ├── icons/
│   │   └── favicon.svg         # Icono de pestaña
│   └── images/
│       ├── perfil.svg          # Ilustración de perfil (reemplazable por foto real)
│       ├── proyecto-1.svg      # Vista previa: Pulso Metrics
│       ├── proyecto-2.svg      # Vista previa: Casa Norde
│       ├── proyecto-3.svg      # Vista previa: Flujo Diario
│       └── proyecto-4.svg      # Vista previa: Brisa Clima
├── .nojekyll                   # Sirve archivos estáticos directamente en GitHub Pages
└── README.md                   # Esta guía
```

## Características incluidas

- Menú de navegación fijo con resaltado automático de sección y menú móvil accesible.
- Sección **Inicio** con diseño asimétrico, tarjeta de código animada e indicador de disponibilidad.
- Sección **Sobre mí** con imagen de perfil, estadísticas con contador animado y habilidades organizadas.
- Sección **Proyectos** con filtro por categoría y ventana modal con detalles de cada proyecto.
- Sección **Contacto** con botón para copiar correo, redes sociales y formulario con validación en tiempo real.
- Cambio de **modo oscuro / claro** guardado en el navegador.
- Barra de progreso de lectura, botón para volver arriba y soporte para `prefers-reduced-motion`.

## Cómo personalizarla

1. **Nombre, textos y correo:** edita `index.html` y reemplaza `Alex Morales`, `AM`, `hola@tu-dominio.com` y los enlaces de redes sociales.
2. **Foto de perfil:** guarda tu foto en `assets/images/` (por ejemplo `perfil.jpg`) y cambia la ruta en `index.html`.
3. **Proyectos:** modifica las tarjetas en `index.html` y actualiza sus datos y enlaces en el objeto `PROJECTS_DATA` dentro de `js/main.js`.
4. **Colores:** ajusta las variables CSS en la parte superior de `css/styles.css` (`:root` y `[data-theme='light']`).
5. **Formulario con envío real (opcional):** al ser un sitio estático en GitHub Pages, el formulario valida los datos en el cliente. Para recibir correos reales, puedes crear una cuenta gratuita en [Formspree](https://formspree.io) y conectar la URL a tu `<form>`.

## Cómo publicarla en GitHub Pages

1. Crea un repositorio en GitHub (por ejemplo `mi-pagina-web`).
2. Sube todos los archivos de esta carpeta manteniendo `index.html` en la raíz del repositorio.
3. Ve a **Settings → Pages** en tu repositorio.
4. En **Build and deployment → Source**, elige **Deploy from a branch**.
5. Selecciona la rama `main` y la carpeta `/ (root)`, luego haz clic en **Save**.
6. En unos segundos tu página estará disponible en `https://<tu-usuario>.github.io/<nombre-del-repositorio>/`.
