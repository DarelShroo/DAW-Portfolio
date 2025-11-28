window.App = window.App || {};

(function () {
  const routes = window.App.routes;
  const components = window.App.components;
  const templates = window.App.templates;

  function loadStyles(entry = {}) {
    (entry.styles || []).forEach((href) => {
      if (!document.querySelector(`link[href="${href}"]`)) {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
      }
    });
  }

  function loadScripts(entry = {}) {
    (entry.scripts || []).forEach((src) => {
      if (!document.querySelector(`script[src="${src}"]`)) {
        const script = document.createElement('script');
        script.src = src;
        document.body.appendChild(script);
      }
    });
  }

  function insertHtml(container, html, position = 'replace') {
    if (!container) throw new Error('Contenedor no encontrado');
    switch (position) {
      case 'append':
        container.insertAdjacentHTML('beforeend', html);
        break;
      case 'prepend':
        container.insertAdjacentHTML('afterbegin', html);
        break;
      case 'before':
        container.insertAdjacentHTML('beforebegin', html);
        break;
      case 'after':
        container.insertAdjacentHTML('afterend', html);
        break;
      case 'replace':
      default:
        container.innerHTML = html;
    }
  }

  function changeRoute(routeKey) {
    history.pushState(null, '', '#' + routeKey); // Use hash for local file navigation
  }

  async function loadRoute(name, options = {}) {
    const {
      targetId = 'containerTemplate',
      updateHistory = true,
      position = 'replace',
    } = options;
    const entry = routes[name];
    if (!entry) {
      console.error(`Ruta "${name}" no encontrada`);
      return;
    }

    try {
      const html = templates[entry.template]; // Get from templates object
      if (!html) throw new Error(`Template "${entry.template}" not found`);

      const container = document.getElementById(targetId);
      insertHtml(container, html, position);

      loadStyles(entry);
      loadScripts(entry);

      if (updateHistory) changeRoute(name);
    } catch (err) {
      console.error(err);
      const container = document.getElementById(targetId);
      if (container) container.innerHTML = '<p>Error cargando la página</p>';
    }
  }

  async function loadComponent(name, options = {}) {
    const { targetId = 'containerTemplate', position = 'append' } = options;
    const entry = components[name];
    if (!entry) {
      console.error(`Componente "${name}" no encontrado`);
      return;
    }

    try {
      const html = templates[entry.template]; // Get from templates object
      if (!html) throw new Error(`Template "${entry.template}" not found`);

      const container = document.getElementById(targetId);
      insertHtml(container, html, position);

      loadStyles(entry);
      loadScripts(entry);
    } catch (err) {
      console.error(err);
      const container = document.getElementById(targetId);
      if (container)
        container.insertAdjacentHTML(
          'beforeend',
          '<p>Error cargando componente</p>'
        );
    }
  }

  // Expose functions
  window.App.router = {
    loadRoute,
    loadComponent
  };

})();
