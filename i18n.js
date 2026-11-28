// Gestión de idioma (ES / EN) con detección automática y preferencia persistente
(function () {
  const translations = {
    en: {
      metaDescription:
        'Digital business card, CV, and Portfolio of Astrid Alvarado - AI Developer & Software Engineer.',
      themeToggleAria: 'Toggle light/dark theme',
      themeToggleTitle: 'Toggle theme',
      bio: 'I build AI agents, automation workflows, and scalable backend systems with Python, FastAPI, and LLMs.',
      downloadCv: 'Download CV (PDF)',
      saveContact: 'Save Contact',
      linksNavAria: 'Main links',
      portfolioTitle: 'View Portfolio & Projects',
      portfolioSubtitle: 'Case studies in AI, automation, and backend',
      githubSubtitle: '@A6575 — Repositories and code',
      linkedinSubtitle: "Let's connect professionally",
      whatsappSubtitle: 'Send me a direct message',
      emailTitle: 'Email',
      whatsappMessage: 'Hi Astrid, I saw your digital card and would like to connect.'
    },
    es: {
      metaDescription:
        'Tarjeta de contacto digital, CV y Portfolio de Astrid Alvarado - AI Developer & Software Engineer.',
      themeToggleAria: 'Cambiar tema claro/oscuro',
      themeToggleTitle: 'Cambiar tema',
      bio: 'Construyo agentes de IA, flujos de automatización y sistemas backend escalables con Python, FastAPI y LLMs.',
      downloadCv: 'Descargar CV (PDF)',
      saveContact: 'Guardar Contacto',
      linksNavAria: 'Enlaces principales',
      portfolioTitle: 'Ver Portfolio & Proyectos',
      portfolioSubtitle: 'Casos de estudio en IA, automatización y backend',
      githubSubtitle: '@A6575 — Repositorios y código',
      linkedinSubtitle: 'Conectemos profesionalmente',
      whatsappSubtitle: 'Escríbeme un mensaje directo',
      emailTitle: 'Correo Electrónico',
      whatsappMessage: 'Hola Astrid, vi tu tarjeta de presentación y me gustaría conectar.'
    }
  };

  const cvConfig = {
    en: {
      href: 'assets/cv/cv-astrid-alvarado-en.pdf',
      download: 'Astrid_Alvarado_CV_EN.pdf'
    },
    es: {
      href: 'assets/cv/cv-astrid-alvarado-es.pdf',
      download: 'Astrid_Alvarado_CV_ES.pdf'
    }
  };

  const langBtn = document.getElementById('lang-toggle');
  const themeBtn = document.getElementById('theme-toggle');
  const cvBtn = document.getElementById('cv-download-btn');
  const whatsappLink = document.getElementById('whatsapp-link');
  const linksNav = document.querySelector('.links-list');
  const metaDesc = document.querySelector('meta[name="description"]');

  function detectInitialLanguage() {
    const saved = localStorage.getItem('lang');
    if (saved === 'en' || saved === 'es') return saved;
    const browserLang = (navigator.language || navigator.userLanguage || 'en').toLowerCase();
    return browserLang.startsWith('es') ? 'es' : 'en';
  }

  function applyLanguage(lang) {
    const dict = translations[lang] || translations.en;
    document.documentElement.lang = lang;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        el.textContent = dict[key];
      }
    });

    if (metaDesc) {
      metaDesc.setAttribute('content', dict.metaDescription);
    }
    if (themeBtn) {
      themeBtn.setAttribute('aria-label', dict.themeToggleAria);
      themeBtn.setAttribute('title', dict.themeToggleTitle);
    }
    if (linksNav) {
      linksNav.setAttribute('aria-label', dict.linksNavAria);
    }
    if (cvBtn) {
      const cv = cvConfig[lang] || cvConfig.en;
      cvBtn.setAttribute('href', cv.href);
      cvBtn.setAttribute('download', cv.download);
    }
    if (whatsappLink) {
      whatsappLink.setAttribute(
        'href',
        `https://wa.me/584243159994?text=${encodeURIComponent(dict.whatsappMessage)}`
      );
    }
    if (langBtn) {
      const nextLang = lang === 'es' ? 'en' : 'es';
      langBtn.textContent = nextLang.toUpperCase();
      const label = nextLang === 'en' ? 'Switch to English' : 'Cambiar a Español';
      langBtn.setAttribute('aria-label', label);
      langBtn.setAttribute('title', label);
    }
  }

  let currentLang = detectInitialLanguage();
  applyLanguage(currentLang);

  if (langBtn) {
    langBtn.addEventListener('click', () => {
      currentLang = currentLang === 'es' ? 'en' : 'es';
      localStorage.setItem('lang', currentLang);
      applyLanguage(currentLang);
    });
  }
})();
