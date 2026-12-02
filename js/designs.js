/* ====================================================
   DESIGNS.JS — accessible poster selection
   ==================================================== */

(() => {
  const poster = document.getElementById('design-poster');
  const buttons = document.querySelectorAll('.project-list button[data-index]');
  if (!poster || !buttons.length) return;

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const selected = Number(button.dataset.index);
      const nextSrc = `components/posters/poster${selected}.webp`;
      if (poster.getAttribute('src') === nextSrc) return;

      buttons.forEach((item) => {
        const isSelected = item === button;
        item.classList.toggle('active', isSelected);
        item.setAttribute('aria-pressed', String(isSelected));
      });

      poster.classList.add('is-changing');
      poster.addEventListener('load', () => poster.classList.remove('is-changing'), { once: true });
      poster.src = nextSrc;
      poster.alt = `${button.textContent.trim().replace(/^\d+\s*/, '')} poster`;
    });
  });
})();
