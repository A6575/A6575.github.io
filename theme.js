// Gestión de tema Claro / Oscuro (automático por sistema + toggle manual)
(function () {
  const toggleBtn = document.getElementById('theme-toggle');
  const root = document.documentElement;
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
  }

  mediaQuery.addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next);
      localStorage.setItem('theme', next);
    });
  }

  // Generación dinámica de vCard (.vcf) para el botón "Guardar Contacto"
  const saveContactBtn = document.getElementById('save-contact-btn');
  if (saveContactBtn) {
    saveContactBtn.addEventListener('click', () => {
      const vcardLines = [
        'BEGIN:VCARD',
        'VERSION:3.0',
        'N:Alvarado;Astrid;;;',
        'FN:Astrid Alvarado',
        'TITLE:AI Developer | Software Engineer',
        'ORG:Maxima Apparel Corp.',
        'TEL;TYPE=CELL:+584243159994',
        'EMAIL;TYPE=INTERNET:astridaalvaradoa@gmail.com',
        'URL:https://a6575.github.io',
        'NOTE:GitHub: https://github.com/A6575 | Portfolio: https://a6575.github.io/portfolio/',
        'END:VCARD'
      ];
      const blob = new Blob([vcardLines.join('\r\n')], { type: 'text/vcard;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'Astrid_Alvarado.vcf';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });
  }
})();
