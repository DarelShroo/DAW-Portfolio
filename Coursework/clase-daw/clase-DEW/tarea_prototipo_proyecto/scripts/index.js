document.addEventListener('DOMContentLoaded', () => {
  const { loadComponent } = window.App.router;

  loadComponent('header', {
    targetId: 'app',
    position: 'prepend',
  });
  loadComponent('footer', {
    targetId: 'app',
    position: 'append',
  });
});
