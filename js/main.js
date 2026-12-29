/* ==========================================================================
   CONFIGURACIÓN DE DATOS DE PROYECTOS
   Edita este objeto para personalizar la información del modal de detalles.
   ========================================================================== */
const PROJECTS_DATA = {
  'pulso-metrics': {
    category: 'Web App',
    title: 'Pulso Metrics',
    image: 'assets/images/proyecto-1.svg',
    imageAlt: 'Vista previa del panel de analítica Pulso Metrics',
    description:
      'Panel de control enfocado en legibilidad y toma de decisiones rápidas. Presenta indicadores clave, gráficos de evolución y alertas de rendimiento en una cuadrícula adaptable.',
    features: [
      'Diseño modular con CSS Grid adaptable desde móvil hasta escritorio',
      'Indicadores KPI con jerarquía visual clara y contraste optimizado',
      'Navegación fluida entre vistas y soporte para modo claro y oscuro',
      'Cero dependencias externas pesadas para una carga instantánea',
    ],
    tags: ['HTML5', 'CSS Grid', 'JavaScript', 'SVG'],
    demoUrl: '#proyectos',
    codeUrl: 'https://github.com',
  },
  'casa-norde': {
    category: 'E-commerce',
    title: 'Casa Norde',
    image: 'assets/images/proyecto-2.svg',
    imageAlt: 'Vista previa de la tienda minimalista Casa Norde',
    description:
      'Concepto de tienda en línea de estilo escandinavo diseñado para destacar la fotografía del producto, agilizar el filtrado por categorías y ofrecer una compra clara y sin fricción.',
    features: [
      'Catálogo filtrable en tiempo real con transiciones suaves',
      'Tarjetas de producto equilibradas con tipografía editorial',
      'Carrito de compras persistente usando LocalStorage',
      'Experiencia táctil cuidada en pantallas pequeñas',
    ],
    tags: ['Diseño UI', 'CSS3', 'JavaScript', 'LocalStorage'],
    demoUrl: '#proyectos',
    codeUrl: 'https://github.com',
  },
  'flujo-diario': {
    category: 'Web App',
    title: 'Flujo Diario',
    image: 'assets/images/proyecto-3.svg',
    imageAlt: 'Vista previa del gestor de tareas Flujo Diario',
    description:
      'Herramienta de productividad visual pensada para planificar sprints personales y proyectos semanales mediante columnas de estado, etiquetas de prioridad y microinteracciones fluidas.',
    features: [
      'Tablero organizado en Pendiente, En progreso y Completado',
      'Indicadores visuales de prioridad y progreso de subtareas',
      'Persistencia local para retomar el trabajo sin crear cuenta',
      'Interfaz limpia que reduce la fatiga visual en largas sesiones',
    ],
    tags: ['JavaScript', 'CSS3', 'Accesibilidad', 'Responsive'],
    demoUrl: '#proyectos',
    codeUrl: 'https://github.com',
  },
  'brisa-clima': {
    category: 'Interfaz',
    title: 'Brisa Clima',
    image: 'assets/images/proyecto-4.svg',
    imageAlt: 'Vista previa de la interfaz editorial Brisa Clima',
    description:
      'Exploración de interfaz meteorológica inspirada en sistemas operativos modernos, con gráficos vectoriales nítidos, pronóstico por horas y lectura inmediata de condiciones actuales.',
    features: [
      'Iconografía SVG personalizada de alta definición en cualquier densidad',
      'Tarjetas translúcidas con jerarquía de datos clara y escaneable',
      'Adaptación automática entre tema oscuro y tema claro',
      'Animaciones sutiles respetando prefers-reduced-motion',
    ],
    tags: ['UI System', 'Animaciones', 'SVG', 'HTML5'],
    demoUrl: '#proyectos',
    codeUrl: 'https://github.com',
  },
};

document.addEventListener('DOMContentLoaded', () => {
  initYear();
  initThemeToggle();
  initMobileMenu();
  initScrollEffects();
  initActiveNavLink();
  initScrollReveal();
  initCounters();
  initProjectFilters();
  initProjectModal();
  initCopyEmail();
  initContactForm();
});

