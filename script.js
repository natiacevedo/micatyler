window.addEventListener('load', () => {
  const video = document.querySelector('.banner-video');
  video.play().catch(() => {
    // Si falla, quizás el navegador requiere interacción del usuario
    console.log('Autoplay bloqueado, espera interacción');
  });
});

/* Modal */
const modals = document.querySelectorAll('.modal');
  modals.forEach(modal => {
    modal.addEventListener('hidden.bs.modal', () => {
      const iframe = modal.querySelector('iframe');
      if (iframe) {
        iframe.src = iframe.src;
      }
    });
  });