{
  console.log('Header script loaded');
  const toggleBtn = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.navHeader');

  if (toggleBtn && nav) {
    toggleBtn.addEventListener('click', () => {
      nav.classList.toggle('active');
      toggleBtn.classList.toggle('open');
    });

    // Ocultar menú al redimensionar ventana
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) {
        nav.classList.remove('active');
        toggleBtn.classList.remove('open');
      }
    });
  }
}