/* --------------------------------------------------------------------------
   Año actual en el pie de página
--------------------------------------------------------------------------- */
function initYear() {
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
}

/* --------------------------------------------------------------------------
   Cambio de tema claro / oscuro con persistencia
--------------------------------------------------------------------------- */
function initThemeToggle() {
  const toggleBtn = document.getElementById('themeToggle');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (!toggleBtn) return;

  const applyMetaColor = (theme) => {
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'light' ? '#f8fafc' : '#0b0d12');
    }
  };

  applyMetaColor(document.documentElement.getAttribute('data-theme') || 'dark');

  toggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    applyMetaColor(next);

    try {
      localStorage.setItem('portfolio-theme', next);
    } catch (e) {
      /* Ignorar si el almacenamiento está bloqueado */
    }
  });
}

/* --------------------------------------------------------------------------
   Menú de navegación móvil
--------------------------------------------------------------------------- */
function initMobileMenu() {
  const menuBtn = document.getElementById('menuToggle');
  const nav = document.getElementById('siteNav');
  if (!menuBtn || !nav) return;

  const closeMenu = () => {
    nav.classList.remove('is-open');
    menuBtn.setAttribute('aria-expanded', 'false');
    menuBtn.setAttribute('aria-label', 'Abrir menú de navegación');
  };

  menuBtn.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    menuBtn.setAttribute(
      'aria-label',
      isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      closeMenu();
      menuBtn.focus();
    }
  });

  document.addEventListener('click', (event) => {
    if (
      nav.classList.contains('is-open') &&
      !nav.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {
      closeMenu();
    }
  });
}

/* --------------------------------------------------------------------------
   Header con fondo al hacer scroll, barra de progreso y botón volver arriba
--------------------------------------------------------------------------- */
function initScrollEffects() {
  const header = document.getElementById('siteHeader');
  const progressBar = document.getElementById('scrollProgress');
  const backToTop = document.getElementById('backToTop');

  const updateScrollUI = () => {
    const scrollY = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;

    if (header) {
      header.classList.toggle('is-scrolled', scrollY > 18);
    }
    if (progressBar) {
      progressBar.style.width = `${progress}%`;
    }
    if (backToTop) {
      backToTop.classList.toggle('is-visible', scrollY > 420);
    }
  };

  updateScrollUI();
  window.addEventListener('scroll', updateScrollUI, { passive: true });

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
}

