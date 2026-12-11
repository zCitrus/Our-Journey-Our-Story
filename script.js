(function () {
  function initLightbox() {
    if (document.getElementById('lightbox-overlay')) return;

    var overlay = document.createElement('div');
    overlay.id = 'lightbox-overlay';
    overlay.innerHTML = '<span id="lightbox-close">&times;</span><img id="lightbox-img" src="" alt="">';
    document.body.appendChild(overlay);

    var imgView = overlay.querySelector('#lightbox-img');

    document.addEventListener('click', function (e) {
      var target = e.target;
      if (target && target.tagName === 'IMG' && target.id !== 'lightbox-img') {
        var src = target.getAttribute('src');
        if (!src || src.trim() === '') return;
        e.preventDefault();
        e.stopPropagation();
        imgView.src = target.src;
        overlay.classList.add('active');
      }
    }, true);

    overlay.addEventListener('click', function () {
      overlay.classList.remove('active');
      imgView.src = '';
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        overlay.classList.remove('active');
        imgView.src = '';
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initLightbox);
  } else {
    initLightbox();
  }
})();
