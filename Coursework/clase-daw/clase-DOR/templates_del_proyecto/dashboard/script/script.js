document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navHeader');

  if (toggleBtn && nav) {
    toggleBtn.addEventListener('click', () => {
      nav.classList.toggle('active');
      toggleBtn.classList.toggle('open');
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        nav.classList.remove('active');
        toggleBtn.classList.remove('open');
      }
    });
  }

  const sidebarLinks = document.querySelectorAll(
    '.sidebar ul li a[data-target]'
  );
  const sections = document.querySelectorAll('.dashboard-section');

  if (sidebarLinks.length && sections.length) {
    // Asegurar que solo la sección activa se muestre
    sections.forEach((section) => {
      section.classList.toggle('active', section.id === 'dashboard');
    });

    sidebarLinks.forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();

        // Quitar 'active' de todos los enlaces del sidebar
        sidebarLinks.forEach((a) => a.parentElement.classList.remove('active'));

        // Activar el enlace actual
        link.parentElement.classList.add('active');

        // Mostrar solo la sección correspondiente
        const target = link.getAttribute('data-target');
        sections.forEach((section) => {
          section.classList.toggle('active', section.id === target);
        });
      });
    });
  }

  const modal = document.getElementById('modalProducto');
  const btnNuevo = document.getElementById('btnNuevoProducto');
  const cerrarBtns = document.querySelectorAll('.cerrar');

  if (modal && btnNuevo) {
    // Abrir modal
    btnNuevo.addEventListener('click', () => {
      modal.style.display = 'flex';
    });

    // Cerrar modal con botones
    cerrarBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        modal.style.display = 'none';
      });
    });

    // Cerrar modal al hacer clic fuera
    window.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
      }
    });
  }

  const btnNuevaReceta = document.getElementById('btnNuevaReceta');
  if (btnNuevaReceta && modal) {
    btnNuevaReceta.addEventListener('click', () => {
      modal.style.display = 'flex';
      // Optionally set modal content for adding a recipe
      document.querySelector('.modal-content h3').textContent = 'Añadir Receta';
    });
  }
});
