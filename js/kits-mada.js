/*
  Mada Design System (Tetco): live kits for the design-system case study.
  Everything here is rebuilt in code from Mada's own tokens (designsystem.tetco.sa):
  IBM Plex Sans Arabic, primary #1B8354, 4px radius, the same states and sizes.

    mada-story        the library's story, drawn in pixels, one scene per chapter
    mada-process      the six steps every component goes through, with pixel icons
    mada-foundations  color, type, the 4px rule, radius and shadows
    mada-components   the component library, two rows first, then all of it
*/
(function () {
  'use strict';

  window.KITS = window.KITS || {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- Icons (Material-style, 24px) ---------- */
  var MI = {
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 7.6v.4"/>',
    warn: '<path d="M12 3.5L21.5 20h-19z"/><path d="M12 10v4.5M12 17.2v.3"/>',
    ok: '<circle cx="12" cy="12" r="9"/><path d="M8 12.3l2.8 2.7L16 9.6"/>',
    err: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5v5.5M12 16.2v.3"/>',
    user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.5 20c.9-3.6 3.9-5.6 7.5-5.6s6.6 2 7.5 5.6"/>',
    lock: '<rect x="5" y="10.5" width="14" height="10" rx="2"/><path d="M8.5 10.5V7.8a3.5 3.5 0 0 1 7 0v2.7"/>',
    eye: '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    left: '<path d="M14.5 6l-6 6 6 6"/>',
    right: '<path d="M9.5 6l6 6-6 6"/>',
    star: '<path d="M12 3.8l2.5 5.2 5.7.7-4.2 3.9 1.1 5.6L12 16.4l-5.1 2.8 1.1-5.6-4.2-3.9 5.7-.7z"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    upload: '<path d="M12 15.5V4.5M7.5 9L12 4.5 16.5 9"/><path d="M4.5 15v3.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V15"/>',
    file: '<path d="M7 3h7l4.5 4.5V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v4.5h4.5"/>',
    send: '<path d="M4 12l16-8-6 16-2.5-6.5z"/>',
    home: '<path d="M4 10.5l8-6.5 8 6.5V20H4z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.8 3.8 5.8 3.8 9s-1.2 6.2-3.8 9c-2.6-2.8-3.8-5.8-3.8-9S9.4 5.8 12 3z"/>',
    filter: '<path d="M4 5h16l-6.2 7.5V19l-3.6 1.5v-8z"/>',
    more: '<circle cx="5.5" cy="12" r="1.2"/><circle cx="12" cy="12" r="1.2"/><circle cx="18.5" cy="12" r="1.2"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.5 2.5"/>',
    keyboard: '<rect x="2.5" y="6" width="19" height="12" rx="2"/><path d="M6 10h.01M9.5 10h.01M13 10h.01M16.5 10h.01M7 14.5h10"/>',
    contrast: '<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor" stroke="none"/>',
    speaker: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    swap: '<path d="M7 7h12l-3.5-3.5M17 17H5l3.5 3.5"/>',
    code: '<path d="M8.5 7L3.5 12l5 5M15.5 7l5 5-5 5"/>',
    figma: '<path d="M9 3h3v6H9a3 3 0 0 1 0-6zM12 3h3a3 3 0 0 1 0 6h-3zM9 9h3v6H9a3 3 0 0 1 0-6zM12 12a3 3 0 1 1 3 3 3 3 0 0 1-3-3zM9 15h3v3a3 3 0 1 1-3-3z"/>',
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 0 6.5 23H20v-5"/>',
    spin: '<path d="M12 3.5a8.5 8.5 0 1 0 8.5 8.5"/>'
  };
  function mi(name, cls) {
    return '<svg class="md-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (MI[name] || '') + '</svg>';
  }

  /* ---------- Mada building blocks ---------- */
  function btn(label, o) {
    o = o || {};
    return '<button type="button" class="md-btn" data-v="' + (o.v || 'filled') + '" data-c="' + (o.c || 'primary') + '" data-s="' + (o.s || 'md') + '"' +
      (o.round ? ' data-r="full"' : '') + (o.state ? ' data-state="' + o.state + '"' : '') + (o.state === 'disabled' ? ' disabled' : '') + (o.attrs || '') + '>' +
      (o.state === 'loading' ? mi('spin', 'md-spin') : (o.icon ? mi(o.icon) : '')) + '<span>' + label + '</span></button>';
  }
  function input(o) {
    var st = o.state || 'default';
    var trail = st === 'valid' ? mi('ok', 'md-ok') : st === 'invalid' ? mi('err', 'md-err') : st === 'loading' ? mi('spin', 'md-spin') : (o.trail ? mi(o.trail) : '');
    return '<label class="md-field" data-state="' + st + '">' +
      (o.label ? '<span class="md-label">' + (o.req ? '<i>*</i>' : '') + o.label + '</span>' : '') +
      '<span class="md-input">' + (o.lead ? mi(o.lead) : '') +
        '<span class="md-input__v' + (o.value ? '' : ' is-ph') + '">' + (o.value || o.ph || '') + (st === 'focus' ? '<i class="md-caret"></i>' : '') + '</span>' + trail +
      '</span>' +
      (o.hint ? '<span class="md-hint">' + o.hint + '</span>' : '') +
    '</label>';
  }
  function badge(label, c) { return '<span class="md-badge" data-c="' + (c || 'neutral') + '">' + label + '</span>'; }
  function sw(on, label) {
    return '<label class="md-switch"><button type="button" role="switch" aria-checked="' + !!on + '"><i></i></button><span>' + label + '</span></label>';
  }
  function check(on, label) {
    return '<label class="md-check"><button type="button" role="checkbox" aria-checked="' + !!on + '">' + mi('check') + '</button><span>' + label + '</span></label>';
  }
  function alert(c, title, body, icon) {
    return '<div class="md-alert" data-c="' + c + '" role="status">' + mi(icon || (c === 'success' ? 'ok' : c === 'error' ? 'err' : c === 'warning' ? 'warn' : 'info')) +
      '<div><b>' + title + '</b>' + (body ? '<p>' + body + '</p>' : '') + '</div>' +
      '<button type="button" class="md-alert__x" aria-label="Close">' + mi('x') + '</button></div>';
  }
  function stepper(labels, current) {
    return '<ol class="md-stepper">' + labels.map(function (l, i) {
      var st = i < current ? 'done' : i === current ? 'current' : 'next';
      return '<li data-st="' + st + '"><span>' + (st === 'done' ? mi('check') : (i + 1)) + '</span><b>' + l + '</b></li>';
    }).join('') + '</ol>';
  }

  function wireCommon(el) {
    el.addEventListener('click', function (e) {
      var s = e.target.closest('.md-switch button, .md-check button');
      if (s) { s.setAttribute('aria-checked', String(s.getAttribute('aria-checked') !== 'true')); return; }
      var tg = e.target.closest('.md-tg button');
      if (tg) { tg.parentNode.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === tg)); }); return; }
      var st = e.target.closest('.md-stars button');
      if (st) {
        var n = +st.dataset.n;
        st.parentNode.querySelectorAll('button').forEach(function (b) { b.classList.toggle('is-on', +b.dataset.n <= n); b.setAttribute('aria-checked', String(b === st)); });
        return;
      }
      var x = e.target.closest('.md-alert__x');
      if (x) {
        var a = x.closest('.md-alert');
        a.classList.add('is-gone');
        setTimeout(function () { a.classList.remove('is-gone'); }, 1800);
      }
    });
  }

  /* Autoplay that pauses on hover and off screen, shared by story and process */
  function autoplay(box, count, D, onShow) {
    var i = 0, timer = null, hover = false, visible = false;
    function show(k, user) {
      i = (k + count) % count;
      onShow(i);
      run();
    }
    function run() {
      clearTimeout(timer);
      box.classList.toggle('is-paused', hover);
      var bar = box.querySelector('.is-on .ap-bar');
      box.querySelectorAll('.ap-bar').forEach(function (b) { b.style.transition = 'none'; b.style.transform = 'scaleX(0)'; });
      if (reduced || hover || !visible) return;
      if (bar) { void bar.offsetWidth; bar.style.transition = 'transform ' + D + 'ms linear'; bar.style.transform = 'scaleX(1)'; }
      timer = setTimeout(function () { show(i + 1); }, D);
    }
    box.addEventListener('mouseenter', function () { hover = true; run(); });
    box.addEventListener('mouseleave', function () { hover = false; run(); });
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; run(); }, { threshold: .35 }).observe(box);
    else visible = true;
    show(0);
    return show;
  }

  /* ======================================================================
     Story: from one platform to the Platforms Code, drawn in pixels
     ====================================================================== */
  var SW = 48, SH = 18;
  var PAL = { k: '#111927', g: '#DBA102', d: '#945C01', m: '#F7D54D', l: '#FCF3BD', w: '#FFFFFF', y: '#F79009', s: '#D2D6DB' };
  function blank() { var a = []; for (var n = 0; n < SW * SH; n++) a.push(''); return a; }
  function rect(a, x, y, w, h, c) {
    for (var j = y; j < y + h; j++) for (var i = x; i < x + w; i++) if (i >= 0 && i < SW && j >= 0 && j < SH) a[j * SW + i] = c;
  }
  function frame(a, x, y, w, h, c, fill) { rect(a, x, y, w, h, c); if (fill) rect(a, x + 1, y + 1, w - 2, h - 2, fill); }
  function glyph(a, rows, x, y, c, k) {
    k = k || 1;
    rows.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] === '#') rect(a, x + i * k, y + j * k, k, k, c); });
  }
  function pxRows(name) { return window.PX && window.PX.rows ? window.PX.rows(name) : []; }
  function dots(a, x1, y1, x2, y2, c) {
    var i;
    if (y1 === y2) for (i = Math.min(x1, x2); i <= Math.max(x1, x2); i += 2) rect(a, i, y1, 1, 1, c);
    else for (i = Math.min(y1, y2); i <= Math.max(y1, y2); i += 2) rect(a, x1, i, 1, 1, c);
  }
  function mini(a, x, y) {
    frame(a, x, y, 8, 6, 'k', 'w');
    rect(a, x + 1, y + 1, 6, 1, 'g');
    rect(a, x + 2, y + 3, 4, 1, 's');
    rect(a, x + 2, y + 4, 2, 1, 'g');
  }
  function arrow(a, x, y) {
    rect(a, x, y, 6, 1, 'k');
    rect(a, x + 3, y - 2, 1, 1, 'k'); rect(a, x + 4, y - 1, 1, 1, 'k');
    rect(a, x + 4, y + 1, 1, 1, 'k'); rect(a, x + 3, y + 2, 1, 1, 'k');
  }
  var A5 = ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'];

  var SCENES = [
    function () { /* one platform */
      var a = blank();
      frame(a, 14, 1, 20, 14, 'k', 'w');
      rect(a, 15, 2, 18, 1, 'g');
      rect(a, 16, 4, 7, 1, 'k');
      frame(a, 16, 6, 16, 3, 's', 'w'); rect(a, 17, 7, 6, 1, 'm');
      frame(a, 16, 9, 16, 3, 's', 'w'); rect(a, 17, 10, 4, 1, 'm');
      rect(a, 16, 12, 6, 1, 'g');
      rect(a, 23, 15, 2, 1, 'k'); rect(a, 20, 16, 8, 1, 'k');
      rect(a, 6, 4, 3, 3, 'm'); rect(a, 9, 11, 2, 2, 'g'); rect(a, 4, 9, 1, 1, 'y');
      rect(a, 38, 3, 2, 2, 'y'); rect(a, 39, 10, 3, 3, 'l'); rect(a, 37, 14, 1, 1, 'g');
      return a;
    },
    function () { /* five platforms, one library */
      var a = blank();
      rect(a, 19, 9, 10, 6, 'g');
      for (var i = 0; i < 3; i++) for (var j = 0; j < 2; j++) rect(a, 20 + i * 3, 10 + j * 2, 2, 1, 'l');
      mini(a, 20, 1); mini(a, 3, 2); mini(a, 3, 10); mini(a, 37, 2); mini(a, 37, 10);
      dots(a, 24, 7, 24, 8, 'g');
      dots(a, 11, 4, 15, 4, 'g'); dots(a, 15, 4, 15, 10, 'g'); dots(a, 16, 10, 18, 10, 'g');
      dots(a, 11, 13, 18, 13, 'g');
      dots(a, 31, 4, 36, 4, 'g'); dots(a, 31, 4, 31, 10, 'g'); dots(a, 29, 10, 31, 10, 'g');
      dots(a, 29, 13, 36, 13, 'g');
      return a;
    },
    function () { /* the Platforms Code */
      var a = blank();
      glyph(a, pxRows('gov'), 4, 0, 'g', 2);
      arrow(a, 25, 8);
      frame(a, 33, 1, 13, 16, 'k', 'w');
      rect(a, 34, 2, 11, 1, 'g');
      rect(a, 35, 4, 7, 1, 'k');
      rect(a, 35, 6, 9, 1, 's'); rect(a, 35, 8, 6, 1, 's');
      rect(a, 35, 11, 2, 2, 'l'); rect(a, 37, 11, 2, 2, 'm'); rect(a, 39, 11, 2, 2, 'g'); rect(a, 41, 11, 2, 2, 'd');
      rect(a, 35, 14, 5, 1, 'g');
      rect(a, 23, 2, 1, 1, 'y'); rect(a, 29, 14, 2, 2, 'y');
      return a;
    },
    function () { /* rebuilt on the code's tokens */
      var a = blank();
      [[3, 7, 'm'], [6, 4, 'g'], [2, 9, 's'], [5, 6, 'd'], [3, 8, 'm']].forEach(function (r, n) { rect(a, r[0], 2 + n * 3, r[1], 2, r[2]); });
      rect(a, 9, 9, 1, 1, 'y');
      arrow(a, 18, 9);
      var ramp = ['l', 'm', 'g', 'd', 'k'];
      for (var r = 0; r < 5; r++) {
        rect(a, 28, 2 + r * 3, 1, 2, 'g');
        for (var s = 0; s < 5; s++) rect(a, 30 + s * 3, 2 + r * 3, 3, 2, ramp[s]);
      }
      return a;
    },
    function () { /* fully accessible */
      var a = blank();
      glyph(a, pxRows('a11y'), 3, 0, 'g', 2);
      glyph(a, A5, 25, 1, 'k', 2);
      glyph(a, A5, 37, 1, 'k', 2);
      rect(a, 25, 16, 22, 1, 'g');
      rect(a, 22, 3, 1, 1, 'y'); rect(a, 22, 12, 2, 2, 'm');
      return a;
    }
  ];

  var CHAPTERS = [
    ['One platform', 'The library started inside one Tetco platform: the buttons, forms and tables that one product needed.'],
    ['Five platforms', 'It worked, so it grew. Four more platforms moved onto it, and one library served all five.'],
    ['The Platforms Code', 'We had built it before the Digital Government Authority approved the Platforms Code, the shared design system for Saudi government platforms.'],
    ['Rebuilt on the code', 'So we reworked every component and the whole library, with the token names and the components the Platforms Code uses.'],
    ['Fully accessible', 'The rework closed every accessibility gap: contrast, focus, keyboard and screen readers, in Arabic and in English.']
  ];

  window.KITS['mada-story'] = {
    html: function () {
      var cells = '';
      for (var n = 0; n < SW * SH; n++) cells += '<i></i>';
      return '<div class="ms">' +
        '<div class="ms-stage"><div class="ms-px" aria-hidden="true">' + cells + '</div>' +
          '<span class="ms-paused mono">Paused</span></div>' +
        '<ol class="ms-list">' + CHAPTERS.map(function (c, i) {
          return '<li><button type="button" class="ms-ch" data-i="' + i + '">' +
            '<span class="ms-ch__n">' + String(i + 1).padStart(2, '0') + '</span>' +
            '<b>' + c[0] + '</b><span class="ms-ch__d">' + c[1] + '</span><i class="ap-bar"></i></button></li>';
        }).join('') + '</ol>' +
      '</div>';
    },
    init: function (root) {
      var box = root.querySelector('.ms');
      var cells = root.querySelectorAll('.ms-px i');
      var chs = root.querySelectorAll('.ms-ch');
      var scenes = SCENES.map(function (f) { return f(); });
      function paint(k) {
        var s = scenes[k];
        cells.forEach(function (c, n) {
          var col = s[n] ? PAL[s[n]] : '';
          if (c.dataset.c === col) return;
          c.dataset.c = col;
          c.style.transitionDelay = reduced ? '0ms' : Math.round(Math.random() * 420) + 'ms';
          c.style.backgroundColor = col;
        });
      }
      var show = autoplay(box, CHAPTERS.length, 4800, function (k) {
        chs.forEach(function (c, n) { c.classList.toggle('is-on', n === k); c.classList.toggle('is-done', n < k); c.setAttribute('aria-current', n === k ? 'step' : 'false'); });
        paint(k);
      });
      chs.forEach(function (c) { c.addEventListener('click', function () { show(+c.dataset.i); }); });
    }
  };

  /* ======================================================================
     Process: six steps, one component (the text input) going through them
     ====================================================================== */
  var STATES = [
    ['Disabled', 'disabled'], ['Default', 'default'], ['Hover', 'hover'], ['Focus', 'focus'],
    ['Loading', 'loading'], ['Valid', 'valid'], ['Invalid', 'invalid'], ['Completed', 'done']
  ];

  /* WCAG contrast, computed, not typed in */
  function lum(hex) {
    var c = hex.replace('#', '').match(/../g).map(function (h) {
      var v = parseInt(h, 16) / 255;
      return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
    });
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
  }
  function ratio(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function ratioRow(fg, bg, label) {
    var r = ratio(fg, bg);
    var lvl = r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA large' : 'Fail';
    return '<li class="mp-check"><span class="mp-sample" style="color:' + fg + ';background:' + bg + '">Aa</span>' +
      '<span><b>' + label + '</b><small class="mono">' + fg + ' on ' + bg + '</small></span>' +
      '<span class="mp-ratio mono">' + r.toFixed(2) + ':1</span><span class="mp-pass" data-ok="' + (r >= 4.5) + '">' + lvl + '</span></li>';
  }

  var PSTEPS = [
    { t: 'Collect the core components', d: 'We gathered what every platform already had, compared it, and kept one of each: the core set every product needs first.',
      html: function () {
        var olds = [
          ['#2E7D5B', '2px', '34px', 'Submit'], ['#1E6B4A', '20px', '44px', 'Send'], ['#0E8A5F', '0', '38px', 'Confirm'],
          ['#3C9D6E', '8px', '30px', 'Save'], ['#176243', '6px', '48px', 'Apply'], ['#24855A', '14px', '40px', 'Next']
        ];
        return '<div class="mp-gather">' +
          '<div class="mp-gather__old">' + olds.map(function (o, i) {
            return '<span class="mp-old" style="--i:' + i + ';background:' + o[0] + ';border-radius:' + o[1] + ';height:' + o[2] + '"><small class="mono">Platform ' + (i % 5 + 1) + '</small>' + o[3] + '</span>';
          }).join('') + '</div>' +
          '<span class="mp-arrow">' + mi('right') + '</span>' +
          '<div class="mp-gather__new md">' + btn('Submit', { s: 'md' }) + '<small class="mono">Mada · Button</small></div>' +
        '</div>';
      } },
    { t: 'Design every state', d: 'A component is not done until every state is drawn: default, hover, focus, loading, valid, invalid, disabled and completed.',
      html: function () {
        return '<div class="mp-states md" dir="ltr">' + STATES.map(function (s, i) {
          return '<div class="mp-state" style="--i:' + i + '">' + input({ label: 'National ID', req: true, value: s[1] === 'default' || s[1] === 'disabled' || s[1] === 'hover' ? '' : '1098 4532 11', ph: 'Enter your ID', lead: 'user', state: s[1], hint: s[1] === 'invalid' ? 'Enter 10 digits' : s[1] === 'valid' ? 'Looks good' : 'Hint text' }) + '<small class="mono">' + s[0] + '</small></div>';
        }).join('') + '</div>';
      } },
    { t: 'Test every state for access', d: 'Each state is checked for contrast, a visible focus ring, keyboard use and what a screen reader says, in Arabic and in English.',
      html: function () {
        return '<div class="mp-test">' +
          '<ul class="mp-checks">' +
            ratioRow('#FFFFFF', '#1B8354', 'Primary button text') +
            ratioRow('#384250', '#FFFFFF', 'Body text') +
            ratioRow('#D92D20', '#FFFFFF', 'Error message') +
            ratioRow('#9DA4AE', '#FFFFFF', 'Placeholder (too light for text)') +
          '</ul>' +
          '<div class="mp-test__side md">' +
            '<div class="mp-kbd"><span class="mp-key">Tab</span>' + btn('Submit', { s: 'sm', state: 'focused' }) + '</div>' +
            '<div class="mp-sr">' + mi('speaker') + '<span>“National ID number, required, edit text”</span></div>' +
            '<div class="mp-mirror"><span dir="ltr">' + input({ ph: 'Search', lead: 'search' }) + '</span><span dir="rtl">' + input({ ph: 'بحث', lead: 'search' }) + '</span></div>' +
          '</div>' +
        '</div>';
      } },
    { t: 'Try it in a real screen', d: 'Before approving it, we drop the component into a real screen from one of the platforms and see it next to everything else.',
      html: function () {
        return '<div class="mp-try md" dir="rtl" lang="ar">' +
          '<div class="mp-try__nav"><span class="mp-try__logo"></span><span>الرئيسية</span><span class="is-on">الطلبات</span><span>الملف الشخصي</span></div>' +
          '<div class="mp-try__page">' +
            '<p class="md-crumbs">الطلبات <span>/</span> <b>طلب نقل</b></p>' +
            '<h4>طلب نقل طالب</h4>' +
            stepper(['البيانات', 'المرفقات', 'المراجعة'], 0) +
            '<div class="mp-try__grid">' +
              '<div class="mp-try__hl">' + input({ label: 'رقم الهوية الوطنية', req: true, value: '1098 4532 11', lead: 'user', state: 'valid' }) + '</div>' +
              input({ label: 'المدرسة الحالية', req: true, value: 'مدرسة الرياض الأولى', trail: 'left' }) +
            '</div>' +
            '<div class="md-row">' + btn('التالي', {}) + btn('حفظ كمسودة', { v: 'outline', c: 'neutral' }) + '</div>' +
          '</div>' +
        '</div>';
      } },
    { t: 'Approve the design', d: 'Only a component that passed every check is approved. Its status in the library moves from “In review” to “Approved”.',
      html: function () {
        var items = ['Every state drawn', 'Contrast and focus pass AA', 'Works in Arabic and English', 'Tried in a real screen', 'Reviewed with front-end'];
        return '<div class="mp-approve">' +
          '<div class="mp-approve__card">' +
            '<div class="mp-approve__head"><span class="mp-approve__thumb md">' + input({ value: '1098 4532 11', lead: 'user', state: 'valid' }) + '</span>' +
              '<span><b>Input Text</b><small class="mono">Controls / Input</small></span>' +
              '<span class="mp-status"><i data-s="review">In review</i><i data-s="ok">Approved</i></span></div>' +
            '<ul>' + items.map(function (x, i) { return '<li style="--i:' + i + '">' + mi('check') + x + '</li>'; }).join('') + '</ul>' +
          '</div>' +
        '</div>';
      } },
    { t: 'Document it and hand it off', d: 'Every component gets a spec page in Figma and a page in Storybook with live props, so developers build exactly what was designed.',
      html: function () {
        return '<div class="mp-doc">' +
          '<div class="mp-spec">' +
            '<p class="mp-spec__brand mono">TETCO.SA</p><h5>Input Text</h5>' +
            '<table><tbody>' +
              '<tr><th>Type</th><td><i>Filled</i><i>Outline</i></td></tr>' +
              '<tr><th>Status</th><td><i>Disabled</i><i>Default</i><i>Hover</i><i>Focus</i><i>Loading</i><i>Valid</i><i>Invalid</i><i>Completed</i></td></tr>' +
              '<tr><th>Rounded</th><td><i>Yes</i><i>No</i></td></tr>' +
              '<tr><th>Leading icon</th><td><i>Yes</i><i>No</i></td></tr>' +
              '<tr><th>Hint / validation</th><td><i>Yes</i><i>No</i></td></tr>' +
            '</tbody></table>' +
          '</div>' +
          '<div class="mp-code">' +
            '<p class="mp-code__tabs mono"><span class="is-on">' + mi('code') + 'React</span><span>' + mi('book') + 'Storybook</span></p>' +
            '<pre class="mono"><span class="c-t">&lt;Input</span>\n  <span class="c-a">label</span>=<span class="c-s">"رقم الهوية الوطنية"</span>\n  <span class="c-a">required</span>\n  <span class="c-a">status</span>=<span class="c-s">"valid"</span>\n  <span class="c-a">leadingIcon</span>=<span class="c-s">{&lt;User /&gt;}</span>\n<span class="c-t">/&gt;</span></pre>' +
            '<p class="mp-handoff">' + mi('send') + 'Handed to the front-end team</p>' +
          '</div>' +
        '</div>';
      } }
  ];

  var PICONS = ['layers', 'grid', 'a11y', 'screen', 'stamp', 'doc'];
  var PSHORT = ['Gather', 'Every state', 'Accessibility', 'Real screen', 'Approve', 'Document'];

  window.KITS['mada-process'] = {
    html: function () {
      var mx = window.PX ? window.PX.matrix : function () { return ''; };
      return '<div class="mp">' +
        '<ol class="mp-rail">' + PSTEPS.map(function (s, i) {
          return '<li><button type="button" class="mp-tile" data-i="' + i + '" aria-label="Step ' + (i + 1) + ': ' + s.t + '">' +
            '<span class="mp-tile__ic">' + mx(PICONS[i]) + '</span>' +
            '<span class="mp-tile__n mono">' + String(i + 1).padStart(2, '0') + '</span>' +
            '<b>' + PSHORT[i] + '</b><i class="ap-bar"></i></button></li>';
        }).join('') + '</ol>' +
        '<div class="mp-body">' +
          '<div class="mp-copy" aria-live="polite">' + PSTEPS.map(function (s, i) {
            return '<div class="mp-copy__i" data-i="' + i + '"><span class="mp-copy__n mono">Step ' + (i + 1) + ' of ' + PSTEPS.length + '</span><h3>' + s.t + '</h3><p>' + s.d + '</p></div>';
          }).join('') + '</div>' +
          '<div class="mp-stage">' + PSTEPS.map(function (s, i) {
            return '<div class="mp-panel" data-i="' + i + '" aria-hidden="true">' + s.html() + '</div>';
          }).join('') + '<span class="ms-paused mono">Paused</span></div>' +
        '</div>' +
      '</div>';
    },
    init: function (root) {
      var box = root.querySelector('.mp');
      var tiles = root.querySelectorAll('.mp-tile');
      var panels = root.querySelectorAll('.mp-panel');
      var copies = root.querySelectorAll('.mp-copy__i');
      wireCommon(box);
      var show = autoplay(box, PSTEPS.length, 5600, function (k) {
        tiles.forEach(function (t, n) { t.classList.toggle('is-on', n === k); t.classList.toggle('is-done', n < k); t.setAttribute('aria-current', n === k ? 'step' : 'false'); });
        panels.forEach(function (p, n) { p.classList.toggle('is-on', n === k); p.setAttribute('aria-hidden', String(n !== k)); });
        copies.forEach(function (p, n) { p.classList.toggle('is-on', n === k); });
      });
      tiles.forEach(function (t) { t.addEventListener('click', function () { show(+t.dataset.i); }); });
    }
  };

  /* ======================================================================
     Foundations: the real token values from Mada's Storybook
     ====================================================================== */
  var COLORS = {
    Gray: { 50: '#FAFAFA', 100: '#F9F9F9', 200: 'rgba(126,126,126,.05)', 300: '#EBEBEB', 400: 'rgba(53,59,58,.2)', 500: 'rgba(53,59,58,.23)', 600: 'rgba(57,58,64,.3)', 700: 'rgba(53,59,58,.6)', 800: 'rgba(33,38,37,.74)', 900: '#0F0F0F' },
    GrayDark: { 50: '#CECECE', 100: '#B7BBBC', 200: '#8F9395', 300: '#7F8B91', 400: '#636F77', 500: '#555E65', 600: '#494F55', 700: '#414549', 800: '#313336', 900: '#242629' },
    Neutral: { 50: '#F9FAFB', 100: '#F3F4F6', 200: '#E5E7EB', 300: '#D2D6DB', 400: '#9DA4AE', 500: '#6C737F', 600: '#4D5761', 700: '#384250', 800: '#1F2A37', 900: '#111927', 950: '#0D121C' },
    Cyan: { 50: '#F3FCF6', 100: '#DFF6E7', 200: '#B8EACB', 300: '#88D8AD', 400: '#54C08A', 500: '#25935F', 600: '#1B8354', 700: '#166A45', 800: '#14573A', 900: '#104631', 950: '#092A1E' },
    Lavender: { 50: '#F9F5FA', 100: '#F2E9F5', 200: '#E1CCE8', 300: '#CCADD9', 400: '#A57BBA', 500: '#80519F', 600: '#6D428F', 700: '#532D75', 800: '#3D1D5E', 900: '#281047', 950: '#16072E' },
    MiddleBlue: { 50: '#F3FAFC', 100: '#E2F6FC', 200: '#D1EFF8', 300: '#BEE6F3', 400: '#BEE6F3', 500: '#5DB5CE', 600: '#038BA7', 700: '#007E99', 800: '#007B97', 900: '#173D47' },
    Blue: { 50: '#EFF8FF', 100: '#D1E9FF', 200: '#B2DDFF', 300: '#84CAFF', 400: '#53B1FD', 500: '#2E90FA', 600: '#1570EF', 700: '#175CD3', 800: '#1849A9', 900: '#194185', 950: '#102A56' },
    Azure: { 50: '#EAF3FB', 100: '#D9EBF7', 200: '#B2D6F0', 300: '#8CC1E9', 400: '#66AEE1', 500: '#2683C4', 600: '#2683C4', 700: '#20689D', 800: '#184F77', 900: '#113651' },
    Green: { 50: '#ECFDF3', 100: '#DCFAE6', 200: '#ABEFC6', 300: '#75E0A7', 400: '#47CD89', 500: '#17B26A', 600: '#079455', 700: '#067647', 800: '#085D3A', 900: '#074D31', 950: '#053321' },
    Red: { 50: '#FEF3F2', 100: '#FEE4E2', 200: '#FECDCA', 300: '#FDA29B', 400: '#F97066', 500: '#F04438', 600: '#D92D20', 700: '#B42318', 800: '#912018', 900: '#7A271A', 950: '#55160C' },
    Marigold: { 50: '#FFFAEB', 100: '#FEF0C7', 200: '#FEDF89', 300: '#FEC84B', 400: '#FDB022', 500: '#F79009', 600: '#DC6803', 700: '#B54708', 800: '#93370D', 900: '#7A2E0E', 950: '#4E1D09' },
    Gold: { 50: '#FFFEF2', 100: '#FFFCE6', 200: '#FCF3BD', 300: '#FAE996', 400: '#F7D54D', 500: '#F5BD02', 600: '#DBA102', 700: '#B87B02', 800: '#945C01', 900: '#6E3C00', 950: '#472400' }
  };
  var ROLES = { 'Cyan-600': 'Primary', 'Red-600': 'Error', 'Marigold-500': 'Warning', 'Blue-600': 'Info', 'Neutral-900': 'Text', 'Green-600': 'Success' };
  var TYPE = [
    ['Display-02', 30, 60], ['Display-01', 32, 48], ['Title-03', 28, 36], ['Title-02', 24, 30], ['Title-01', 22, 24],
    ['Subtitle-02', 20, 20], ['Subtitle-01', 18, 18], ['Body-02', 16, 16], ['Body-01', 14, 14], ['Caption-01', 12, 12], ['Caption-02', 10, 10]
  ];
  var SPACE = [4, 8, 12, 16, 24, 32, 40, 48, 64, 80, 96, 160];
  var RADIUS = [['Rounded', 4], ['Rounded-1', 8], ['Rounded-2', 12], ['Rounded-3', 16], ['Rounded-4', 24], ['Rounded-5', 32], ['Rounded-6', 40], ['Rounded-7', 48], ['Rounded-8', 64], ['Full', 999]];
  var SHADOW = [
    ['shadow-xs', '0 1px 2px 0 rgba(16,24,40,.05)'],
    ['shadow-sm', '0 1px 3px 0 rgba(16,24,40,.05), 0 1px 2px 0 rgba(16,24,40,.05)'],
    ['shadow-01', '0 10px 16px 0 rgba(38,36,36,.04), 0 1px 0 0 rgba(5,6,12,.02), 0 0 8px 0 rgba(5,6,12,.02)'],
    ['shadow-md', '0 4px 8px -2px rgba(16,24,40,.10), 0 2px 4px -2px rgba(16,24,40,.06)'],
    ['shadow-lg', '0 12px 16px -4px rgba(16,24,40,.08), 0 4px 6px -2px rgba(16,24,40,.03)'],
    ['shadow-xl', '0 20px 24px -4px rgba(16,24,40,.08), 0 8px 8px -4px rgba(16,24,40,.03)'],
    ['shadow-2xl', '0 24px 48px -12px rgba(16,24,40,.18)'],
    ['shadow-3xl', '0 32px 64px -12px rgba(16,24,40,.14)']
  ];
  var FAMILIES = ['Cyan', 'Neutral', 'Lavender', 'Gold', 'Marigold', 'Red', 'Green', 'Blue'];
  var SEMANTIC = [['Primary', 'Cyan', 600], ['Success', 'Green', 600], ['Warning', 'Marigold', 500], ['Error', 'Red', 600], ['Info', 'Blue', 600], ['Text', 'Neutral', 900]];
  var SCALE = [['Display-01', 48], ['Title-02', 30], ['Subtitle-01', 18], ['Body-02', 16], ['Body-01', 14], ['Caption-01', 12]];
  var WEIGHTS = [['Regular', 400], ['Medium', 500], ['Semibold', 600], ['Bold', 700]];

  function seg(name, opts, cur) {
    return '<span class="mf-seg" role="group" data-seg="' + name + '">' + opts.map(function (o) {
      return '<button type="button" data-v="' + o[0] + '" aria-pressed="' + (o[0] === cur) + '">' + o[1] + '</button>';
    }).join('') + '</span>';
  }
  function lumHex(hex) { return lum(hex); }
  function ramp(fam) {
    return Object.keys(COLORS[fam]).map(function (k) {
      var hex = COLORS[fam][k], id = fam + '-' + k;
      return '<button type="button" class="mf-sw" style="--c:' + hex + '" data-id="' + id + '" data-hex="' + hex + '" data-dark="' + (lumHex(hex) < 0.36) + '" aria-label="' + id + ' ' + hex + '">' +
        '<span class="mono">' + k + '</span>' + (ROLES[id] ? '<i>' + ROLES[id] + '</i>' : '') + '</button>';
    }).join('');
  }
  function typeBlock(lang) {
    var ar = lang === 'ar';
    return '<p class="mf-spec">' + (ar ? 'أبجد' : 'Aa') + '</p>' +
      '<ul class="mf-weights">' + WEIGHTS.map(function (w) { return '<li><span style="font-weight:' + w[1] + '">' + (ar ? 'مدى' : 'Mada') + '</span><small class="mono">' + w[0] + ' ' + w[1] + '</small></li>'; }).join('') + '</ul>' +
      '<ul class="mf-scale">' + SCALE.map(function (t) {
        return '<li><small class="mono">' + t[0] + ' · ' + t[1] + '</small><span style="font-size:' + t[1] + 'px">' + (ar ? 'تصميم واحد' : 'One design') + '</span></li>';
      }).join('') + '</ul>';
  }

  window.KITS['mada-foundations'] = {
    html: function () {
      var pixels = [4, 8, 12, 16, 24, 32, 40, 48, 64];
      return '<div class="mf">' +
        '<section class="mf-tile mf-color">' +
          '<header class="mf-tile__h"><b>Color</b>' + seg('fam', FAMILIES.map(function (f) { return [f, f === 'Cyan' ? 'Primary' : f]; }), 'Cyan') + '</header>' +
          '<div class="mf-ramp">' + ramp('Cyan') + '</div>' +
          '<p class="mf-read"><span class="mf-read__sw" style="--c:#1B8354"></span><b class="mf-read__id">Cyan-600</b><span class="mono mf-read__hex">#1B8354</span><span class="mf-read__copy mono">Click a color to copy it</span></p>' +
          '<ul class="mf-sem">' + SEMANTIC.map(function (s) {
            var hex = COLORS[s[1]][s[2]];
            return '<li><i style="--c:' + hex + '"></i><span><b>' + s[0] + '</b><small class="mono">' + s[1] + '-' + s[2] + '</small></span></li>';
          }).join('') + '</ul>' +
        '</section>' +
        '<section class="mf-tile mf-type">' +
          '<header class="mf-tile__h"><b>Type</b>' + seg('lang', [['ar', 'عربي'], ['en', 'English']], 'ar') + '</header>' +
          '<p class="mf-type__font">IBM Plex Sans Arabic</p>' +
          '<div class="mf-type__body" dir="rtl" lang="ar">' + typeBlock('ar') + '</div>' +
        '</section>' +
        '<section class="mf-tile mf-pixel">' +
          '<header class="mf-tile__h"><b>The 4px rule</b><small>Spacing</small></header>' +
          '<p class="mf-note">Every space and every radius is a whole number of 4px pixels. One square here is 4px.</p>' +
          '<ul>' + pixels.map(function (v, i) {
            var sq = '';
            for (var n = 0; n < v / 4; n++) sq += '<i style="--n:' + n + '"></i>';
            return '<li style="--r:' + i + '"><span class="mono">' + v + '</span><span class="mf-pixel__sq">' + sq + '</span></li>';
          }).join('') + '</ul>' +
          '<p class="mf-note mono">Then 80, 96 and 160</p>' +
        '</section>' +
        '<section class="mf-tile mf-radius">' +
          '<header class="mf-tile__h"><b>Radius</b><small>4 to full</small></header>' +
          '<ul>' + [4, 8, 12, 16, 24, 999].map(function (r) { return '<li><i style="border-radius:' + (r >= 999 ? '50%' : r + 'px') + '"></i><span class="mono">' + (r >= 999 ? 'Full' : r) + '</span></li>'; }).join('') + '</ul>' +
        '</section>' +
        '<section class="mf-tile mf-shadow">' +
          '<header class="mf-tile__h"><b>Elevation</b><small>8 shadows</small></header>' +
          '<ul>' + SHADOW.map(function (s) { return '<li><i style="box-shadow:' + s[1] + '"></i><span class="mono">' + s[0].replace('shadow-', '') + '</span></li>'; }).join('') + '</ul>' +
        '</section>' +
      '</div>';
    },
    init: function (root) {
      var mf = root.querySelector('.mf');
      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (en) { if (en[0].isIntersecting) { mf.classList.add('is-in'); io.disconnect(); } }, { threshold: .25 });
        io.observe(mf);
      } else mf.classList.add('is-in');
      var read = root.querySelector('.mf-read');
      var rampEl = root.querySelector('.mf-ramp');
      function setRead(b, copied) {
        read.querySelector('.mf-read__sw').style.setProperty('--c', b.dataset.hex);
        read.querySelector('.mf-read__id').textContent = b.dataset.id + (ROLES[b.dataset.id] ? ' · ' + ROLES[b.dataset.id] : '');
        read.querySelector('.mf-read__hex').textContent = b.dataset.hex;
        read.querySelector('.mf-read__copy').textContent = copied ? 'Copied' : 'Click a color to copy it';
      }
      rampEl.addEventListener('mouseover', function (e) { var b = e.target.closest('.mf-sw'); if (b) setRead(b); });
      rampEl.addEventListener('focusin', function (e) { var b = e.target.closest('.mf-sw'); if (b) setRead(b); });
      rampEl.addEventListener('click', function (e) {
        var b = e.target.closest('.mf-sw');
        if (!b) return;
        if (navigator.clipboard) navigator.clipboard.writeText(b.dataset.hex).catch(function () {});
        setRead(b, true);
      });
      root.addEventListener('click', function (e) {
        var b = e.target.closest('.mf-seg button');
        if (!b) return;
        var g = b.parentNode;
        g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        if (g.dataset.seg === 'fam') {
          rampEl.innerHTML = ramp(b.dataset.v);
          var mid = rampEl.querySelector('[data-id$="-600"]') || rampEl.children[5];
          setRead(mid);
          return;
        }
        var body = root.querySelector('.mf-type__body');
        body.setAttribute('dir', b.dataset.v === 'ar' ? 'rtl' : 'ltr');
        body.setAttribute('lang', b.dataset.v);
        body.innerHTML = typeBlock(b.dataset.v);
      });
    }
  };

  /* ======================================================================
     Components: the library, like a product page. Two rows, then all of it
     ====================================================================== */
  var CATALOG = [
    ['Controls', [['SearchInput', 3], ['Autocomplete', 3], ['Button', 3], ['Checkbox', 2], ['Combobox', 2], ['Command', 2], ['DatePicker', 3], ['FileUpload', 2], ['Filter', 2], ['FloatingButton', 2], ['Icon Button', 1], ['Input', 1], ['InputNumber', 1], ['Link', 1], ['MultiSelect', 1], ['OTP-Input', 2], ['Radio Group', 1], ['Select', 2], ['SplitButton', 2], ['Switch', 1], ['Textarea', 2], ['TimePicker', 8], ['Toggle Group', 3]]],
    ['Data Display', [['Label', 1], ['Avatar', 1], ['Badge', 1], ['Carousel', 2], ['Chart', 3], ['DataTable', 2], ['Description', 1], ['Emoji', 1], ['FeaturedIcon', 1], ['Heading', 1], ['HoverCard', 1], ['List', 3], ['Separator', 1], ['Table', 6], ['Text', 1], ['Tooltip', 1], ['VirtualScroller', 2]]],
    ['Feedback', [['ActionLoader', 1], ['Popover', 1], ['Rating', 1], ['Alert', 3], ['Alert Dialog', 1], ['Dialog', 2], ['EmptySection', 2], ['PageLoader', 1], ['Progress', 1], ['Skeleton', 2], ['Toast', 3]]],
    ['Layout', [['Grid', 3], ['SimpleGrid', 2], ['Stack', 1], ['Widget', 1]]],
    ['Navigation', [['Breadcrumbs', 4], ['Dropdown Menu', 3], ['Pagination', 2], ['RadialStepper', 2], ['Sheet', 1], ['Sidebar', 1], ['Stepper', 1], ['Tabs', 2]]],
    ['Surface', [['Accordion', 2], ['Card', 1], ['CardV2', 2], ['Collapsible', 1], ['ScrollArea', 2]]],
    ['Templates', [['Digital Signature', 1], ['Footer', 1], ['Navigation Header', 4], ['Second Nav Header', 2]]]
  ];

  /* small live thumbnails; anything without one gets a quiet skeleton */
  var L = function (w) { return '<i class="ct-l" style="width:' + w + '%"></i>'; };
  var THUMBS = {
    'Button': function () { return btn('Submit', { s: 'sm' }) + btn('Cancel', { s: 'sm', v: 'outline', c: 'neutral' }); },
    'Icon Button': function () { return btn('', { s: 'sm', icon: 'plus' }) + btn('', { s: 'sm', v: 'outline', c: 'neutral', icon: 'filter' }) + btn('', { s: 'sm', v: 'ghost', c: 'neutral', icon: 'more' }); },
    'FloatingButton': function () { return '<span class="ct-fab">' + mi('plus') + '</span>'; },
    'SplitButton': function () { return '<span class="ct-split">' + btn('Save', { s: 'sm' }) + btn('', { s: 'sm', icon: 'right', attrs: ' style="rotate:90deg"' }) + '</span>'; },
    'Link': function () { return '<span class="md-link">Read the guide ' + mi('right') + '</span>'; },
    'Input': function () { return input({ label: 'Request title', value: 'Student transfer', state: 'focus' }); },
    'InputNumber': function () { return '<span class="ct-num"><b>−</b><span>3</span><b>+</b></span>'; },
    'SearchInput': function () { return input({ ph: 'Search for a service', lead: 'search' }); },
    'Autocomplete': function () { return input({ value: 'Riy', lead: 'search', state: 'focus' }) + '<span class="ct-menu"><span class="is-on">Riyadh</span><span>Riyadh Region</span></span>'; },
    'Combobox': function () { return input({ value: 'Choose a school', trail: 'right' }) + '<span class="ct-menu"><span class="is-on">' + mi('check') + 'First school</span><span>Second school</span></span>'; },
    'Select': function () { return input({ label: 'City', value: 'Riyadh', trail: 'right' }); },
    'MultiSelect': function () { return '<span class="md-input ct-chips">' + badge('Math', 'primary') + badge('Science', 'primary') + badge('+2', 'neutral') + '</span>'; },
    'Filter': function () { return '<span class="md-row">' + btn('Filter', { s: 'xs', v: 'outline', c: 'neutral', icon: 'filter' }) + badge('Open', 'primary') + badge('2026', 'neutral') + '</span>'; },
    'Command': function () { return input({ ph: 'Type a command', lead: 'search' }) + '<span class="ct-menu"><span class="is-on">' + mi('file') + 'New request</span><span>' + mi('user') + 'Profile</span></span>'; },
    'DatePicker': function () { var s = ''; for (var d = 1; d <= 14; d++) s += '<span' + (d === 9 ? ' class="is-edge"' : '') + '>' + d + '</span>'; return '<span class="md-cal ct-cal">' + s + '</span>'; },
    'TimePicker': function () { return '<span class="ct-time"><b>09</b>:<b class="is-on">30</b><span class="md-tg"><button aria-pressed="true">AM</button><button aria-pressed="false">PM</button></span></span>'; },
    'FileUpload': function () { return '<span class="ct-drop">' + mi('upload') + '<small>Drop a file or <u>browse</u></small></span>'; },
    'OTP-Input': function () { return '<span class="md-otp"><span>4</span><span>8</span><span class="is-focus"><i class="md-caret"></i></span><span></span></span>'; },
    'Checkbox': function () { return check(true, 'I agree') + check(false, 'Send me updates'); },
    'Radio Group': function () { return '<span class="ct-radio"><i class="is-on"></i>Email</span><span class="ct-radio"><i></i>Text message</span>'; },
    'Switch': function () { return sw(true, 'Notifications') + sw(false, 'Dark mode'); },
    'Textarea': function () { return '<span class="md-input ct-area">We moved last month and need a school closer to home.</span>'; },
    'Toggle Group': function () { return '<span class="md-tg"><button aria-pressed="true">Day</button><button aria-pressed="false">Week</button><button aria-pressed="false">Month</button></span>'; },
    'Avatar': function () { return '<span class="ct-avs"><span class="md-avatar">S</span><span class="md-avatar" data-c="l">N</span><span class="md-avatar" data-c="b">M</span><span class="md-avatar" data-c="n">+4</span></span>'; },
    'Badge': function () { return '<span class="md-row">' + badge('Completed', 'success') + badge('In review', 'warning') + badge('Rejected', 'error') + '</span>'; },
    'Label': function () { return '<span class="md-label"><i>*</i>National ID</span>'; },
    'Chart': function () { return '<span class="ct-bars">' + [40, 70, 55, 90, 62, 78].map(function (h) { return '<i style="height:' + h + '%"></i>'; }).join('') + '</span>'; },
    'DataTable': function () { return '<span class="ct-table"><span><b>Request</b><b>Status</b></span><span>Transfer #4821' + badge('Open', 'success') + '</span><span>Certificate #4814' + badge('Closed', 'neutral') + '</span></span>'; },
    'Table': function () { return THUMBS.DataTable(); },
    'List': function () { return '<span class="ct-list"><span>' + mi('file') + 'Transcript.pdf</span><span>' + mi('file') + 'Certificate.pdf</span><span>' + mi('file') + 'Photo.jpg</span></span>'; },
    'Description': function () { return '<span class="ct-desc"><small>Status</small><b>Approved</b><small>Date</small><b>14 Dec 2026</b></span>'; },
    'FeaturedIcon': function () { return '<span class="ct-feat">' + mi('bell') + '</span><span class="ct-feat" data-c="o">' + mi('star') + '</span>'; },
    'Tooltip': function () { return '<span class="ct-tip"><span>Copy link</span></span>' + btn('', { s: 'sm', v: 'outline', c: 'neutral', icon: 'file' }); },
    'HoverCard': function () { return '<span class="ct-hover"><span class="md-avatar">' + mi('user') + '</span><span><b>Student account</b><small>Verified · Grade 10</small></span></span>'; },
    'Carousel': function () { return '<span class="ct-car"><i></i><i class="is-on"></i><i></i></span><span class="ct-dots"><i class="is-on"></i><i></i><i></i></span>'; },
    'Heading': function () { return '<span class="ct-hd"><b>Transfer requests</b><small>Track every request in one place</small></span>'; },
    'Text': function () { return '<p class="ct-par">Every platform starts from the same parts: forms, tables and navigation, in Arabic and English.</p>'; },
    'Separator': function () { return '<span class="ct-sep"><i></i><small>or</small><i></i></span>'; },
    'Rating': function () { return '<span class="md-stars">' + [1, 2, 3, 4, 5].map(function (n) { return '<button class="' + (n < 5 ? 'is-on' : '') + '">' + mi('star') + '</button>'; }).join('') + '</span>'; },
    'Alert': function () { return alert('success', 'Request sent', ''); },
    'Alert Dialog': function () { return '<span class="ct-dialog"><b>Delete this request?</b><small>This can’t be undone.</small><span class="md-row">' + btn('Cancel', { s: 'xs', v: 'outline', c: 'neutral' }) + btn('Delete', { s: 'xs', c: 'error' }) + '</span></span>'; },
    'Dialog': function () { return '<span class="ct-dialog"><b>Edit details</b><small>Update your contact number.</small><span class="md-row">' + btn('Save', { s: 'xs' }) + '</span></span>'; },
    'Toast': function () { return '<span class="md-toast">' + mi('ok') + '<span>Changes saved</span><button>Undo</button></span>'; },
    'Progress': function () { return '<span class="md-progress"><span style="width:64%"></span></span><small class="mono ct-pct">64%</small>'; },
    'Skeleton': function () { return '<span class="ct-skel"><i class="ct-sk-av"></i><span>' + L(80) + L(55) + '</span></span>'; },
    'EmptySection': function () { return '<span class="ct-empty">' + mi('file') + '<small>No requests yet</small></span>'; },
    'ActionLoader': function () { return btn('Sending', { s: 'sm', state: 'loading' }); },
    'PageLoader': function () { return '<span class="ct-loader">' + mi('spin', 'md-spin') + '</span>'; },
    'Popover': function () { return '<span class="ct-pop"><b>Need help?</b><small>The support team replies within one working day.</small>' + btn('Contact us', { s: 'xs' }) + '</span>'; },
    'Breadcrumbs': function () { return '<span class="md-crumbs">Home <span>/</span> Requests <span>/</span> <b>Transfer</b></span>'; },
    'Pagination': function () { return '<nav class="md-pager">' + mi('left') + '<span class="is-on">1</span><span>2</span><span>3</span><span>…</span><span>9</span>' + mi('right') + '</nav>'; },
    'Stepper': function () { return stepper(['', '', ''], 1); },
    'RadialStepper': function () { return '<span class="ct-radial" style="--p:.66"><b>2/3</b></span>'; },
    'Tabs': function () { return '<span class="ct-tabs"><span class="is-on">Overview</span><span>Files</span><span>History</span></span>'; },
    'Dropdown Menu': function () { return '<span class="ct-menu ct-menu--solo"><span>' + mi('user') + 'Profile</span><span class="is-on">' + mi('bell') + 'Notifications</span><span>' + mi('lock') + 'Sign out</span></span>'; },
    'Sidebar': function () { return '<span class="ct-side"><span class="is-on">' + mi('home') + 'Home</span><span>' + mi('file') + 'Requests</span><span>' + mi('user') + 'Profile</span></span>'; },
    'Sheet': function () { return '<span class="ct-sheet"><i></i></span>'; },
    'Accordion': function () { return '<span class="ct-acc"><span class="is-on"><b>How do I apply?</b><small>Fill in the form, then attach your files.</small></span><span><b>Which files do I need?</b></span></span>'; },
    'Collapsible': function () { return THUMBS.Accordion(); },
    'Card': function () { return '<span class="ct-card"><i class="ct-card__img"></i><b>School transport</b><small>Apply for a bus seat</small></span>'; },
    'CardV2': function () { return '<span class="ct-card ct-card--sel"><span class="ct-feat">' + mi('file') + '</span><b>Certificates</b><small>Issue and verify</small></span>'; },
    'Navigation Header': function () { return '<span class="ct-nav"><i class="ct-logo"></i><span>Home</span><span>Services</span><span class="ct-nav__btn">' + btn('Sign in', { s: 'xs' }) + '</span></span>'; },
    'Second Nav Header': function () { return '<span class="ct-nav ct-nav--2"><span class="is-on">Overview</span><span>Requests</span><span>Reports</span></span>'; },
    'Footer': function () { return '<span class="ct-foot"><span><b>Platform</b><small>About</small><small>Help</small></span><span><b>Legal</b><small>Privacy</small><small>Terms</small></span></span>'; },
    'Digital Signature': function () { return '<span class="ct-sign"><svg viewBox="0 0 120 40" aria-hidden="true"><path d="M5 30c10-18 18-22 22-12s-6 16 2 10 12-20 18-14-2 16 8 10 14-14 22-8 10 6 18 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg></span>'; },
    'Grid': function () { return '<span class="ct-gridl">' + '<i></i>'.repeat(6) + '</span>'; },
    'SimpleGrid': function () { return '<span class="ct-gridl ct-gridl--3">' + '<i></i>'.repeat(6) + '</span>'; },
    'Stack': function () { return '<span class="ct-stack"><i></i><i></i><i></i></span>'; },
    'Widget': function () { return '<span class="ct-widget"><small>Requests</small><b>1,284</b>' + badge('+12%', 'success') + '</span>'; },
    'Emoji': function () { return '<span class="ct-emoji">😞 😐 🙂 😄</span>'; },
    'VirtualScroller': function () { return THUMBS.List(); },
    'ScrollArea': function () { return '<span class="ct-scroll">' + L(80) + L(70) + L(85) + L(60) + '<i class="ct-scroll__bar"></i></span>'; }
  };
  function thumb(name) { return (THUMBS[name] ? THUMBS[name]() : '<span class="ct-text">' + L(70) + L(50) + '</span>'); }
  var TOTAL = CATALOG.reduce(function (n, c) { return n + c[1].length; }, 0);
  var FIRST = ['Button', 'Input', 'Combobox', 'Switch', 'Toast', 'DatePicker', 'Tabs', 'Stepper'];

  window.KITS['mada-components'] = {
    html: function () {
      var all = [];
      CATALOG.forEach(function (c) { c[1].forEach(function (it) { all.push(it[0]); }); });
      var order = FIRST.concat(all.filter(function (n) { return FIRST.indexOf(n) < 0; }));
      return '<div class="ct">' +
        '<ul class="ct-grid">' + order.map(function (n) {
          return '<li class="ct-item"><div class="ct-thumb md" dir="ltr"><div class="ct-in">' + thumb(n) + '</div></div><p>' + n + '</p></li>';
        }).join('') + '</ul>' +
        '<p class="ct-more"><button type="button" class="btn">View all ' + TOTAL + ' components' + '</button></p>' +
      '</div>';
    },
    init: function (root) {
      var ct = root.querySelector('.ct');
      var more = root.querySelector('.ct-more button');
      more.addEventListener('click', function () {
        var open = ct.classList.toggle('is-all');
        more.textContent = open ? 'Show less' : 'View all ' + TOTAL + ' components';
        if (!open) ct.scrollIntoView({ block: 'start', behavior: reduced ? 'auto' : 'smooth' });
      });
      wireCommon(ct);
    }
  };
})();
