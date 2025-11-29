import { router } from '../router/router.js';
import { components } from '../components/components.js';
import { routes } from '../router/routes.js';

document.addEventListener('DOMContentLoaded', () => {
  const App = router({
    components,
    routes,
    templates: {}
  });

  App.loadComponent('header', { targetId: 'header', position: 'replace' });
  App.loadComponent('footer', { targetId: 'footer', position: 'replace' });

  App.loadRoute('dashboard', { targetId: 'main', position: 'replace' });
});