/* --------------------------------------------------------------------------
   Resaltar enlace activo según la sección visible
--------------------------------------------------------------------------- */
function initActiveNavLink() {
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.site-nav .nav-link');
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle('is-active', link.getAttribute('href') === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

/* --------------------------------------------------------------------------
   Animación suave de entrada al hacer scroll
--------------------------------------------------------------------------- */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14, rootMargin: '0px 0px -40px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

/* --------------------------------------------------------------------------
   Contadores animados en la sección Sobre mí
--------------------------------------------------------------------------- */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number[data-count]');
  if (!counters.length) return;

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animateCounter = (el) => {
    const target = Number(el.dataset.count) || 0;
    const suffix = el.dataset.suffix || '';

    if (prefersReduced) {
      el.textContent = `${target}${suffix}`;
      return;
    }

    const duration = 1100;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = `${Math.round(target * eased)}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      }
    };

    requestAnimationFrame(step);
  };

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach((counter) => observer.observe(counter));
}

/* --------------------------------------------------------------------------
   Filtro interactivo de proyectos
--------------------------------------------------------------------------- */
function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      cards.forEach((card) => {
        const match = filter === 'todos' || card.dataset.category === filter;
        card.classList.remove('is-entering');

        if (match) {
          card.classList.remove('is-hidden');
          card.classList.add('is-visible');
          // Fuerza reflujo para reiniciar la animación de entrada
          void card.offsetWidth;
          card.classList.add('is-entering');
        } else {
          card.classList.add('is-hidden');
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   Modal de detalles de proyecto
--------------------------------------------------------------------------- */
function initProjectModal() {
  const modal = document.getElementById('projectModal');
  const closeBtn = document.getElementById('modalClose');
  const triggers = document.querySelectorAll('[data-project-id]');
  if (!modal || !triggers.length) return;

  const modalImage = document.getElementById('modalImage');
  const modalCategory = document.getElementById('modalCategory');
  const modalTitle = document.getElementById('modalTitle');
  const modalDescription = document.getElementById('modalDescription');
  const modalFeatures = document.getElementById('modalFeatures');
  const modalTags = document.getElementById('modalTags');
  const modalDemoLink = document.getElementById('modalDemoLink');
  const modalCodeLink = document.getElementById('modalCodeLink');

  const openModal = (id) => {
    const project = PROJECTS_DATA[id];
    if (!project) return;

    modalImage.src = project.image;
    modalImage.alt = project.imageAlt;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;

    modalFeatures.innerHTML = '';
    project.features.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalFeatures.appendChild(li);
    });

    modalTags.innerHTML = '';
    project.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'tag tag--sm';
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalDemoLink.href = project.demoUrl;
    modalCodeLink.href = project.codeUrl;

    if (typeof modal.showModal === 'function') {
      modal.showModal();
    } else {
      modal.setAttribute('open', 'true');
    }
  };

  const closeModal = () => {
    if (typeof modal.close === 'function') {
      modal.close();
    } else {
      modal.removeAttribute('open');
    }
  };

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.projectId));
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });
}

/* --------------------------------------------------------------------------
   Copiar correo electrónico con notificación toast
--------------------------------------------------------------------------- */
function initCopyEmail() {
  const copyBtn = document.getElementById('copyEmailBtn');
  const emailLink = document.getElementById('contactEmail');
  if (!copyBtn || !emailLink) return;

  copyBtn.addEventListener('click', async () => {
    const email = emailLink.textContent.trim();

    try {
      await navigator.clipboard.writeText(email);
      showToast('Correo copiado al portapapeles');
      copyBtn.textContent = 'Copiado';
      setTimeout(() => {
        copyBtn.textContent = 'Copiar';
      }, 2000);
    } catch (e) {
      showToast('No se pudo copiar automáticamente');
    }
  });
}

let toastTimer;
function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2600);
}

/* --------------------------------------------------------------------------
   Validación y envío simulado del formulario de contacto
--------------------------------------------------------------------------- */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const statusEl = document.getElementById('formStatus');
  if (!form || !statusEl) return;

  const fields = {
    name: {
      input: document.getElementById('name'),
      error: document.getElementById('nameError'),
      validate: (value) => (value.length >= 2 ? '' : 'Ingresa tu nombre (mínimo 2 caracteres).'),
    },
    email: {
      input: document.getElementById('email'),
      error: document.getElementById('emailError'),
      validate: (value) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
          ? ''
          : 'Ingresa un correo electrónico válido.',
    },
    subject: {
      input: document.getElementById('subject'),
      error: document.getElementById('subjectError'),
      validate: (value) => (value.length >= 3 ? '' : 'Escribe un asunto breve.'),
    },
    message: {
      input: document.getElementById('message'),
      error: document.getElementById('messageError'),
      validate: (value) =>
        value.length >= 10 ? '' : 'El mensaje debe tener al menos 10 caracteres.',
    },
  };

  const validateField = (field) => {
    const value = field.input.value.trim();
    const errorMsg = field.validate(value);
    field.error.textContent = errorMsg;
    field.input.classList.toggle('is-invalid', Boolean(errorMsg));
    return !errorMsg;
  };

  Object.values(fields).forEach((field) => {
    field.input.addEventListener('blur', () => validateField(field));
    field.input.addEventListener('input', () => {
      if (field.input.classList.contains('is-invalid')) {
        validateField(field);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    statusEl.hidden = true;

    const results = Object.values(fields).map(validateField);
    const isValid = results.every(Boolean);

    if (!isValid) {
      const firstInvalid = Object.values(fields).find((f) =>
        f.input.classList.contains('is-invalid')
      );
      if (firstInvalid) firstInvalid.input.focus();
      return;
    }

    const senderName = fields.name.input.value.trim();
    statusEl.textContent = `¡Gracias, ${senderName}! Tu mensaje ha sido validado correctamente. Para envíos reales en GitHub Pages, conecta este formulario a Formspree o tu correo directo.`;
    statusEl.hidden = false;
    form.reset();
    showToast('Mensaje listo y validado');
  });
}
