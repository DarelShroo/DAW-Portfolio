export function router(config = {}) {
  const routes = config.routes || {};
  const components = config.components || {};
  const templates = config.templates || {};

  function loadStyles(entry = {}) {
    (entry.styles || []).forEach((href) => {
      if (!document.querySelector(`link[href="${href}"]`)) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = href;
        document.head.appendChild(link);
      }
    });
  }

  function loadScripts(entry = {}) {
    (entry.scripts || []).forEach((src) => {
      if (!document.querySelector(`script[src="${src}"]`)) {
        const script = document.createElement("script");
        script.src = src;
        document.body.appendChild(script);
      }
    });
  }

  function insertHtml(container, html, position = "replace") {
    if (!container) throw new Error("Contenedor no encontrado");
    switch (position) {
      case "append":
        container.insertAdjacentHTML("beforeend", html);
        break;
      case "prepend":
        container.insertAdjacentHTML("afterbegin", html);
        break;
      case "before":
        container.insertAdjacentHTML("beforebegin", html);
        break;
      case "after":
        container.insertAdjacentHTML("afterend", html);
        break;
      case "replace":
      default:
        container.innerHTML = html;
    }
  }

  async function getTemplate(templatePath) {
    if (templates[templatePath]) {
      return templates[templatePath];
    }
    try {
      const response = await fetch(templatePath);
      if (!response.ok) throw new Error(`Failed to load template: ${templatePath}`);
      const html = await response.text();
      templates[templatePath] = html; // Cache
      return html;
    } catch (e) {
      console.error(`Error loading template ${templatePath}:`, e);
      throw e;
    }
  }

  async function loadRoute(name, options = {}) {
    const {
      targetId = "containerTemplate",
      updateHistory = true,
      position = "replace",
    } = options;

    const entry = routes[name];
    if (!entry) {
      console.error(`Ruta "${name}" no encontrada`);
      return;
    }

    try {
      const html = await getTemplate(entry.template);
      const container = document.getElementById(targetId);
      insertHtml(container, html, position);

      loadStyles(entry);
      loadScripts(entry);

      if (updateHistory) {
        history.pushState(null, "", `/${name}`);
      }
    } catch (err) {
      console.error(err);
      const container = document.getElementById(targetId);
      if (container) container.innerHTML = "<p>Error cargando la página</p>";
    }
  }

  async function loadComponent(name, options = {}) {
    const { targetId = "containerTemplate", position = "append" } = options;
    const entry = components[name];
    if (!entry) {
      console.error(`Componente "${name}" no encontrado`);
      return;
    }

    try {
      const html = await getTemplate(entry.template);
      const container = document.getElementById(targetId);
      insertHtml(container, html, position);

      loadStyles(entry);
      loadScripts(entry);
    } catch (err) {
      console.error(err);
      const container = document.getElementById(targetId);
      if (container)
        container.insertAdjacentHTML(
          "beforeend",
          "<p>Error cargando componente</p>"
        );
    }
  }

  function init(targetId = "main") {
    const path = location.pathname.replace(/^\/+/, '') || 'login';
    loadRoute(path, { targetId, updateHistory: false });

    window.addEventListener('popstate', () => {
      const path = location.pathname.replace(/^\/+/, '') || 'login';
      loadRoute(path, { targetId, updateHistory: false });
    });
  }

  return {
    loadRoute,
    loadComponent,
    init
  };
}
