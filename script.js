document.addEventListener('DOMContentLoaded', () => {
  
  const overlay = document.createElement('div');
  overlay.id = 'lightbox-overlay';
  overlay.innerHTML = `
    <span id="lightbox-close">&times;</span>
    <img id="lightbox-img" src="" alt="Full view">
  `;
  document.body.appendChild(overlay);

  const lightboxImg = overlay.querySelector('#lightbox-img');

  
  document.querySelectorAll('img').forEach(img => {
    img.addEventListener('click', (e) => {
      
      if (!img.src || img.src === window.location.href) return;
      
      lightboxImg.src = img.src;
      overlay.classList.add('active');
    });
  });

  
  overlay.addEventListener('click', () => {
    overlay.classList.remove('active');
  });

  
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') overlay.classList.remove('active');
  });
});
