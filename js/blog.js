(function () {
  const posts = (window.POSTS || []).slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; });
  const CATS = window.POST_CATEGORIES || {};
  // Pages inside posts/ set data-root="../" on <body> so links and images resolve.
  const root = document.body.dataset.root || '';

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmtDate(iso) {
    const d = new Date(iso + 'T12:00:00');
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  }
  function url(p) { return root + 'posts/' + p.slug + '.html'; }
  function cover(p, size) {
    if (p.cover) {
      return '<div class="post-cover ' + size + '"><img src="' + esc(root + p.cover) + '" alt="' + esc(p.coverAlt || '') + '" loading="lazy" /></div>';
    }
    return '<div class="post-cover typeset cat-' + esc(p.category) + ' ' + size + '" aria-hidden="true">' +
      '<span>' + esc(CATS[p.category] || p.category) + '</span></div>';
  }
  function meta(p) {
    return '<div class="post-meta">' + esc(fmtDate(p.date)) + ' <span aria-hidden="true">•</span> ' + p.minutes + ' min read</div>';
  }
  function kicker(p) {
    return '<div class="kicker">' + esc(CATS[p.category] || p.category) + '</div>';
  }
  function card(p) {
    return '<a class="post-card" href="' + url(p) + '" data-category="' + esc(p.category) + '">' +
      cover(p, 'card') + kicker(p) + '<h3>' + esc(p.title) + '</h3><p class="dek">' + esc(p.dek) + '</p>' + meta(p) + '</a>';
  }

  /* ---------- Blog index ---------- */
  const lead = document.getElementById('lead-story');
  if (lead) {
    const featured = posts.find(function (p) { return p.featured; }) || posts[0];
    const side = posts.filter(function (p) { return p !== featured; }).slice(0, 3);
    if (featured) {
      lead.innerHTML =
        '<a class="lead-main" href="' + url(featured) + '">' + cover(featured, 'lead') +
          '<div class="lead-text">' + kicker(featured) + '<h2>' + esc(featured.title) + '</h2><p class="dek">' +
          esc(featured.dek) + '</p>' + meta(featured) + '</div></a>' +
        '<div class="lead-side"><div class="side-label">Also new</div>' +
          side.map(function (p) {
            return '<a class="side-story" href="' + url(p) + '">' + kicker(p) + '<h3>' + esc(p.title) + '</h3>' + meta(p) + '</a>';
          }).join('') +
        '</div>';
    }

    const grid = document.getElementById('post-grid');
    const chips = Array.from(document.querySelectorAll('[data-filter]'));
    const empty = document.getElementById('post-empty');
    grid.innerHTML = posts.map(card).join('');
    const cards = Array.from(grid.children);

    function apply(cat) {
      let shown = 0;
      cards.forEach(function (c) {
        const ok = cat === 'all' || c.dataset.category === cat;
        c.hidden = !ok;
        if (ok) shown++;
      });
      chips.forEach(function (c) {
        const on = c.dataset.filter === cat;
        c.classList.toggle('active', on);
        c.setAttribute('aria-pressed', on);
      });
      empty.hidden = shown !== 0;
      history.replaceState(null, '', cat === 'all' ? location.pathname : '#' + cat);
    }
    chips.forEach(function (c) {
      c.addEventListener('click', function () { apply(c.dataset.filter); });
    });
    const fromHash = location.hash.slice(1);
    apply(chips.some(function (c) { return c.dataset.filter === fromHash; }) ? fromHash : 'all');
  }

  /* ---------- Single post ---------- */
  const article = document.querySelector('article.post[data-slug]');
  if (article) {
    const i = posts.findIndex(function (p) { return p.slug === article.dataset.slug; });
    const p = posts[i];
    if (p) {
      const slot = document.getElementById('post-cover');
      if (slot) slot.outerHTML = cover(p, 'hero');
      const newer = posts[i - 1];
      const older = posts[i + 1];
      const nav = document.getElementById('post-nav');
      if (nav) {
        nav.innerHTML =
          (older ? '<a class="older" href="' + url(older) + '"><span>← Previous</span>' + esc(older.title) + '</a>' : '<span></span>') +
          (newer ? '<a class="newer" href="' + url(newer) + '"><span>Next →</span>' + esc(newer.title) + '</a>' : '<span></span>');
      }
      const more = document.getElementById('more-posts');
      if (more) {
        const same = posts.filter(function (q) { return q !== p && q.category === p.category; });
        const rest = posts.filter(function (q) { return q !== p && q.category !== p.category; });
        more.innerHTML = same.concat(rest).slice(0, 3).map(card).join('');
      }
    }
  }

  /* ---------- Sketch charts: grow bars when scrolled into view ---------- */
  const charts = Array.from(document.querySelectorAll('.sketch-chart'));
  charts.forEach(function (chart) {
    chart.querySelectorAll('.sc-bar').forEach(function (bar) {
      Array.from(bar.children).forEach(function (seg, i) {
        seg.style.setProperty('--i', i);
        if (parseFloat(seg.style.getPropertyValue('--v')) < 9) seg.classList.add('narrow');
      });
    });
  });
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (charts.length && 'IntersectionObserver' in window && !reduce) {
    charts.forEach(function (c) { c.classList.add('sc-pending'); });
    const io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.remove('sc-pending');
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.35 });
    charts.forEach(function (c) { io.observe(c); });
  }
})();
