(function () {
  const cards = Array.from(document.querySelectorAll('.award-card:not([data-hidden])'));
  const topicChips = Array.from(document.querySelectorAll('[data-filter-topic]'));
  const typeChips = Array.from(document.querySelectorAll('[data-filter-type]'));
  const countEl = document.getElementById('award-count');
  const emptyNote = document.getElementById('empty-note');
  let topic = 'all';
  let type = 'all';

  function apply() {
    let shown = 0;
    cards.forEach(function (card) {
      const topics = card.dataset.topics.split(' ');
      const ok = (topic === 'all' || topics.includes(topic)) &&
                 (type === 'all' || card.dataset.type === type);
      card.hidden = !ok;
      if (ok) shown++;
    });
    topicChips.forEach(function (c) { c.classList.toggle('active', c.dataset.filterTopic === topic); });
    typeChips.forEach(function (c) { c.classList.toggle('active', c.dataset.filterType === type); });
    countEl.textContent = shown + ' SHOWN';
    emptyNote.hidden = shown !== 0;
    const hash = [topic, type].filter(function (v) { return v !== 'all'; }).join('+');
    history.replaceState(null, '', hash ? '#' + hash : location.pathname);
  }

  topicChips.forEach(function (c) {
    c.addEventListener('click', function () { topic = c.dataset.filterTopic; apply(); });
  });
  typeChips.forEach(function (c) {
    c.addEventListener('click', function () { type = c.dataset.filterType; apply(); });
  });

  // Restore filters from the URL, e.g. awards.html#uiux or #leadership+award
  location.hash.slice(1).split('+').forEach(function (v) {
    if (topicChips.some(function (c) { return c.dataset.filterTopic === v; })) topic = v;
    if (typeChips.some(function (c) { return c.dataset.filterType === v; })) type = v;
  });
  apply();

  // Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  function openLightbox(src, alt) {
    lightboxImg.src = src;
    lightboxImg.alt = alt || '';
    lightbox.hidden = false;
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.hidden = true;
    document.body.style.overflow = '';
  }
  document.querySelectorAll('.award-img').forEach(function (btn) {
    btn.addEventListener('click', function () {
      openLightbox(btn.dataset.full, btn.querySelector('img').alt);
    });
  });
  lightbox.addEventListener('click', function (e) {
    if (e.target !== lightboxImg) closeLightbox();
  });

  // Gallery slideshow
  const track = document.querySelector('.gallery-track');
  const slides = Array.from(track.children).filter(function (el) { return !el.hasAttribute('data-hidden'); });
  const galCount = document.getElementById('gal-count');
  let idx = 0;
  function show(i) {
    idx = (i + slides.length) % slides.length;
    track.style.transform = 'translateX(' + (-100 * idx) + '%)';
    galCount.textContent = (idx + 1) + ' / ' + slides.length;
  }
  document.getElementById('gal-prev').addEventListener('click', function () { show(idx - 1); });
  document.getElementById('gal-next').addEventListener('click', function () { show(idx + 1); });
  slides.forEach(function (img) {
    img.addEventListener('click', function () { openLightbox(img.src, img.alt); });
  });

  let touchX = null;
  track.addEventListener('touchstart', function (e) { touchX = e.touches[0].clientX; }, { passive: true });
  track.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 40) show(idx + (dx < 0 ? 1 : -1));
    touchX = null;
  });

  document.addEventListener('keydown', function (e) {
    if (!lightbox.hidden && e.key === 'Escape') closeLightbox();
    else if (lightbox.hidden && e.key === 'ArrowRight') show(idx + 1);
    else if (lightbox.hidden && e.key === 'ArrowLeft') show(idx - 1);
  });
})();
