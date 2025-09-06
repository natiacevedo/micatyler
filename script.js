window.addEventListener('load', () => {
  const video = document.querySelector('.banner-video');
  video.play().catch(() => {
    // Si falla, quizás el navegador requiere interacción del usuario
    console.log('Autoplay bloqueado, espera interacción');
  });
});