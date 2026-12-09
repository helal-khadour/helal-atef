(function () {
  'use strict';

  var P = window.Portfolio;
  var esc = P.esc;
  var icon = P.icon;
  var projects = window.PROJECTS || [];
  var root = document.getElementById('case');

  var slug = new URLSearchParams(location.search).get('p');
  var idx = projects.findIndex(function (p) { return p.slug === slug; });
  var p = idx > -1 ? projects[idx] : null;

  function playTitle() {
    var t = root.querySelector('.cs-title');
    if (!t) return;
    P.split(t);
    requestAnimationFrame(function () { requestAnimationFrame(function () { t.classList.add('is-in'); }); });
  }

  if (!p) {
    root.innerHTML =
      '<section class="cs-hero"><div class="grid-bg" aria-hidden="true"></div><div class="wrap">' +
        '<p class="cs-crumbs"><a class="cs-back" href="index.html#work">' + icon('arrow-right', 'flip') + 'All work</a><span class="mono">404</span></p>' +
        '<h1 class="cs-title">Not here.</h1>' +
        '<div class="cs-hero__grid"><div>' +
          '<p class="cs-summary">This case study isn’t here. The link may be out of date. Every project is listed on the home page.</p>' +
          '<p class="cs-actions"><a class="btn btn--ink" href="index.html#work">See all work</a></p>' +
        '</div></div>' +
      '</div></section>';
    playTitle();
    return;
  }

  document.title = p.title + ' — Helal Atef';
  var desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', p.summary);

  /* ======================================================================
     Media: an image in a toned frame. A block without an image is skipped
     ====================================================================== */
  var tones = ['mint', 'peach', 'mint'];
  var toneI = 0;

  function frame(m) {
    m = m || {};
    var ratio = m.ratio || '16/10';
    var style = 'aspect-ratio:' + ratio.replace('/', ' / ');
    if (m.src) {
      var tone = m.tone || tones[toneI++ % tones.length];
      return '<div class="frame project__canvas tone-' + esc(tone) + (m.fit === 'cover' ? ' frame--cover' : '') + '" style="' + style + '">' +
        '<img class="cover-img" src="' + esc(m.src) + '" alt="' + esc(m.alt || '') + '" loading="lazy"></div>';
    }
    return '';
  }

  /* A phone screen inside a device frame. Without src it is skipped */
  function phone(m) {
    m = m || {};
    if (m.src) return '<span class="phone"><img src="' + esc(m.src) + '" alt="' + esc(m.alt || '') + '" loading="lazy" draggable="false"></span>';
    return '';
  }

  function figure(m, cls) {
    if (m && m.phone) {
      var ph = phone(m);
      if (ph && m.device === 'kiosk') ph = ph.replace('class="phone"', 'class="phone phone--kiosk"');
      if (!ph) return '';
      return '<figure class="fig' + (cls ? ' ' + cls : '') + '"><div class="frame frame--phone project__canvas tone-' + esc(m.tone || 'mint') + '" style="aspect-ratio:' + (m.ratio || '5/6').replace('/', ' / ') + '">' + ph + '</div>' +
        (m.caption ? '<figcaption>' + esc(m.caption) + '</figcaption>' : '') + '</figure>';
    }
    var f = frame(m);
    if (!f) return '';
    return '<figure class="fig' + (cls ? ' ' + cls : '') + '">' + f +
      (m && m.caption ? '<figcaption>' + esc(m.caption) + '</figcaption>' : '') + '</figure>';
  }

  /* ======================================================================
     Blocks
     ====================================================================== */
  function paras(t) {
    return [].concat(t || []).map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('');
  }

  var B = {
    text: function (b) { return '<div class="b-text' + (b.lead ? ' b-text--lead' : '') + '">' + paras(b.text) + '</div>'; },

    image: function (b) {
      var size = b.size || 'inset';
      var f = figure(b, 'b-media b-media--' + size);
      return f;
    },

    gallery: function (b) {
      var cols = b.cols || 2;
      var items = (b.items || []).map(function (it) {
        return figure(it, it.wide ? 'g-wide' : '');
      }).filter(Boolean).join('');
      return items ? '<div class="b-media b-media--wide b-gallery" style="--cols:' + cols + '">' + items + '</div>' : '';
    },

    split: function (b) {
      var img = figure(b.image || {});
      return '<div class="b-media b-media--wide b-split' + (b.reverse ? ' b-split--rev' : '') + '">' +
        '<div class="b-split__text">' + (b.title ? '<h3>' + esc(b.title) + '</h3>' : '') + paras(b.text) + '</div>' + img + '</div>';
    },

    compare: function (b) {
      var ratio = b.ratio || '16/10';
      var before = frame(Object.assign({ ratio: ratio, alt: 'Before' }, b.before));
      var after = frame(Object.assign({ ratio: ratio, alt: 'After' }, b.after));
      if (!before || !after) return '';
      return '<figure class="fig b-media b-media--wide">' +
        '<div class="compare" style="--pos:50%">' +
          '<div class="compare__before">' + before + '<span class="compare__tag mono">Before</span></div>' +
          '<div class="compare__after">' + after + '<span class="compare__tag mono">After</span></div>' +
          '<span class="compare__handle" aria-hidden="true">' + icon('arrow-right', 'flip') + icon('arrow-right') + '</span>' +
          '<input class="compare__range" type="range" min="0" max="100" value="50" aria-label="Drag to compare before and after">' +
        '</div>' +
        (b.caption ? '<figcaption>' + esc(b.caption) + '</figcaption>' : '') + '</figure>';
    },

    phones: function (b) {
      var items = (b.items || []).map(function (it, i) {
        var ph = phone(it);
        if (ph && b.device === 'kiosk') ph = ph.replace('class="phone"', 'class="phone phone--kiosk"');
        if (!ph) return '';
        return '<li class="b-phones__item">' + ph +
          ((b.steps || it.caption) ? '<span class="b-phones__cap">' + (b.steps ? '<b class="mono">' + String(i + 1).padStart(2, '0') + '</b>' : '') + esc(it.caption || '') + '</span>' : '') +
        '</li>';
      }).filter(Boolean);
      if (!items.length) return '';
      return '<figure class="fig b-media b-media--wide"><ol class="b-phones project__canvas tone-' + esc(b.tone || 'mint') + (b.steps ? ' b-phones--steps' : '') + (b.device === 'kiosk' ? ' b-phones--kiosk' : '') + '" style="--n:' + items.length + '">' + items.join('') + '</ol>' +
        (b.caption ? '<figcaption>' + esc(b.caption) + '</figcaption>' : '') + '</figure>';
    },

    kit: function (b) {
      var k = window.KITS && window.KITS[b.name];
      return k ? '<div class="b-media b-media--wide kit" data-kit="' + esc(b.name) + '">' + k.html() + '</div>' : '';
    },

    video: function (b) {
      if (!b.src) return '';
      return '<figure class="fig b-media b-media--wide"><div class="frame" style="aspect-ratio:' + (b.ratio || '16/9').replace('/', ' / ') + '">' +
        '<video src="' + esc(b.src) + '"' + (b.poster ? ' poster="' + esc(b.poster) + '"' : '') + ' muted loop playsinline controls preload="none"></video></div>' +
        (b.caption ? '<figcaption>' + esc(b.caption) + '</figcaption>' : '') + '</figure>';
    },

    quote: function (b) {
      return '<blockquote class="b-quote">' + icon('quote') + '<p>' + esc(b.text) + '</p>' +
        (b.by ? '<cite class="mono">' + esc(b.by) + '</cite>' : '') + '</blockquote>';
    },

    stats: function (b) {
      return '<ul class="cs-stats">' + (b.items || []).map(function (s) {
        return '<li><span class="cs-stats__n">' + esc(s.value) + '</span><span class="cs-stats__l">' + esc(s.label) + '</span></li>';
      }).join('') + '</ul>';
    },

    cards: function (b) {
      return '<ul class="b-cards b-media b-media--wide" style="--n:' + Math.min((b.items || []).length, 3) + '">' + (b.items || []).map(function (c, i) {
        return '<li>' + (c.icon ? '<span class="b-cards__icon">' + icon(c.icon) + '</span>' : '<span class="b-cards__n">' + String(i + 1).padStart(2, '0') + '</span>') +
          '<h3>' + esc(c.title) + '</h3>' + (c.body ? '<p>' + esc(c.body) + '</p>' : '') + '</li>';
      }).join('') + '</ul>';
    },

    list: function (b) {
      return '<ul class="cs-list">' + (b.items || []).map(function (r) { return '<li>' + icon('arrow-right') + '<span>' + esc(r) + '</span></li>'; }).join('') + '</ul>';
    },

    steps: function (b) {
      var items = b.items || [];
      return '<div class="b-media b-media--wide"><ol class="cs-steps" style="--n:' + items.length + '">' + items.map(function (s, i) {
        return '<li class="cs-step"><span class="cs-step__top"><span class="cs-step__n">' + String(i + 1).padStart(2, '0') + '</span>' +
          '<span class="cs-step__ic" aria-hidden="true">' + icon(i === items.length - 1 ? 'check' : 'arrow-right') + '</span></span>' +
          '<h3>' + esc(s.title) + '</h3><p>' + esc(s.body) + '</p></li>';
      }).join('') + '</ol></div>';
    },

    callout: function (b) {
      return '<aside class="b-callout">' + icon('bulb') + '<div>' + (b.label ? '<span class="mono">' + esc(b.label) + '</span>' : '') + '<p>' + esc(b.text) + '</p></div></aside>';
    },

    team: function (b) {
      return '<ul class="b-team">' + (b.items || []).map(function (t) {
        return '<li>' + icon('user') + '<span><b>' + esc(t.name) + '</b>' + (t.role ? '<small>' + esc(t.role) + '</small>' : '') + '</span></li>';
      }).join('') + '</ul>';
    }
  };

  function renderBlocks(blocks) {
    return (blocks || []).map(function (b) { return B[b.type] ? B[b.type](b) : ''; }).join('');
  }

  /* ======================================================================
     Sections, in a fixed order
     ====================================================================== */
  var sections = [];
  function section(id, title, blocks) {
    var body = renderBlocks(blocks);
    if (!body) return;
    sections.push({ id: id, title: title, body: body });
  }

  if (p.context) section('overview', 'Overview', [{ type: 'text', text: p.context, lead: true }]);
  if (p.challenge || (p.goals && p.goals.length)) {
    section('challenge', 'The challenge', [
      p.challenge && { type: 'text', text: p.challenge },
      p.goals && p.goals.length && { type: 'cards', items: p.goals.map(function (g) { return { title: g }; }) }
    ].filter(Boolean));
  }
  if (p.myRole || (p.team && p.team.length)) {
    section('role', 'My role', [
      p.myRole && { type: 'text', text: p.myRole },
      p.team && p.team.length && { type: 'team', items: p.team }
    ].filter(Boolean));
  }
  if (p.users && p.users.length) {
    section('users', 'Who it’s for', [{ type: 'cards', items: p.users.map(function (u) { return { title: u.name, body: u.body, icon: 'user' }; }) }]);
  }
  if ((p.research && p.research.length) || (p.insights && p.insights.length)) {
    section('research', 'Research', [
      p.research && p.research.length && { type: 'list', items: p.research },
      p.insights && p.insights.length && { type: 'cards', items: p.insights.map(function (x) { return { title: x.title, body: x.body, icon: 'bulb' }; }) }
    ].filter(Boolean));
  }
  if (p.approach && p.approach.length) section('approach', 'Approach', [{ type: 'steps', items: p.approach }]);

  /* Custom sections */
  var custom = p.sections;
  (custom || []).forEach(function (s, i) {
    section('s' + (i + 1), s.title || 'Section', s.blocks);
  });

  if (p.outcome) {
    section('outcome', 'Outcome', [
      p.outcome.stats && p.outcome.stats.length && { type: 'stats', items: p.outcome.stats },
      p.outcome.text && { type: 'text', text: p.outcome.text }
    ].filter(Boolean));
  }
  if (p.learnings && p.learnings.length) {
    section('learnings', 'What I learned', [{ type: 'list', items: p.learnings }]);
  }

  /* ======================================================================
     Page
     ====================================================================== */
  var meta = [
    ['Role', p.role], ['Company', p.company], ['Client', p.client], ['Timeline', p.year], ['Platform', p.platform]
  ].filter(function (m) { return m[1]; });
  var count = idx > -1 ? String(idx + 1).padStart(2, '0') + ' / ' + String(projects.length).padStart(2, '0') : '';

  var cover = p.cover || {};
  var coverHtml = cover.type === 'image' && !cover.src
    ? ''
    : P.renderCanvas(p, 'cs-cover', true, 'cs-cover', { hero: true });

  var html =
    '<header class="cs-hero">' +
      '<div class="grid-bg" aria-hidden="true"></div>' +
      '<div class="wrap">' +
        '<p class="cs-crumbs rise"><a class="cs-back" href="index.html#work">' + icon('arrow-right', 'flip') + 'All work</a>' +
          '<span class="mono">Case study · ' + count + '</span></p>' +
        '<h1 class="cs-title">' + esc(p.title) + '</h1>' +
        '<div class="cs-hero__grid">' +
          '<div class="reveal">' +
            (p.subtitle ? '<p class="cs-subtitle">' + esc(p.subtitle) + '</p>' : '') +
            '<p class="cs-summary">' + esc(p.summary) + '</p>' +
          '</div>' +
          '<dl class="cs-meta reveal" style="--i:1">' +
            meta.map(function (m) { return '<div><dt>' + m[0] + '</dt><dd>' + esc(m[1]) + '</dd></div>'; }).join('') +
            (p.link ? '<div><dt>Live</dt><dd><a href="' + esc(p.link) + '" target="_blank" rel="noopener">' +
              esc(p.linkLabel || p.link.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '')) + icon('arrow-up-right') + '</a></dd></div>' : '') +
          '</dl>' +
        '</div>' +
      '</div>' +
      '<div class="cs-cover-wrap reveal">' + coverHtml + '</div>' +
    '</header>';

  html += '<div class="wrap cs-body">' + sections.map(function (s, i) {
    return '<section class="cs-sec" id="' + s.id + '" aria-labelledby="' + s.id + '-h">' +
      '<header class="cs-sec__head reveal">' +
        '<span class="cs-sec__n">' + String(i + 1).padStart(2, '0') + '</span>' +
        '<h2 class="cs-sec__title" id="' + s.id + '-h">' + esc(s.title) + '</h2>' +
      '</header>' +
      s.body +
    '</section>';
  }).join('') + '</div>';

  /* Next project */
  if (idx > -1) {
    var next = projects[(idx + 1) % projects.length];
    html +=
      '<nav class="wrap cs-next" aria-label="Next project">' +
        '<a class="cs-next__card reveal" href="case-study.html?p=' + esc(next.slug) + '" data-cursor>' +
          '<div class="cs-next__text">' +
            '<span class="cs-next__label mono">Next project ' + icon('arrow-right') + '</span>' +
            '<span class="cs-next__title">' + esc(next.title) + '</span>' +
            '<span class="cs-next__summary">' + esc(next.summary) + '</span>' +
          '</div>' +
          P.renderCanvas(next, 'cs-next__canvas') +
        '</a>' +
      '</nav>';
  }

  /* Section dock: where am I, and jump anywhere */
  html +=
    '<nav class="cs-dock" id="cs-dock" aria-label="Sections on this page">' +
      '<button class="cs-dock__btn" type="button" aria-expanded="false" aria-controls="cs-dock-list">' +
        '<span class="cs-dock__n" id="cs-dock-n">01</span>' +
        '<span class="cs-dock__t" id="cs-dock-t">' + esc(sections[0] ? sections[0].title : '') + '</span>' +
        '<span class="cs-dock__bar"><i id="cs-dock-bar"></i></span>' +
        icon('chevron-down', 'cs-dock__chev') +
      '</button>' +
      '<ol class="cs-dock__list" id="cs-dock-list" hidden>' + sections.map(function (s, i) {
        return '<li><a href="#' + s.id + '"><span class="mono">' + String(i + 1).padStart(2, '0') + '</span>' + esc(s.title) + '</a></li>';
      }).join('') + '</ol>' +
    '</nav>';

  root.innerHTML = html;
  playTitle();
  root.querySelectorAll('.cs-sec > :not(.cs-sec__head)').forEach(function (el) { el.classList.add('reveal'); });
  P.observeReveal(root);

  /* Live components */
  root.querySelectorAll('[data-kit]').forEach(function (el) {
    var k = window.KITS[el.getAttribute('data-kit')];
    if (k && k.init) k.init(el);
  });

  /* Before / after slider */
  root.querySelectorAll('.compare').forEach(function (c) {
    var r = c.querySelector('.compare__range');
    r.addEventListener('input', function () { c.style.setProperty('--pos', r.value + '%'); });
  });

  /* Dock behavior */
  var dock = document.getElementById('cs-dock');
  var dockBtn = dock.querySelector('.cs-dock__btn');
  var dockList = document.getElementById('cs-dock-list');
  var dockN = document.getElementById('cs-dock-n');
  var dockT = document.getElementById('cs-dock-t');
  var dockBar = document.getElementById('cs-dock-bar');
  var secEls = sections.map(function (s) { return document.getElementById(s.id); });
  var body = root.querySelector('.cs-body');

  function setOpen(open) {
    dockBtn.setAttribute('aria-expanded', String(open));
    dockList.hidden = !open;
    dock.classList.toggle('is-open', open);
  }
  dockBtn.addEventListener('click', function () { setOpen(dockList.hidden); });
  dockList.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !dockList.hidden) { setOpen(false); dockBtn.focus(); } });
  document.addEventListener('click', function (e) { if (!dock.contains(e.target)) setOpen(false); });

  var bar = document.getElementById('progress');
  var coverImg = document.querySelector('#cs-cover .cover-img');
  var current = -1;

  P.onScroll = function (y) {
    var vh = window.innerHeight;
    var h = document.documentElement.scrollHeight - vh;
    if (bar) bar.style.transform = 'scaleX(' + (h > 0 ? y / h : 0) + ')';

    if (coverImg && !P.reduced) {
      var r = coverImg.parentNode.getBoundingClientRect();
      coverImg.style.setProperty('--s', (1.08 - P.clamp(1 - r.top / vh, 0, 1) * 0.08).toFixed(3));
    }

    /* Show the dock only while reading the sections */
    var br = body.getBoundingClientRect();
    dock.classList.toggle('is-on', br.top < vh * 0.6 && br.bottom > vh * 0.5);
    if (!dock.classList.contains('is-on')) setOpen(false);

    var at = 0;
    secEls.forEach(function (el, i) { if (el.getBoundingClientRect().top < vh * 0.4) at = i; });
    if (at !== current) {
      current = at;
      dockN.textContent = String(at + 1).padStart(2, '0');
      dockT.textContent = sections[at].title;
      dockList.querySelectorAll('a').forEach(function (a, i) { a.classList.toggle('is-active', i === at); });
    }
    var first = secEls[0].getBoundingClientRect().top;
    var last = secEls[secEls.length - 1].getBoundingClientRect().bottom;
    dockBar.style.transform = 'scaleX(' + P.clamp((vh * 0.4 - first) / (last - first), 0, 1) + ')';
  };
  P.onScroll(window.scrollY);
})();
