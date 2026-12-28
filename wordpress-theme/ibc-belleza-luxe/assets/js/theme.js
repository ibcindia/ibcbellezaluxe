(function () {
  'use strict';
  const header = document.getElementById('ibc-site-header');
  if (header) {
    const update = () => header.classList.toggle('is-compact', window.scrollY > 45);
    update();
    window.addEventListener('scroll', update, { passive: true });
  }
  const back = document.createElement('button');
  back.type = 'button';
  back.className = 'ibc-back-to-top';
  back.setAttribute('aria-label', 'Back to top');
  back.textContent = '↑';
  document.body.appendChild(back);
  const updateBack = () => back.classList.toggle('is-visible', window.scrollY > 500);
  window.addEventListener('scroll', updateBack, { passive: true });
  back.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();
