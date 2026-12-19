(function () {
  'use strict';

  var app = document.getElementById('app');
  function store(k, v) {
    try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); }
    catch (e) { return null; }
  }
  var lang = (function () {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'ar' || q === 'en') return q;
    var s = store('pf-lang');
    return (s === 'ar' || s === 'en') ? s : 'ar';
  })();

  function t(k) { return window.UI[lang][k]; }
  function pick(o) { return o && (o[lang] || o.ar || o.en) || ''; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- header / footer ---------- */
  function header() {
    var links = [
      ['#/', 'work', t('navWork')],
      ['#/', 'about', t('navAbout')],
      ['#/', 'contact', t('navContact')]
    ];
    return '<header class="site-head">' +
      '<a class="brand" href="#/">' +
        '<span class="brand-mark">N</span>' +
        '<span class="brand-txt"><b>' + esc(pick(window.SITE.name)) + '</b><span>' + esc(pick(window.SITE.role)) + '</span></span>' +
      '</a>' +
      '<nav class="site-nav">' +
        links.map(function (l) { return '<a href="' + l[0] + '" data-sec="' + l[1] + '">' + esc(l[2]) + '</a>'; }).join('') +
        '<button class="lang-btn" type="button" data-lang-toggle>' + esc(t('langBtn')) + '</button>' +
      '</nav>' +
    '</header>';
  }

  function footer() {
    return '<footer class="site-foot"><div class="wrap">' +
      '<span>© 2026 ' + esc(pick(window.SITE.name)) + '</span>' +
      '<span>' + esc(t('footNote')) + '</span>' +
    '</div></footer>';
  }

  /* ---------- home ---------- */
  function marqueeHTML() {
    var imgs = window.SITE.marquee;
    var one = imgs.map(function (src) {
      return '<figure><img src="' + src + '" alt="" loading="lazy"></figure>';
    }).join('');
    return '<section class="marquee">' +
      '<div class="wrap marquee-top">' +
        '<span class="kicker" style="margin:0">' + esc(t('marqueeLabel')) + '</span>' +
        '<span class="marquee-hint">' +
          '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M8 9l-4 3 4 3M16 9l4 3-4 3"/></svg>' +
          esc(t('dragHint')) +
        '</span>' +
      '</div>' +
      '<div class="marquee-view" data-marquee><div class="marquee-track">' + one + one + '</div></div>' +
    '</section>';
  }

  function cardHTML(p, i) {
    return '<article class="card reveal" data-card>' +
      '<a class="card-link" href="#/p/' + p.id + '" aria-label="' + esc(pick(p.title)) + '"></a>' +
      '<div class="card-cover"><img src="' + p.cover + '" alt="' + esc(pick(p.title)) + '" loading="' + (i ? 'lazy' : 'eager') + '"></div>' +
      '<div class="card-body">' +
        '<div class="card-top"><span>0' + (i + 1) + '</span><span>·</span><span>' + esc(pick(p.tag)) + '</span></div>' +
        '<h3>' + esc(pick(p.title)) + '</h3>' +
        '<p class="desc">' + esc(pick(p.blurb)) + '</p>' +
        '<div class="card-meta"><span class="chip">' + esc(pick(p.period)) + '</span></div>' +
        '<div class="thumbs">' + p.thumbs.map(function (s) { return '<img src="' + s + '" alt="" loading="lazy">'; }).join('') + '</div>' +
        '<span class="card-cta">' + esc(t('openProject')) + ' <span>&larr;</span></span>' +
      '</div>' +
    '</article>';
  }

  function homeHTML() {
    var wa = 'https://wa.me/' + window.SITE.whatsapp + '?text=' + encodeURIComponent(pick(window.SITE.whatsappText));
    return header() +
    '<main class="page-enter">' +
      '<section class="hero"><div class="wrap">' +
        '<span class="kicker">' + esc(t('kicker')) + '</span>' +
        '<h1>' + esc(t('heroTitle')) + '</h1>' +
        '<p class="hero-lead">' + esc(t('heroLead')) + '</p>' +
        '<div class="hero-actions">' +
          '<a class="btn btn-primary" href="#/" data-sec="work">' + esc(t('ctaWork')) + '</a>' +
          '<a class="btn btn-ghost" href="' + wa + '" target="_blank" rel="noopener">' + esc(t('ctaContact')) + '</a>' +
        '</div>' +
      '</div></section>' +
      marqueeHTML() +
      '<section class="section" id="services"><div class="wrap">' +
        '<div class="section-head reveal"><span class="idx">' + t('svcIdx') + '</span><h2>' + esc(t('svcTitle')) + '</h2></div>' +
        '<p class="svc-lead reveal">' + esc(t('svcLead')) + '</p>' +
        '<ul class="svc-list stagger">' + t('svcItems').map(function (x, i) {
          return '<li class="reveal"><span class="n">0' + (i + 1) + '</span>' + esc(x) + '</li>';
        }).join('') + '</ul>' +
        '<div class="svc-cta reveal"><span>' + esc(t('svcCta')) + '</span>' +
          '<a class="btn btn-primary" href="#/" data-sec="work">' + esc(t('svcBtn')) + '</a></div>' +
      '</div></section>' +
      '<section class="section" id="work"><div class="wrap">' +
        '<div class="section-head reveal"><span class="idx">' + t('workIdx') + '</span><h2>' + esc(t('workTitle')) + '</h2><p>' + esc(t('workSub')) + '</p></div>' +
        '<div class="cards">' + window.PROJECTS.map(cardHTML).join('') + '</div>' +
      '</div></section>' +
      '<section class="section" id="about"><div class="wrap">' +
        '<div class="section-head reveal"><span class="idx">' + t('aboutIdx') + '</span><h2>' + esc(t('aboutTitle')) + '</h2></div>' +
        '<div class="about-grid reveal"><div class="about-text"><p>' + esc(t('aboutText')) + '</p></div></div>' +
      '</div></section>' +
      '<section class="section" id="contact"><div class="wrap">' +
        '<div class="section-head reveal"><span class="idx">' + t('contactIdx') + '</span><h2>' + esc(t('contactTitle')) + '</h2></div>' +
        '<div class="contact-card reveal">' +
          '<div><p class="contact-lead">' + esc(t('contactLead')) + '</p></div>' +
          '<a class="wa-btn" href="' + wa + '" target="_blank" rel="noopener">' +
            '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 0 0-8.5 15.2L2 22l4.9-1.4A10 10 0 1 0 12 2Zm0 2a8 8 0 1 1-4.1 14.8l-.4-.2-2.6.7.7-2.5-.2-.4A8 8 0 0 1 12 4Zm-3 4c-.3 0-.6.1-.8.4-.3.3-.8.8-.8 1.9s.8 2.2 1 2.4c.1.2 1.5 2.4 3.7 3.3 1.8.7 2.2.6 2.6.6.4 0 1.3-.5 1.5-1.1.2-.5.2-1 .1-1.1 0-.1-.2-.2-.4-.3l-1.4-.7c-.2-.1-.4-.1-.5.1l-.6.8c-.1.2-.3.2-.5.1a6.4 6.4 0 0 1-1.9-1.2 7 7 0 0 1-1.3-1.6c-.1-.2 0-.3.1-.4l.4-.5c.1-.2.1-.3 0-.5l-.6-1.4c-.1-.3-.3-.3-.4-.3h-.4Z"/></svg>' +
            esc(t('contactBtn')) +
          '</a>' +
        '</div>' +
      '</div></section>' +
    '</main>' + footer();
  }

  /* ---------- project page ---------- */
  function galleryHTML(g, pi) {
    if (g.block) {
      var runs = [], idx = 0;
      g.items.forEach(function (it) {
        var sz = it[2] || 'sq';
        if (!runs.length || runs[runs.length - 1].sz !== sz) runs.push({ sz: sz, html: '' });
        var i = idx++;
        runs[runs.length - 1].html += '<figure class="shot ' + sz + '" data-lb="' + pi + ':' + i + '">' +
          '<img src="' + it[0] + '" alt="' + esc(it[1]) + '" loading="lazy">' +
        '</figure>';
      });
      var blocks = runs.map(function (r) {
        return '<div class="grid gb ' + r.sz + ' stagger">' + r.html + '</div>';
      }).join('');
      return '<section class="gallery">' +
        '<div class="gallery-head reveal"><h3>' + esc(pick(g.h)) + '</h3><span>' + esc(pick(g.n)) + '</span></div>' +
        blocks +
      '</section>';
    }
    var aspect = g.aspect || 'sq';
    var items = g.items.map(function (it, i) {
      var extra = it[2] ? ' ' + it[2] : '';
      return '<figure class="shot ' + aspect + extra + '" data-lb="' + pi + ':' + i + '">' +
        '<img src="' + it[0] + '" alt="' + esc(it[1]) + '" loading="lazy">' +
      '</figure>';
    }).join('');
    return '<section class="gallery">' +
      '<div class="gallery-head reveal"><h3>' + esc(pick(g.h)) + '</h3><span>' + esc(pick(g.n)) + '</span></div>' +
      '<div class="grid ' + g.layout + ' stagger">' + items + '</div>' +
    '</section>';
  }

  function projectHTML(p) {
    var idx = window.PROJECTS.indexOf(p);
    var next = window.PROJECTS[(idx + 1) % window.PROJECTS.length];
    var rows = [
      [t('lblClient'), pick(p.client)],
      [t('lblRole'), pick(p.role)],
      [t('lblOut'), pick(p.out)],
      [t('lblPeriod'), pick(p.period)]
    ].map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');

    var approach = p.approach.map(function (a, i) {
      return '<article class="reveal"><span class="num">0' + (i + 1) + '</span><h4>' + esc(pick(a.t)) + '</h4><p>' + esc(pick(a.b)) + '</p></article>';
    }).join('');

    return header() +
    '<main class="project page-enter">' +
      '<div class="wrap">' +
        '<div class="proj-top"><a class="back" href="#/">&rarr; ' + esc(t('back')) + '</a></div>' +
        '<div class="proj-head">' +
          '<div><h1>' + esc(pick(p.title)) + '</h1>' +
            '<div class="sub">' + esc(pick(p.tag)) + ' · ' + esc(pick(p.period)) + '</div>' +
            '<p class="blurb">' + esc(pick(p.blurb)) + '</p>' +
          '</div>' +
          '<dl class="meta-table">' + rows + '</dl>' +
        '</div>' +
        '<div class="proj-cover reveal"><img src="' + p.cover + '" alt="' + esc(pick(p.title)) + '"></div>' +
        '<section class="gallery"><div class="gallery-head reveal"><h3>' + esc(t('approachTitle')) + '</h3></div>' +
          '<div class="approach">' + approach + '</div>' +
        '</section>' +
        p.galleries.map(function (g, i) { return galleryHTML(g, i); }).join('') +
        '<div class="next">' +
          '<div><small>' + esc(t('nextLabel')) + '</small><a href="#/p/' + next.id + '">' + esc(pick(next.title)) + ' <span>&larr;</span></a></div>' +
          '<a class="back" href="#/">&rarr; ' + esc(t('back')) + '</a>' +
        '</div>' +
      '</div>' +
    '</main>' + footer();
  }

  /* ---------- router ---------- */
  function parse() {
    var h = location.hash.replace(/^#\/?/, '');
    var m = h.match(/^p\/([a-z0-9-]+)/i);
    if (m) {
      var p = window.PROJECTS.filter(function (x) { return x.id === m[1].toLowerCase(); })[0];
      if (p) return { view: 'project', project: p };
    }
    return { view: 'home' };
  }

  function render(scrollTo) {
    var r = parse();
    document.documentElement.lang = lang;
    document.documentElement.dir = window.UI[lang].dir;
    document.title = r.view === 'project'
      ? pick(r.project.title) + ' — ' + pick(window.SITE.name)
      : pick(window.SITE.name) + ' — ' + pick(window.SITE.role);

    app.innerHTML = r.view === 'project' ? projectHTML(r.project) : homeHTML();
    wire();
    if (scrollTo) {
      var el = document.getElementById(scrollTo);
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  /* ---------- interactions ---------- */
  function wire() {
    // language
    var lb = document.querySelector('[data-lang-toggle]');
    if (lb) lb.addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      store('pf-lang', lang);
      var hash = location.hash;
      var q = location.search;
      var base = location.pathname + (q ? q : '');
      try { history.replaceState(null, '', base + (hash || '#/')); } catch (e) {}
      render();
    });

    // nav links to home sections
    app.querySelectorAll('[data-sec]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        var sec = a.getAttribute('data-sec');
        if (parse().view !== 'home') {
          e.preventDefault();
          location.hash = '#/';
          setTimeout(function () { render(sec); }, 30);
        } else {
          e.preventDefault();
          var el = document.getElementById(sec);
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    reveal();
    if (document.querySelector('[data-marquee]')) marquee();
    lightbox();
  }

  function reveal() {
    var els = app.querySelectorAll('.reveal, .stagger');
    if (!('IntersectionObserver' in window)) {
      els.forEach(function (e) { e.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        if (el.classList.contains('stagger')) {
          Array.prototype.forEach.call(el.children, function (c, i) {
            c.style.transitionDelay = Math.min(i * 55, 500) + 'ms';
          });
        }
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    els.forEach(function (e) { io.observe(e); });
    setTimeout(function () {
      els.forEach(function (e) { e.classList.add('in'); });
    }, 2200);
  }

  function marquee() {
    var view = app.querySelector('[data-marquee]');
    var track = view.querySelector('.marquee-track');
    var half = 0;
    function measure() { half = track.scrollWidth / 2 || 1; }
    measure();
    window.addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    setTimeout(measure, 600);

    var dragging = false, startX = 0, startScroll = 0, resumeAt = 0, pos = 0;
    var speed = 0.6; // px per frame

    view.addEventListener('pointerdown', function (e) {
      dragging = true;
      view.classList.add('is-dragging');
      startX = e.clientX; startScroll = view.scrollLeft;
      try { view.setPointerCapture(e.pointerId); } catch (err) {}
    });
    view.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      e.preventDefault();
      view.scrollLeft = startScroll - (e.clientX - startX);
    });
    function endDrag() {
      if (!dragging) return;
      dragging = false;
      view.classList.remove('is-dragging');
      pos = view.scrollLeft;
      resumeAt = performance.now() + 1600;
    }
    view.addEventListener('pointerup', endDrag);
    view.addEventListener('pointercancel', endDrag);
    view.addEventListener('pointerleave', endDrag);
    view.addEventListener('wheel', function () {
      resumeAt = performance.now() + 2200;
      pos = view.scrollLeft;
    }, { passive: true });
    view.addEventListener('touchstart', function () {
      pos = view.scrollLeft;
    }, { passive: true });

    var last = performance.now();
    function tick() {
      if (!track.isConnected) { clearInterval(timer); return; }
      var now = performance.now();
      var dt = Math.min(now - last, 80);
      last = now;
      if (!dragging) {
        if (now > resumeAt) {
          pos += speed * (dt / 16.67);
          if (half > 0) {
            if (pos >= half) pos -= half;
            if (pos < 0) pos += half;
          }
          view.scrollLeft = pos;
        } else {
          pos = view.scrollLeft;
        }
      }
    }
    pos = view.scrollLeft;
    var timer = setInterval(tick, 16);
  }

  /* ---------- lightbox ---------- */
  var lbEl = null, lbItems = [], lbIndex = 0;

  function buildLB() {
    lbEl = document.createElement('div');
    lbEl.className = 'lb';
    lbEl.innerHTML = '<button class="lb-close" aria-label="close">&times;</button>' +
      '<button class="lb-prev" aria-label="prev">&#8249;</button>' +
      '<button class="lb-next" aria-label="next">&#8250;</button>' +
      '<img alt=""><div class="lb-cap"></div>';
    document.body.appendChild(lbEl);
    lbEl.addEventListener('click', function (e) {
      if (e.target === lbEl) closeLB();
    });
    lbEl.querySelector('.lb-close').addEventListener('click', closeLB);
    lbEl.querySelector('.lb-prev').addEventListener('click', function () { stepLB(-1); });
    lbEl.querySelector('.lb-next').addEventListener('click', function () { stepLB(1); });
    document.addEventListener('keydown', function (e) {
      if (!lbEl.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLB();
      if (e.key === 'ArrowLeft') stepLB(window.UI[lang].dir === 'rtl' ? 1 : -1);
      if (e.key === 'ArrowRight') stepLB(window.UI[lang].dir === 'rtl' ? -1 : 1);
    });
  }

  function openLB(items, i) {
    lbItems = items; lbIndex = i;
    if (!lbEl) buildLB();
    showLB();
    lbEl.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function showLB() {
    var it = lbItems[lbIndex];
    lbEl.querySelector('img').src = it[0];
    lbEl.querySelector('.lb-cap').textContent = it[1] || '';
  }
  function stepLB(d) {
    lbIndex = (lbIndex + d + lbItems.length) % lbItems.length;
    showLB();
  }
  function closeLB() {
    lbEl.classList.remove('is-open');
    document.body.style.overflow = '';
  }

  function lightbox() {
    var r = parse();
    if (r.view !== 'project') return;
    var groups = r.project.galleries.map(function (g) { return g.items; });
    app.querySelectorAll('[data-lb]').forEach(function (fig) {
      fig.addEventListener('click', function () {
        var parts = fig.getAttribute('data-lb').split(':');
        var gi = parseInt(parts[0], 10), ii = parseInt(parts[1], 10);
        openLB(groups[gi], ii);
      });
    });
  }

  /* ---------- order.json override (from admin page) ---------- */
  function applyOrder(order) {
    if (!order || !order.projects) return;
    window.PROJECTS.forEach(function (p) {
      var o = order.projects[p.id];
      if (!o || !o.groups || !o.groups.length) return;
      var bySrc = {}, seen = {};
      p.galleries.forEach(function (g) { g.items.forEach(function (it) { bySrc[it[0]] = it; }); });
      var out = [];
      o.groups.forEach(function (og) {
        var base = p.galleries[og.g];
        if (!base) return;
        var items = (og.items || []).map(function (s) {
          if (seen[s]) return null; seen[s] = 1;
          return bySrc[s] || null;
        }).filter(Boolean);
        if (!items.length) return;
        out.push({ h: base.h, n: { ar: items.length + ' تصميم', en: items.length + ' designs' },
          block: base.block, aspect: base.aspect, layout: base.layout, items: items });
      });
      p.galleries.forEach(function (g) {
        var extra = g.items.filter(function (it) { return !seen[it[0]]; });
        if (!extra.length) return;
        var target = out.filter(function (x) { return x.h && x.h.ar === g.h.ar; })[0];
        if (target) {
          target.items = target.items.concat(extra);
          target.n = { ar: target.items.length + ' تصميم', en: target.items.length + ' designs' };
        } else {
          out.push({ h: g.h, n: { ar: extra.length + ' تصميم', en: extra.length + ' designs' },
            block: g.block, aspect: g.aspect, layout: g.layout, items: extra });
        }
      });
      if (out.length) p.galleries = out;
    });
  }

  /* ---------- go ---------- */
  window.addEventListener('hashchange', function () { render(); });
  render();
  fetch('order.json?t=' + Date.now(), { cache: 'no-store' })
    .then(function (r) { return r.ok ? r.json() : null; })
    .then(function (o) { if (o && o.projects) { applyOrder(o); render(); } })
    .catch(function () {});
})();
