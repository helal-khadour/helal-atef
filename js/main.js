(function () {
  'use strict';

  var root = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var projects = window.PROJECTS || [];

  /* ======================================================================
     Shared helpers (case-study.js and lab.js use these too)
     ====================================================================== */
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;')
      .replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function renderCover(cover, eager) {
    if (!cover) return '';
    if (cover.type === 'image') {
      return '<img class="cover-img" src="' + esc(cover.src) + '" alt="' + esc(cover.alt) + '"' +
        (cover.scale ? ' style="--k:' + (+cover.scale) + '"' : '') +
        (eager ? '' : ' loading="lazy"') + ' draggable="false">';
    }
    if (cover.type === 'screens') {
      return '<div class="cover-phones" role="img" aria-label="' + esc(cover.alt) + '">' + (cover.items || []).map(function (src) {
        return '<span class="phone"><img src="' + esc(src) + '" alt=""' + (eager ? '' : ' loading="lazy"') + ' draggable="false"></span>';
      }).join('') + '</div>';
    }
    if (cover.type === 'stat') {
      return '<div class="cover-stat"><span class="cover-stat__n">' + esc(cover.value) +
        '</span><span class="cover-stat__l">' + esc(cover.label) + '</span></div>';
    }
    return '<p class="cover-statement">' + esc(cover.text) + '</p>';
  }

  function metaLine(p) {
    return [p.company, p.year].filter(Boolean).map(function (b) { return '<span>' + esc(b) + '</span>'; }).join('');
  }

  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function icon(name, cls) { return window.PX ? window.PX.svg(name, cls) : ''; }

  /* First year of a range like "2022 – 2023"; falls back to the company */
  function startYear(p) { return p.year ? String(p.year).split(/[–-]/)[0].trim() : (p.company || ''); }

  /* Reveal on scroll */
  var io = null;
  if (!reduced && 'IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        el.classList.add(el.hasAttribute('data-split') || el.hasAttribute('data-letters') ? 'is-in' : 'is-visible');
        if (el.hasAttribute('data-count')) countUp(el);
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  }

  function observeReveal(scope) {
    (scope || document).querySelectorAll('.reveal:not(.is-visible), [data-split]:not(.is-in):not([data-hero]), [data-letters]:not(.is-in), [data-count]:not(.is-visible)')
      .forEach(function (el) {
        if (io) { io.observe(el); return; }
        el.classList.add(el.hasAttribute('data-split') || el.hasAttribute('data-letters') ? 'is-in' : 'is-visible');
      });
  }

  /* Split a text element into masked words that slide up */
  function split(el, delay) {
    if (el.dataset.splitDone) return;
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(function (w, i) {
      return '<span class="sw"><span style="--i:' + i + '">' + esc(w) + '</span></span>';
    }).join(' ');
    if (delay) el.style.setProperty('--d', delay);
    el.dataset.splitDone = '1';
  }

  /* Toast */
  var toastEl = document.getElementById('toast');
  var toastTimer;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-on'); }, 2400);
  }


  /* ======================================================================
     Pixel-art backdrop: a block of the project's color whose top and bottom
     edges break into squares. Seeded by the slug, so it never changes.
     ====================================================================== */
  function seeded(str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return function () {
      h += 0x6D2B79F5;
      var t = h;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function pixelArt(seed, color) {
    var rnd = seeded(seed || 'x');
    var cols = 32, rows = 32, top = 9, bottom = 23;
    var out = [], tw = [];
    /* chance of a colored square outside the band, and of a hole inside it */
    var outside = { 1: .5, 2: .26, 3: .1 };
    var inside = { 0: .34, 1: .14 };
    for (var y = 0; y < rows; y++) {
      for (var x = 0; x < cols; x++) {
        var dTop = top - y, dBottom = y - bottom;
        var on;
        if (y >= top && y <= bottom) {
          var din = Math.min(y - top, bottom - y);
          on = !(inside[din] && rnd() < inside[din]);
        } else {
          var d = Math.max(dTop, dBottom);
          on = !!(outside[d] && rnd() < outside[d]);
        }
        var edge = (y >= top - 3 && y <= top + 1) || (y >= bottom - 1 && y <= bottom + 3);
        if (edge && rnd() < .16) tw.push('<rect class="tw" x="' + x + '" y="' + y + '" width="1" height="1" style="--d:' + (rnd() * 1.6).toFixed(2) + 's" data-on="' + (on ? 1 : 0) + '"/>');
        else if (on) out.push('<rect x="' + x + '" y="' + y + '" width="1.02" height="1.02"/>');
      }
    }
    return '<svg class="pxa" viewBox="0 0 ' + cols + ' ' + rows + '" preserveAspectRatio="xMidYMid slice" aria-hidden="true" style="--c:' + esc(color) + '">' +
      '<g class="pxa__fill">' + out.join('') + '</g><g class="pxa__tw">' + tw.join('') + '</g></svg>';
  }

  /* Pixel edges for the case-study hero: squares in the page color bite into
     the colored block at the corners and along the sides. Cells are sized in
     CSS (--cell) so they stay square at any width. */
  function pixelEdges(seed) {
    var rnd = seeded((seed || 'x') + ':edges');
    var cells = [];
    function cell(pos, x, y, p) {
      var tw = rnd() < .14;
      cells.push('<i class="' + pos + (tw ? ' tw' : '') + '" style="--x:' + x + ';--y:' + y + (p != null ? ';--p:' + p : '') + (tw ? ';--d:' + (rnd() * 1.6).toFixed(2) + 's' : '') + '"></i>');
    }
    ['tl', 'tr', 'bl', 'br'].forEach(function (c) {
      var len = 4 + Math.floor(rnd() * 4);
      for (var y = 0; y < 4; y++) {
        var row = Math.max(0, len - y * (1 + Math.floor(rnd() * 2)) - Math.floor(rnd() * 2));
        for (var x = 0; x < row; x++) if (x < 2 || y === 0 || rnd() > .18) cell(c, x, y);
        if (row && rnd() < .55) cell(c, row + 1 + Math.floor(rnd() * 2), y);
      }
      if (rnd() < .7) cell(c, 0, 4 + Math.floor(rnd() * 2));
    });
    /* clusters along the left/right sides and the top edge (mockups sit on the bottom) */
    [['l', 2], ['r', 2], ['t', 3]].forEach(function (side) {
      for (var k = 0; k < side[1]; k++) {
        var p = Math.round(22 + (k + rnd()) * (56 / side[1]));
        var depth = 1 + Math.floor(rnd() * 3);
        for (var d = 0; d < depth; d++) {
          var span = 1 + Math.floor(rnd() * (4 - d));
          for (var a = 0; a < span; a++) {
            if (side[0] === 'l' || side[0] === 'r') cell(side[0], d, a, p); else cell(side[0], a, d, p);
          }
        }
      }
    });
    return '<div class="pxe" aria-hidden="true">' + cells.join('') + '</div>';
  }

  /* The project canvas. Only the case-study hero gets the color and the pixel
     edges (opts.hero); cards everywhere else stay plain. */
  function renderCanvas(p, cls, eager, id, opts) {
    var c = p.cover || {};
    var media = (c.type === 'image' && c.src) || c.type === 'screens';
    var hero = opts && opts.hero;
    var colored = hero && media && p.color;
    return '<div class="' + (cls ? cls + ' ' : '') + 'project__canvas tone-' + esc(p.tone) + (media ? ' is-media' : '') + (colored ? ' is-colored' : '') + '"' +
      (id ? ' id="' + id + '"' : '') + (colored ? ' style="background:' + esc(p.color) + '"' : '') + '>' +
      renderCover(c, eager) + (hero ? pixelEdges(p.slug) : '') + '</div>';
  }

  window.Portfolio = {
    pixelArt: pixelArt, pixelEdges: pixelEdges, renderCanvas: renderCanvas,
    esc: esc, renderCover: renderCover, metaLine: metaLine, observeReveal: observeReveal,
    split: split, toast: toast, reduced: reduced, clamp: clamp, icon: icon
  };

  /* ======================================================================
     Text effects
     ====================================================================== */
  var hero = document.querySelector('.hero__title');
  document.querySelectorAll('[data-split]').forEach(function (el) {
    if (hero && hero.contains(el)) el.setAttribute('data-hero', '');
    split(el);
  });
  if (hero) {
    var heroParts = hero.querySelectorAll('[data-split]');
    if (heroParts[1]) heroParts[1].style.setProperty('--d', '.18s');
  }

  /* Footer wordmark: letters rise one by one */
  document.querySelectorAll('[data-letters]').forEach(function (el) {
    el.innerHTML = el.textContent.split('').map(function (c, i) {
      return '<span class="ch" style="--i:' + i + '">' + (c === ' ' ? '&nbsp;' : esc(c)) + '</span>';
    }).join('');
  });

  /* Footer wordmark fills the content column, like the rest of the page */
  var words = document.querySelectorAll('.footer__word');
  function fitWords() {
    words.forEach(function (el) {
      var ch = el.querySelectorAll('.ch');
      if (!ch.length) return;
      el.style.fontSize = '100px';
      var w = ch[ch.length - 1].offsetLeft + ch[ch.length - 1].offsetWidth - ch[0].offsetLeft;
      var cs = getComputedStyle(el);
      var avail = el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      if (w > 0) el.style.fontSize = (100 * avail / w).toFixed(2) + 'px';
    });
  }
  if (words.length) {
    fitWords();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWords);
    window.addEventListener('resize', fitWords);
  }

  /* Manifesto: words fill in with scroll */
  var fills = [];
  document.querySelectorAll('[data-fill]').forEach(function (el) {
    var words = el.textContent.trim().split(/\s+/);
    el.innerHTML = words.map(function (w) { return '<span class="fw">' + esc(w) + '</span>'; }).join(' ');
    fills.push({ el: el, words: el.querySelectorAll('.fw') });
  });
  function updateFills() {
    var vh = window.innerHeight;
    fills.forEach(function (f) {
      var r = f.el.getBoundingClientRect();
      var p = clamp((vh * 0.82 - r.top) / (r.height + vh * 0.3), 0, 1);
      var on = Math.round(p * f.words.length);
      for (var i = 0; i < f.words.length; i++) f.words[i].classList.toggle('is-on', i < on);
    });
  }

  /* Number count-up */
  function countUp(el) {
    var target = parseFloat(el.dataset.count);
    var suffix = el.textContent.replace(/[0-9.]/g, '');
    if (reduced || isNaN(target)) return;
    var t0 = null;
    function tick(t) {
      if (!t0) t0 = t;
      var k = clamp((t - t0) / 1400, 0, 1);
      var e = 1 - Math.pow(2, -10 * k);
      el.textContent = Math.round(target * (k === 1 ? 1 : e)) + suffix;
      if (k < 1) requestAnimationFrame(tick);
    }
    el.textContent = '0' + suffix;
    requestAnimationFrame(tick);
  }

  /* Rotating word in the hero */
  function startRotator() {
    var rot = document.getElementById('rotator');
    if (!rot) return;
    var items = rot.children;
    var i = 0;
    function fit() {
      var fs = parseFloat(getComputedStyle(rot).fontSize);
      rot.style.width = (items[i].scrollWidth + fs * 0.4) + 'px';
    }
    items[0].classList.add('is-current');
    fit();
    window.addEventListener('resize', fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    if (reduced) return;
    setInterval(function () {
      var prev = items[i];
      i = (i + 1) % items.length;
      prev.classList.remove('is-current');
      prev.classList.add('is-out');
      items[i].classList.add('is-current');
      fit();
      setTimeout(function () {
        prev.style.transition = 'none';
        prev.classList.remove('is-out');
        void prev.offsetWidth;
        prev.style.transition = '';
      }, 700);
    }, 2400);
  }

  /* ======================================================================
     Hero deck: cards fan out, can be dragged, click opens the project
     ====================================================================== */
  var deck = document.getElementById('deck');
  var deckSlugs = ['mealtime', 'uap', 'tetco-design-system', 'metro-watch', 'lila'];
  var fan = [
    { x: -440, y: 40, r: -11 }, { x: -220, y: 6, r: -5 }, { x: 0, y: 0, r: 1 },
    { x: 220, y: 10, r: 6 }, { x: 440, y: 42, r: 11 }
  ];

  function deckScale() { return clamp((window.innerWidth - 80) / 1240, 0.55, 1); }

  function placeCards() {
    if (!deck) return;
    var s = deckScale();
    Array.prototype.forEach.call(deck.children, function (c, i) {
      if (c.dataset.moved) return;
      c.style.setProperty('--x', fan[i].x * s + 'px');
      c.style.setProperty('--y', fan[i].y + 'px');
      c.style.setProperty('--r', fan[i].r + 'deg');
    });
  }

  if (deck) {
    var picks = deckSlugs.map(function (s) { return projects.find(function (p) { return p.slug === s; }); }).filter(Boolean);
    deck.innerHTML = picks.map(function (p, i) {
      return '<a class="deck__card" href="case-study.html?p=' + esc(p.slug) + '" data-cursor style="z-index:' + (i === 2 ? 6 : 5 - Math.abs(2 - i)) + ';transition-delay:' + (0.08 * i) + 's">' +
        renderCanvas(p, 'deck__canvas', true) +
        '<div class="deck__meta"><span>' + esc(p.title) + '</span><span class="mono">' + esc(startYear(p)) + '</span></div>' +
      '</a>';
    }).join('');
    placeCards();
    window.addEventListener('resize', placeCards);

    var z = 10;
    var drag = null;
    var mobile = window.matchMedia('(max-width: 720px)');

    deck.addEventListener('dragstart', function (e) { e.preventDefault(); });

    deck.addEventListener('pointerdown', function (e) {
      var card = e.target.closest('.deck__card');
      if (!card || mobile.matches || e.button !== 0) return;
      card.style.transitionDelay = '0s';
      drag = {
        card: card, sx: e.clientX, sy: e.clientY,
        x: parseFloat(card.style.getPropertyValue('--x')) || 0,
        y: parseFloat(card.style.getPropertyValue('--y')) || 0,
        moved: false
      };
      card.style.zIndex = ++z;
      card.setPointerCapture(e.pointerId);
    });

    deck.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.sx, dy = e.clientY - drag.sy;
      if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 6) return;
      if (!drag.moved) { drag.moved = true; drag.card.classList.add('is-dragging'); }
      drag.card.style.setProperty('--x', drag.x + dx + 'px');
      drag.card.style.setProperty('--y', drag.y + dy + 'px');
      drag.card.style.setProperty('--r', clamp(dx * 0.04, -14, 14) + 'deg');
    });

    function endDrag() {
      if (!drag) return;
      if (drag.moved) {
        drag.card.dataset.moved = '1';
        drag.card.dataset.justDragged = '1';
        var c = drag.card;
        setTimeout(function () { delete c.dataset.justDragged; }, 50);
      }
      drag.card.classList.remove('is-dragging');
      drag = null;
    }
    deck.addEventListener('pointerup', endDrag);
    deck.addEventListener('pointercancel', endDrag);
    deck.addEventListener('click', function (e) {
      var card = e.target.closest('.deck__card');
      if (card && card.dataset.justDragged) e.preventDefault();
    });
  }

  function dealDeck() {
    if (!deck) return;
    deck.classList.add('is-dealt');
    setTimeout(function () {
      Array.prototype.forEach.call(deck.children, function (c) { c.style.transitionDelay = '0s'; });
    }, 1400);
  }

  /* ======================================================================
     Work: filters + grid
     ====================================================================== */
  var grid = document.getElementById('work-grid');
  var filters = document.getElementById('filters');
  var currentCat = 'all';

  function card(p, i) {
    return '<a class="project reveal" href="case-study.html?p=' + esc(p.slug) + '" data-cursor style="--i:' + (i % 2) + '">' +
        renderCanvas(p) +
        '<div class="project__body">' +
          '<p class="project__top mono">' + metaLine(p) + '</p>' +
          '<h3 class="project__title">' + esc(p.title) +
            (p.subtitle ? '<span class="project__subtitle">' + esc(p.subtitle) + '</span>' : '') + '</h3>' +
          '<p class="project__desc">' + esc(p.summary) + '</p>' +
          '<ul class="tags">' + p.tags.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>' +
        '</div>' +
      '</a>';
  }

  function renderWork() {
    var list = projects.filter(function (p) { return currentCat === 'all' || p.category === currentCat; });
    grid.innerHTML = list.map(card).join('');
    var cards = grid.children;
    if (cards.length) cards[0].classList.add('project--featured');
    if (cards.length > 1 && (cards.length - 1) % 2 === 1) cards[cards.length - 1].classList.add('project--wide');
    observeReveal(grid);
  }

  function swap(fn) {
    if (reduced) { fn(); renderWork(); return; }
    grid.classList.add('is-switching');
    setTimeout(function () { fn(); renderWork(); grid.classList.remove('is-switching'); }, 200);
  }

  if (grid && filters) {
    filters.innerHTML = (window.CATEGORIES || []).map(function (c) {
      var count = c.id === 'all' ? projects.length : projects.filter(function (p) { return p.category === c.id; }).length;
      return '<button type="button" class="filter" data-cat="' + c.id + '" aria-pressed="' + (c.id === currentCat) + '">' +
        esc(c.label) + '<span class="filter__count">' + count + '</span></button>';
    }).join('');

    filters.addEventListener('click', function (e) {
      var btn = e.target.closest('.filter');
      if (!btn || btn.dataset.cat === currentCat) return;
      filters.querySelectorAll('.filter').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
      swap(function () { currentCat = btn.dataset.cat; });
    });

    renderWork();
  }

  /* ======================================================================
     Cursor, magnetic button, portrait parallax
     ====================================================================== */
  var cursor = document.getElementById('cursor');
  if (cursor && finePointer && !reduced) {
    var cx = -100, cy = -100, mx = -100, my = -100;
    document.addEventListener('pointermove', function (e) {
      mx = e.clientX; my = e.clientY;
      if (!cursor.classList.contains('is-on')) { cx = mx; cy = my; cursor.classList.add('is-on'); }
      var t = e.target.closest ? e.target.closest('[data-cursor]') : null;
      cursor.classList.toggle('is-view', !!t);
      cursor.classList.toggle('is-hidden', !t && !!(e.target.closest && e.target.closest('input, select, textarea, .lab__wall, .contact')));
    });
    document.addEventListener('pointerleave', function () { cursor.classList.remove('is-on'); });
    (function follow() {
      cx += (mx - cx) * 0.2; cy += (my - cy) * 0.2;
      cursor.style.transform = 'translate(' + cx + 'px,' + cy + 'px)';
      requestAnimationFrame(follow);
    })();
  }

  document.querySelectorAll('[data-magnetic]').forEach(function (el) {
    if (!finePointer || reduced) return;
    var label = el.firstElementChild;
    el.addEventListener('pointermove', function (e) {
      var r = el.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      el.style.transform = 'translate(' + dx * 0.35 + 'px,' + dy * 0.35 + 'px)';
      if (label) label.style.transform = 'translate(' + dx * 0.15 + 'px,' + dy * 0.15 + 'px)';
    });
    el.addEventListener('pointerleave', function () {
      el.style.transform = '';
      if (label) label.style.transform = '';
    });
  });

  var portrait = document.getElementById('portrait');
  if (portrait && finePointer && !reduced) {
    portrait.addEventListener('pointermove', function (e) {
      var r = portrait.getBoundingClientRect();
      portrait.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5) * 18 + 'px');
      portrait.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5) * 12 + 'px');
    });
    portrait.addEventListener('pointerleave', function () {
      portrait.style.setProperty('--px', '0px');
      portrait.style.setProperty('--py', '0px');
    });
  }

  /* ======================================================================
     Small utilities: copy, CV check
     ====================================================================== */
  document.querySelectorAll('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var text = b.dataset.copy;
      var done = function () {
        toast('Email copied to clipboard');
        var lbl = b.querySelector('[data-copy-label]');
        if (lbl) { var was = lbl.textContent; lbl.textContent = 'Copied'; setTimeout(function () { lbl.textContent = was; }, 1800); }
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { toast(text); });
      } else {
        toast(text);
      }
    });
  });


  var cvLinks = document.querySelectorAll('[data-cv]');
  if (cvLinks.length && location.protocol.indexOf('http') === 0) {
    fetch(cvLinks[0].getAttribute('href'), { method: 'HEAD' })
      .then(function (r) { if (!r.ok) cvLinks.forEach(function (a) { a.hidden = true; }); })
      .catch(function () {});
  }

  /* ======================================================================
     Nav: hide on scroll down, show on scroll up, mark current section
     ====================================================================== */
  var nav = document.getElementById('nav');
  var lastY = window.scrollY;
  var ticking = false;
  function onScroll() {
    var y = window.scrollY;
    if (nav) nav.classList.toggle('is-scrolled', y > 8);
    lastY = y;
    updateFills();
    if (window.Portfolio.onScroll) window.Portfolio.onScroll(y);
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  updateFills();

  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav__links a[href^="#"]'));
  var sections = navLinks.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
  if (sections.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (a) { a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }

  /* ======================================================================
     Intro: loader once per session, then everything plays in
     ====================================================================== */
  function start() {
    root.classList.add('is-ready');
    if (hero) hero.querySelectorAll('[data-split]').forEach(function (el) { el.classList.add('is-in'); });
    document.querySelectorAll('.cs-title[data-split]').forEach(function (el) { el.classList.add('is-in'); });
    startRotator();
    setTimeout(dealDeck, reduced ? 0 : 350);
    observeReveal(document);
  }

  var loader = document.getElementById('loader');
  var seen = false;
  try { seen = sessionStorage.getItem('ha-intro') === '1'; } catch (e) {}

  if (loader && !reduced && !seen) {
    try { sessionStorage.setItem('ha-intro', '1'); } catch (e) {}
    loader.classList.add('is-on');
    root.style.overflow = 'hidden';
    root.classList.remove('intro');
    var count = document.getElementById('loader-count');
    var bar = document.getElementById('loader-bar');
    var t0 = null;
    var step = function (t) {
      if (!t0) t0 = t;
      var k = clamp((t - t0) / 1300, 0, 1);
      var e = 1 - Math.pow(1 - k, 3);
      count.textContent = String(Math.round(e * 100)).padStart(3, '0');
      bar.style.width = e * 100 + '%';
      if (k < 1) { requestAnimationFrame(step); return; }
      setTimeout(function () {
        loader.classList.add('is-done');
        root.style.overflow = '';
        setTimeout(start, 250);
        setTimeout(function () { loader.classList.remove('is-on'); }, 1000);
      }, 150);
    };
    requestAnimationFrame(step);
  } else {
    root.classList.remove('intro');
    start();
  }
})();
