/* ====================================================
   PROJECTS.JS — open a card's project link
   ==================================================== */

document.querySelectorAll('.otsuka-card[data-link]').forEach((card) => {
  card.addEventListener('click', (event) => {
    if (event.target.closest('a')) return;
    window.open(card.dataset.link, '_blank', 'noopener,noreferrer');
  });
});
