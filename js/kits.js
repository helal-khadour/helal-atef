/*
  Live component kits for case studies.
  Use one in projects.js with { type: 'kit', name: 'metrowatch' }.

  Each kit is { html() → string, init(el) } where el is the kit's wrapper.
  These rebuild a product's own UI in code, so they use the product's colors
  and icon style, not the portfolio's.
*/
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Metro Watch icons (24px, stroke) ---------- */
  var I = {
    lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 8 0V11"/><circle cx="12" cy="16" r="1.4" fill="currentColor" stroke="none"/>',
    unlock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/><path d="M8 11V7.5a4 4 0 0 1 7.7-1.5"/><circle cx="12" cy="16" r="1.4" fill="currentColor" stroke="none"/>',
    bluetooth: '<path d="M7 7.5l10 9-5 4.5v-18l5 4.5-10 9"/>',
    remote: '<path d="M2.5 9.5a14 14 0 0 1 19 0M5.5 13a9.5 9.5 0 0 1 13 0M9 16.5a5 5 0 0 1 6 0"/><circle cx="12" cy="20" r="1.3" fill="currentColor" stroke="none"/>',
    nfc: '<path d="M8.5 9a4.5 4.5 0 0 1 0 6M11.5 6.5a8 8 0 0 1 0 11M14.5 4a11.5 11.5 0 0 1 0 16"/><circle cx="5.5" cy="12" r="1.3" fill="currentColor" stroke="none"/>',
    users: '<circle cx="9" cy="8.5" r="3"/><path d="M3.5 19.5a5.5 5.5 0 0 1 11 0"/><circle cx="16.5" cy="9.5" r="2.3"/><path d="M15.5 14.3a4.6 4.6 0 0 1 5 5.2"/>',
    pin: '<path d="M12 21s-6.5-6.2-6.5-11a6.5 6.5 0 0 1 13 0c0 4.8-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.2"/>',
    shield: '<path d="M12 3l7 3v5.5c0 4.6-3 8-7 9.5-4-1.5-7-4.9-7-9.5V6z"/><path d="M12 8.5l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z" fill="currentColor" stroke="none"/>',
    calendar: '<rect x="4" y="5.5" width="16" height="14.5" rx="2"/><path d="M4 10h16M8.5 3.5v4M15.5 3.5v4"/>',
    one: '<rect x="5" y="4" width="14" height="16" rx="2"/><path d="M10.5 9.5l2-1.5v8"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 1.5h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    chevron: '<path d="M9.5 6l6 6-6 6"/>'
  };
  function ic(name, cls) {
    return '<svg class="mw-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[name] + '</svg>';
  }
  function battery(pct) {
    return '<span class="mw-batt" aria-label="Battery ' + pct + '%"><i style="width:' + pct + '%"></i></span><span class="mw-batt__n">' + pct + '%</span>';
  }
  function tile(n, label, note, body, cls) {
    return '<section class="kit__tile' + (cls ? ' ' + cls : '') + '">' +
      '<header class="kit__head"><span class="kit__n">' + n + '</span><span class="kit__label">' + label + '</span></header>' +
      '<div class="kit__stage">' + body + '</div>' +
      (note ? '<p class="kit__note">' + note + '</p>' : '') +
    '</section>';
  }

  /* ---------- Slide to unlock: shared by both kits ---------- */
  function slider(label) {
    return '<div class="mw-slide" data-state="locked">' +
      '<span class="mw-slide__fill"></span>' +
      '<span class="mw-slide__label">' + (label || 'Slide to unlock') + '</span>' +
      '<button class="mw-slide__knob" type="button" aria-label="Slide or press to unlock">' + ic('lock', 'is-lock') + ic('unlock', 'is-unlock') + '</button>' +
    '</div>';
  }

  function initSlider(el, onUnlock, onLock) {
    var knob = el.querySelector('.mw-slide__knob');
    var label = el.querySelector('.mw-slide__label');
    var base = label.textContent;
    var startX = 0, x = 0, max = 0, dragging = false, timer = null;

    function set(v, animate) {
      x = v;
      el.classList.toggle('is-anim', !!animate);
      el.style.setProperty('--x', v + 'px');
      el.style.setProperty('--p', max ? (v / max).toFixed(3) : 0);
    }
    function measure() { max = el.clientWidth - knob.offsetWidth - 8; }
    function unlock() {
      measure();
      set(max, true);
      el.dataset.state = 'unlocked';
      label.textContent = 'Unlocked';
      knob.setAttribute('aria-label', 'Unlocked');
      if (onUnlock) onUnlock();
      clearTimeout(timer);
      timer = setTimeout(lock, 2600);
    }
    function lock() {
      set(0, true);
      el.dataset.state = 'locked';
      label.textContent = base;
      knob.setAttribute('aria-label', 'Slide or press to unlock');
      if (onLock) onLock();
    }
    function disabled() { return el.classList.contains('is-off') || el.dataset.state === 'unlocked'; }

    knob.addEventListener('pointerdown', function (e) {
      if (disabled()) return;
      measure();
      dragging = true;
      startX = e.clientX - x;
      knob.setPointerCapture(e.pointerId);
      el.classList.remove('is-anim');
    });
    knob.addEventListener('pointermove', function (e) {
      if (!dragging) return;
      set(Math.max(0, Math.min(max, e.clientX - startX)));
    });
    function end() {
      if (!dragging) return;
      dragging = false;
      if (x > max * 0.82) unlock(); else set(0, true);
    }
    knob.addEventListener('pointerup', end);
    knob.addEventListener('pointercancel', end);
    knob.addEventListener('click', function () {
      /* Keyboard and tap: a press without a drag unlocks */
      if (disabled() || x > 4) return;
      unlock();
    });
    return { lock: lock, setLabel: function (t) { base = t; if (el.dataset.state === 'locked') label.textContent = t; } };
  }

  window.KITS = window.KITS || {};

  /* ======================================================================
     Metro Watch: one unlock screen that adapts to the lock type
     ====================================================================== */
  var METHODS = {
    bluetooth: { label: 'Bluetooth', hint: 'Stand near the lock. The app connects over Bluetooth.' },
    remote: { label: 'Remotely', hint: 'Unlock over the network, from anywhere.' },
    nfc: { label: 'NFC', hint: 'Hold the phone against the lock.' }
  };
  var LOCKS = [
    { id: 'ble', type: 'Padlock · BLE', name: 'Disrupt-X Padlock 1', methods: ['bluetooth'], batt: 99 },
    { id: '4g', type: 'Padlock · 4G', name: 'Disrupt-X Padlock 2', methods: ['remote', 'bluetooth'], batt: 72 },
    { id: 'nfc', type: 'Padlock · NFC', name: 'Disrupt-X Padlock 3', methods: ['nfc'], batt: 64 },
    { id: 'parking', type: 'Parking · 4G', name: 'Disrupt-X Parking 1', methods: ['remote'], batt: 88, parking: true }
  ];

  window.KITS['metrowatch-unlock'] = {
    html: function () {
      return '<div class="mw mw-play">' +
        '<div class="mw-play__side">' +
          '<p class="kit__eyebrow">Try it · pick a lock</p>' +
          '<div class="mw-types" role="radiogroup" aria-label="Lock type">' + LOCKS.map(function (l, i) {
            return '<button type="button" role="radio" class="mw-type" data-id="' + l.id + '" aria-checked="' + (i === 0) + '">' +
              '<span class="mw-type__dot"></span>' + l.type + '</button>';
          }).join('') + '</div>' +
          '<p class="mw-play__note">Same screen, same place for every control. Only the ways to unlock change, based on what the lock supports.</p>' +
        '</div>' +
        '<div class="mw-screen" aria-live="polite">' +
          '<div class="mw-card mw-lockhead">' +
            '<span class="mw-lockhead__img">' + ic('lock') + '</span>' +
            '<span class="mw-lockhead__text"><b class="mw-lock-name"></b><small class="mw-lock-type"></small></span>' +
            '<span class="mw-lockhead__batt"></span>' +
          '</div>' +
          '<div class="mw-card mw-ways"><p class="mw-ways__t">Ways to unlock</p><div class="mw-ways__row">' +
            Object.keys(METHODS).map(function (k) {
              return '<button type="button" class="mw-way" data-m="' + k + '">' + ic(k) + '<span>' + METHODS[k].label + '</span></button>';
            }).join('') +
          '</div><p class="mw-hint"></p></div>' +
          '<div class="mw-grid2">' +
            '<div class="mw-card mw-stat"><b class="mw-status">Locked</b><small>Status</small>' + ic('lock', 'mw-status-i') + '</div>' +
            '<div class="mw-card mw-stat"><b>4</b><small>Users</small>' + ic('users') + '</div>' +
          '</div>' +
          slider() +
        '</div>' +
      '</div>';
    },
    init: function (root) {
      var types = root.querySelectorAll('.mw-type');
      var ways = root.querySelectorAll('.mw-way');
      var hint = root.querySelector('.mw-hint');
      var status = root.querySelector('.mw-status');
      var screen = root.querySelector('.mw-screen');
      var lock = LOCKS[0], method = null;

      var s = initSlider(root.querySelector('.mw-slide'),
        function () { status.textContent = 'Unlocked'; screen.classList.add('is-open'); },
        function () { status.textContent = 'Locked'; screen.classList.remove('is-open'); });

      function pickMethod(m) {
        method = m;
        ways.forEach(function (w) {
          var on = w.dataset.m === m;
          w.classList.toggle('is-on', on);
          w.setAttribute('aria-pressed', String(on));
        });
        hint.textContent = METHODS[m].hint;
      }
      function pickLock(id) {
        lock = LOCKS.filter(function (l) { return l.id === id; })[0];
        s.lock();
        types.forEach(function (t) { t.setAttribute('aria-checked', String(t.dataset.id === id)); });
        root.querySelector('.mw-lock-name').textContent = lock.name;
        root.querySelector('.mw-lock-type').textContent = 'Type: ' + lock.type;
        root.querySelector('.mw-lockhead__batt').innerHTML = battery(lock.batt);
        ways.forEach(function (w) {
          var ok = lock.methods.indexOf(w.dataset.m) > -1;
          w.disabled = !ok;
          w.title = ok ? '' : 'This lock does not support ' + METHODS[w.dataset.m].label;
        });
        s.setLabel(lock.parking ? 'Slide to open the bay' : 'Slide to unlock');
        pickMethod(lock.methods[0]);
        screen.classList.remove('is-swap');
        void screen.offsetWidth;
        screen.classList.add('is-swap');
      }
      types.forEach(function (t) { t.addEventListener('click', function () { pickLock(t.dataset.id); }); });
      ways.forEach(function (w) { w.addEventListener('click', function () { if (!w.disabled) pickMethod(w.dataset.m); }); });
      root.querySelector('.mw-types').addEventListener('keydown', function (e) {
        if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].indexOf(e.key) < 0) return;
        e.preventDefault();
        var i = LOCKS.indexOf(lock) + (e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1);
        i = (i + LOCKS.length) % LOCKS.length;
        pickLock(LOCKS[i].id);
        types[i].focus();
      });
      pickLock(lock.id);
    }
  };

  /* ======================================================================
     Metro Watch: component sheet
     ====================================================================== */
  var ALARMS = {
    operational: [
      { lock: 'Disrupt-X Padlock 01', title: 'Security breach', place: 'UAE, Dubai · Gold Town', time: '18:55' },
      { lock: 'Disrupt-X Padlock 02', title: 'Unlock failed', place: 'UAE, Abu Dhabi · Al Ain', time: '09:15' },
      { lock: 'Disrupt-X Parking 01', title: 'Out of geofence', place: 'UAE, Sharjah · Al Qasba', time: '07:30' }
    ],
    status: [
      { lock: 'Disrupt-X Padlock 03', title: 'Low battery', place: 'UAE, Sharjah · Al Qasba', time: '11:00' }
    ]
  };
  var ACCESS = [
    { id: 'full', icon: 'shield', title: 'Full time', body: 'All permissions. Can create and grant access.' },
    { id: 'sched', icon: 'calendar', title: 'Scheduled', body: 'Opens only on the days and hours you set.' },
    { id: 'once', icon: 'one', title: 'One time', body: 'A code that works once.' },
    { id: 'temp', icon: 'clock', title: 'Temporary', body: 'Works between two dates.' }
  ];
  function alarmRows(kind) {
    return ALARMS[kind].map(function (a, i) {
      return '<li class="mw-alarm"' + (i === 0 ? ' data-c="alarm"' : '') + '><span class="mw-alarm__bar"></span><span><small>' + a.lock + '</small><b>' + a.title + '</b><small>' + a.place + '</small></span><time>' + a.time + '</time></li>';
    }).join('');
  }

  /* The parts every screen is made of. Specs match the rebuilt components. */
  var PARTS = [
    { id: 'count', name: 'Count tile', screen: 'locks', spec: 'Radius 14 · padding 14', tokens: ['Surface', 'On dark'] },
    { id: 'lockcard', name: 'Lock card', screen: 'locks', spec: 'Radius 14 · padding 14 · gap 12', tokens: ['Surface', 'Action'] },
    { id: 'iconbtn', name: 'Icon button', screen: 'locks', spec: '44 × 44 · radius 12', tokens: ['Background', 'Action'] },
    { id: 'tabs', name: 'Segmented tabs', screen: 'alarms', spec: 'Height 42 · radius 12', tokens: ['Surface', 'Action'] },
    { id: 'alarm', name: 'Alarm row', screen: 'alarms', spec: 'Radius 12 · 4px alarm bar', tokens: ['Surface', 'Alarm'] },
    { id: 'option', name: 'Option card', screen: 'access', spec: 'Radius 14 · 40px icon · radio 22', tokens: ['Surface', 'Action'] },
    { id: 'button', name: 'Primary button', screen: 'access', spec: 'Height 46 · radius 12', tokens: ['On dark', 'Background'] },
    { id: 'map', name: 'Map and geofence', screen: 'map', spec: 'Radius 12 · 40px pin', tokens: ['Action'] },
    { id: 'switch', name: 'Switch card', screen: 'map', spec: 'Track 42 × 24 · radius 14', tokens: ['Surface', 'Action'] },
    { id: 'tabbar', name: 'Tab bar', screen: null, spec: 'Height 64 · 4 items', tokens: ['Surface', 'On dark'] }
  ];
  var TOKENS = [['#121212', 'Background'], ['#1E1E1E', 'Surface'], ['#1F957A', 'Action'], ['#FFFFFF', 'On dark'], ['#E0163D', 'Alarm']];
  var SCREENS_MW = [['locks', 'Locks', 'lock'], ['alarms', 'Alarms', 'bell'], ['access', 'Access', 'users'], ['map', 'Map', 'pin']];

  function mwLock(name, type, asset, first) {
    return '<div class="mw-card mw-lockcard" data-state="locked"' + (first ? ' data-c="lockcard"' : '') + '>' +
      '<span class="mw-lockhead__img">' + ic('lock') + '</span>' +
      '<span class="mw-lockcard__text"><b>' + name + '</b><small>Type: ' + type + '</small></span>' +
      '<dl class="mw-dl"><dt>Asset</dt><dd>' + asset + '</dd></dl>' +
      '<button type="button" class="mw-iconbtn mw-lockbtn"' + (first ? ' data-c="iconbtn"' : '') + ' aria-label="Unlock ' + name + '">' + ic('lock', 'is-lock') + ic('unlock', 'is-unlock') + '</button>' +
    '</div>';
  }

  var VIEWS = {
    locks: function () {
      return '<p class="mwx-h">My locks<small>Tap the lock button to open one</small></p>' +
        '<div class="mw-grid2">' +
          '<div class="mw-card mw-stat" data-c="count"><b>12</b><small>Padlocks</small>' + ic('lock') + '</div>' +
          '<div class="mw-card mw-stat"><b>4</b><small>Parking locks</small>' + ic('pin') + '</div>' +
        '</div>' +
        mwLock('Disrupt-X Padlock 1', 'BLE', 'Warehouse door', true) +
        mwLock('Disrupt-X Parking 1', '4G', 'Bay 14');
    },
    alarms: function () {
      return '<p class="mwx-h">Alarms<small>Security apart from device health</small></p>' +
        '<div class="mw-tabs" role="tablist" data-c="tabs">' +
          '<button type="button" role="tab" class="mw-tab" aria-selected="true" data-k="operational">Operational</button>' +
          '<button type="button" role="tab" class="mw-tab" aria-selected="false" data-k="status">Status</button>' +
        '</div>' +
        '<ul class="mw-alarms">' + alarmRows('operational') + '</ul>';
    },
    access: function () {
      return '<p class="mwx-h">Add new access<small>Choose the type of access</small></p>' +
        '<div class="mw-access" role="radiogroup" aria-label="Type of access">' + ACCESS.map(function (a, i) {
          return '<button type="button" role="radio" class="mw-card mw-opt" aria-checked="' + (i === 1) + '"' + (i === 0 ? ' data-c="option"' : '') + '>' +
            '<span class="mw-opt__i">' + ic(a.icon) + '</span><span><b>' + a.title + '</b><small>' + a.body + '</small></span>' +
            '<span class="mw-radio">' + ic('check') + '</span></button>';
        }).join('') + '</div>' +
        '<button type="button" class="mw-btn mwx-go" data-c="button">Continue</button>';
    },
    map: function () {
      return '<p class="mwx-h">Location<small>Disrupt-X Parking 1</small></p>' +
        '<div class="mw-map" data-geo="on" data-track="on" data-c="map">' +
          '<span class="mw-map__fence"></span><span class="mw-map__pulse"></span>' +
          '<span class="mw-map__pin">' + ic('lock') + '</span>' +
        '</div>' +
        '<div class="mw-grid2">' +
          '<label class="mw-card mw-switch" data-c="switch"><span><b>Tracking</b><small>Active</small></span><input type="checkbox" data-t="track" checked><i></i></label>' +
          '<label class="mw-card mw-switch"><span><b>Geofence</b><small>JVC</small></span><input type="checkbox" data-t="geo" checked><i></i></label>' +
        '</div>' +
        '<div class="mw-card mw-speed"><span>Min speed <b>40 KM/H</b></span><span>Max speed <b>80 KM/H</b></span></div>';
    }
  };

  window.KITS.metrowatch = {
    html: function () {
      return '<div class="mw mwx" data-mode="use">' +
        '<div class="mwx-side">' +
          '<div class="mwx-mode" role="group" aria-label="Mode">' +
            '<button type="button" data-m="use" aria-pressed="true">Use</button>' +
            '<button type="button" data-m="inspect" aria-pressed="false">Inspect</button>' +
          '</div>' +
          '<p class="mwx-lead">Ten parts make every screen, in all seven apps. Pick one to find it in the app.</p>' +
          '<ol class="mwx-parts">' + PARTS.map(function (p, i) {
            return '<li><button type="button" data-p="' + p.id + '"><span class="mwx-parts__n">' + String(i + 1).padStart(2, '0') + '</span><b>' + p.name + '</b><small>' + p.spec + '</small></button></li>';
          }).join('') + '</ol>' +
          '<div class="mwx-tokens">' + TOKENS.map(function (t) {
            return '<span title="' + t[1] + ' ' + t[0] + '"><i style="background:' + t[0] + '"></i>' + t[1] + '</span>';
          }).join('') + '</div>' +
        '</div>' +
        '<div class="mwx-stagewrap">' +
          '<div class="mwx-phone">' +
            '<div class="mwx-status"><b>9:41</b><span><i></i><i></i><i></i><i></i></span></div>' +
            '<div class="mwx-view" aria-live="polite"></div>' +
            '<nav class="mwx-tabbar" data-c="tabbar" aria-label="App sections">' + SCREENS_MW.map(function (s, i) {
              return '<button type="button" data-s="' + s[0] + '" aria-current="' + (i === 0 ? 'page' : 'false') + '">' + ic(s[2]) + '<span>' + s[1] + '</span></button>';
            }).join('') + '</nav>' +
            '<div class="mwx-tag" aria-hidden="true"><b></b><small></small><span class="mwx-tag__t"></span></div>' +
          '</div>' +
          '<p class="mwx-hint mono">Inspect: hover any part of the phone</p>' +
        '</div>' +
      '</div>';
    },

    init: function (root) {
      var box = root.querySelector('.mwx');
      var phone = root.querySelector('.mwx-phone');
      var view = root.querySelector('.mwx-view');
      var tag = root.querySelector('.mwx-tag');
      var tabbar = root.querySelector('.mwx-tabbar');
      var cur = null, flashT = null, lockT = null;
      var byId = {};
      PARTS.forEach(function (p) { byId[p.id] = p; });

      function show(s) {
        if (s === cur) return;
        cur = s;
        view.innerHTML = VIEWS[s]();
        view.classList.remove('is-swap'); void view.offsetWidth; view.classList.add('is-swap');
        tabbar.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-current', b.dataset.s === s ? 'page' : 'false'); });
        hideTag();
      }

      function place(el) {
        var p = byId[el.dataset.c];
        var r = el.getBoundingClientRect(), pr = phone.getBoundingClientRect();
        tag.querySelector('b').textContent = p.name;
        tag.querySelector('small').textContent = p.spec;
        tag.querySelector('.mwx-tag__t').textContent = Math.round(r.width) + ' × ' + Math.round(r.height) + ' · ' + p.tokens.join(', ');
        var top = r.top - pr.top - 8;
        tag.style.left = Math.max(8, Math.min(r.left - pr.left, pr.width - 230)) + 'px';
        tag.style.top = top + 'px';
        tag.classList.toggle('is-below', top < 70);
        if (top < 70) tag.style.top = (r.bottom - pr.top + 8) + 'px';
        tag.classList.add('is-on');
        root.querySelectorAll('[data-c].is-hl').forEach(function (x) { if (x !== el) x.classList.remove('is-hl'); });
        el.classList.add('is-hl');
        root.querySelectorAll('.mwx-parts button').forEach(function (b) { b.classList.toggle('is-on', b.dataset.p === p.id); });
      }
      function hideTag() {
        tag.classList.remove('is-on');
        root.querySelectorAll('[data-c].is-hl').forEach(function (x) { x.classList.remove('is-hl'); });
        root.querySelectorAll('.mwx-parts button.is-on').forEach(function (b) { b.classList.remove('is-on'); });
      }

      /* Mode */
      root.querySelectorAll('.mwx-mode button').forEach(function (b, i, all) {
        b.addEventListener('click', function () {
          all.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
          box.dataset.mode = b.dataset.m;
          hideTag();
        });
      });

      /* Inspect hover */
      phone.addEventListener('mousemove', function (e) {
        if (box.dataset.mode !== 'inspect') return;
        var el = e.target.closest('[data-c]');
        if (el && phone.contains(el)) place(el); else hideTag();
      });
      phone.addEventListener('mouseleave', function () { if (box.dataset.mode === 'inspect') hideTag(); });

      /* Parts list: go to the screen and point at the part */
      root.querySelector('.mwx-parts').addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (!b) return;
        var p = byId[b.dataset.p];
        if (p.screen) show(p.screen);
        var el = root.querySelector('[data-c="' + p.id + '"]');
        if (!el) return;
        clearTimeout(flashT);
        requestAnimationFrame(function () { place(el); });
        if (box.dataset.mode !== 'inspect') flashT = setTimeout(hideTag, 2200);
      });

      /* The app itself */
      tabbar.addEventListener('click', function (e) {
        var b = e.target.closest('button');
        if (b) show(b.dataset.s);
      });
      view.addEventListener('click', function (e) {
        var lb = e.target.closest('.mw-lockbtn');
        if (lb) {
          var card = lb.closest('.mw-lockcard');
          var open = card.dataset.state !== 'unlocked';
          card.dataset.state = open ? 'unlocked' : 'locked';
          clearTimeout(lockT);
          if (open) lockT = setTimeout(function () { card.dataset.state = 'locked'; }, 3000);
          return;
        }
        var tab = e.target.closest('.mw-tab');
        if (tab) {
          view.querySelectorAll('.mw-tab').forEach(function (x) { x.setAttribute('aria-selected', String(x === tab)); });
          view.querySelector('.mw-tabs').classList.toggle('is-2', tab.dataset.k === 'status');
          view.querySelector('.mw-alarms').innerHTML = alarmRows(tab.dataset.k);
          return;
        }
        var opt = e.target.closest('.mw-opt');
        if (opt) {
          view.querySelectorAll('.mw-opt').forEach(function (x) { x.setAttribute('aria-checked', String(x === opt)); });
          return;
        }
        var go = e.target.closest('.mwx-go');
        if (go) {
          go.textContent = 'Access added';
          go.classList.add('is-done');
          setTimeout(function () { go.textContent = 'Continue'; go.classList.remove('is-done'); }, 1800);
        }
      });
      view.addEventListener('change', function (e) {
        var inp = e.target.closest('.mw-switch input');
        if (inp) view.querySelector('.mw-map').dataset[inp.dataset.t] = inp.checked ? 'on' : 'off';
      });

      show('locks');
    }
  };

  /* ======================================================================
     Mealtime: component sheet. The product card, subsidy budget and cart
     share one state, so adding a meal updates the other components.
     ====================================================================== */
  var MI = {
    plus: '<path d="M12 6v12M6 12h12"/>',
    minus: '<path d="M6 12h12"/>',
    qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
    cart: '<path d="M3 4h2.2l2.3 11h10.2l2-8H6.3"/><circle cx="9" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>',
    store: '<path d="M4 9.5V20h16V9.5M3 9.5l2-5h14l2 5c0 1.4-1.1 2.5-2.5 2.5S16 10.9 16 9.5c0 1.4-1.1 2.5-2.5 2.5h-3C9.1 12 8 10.9 8 9.5 8 10.9 6.9 12 5.5 12S3 10.9 3 9.5z"/>',
    checks: '<path d="M2.5 12.5l4 4 8-9M10.5 16l.5.5 9-9.5"/>',
    home: '<path d="M4 10.5l8-6.5 8 6.5V20H4z"/><path d="M9.5 20v-5.5h5V20"/>',
    shop: '<path d="M7 3v8M4.5 3v4.5a2.5 2.5 0 0 0 5 0V3M7 11v10M17 21V3c-2.2 1-3.5 3.6-3.5 7h3.5"/>',
    coupon: '<path d="M3.5 7.5h17v3a1.5 1.5 0 0 0 0 3v3h-17v-3a1.5 1.5 0 0 0 0-3z"/><path d="M9.5 15l5-6M9.8 9.5h.01M14.2 14.5h.01"/>',
    more: '<rect x="4" y="4" width="6.5" height="6.5" rx="1.5"/><rect x="4" y="13.5" width="6.5" height="6.5" rx="1.5"/><rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.5"/><path d="M16.75 3.5v7.5M13 7.25h7.5"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14-1 9-6 14-14 14zM5 19l7-7"/>',
    fire: '<path d="M12 21c-3.6 0-6-2.4-6-5.6 0-3.6 3-5.4 3.4-9.4 2.6 1.6 3.6 4 3.6 5.6 1-.6 1.8-1.8 2-3.2 1.6 1.4 3 3.6 3 6.4 0 3.6-2.6 6.2-6 6.2z"/>'
  };
  function mi(name, cls) {
    return '<svg class="mt-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + MI[name] + '</svg>';
  }
  function eur(n) { return n.toFixed(2).replace('.', ',') + ' €'; }

  var MEAL = { name: 'Caprese Bowl', brand: 'Hollyfood', weight: '450 g', full: 8.99, own: 4.17 };
  var BUDGET = { left: 15.09, week: 20 };
  var DAYS = ['Today', 'Tue 13.02', 'Wed 14.02', 'Thu 15.02'];
  var TAGS = [['leaf', 'Vegetarian'], ['fire', 'Heat up'], ['leaf', 'Vegan'], [null, 'High protein'], [null, 'Gluten free']];

  window.KITS.mealtime = {
    html: function () {
      var tokens =
        '<div class="mt-tokens">' +
          [['#2C5947', 'Brand'], ['#D9A300', 'Price'], ['#E6EDD3', 'Ready'], ['#FFFFFF', 'Surface'], ['#F4F4F4', 'Background'], ['#1F2A27', 'Text']].map(function (c) {
            return '<span class="mt-token"><i style="background:' + c[0] + '"></i><b>' + c[1] + '</b><small>' + c[0] + '</small></span>';
          }).join('') +
        '</div>' +
        '<p class="mt-type"><span>Aa</span><span><b>Fira Sans</b><small>One family, four weights. Prices in semibold gold.</small></span></p>';

      var product =
        '<div class="mt-card mt-product">' +
          '<img src="assets/img/mealtime/tray.jpg" alt="" class="mt-product__img" loading="lazy">' +
          '<div class="mt-product__text"><b>' + MEAL.name + '</b><small>' + MEAL.brand + ' · ' + MEAL.weight + '</small>' +
            '<p class="mt-price"><s>' + eur(MEAL.full) + '</s><span class="mt-price__tag">Subsidized</span><b class="mt-price__now">' + eur(MEAL.own) + '</b></p>' +
          '</div>' +
          '<div class="mt-qty" data-q="0">' +
            '<button type="button" class="mt-round mt-minus" aria-label="Remove one">' + mi('minus') + '</button>' +
            '<output class="mt-qty__n">0</output>' +
            '<button type="button" class="mt-round mt-plus" aria-label="Add ' + MEAL.name + '">' + mi('plus') + '</button>' +
          '</div>' +
          '<p class="mt-rule">The subsidy covers 1 main dish a day. The second one is full price.</p>' +
        '</div>';

      var budget =
        '<div class="mt-budget"><span>Available budget</span><b class="mt-budget__left">' + eur(BUDGET.left) + '</b>' +
          '<span class="mt-bar"><i></i></span><small>Total this week: ' + eur(BUDGET.week) + '</small></div>' +
        '<div class="mt-card mt-total"><span>' + mi('cart') + '<b class="mt-total__n">0 products</b></span><b class="mt-total__sum">' + eur(0) + '</b></div>' +
        '<button type="button" class="mt-btn mt-pay" disabled><span class="mt-pay__n">0</span>Order now<b class="mt-pay__sum">' + eur(0) + '</b></button>';

      var pickup =
        '<div class="mt-card mt-pickup" data-state="ready">' +
          '<div class="mt-pickup__top"><span><b class="mt-pickup__t">Ready for pickup</b><small>Order expires in</small></span><span class="mt-pill mt-timer">2 h : 34 min</span></div>' +
          '<div class="mt-pickup__meta"><span>' + mi('cart') + '3 products</span><span>' + mi('store') + 'Mealtime Office 3. OG</span></div>' +
          '<button type="button" class="mt-btn mt-scan">' + mi('qr') + '<span>Scan QR code</span></button>' +
          '<p class="mt-done">' + mi('checks') + 'Collected. Enjoy your meal.</p>' +
        '</div>';

      var nav =
        '<div class="mt-days" role="tablist" aria-label="Order for">' + DAYS.map(function (d, i) {
          return '<button type="button" role="tab" class="mt-day" aria-selected="' + (i === 0) + '">' + d + '</button>';
        }).join('') + '<i class="mt-days__line"></i></div>' +
        '<nav class="mt-tabbar" aria-label="Example tab bar">' +
          [['home', 'Home'], ['shop', 'Shop'], ['qr', ''], ['coupon', 'Coupons'], ['more', 'More']].map(function (t, i) {
            if (t[0] === 'qr') return '<button type="button" class="mt-tab mt-tab--qr" aria-label="Scan QR code">' + mi('qr') + '</button>';
            return '<button type="button" class="mt-tab" aria-pressed="' + (i === 1) + '">' + mi(t[0]) + '<span>' + t[1] + '</span>' + (t[0] === 'shop' ? '<em class="mt-badge" hidden>0</em>' : '') + '</button>';
          }).join('') +
        '</nav>';

      var tags =
        '<div class="mt-tags">' + TAGS.map(function (t, i) {
          return '<button type="button" class="mt-tag" aria-pressed="' + (i < 2) + '">' + (t[0] ? mi(t[0]) : '') + t[1] + '</button>';
        }).join('') + '</div>';

      return '<div class="mt kit__grid">' +
        tile('01', 'Tokens', 'Deep green for actions, gold only for prices. Food photos bring the rest of the color.', tokens, 'kit__tile--wide') +
        tile('02', 'Product card', 'Both prices side by side, so the saving is clear. Add a meal.', product) +
        tile('03', 'Subsidy and cart', 'The budget and the total update as the cart changes.', budget) +
        tile('04', 'Pickup card', 'The time left is the biggest thing on the card, and the scan is one tap away. Press it.', pickup) +
        tile('05', 'Days and tab bar', 'Order today or for the days ahead. The scan button sits in the middle of the tab bar on every screen.', nav, 'kit__tile--span2') +
        tile('06', 'Tags', 'Dietary tags on every meal, used as filters in the shop.', tags) +
      '</div>';
    },

    init: function (root) {
      var q = 0;
      var qty = root.querySelector('.mt-qty');
      var n = root.querySelector('.mt-qty__n');
      var rule = root.querySelector('.mt-rule');
      var left = root.querySelector('.mt-budget__left');
      var bar = root.querySelector('.mt-bar i');
      var totalN = root.querySelector('.mt-total__n');
      var totalSum = root.querySelector('.mt-total__sum');
      var pay = root.querySelector('.mt-pay');
      var badge = root.querySelector('.mt-badge');
      var used = MEAL.full - MEAL.own;

      function render() {
        var sum = q === 0 ? 0 : MEAL.own + (q - 1) * MEAL.full;
        var budgetLeft = q > 0 ? BUDGET.left - used : BUDGET.left;
        qty.dataset.q = q;
        n.textContent = q;
        rule.classList.toggle('is-on', q > 1);
        left.textContent = eur(budgetLeft);
        bar.style.transform = 'scaleX(' + (budgetLeft / BUDGET.week).toFixed(3) + ')';
        totalN.textContent = q + (q === 1 ? ' product' : ' products');
        totalSum.textContent = eur(sum);
        pay.querySelector('.mt-pay__n').textContent = q;
        pay.querySelector('.mt-pay__sum').textContent = eur(sum);
        pay.disabled = q === 0;
        badge.hidden = q === 0;
        badge.textContent = q;
        badge.classList.remove('is-bump');
        void badge.offsetWidth;
        if (q) badge.classList.add('is-bump');
      }
      root.querySelector('.mt-plus').addEventListener('click', function () { if (q < 5) { q++; render(); } });
      root.querySelector('.mt-minus').addEventListener('click', function () { if (q > 0) { q--; render(); } });
      pay.addEventListener('click', function () {
        pay.classList.add('is-sent');
        pay.firstChild.nextSibling.textContent = 'Ordered';
        setTimeout(function () { pay.classList.remove('is-sent'); pay.firstChild.nextSibling.textContent = 'Order now'; q = 0; render(); }, 1600);
      });
      render();

      /* Pickup countdown and scan */
      var card = root.querySelector('.mt-pickup');
      var timer = root.querySelector('.mt-timer');
      var mins = 154;
      setInterval(function () {
        if (card.dataset.state !== 'ready') return;
        mins = mins > 1 ? mins - 1 : 154;
        timer.textContent = Math.floor(mins / 60) + ' h : ' + String(mins % 60).padStart(2, '0') + ' min';
      }, reduced ? 60000 : 1500);
      root.querySelector('.mt-scan').addEventListener('click', function () {
        card.dataset.state = 'done';
        root.querySelector('.mt-pickup__t').textContent = 'Picked up';
        setTimeout(function () { card.dataset.state = 'ready'; root.querySelector('.mt-pickup__t').textContent = 'Ready for pickup'; }, 2800);
      });

      /* Days: sliding underline */
      var days = root.querySelectorAll('.mt-day');
      var line = root.querySelector('.mt-days__line');
      function moveLine(d) {
        line.style.width = d.offsetWidth + 'px';
        line.style.transform = 'translateX(' + d.offsetLeft + 'px)';
      }
      days.forEach(function (d) {
        d.addEventListener('click', function () {
          days.forEach(function (x) { x.setAttribute('aria-selected', String(x === d)); });
          moveLine(d);
        });
      });
      requestAnimationFrame(function () { moveLine(days[0]); });
      window.addEventListener('resize', function () { moveLine(root.querySelector('.mt-day[aria-selected="true"]')); });

      /* Tab bar */
      var tabs = root.querySelectorAll('.mt-tab:not(.mt-tab--qr)');
      tabs.forEach(function (t) {
        t.addEventListener('click', function () { tabs.forEach(function (x) { x.setAttribute('aria-pressed', String(x === t)); }); });
      });

      /* Tags */
      root.querySelectorAll('.mt-tag').forEach(function (t) {
        t.addEventListener('click', function () { t.setAttribute('aria-pressed', String(t.getAttribute('aria-pressed') !== 'true')); });
      });
    }
  };

  /* ======================================================================
     Lila: a working prototype of the pickup terminal and the order kiosk.
     Screens are drawn at 360 × 640 and scaled to fit. It plays on its own
     while in view, pauses on hover, and every highlighted button works.
     ====================================================================== */
  var LI = {
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
    kiosk: '<rect x="6" y="2.5" width="12" height="13" rx="1.5"/><path d="M9 6h6M9 9h6M9 12h3M12 15.5V21M8.5 21h7"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    cup: '<path d="M6 8h11l-1.4 11.2a1.5 1.5 0 0 1-1.5 1.3H8.9a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M5 8h13M8 4.5h7l1 3.5H7z"/><path d="M9.5 13.5a2.5 2.5 0 0 0 4 0"/>',
    out: '<path d="M6 8h11l-1.4 11.2a1.5 1.5 0 0 1-1.5 1.3H8.9a1.5 1.5 0 0 1-1.5-1.3z"/><path d="M5 8h13"/><path d="M11.5 2.5v4M9.5 4.5l2 2 2-2"/>',
    hand: '<path d="M8 13V5.5a1.5 1.5 0 0 1 3 0V11M11 10V4a1.5 1.5 0 0 1 3 0v6M14 10V5.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-2.6 0-4-1.4-5.5-3.6L3.8 14.7a1.5 1.5 0 0 1 2.4-1.8L8 15"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    x: '<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M9.5 9.5l5 5M14.5 9.5l-5 5"/>',
    refund: '<path d="M4.5 12a7.5 7.5 0 1 0 2.2-5.3"/><path d="M4 4v3.5h3.5"/><path d="M14.5 9.2a2.8 2.8 0 0 0-2.3-.9c-1.5 0-2.4.8-2.4 1.8 0 2.4 4.9 1.2 4.9 3.7 0 1-1 1.9-2.6 1.9a3 3 0 0 1-2.5-1.1M12 7v1.3M12 15.7V17"/>',
    slot: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 9h16M4 15h16M15 6h2M15 12h2M15 18h2"/>',
    qr: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><path d="M14 14h2v2h-2zM18 18h2v2h-2zM14 18h2M18 14h2"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 14.5h3"/>',
    down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
    home: '<path d="M4 10.5l8-6.5 8 6.5V20H4z"/>',
    star: '<path d="M12 4l2.4 5 5.4.6-4 3.7 1.1 5.3L12 16l-4.9 2.6 1.1-5.3-4-3.7 5.4-.6z"/>',
    tag: '<path d="M3.5 12.5V4.5h8l9 9-8 8z"/><circle cx="8" cy="9" r="1.4"/>',
    receipt: '<path d="M6 3h12v18l-2-1.5-2 1.5-2-1.5-2 1.5-2-1.5L6 21z"/><path d="M9 8h6M9 12h6M9 16h3"/>'
  };
  function li(name, cls) {
    return '<svg class="lk-i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + LI[name] + '</svg>';
  }
  var LOGO = '<span class="lk-logo"><b>lila<br>bäcker</b>lila lecker</span>';
  var DOODLES = '<span class="lk-doodles" aria-hidden="true"></span>';

  function shell(body, cls) {
    return '<div class="lk-scr ' + (cls || '') + '">' + DOODLES + '<header class="lk-head">' + LOGO + '</header>' + body + '</div>';
  }
  function badge(icon, spin) {
    var tone = icon === 'x' ? ' is-err' : (icon === 'check' ? ' is-ok' : (icon === 'clock' ? ' is-warn' : ''));
    return '<span class="lk-badge' + tone + (spin ? ' is-spin' : '') + '">' + li(icon) + '</span>';
  }
  function stateScreen(icon, title, text, extra, spin) {
    return shell('<div class="lk-card lk-state">' + badge(icon, spin) + '<b>' + title + '</b>' + (text ? '<p>' + text + '</p>' : '') + (extra || '') + '</div>');
  }
  function terminalArt() {
    return '<span class="lk-term" aria-hidden="true"><i class="lk-term__screen"></i><i class="lk-term__stand"></i><i class="lk-term__phone">' + li('qr') + '</i></span>';
  }
  function scanCard(code, keypad) {
    return shell(
      '<div class="lk-card lk-scan">' + terminalArt() +
        '<b>Scan your order QR code at the terminal</b>' +
        '<span class="lk-or">or</span>' +
        '<span class="lk-input" data-tap="input"># <em>' + (code || 'Enter the order number') + '</em>' + (keypad ? '<i class="lk-caret"></i>' : '') + '</span>' +
        '<button type="button" class="lk-btn" data-tap="confirm">Confirm</button>' +
        '<span class="lk-link">Return to start screen</span>' +
      '</div>' +
      (keypad ? '<div class="lk-keys">' + ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', '⌫'].map(function (k) { return '<span' + (k ? '' : ' class="is-empty"') + '>' + k + '</span>'; }).join('') + '</div>' : ''),
      keypad ? 'has-keys' : '');
  }

  var PRODUCTS = [
    { img: 'assets/img/lila/p1.png', name: 'Heimatkruste', price: 1.85 },
    { img: 'assets/img/lila/p2.png', name: 'Finnenbrot', price: 1.85 },
    { img: 'assets/img/lila/p3.png', name: 'Käsetörtchen', price: 1.85 }
  ];
  function kioskHome(st) {
    st = st || {};
    var n = st.items || 0;
    var total = n * 1.85;
    return '<div class="lk-scr lk-kiosk">' +
      '<header class="lk-khead">' + LOGO + '</header>' +
      '<div class="lk-kbody">' +
        '<nav class="lk-side">' + [['home', 'Home'], ['star', 'Happy hour'], ['tag', 'Coupons'], ['', 'Bread'], ['', 'Rolls'], ['', 'Sweet'], ['', 'Cakes'], ['', 'Snacks']].map(function (c, i) {
          return '<span class="' + (i === 0 ? 'is-on' : '') + '">' + (c[0] ? li(c[0]) : '<i class="lk-dot" style="--h:' + (i * 23) + '"></i>') + c[1] + '</span>';
        }).join('') + '</nav>' +
        '<main class="lk-kmain">' +
          '<div class="lk-banner"><b>10% off all baked goods</b><small>with the app and customer card</small><em>-10%</em></div>' +
          '<p class="lk-sec">Happy hour <small>See all</small></p>' +
          '<div class="lk-hh"><span><b>Bag of the day</b><small>Save until closing time</small></span><span><b>Rye rolls</b><small>3 for 2</small></span></div>' +
          '<p class="lk-sec">Popular products <small>See all</small></p>' +
          '<div class="lk-prods">' + PRODUCTS.map(function (p, i) {
            return '<span class="lk-prod"><img src="' + p.img + '" alt=""><b>' + eur(p.price) + '</b><small>' + p.name + '</small><i class="lk-add" data-tap="add' + i + '">Add</i></span>';
          }).join('') + '</div>' +
        '</main>' +
      '</div>' +
      '<footer class="lk-kfoot">' +
        '<span class="lk-loyal" data-tap="loyal">' + li('qr') + (st.points ? '<b>' + st.points + ' points</b>' : 'Scan code &amp; collect points') + '</span>' +
        '<span class="lk-sum"><small>' + li('bag') + 'Added products: <b>' + n + '</b></small><b>' + eur(total) + '</b></span>' +
        '<button type="button" class="lk-btn" data-tap="order"' + (n ? '' : ' disabled') + '>Order now</button>' +
        '<span class="lk-btn lk-btn--ghost">Cancel order</span>' +
      '</footer>' +
      (st.modal || '') +
    '</div>';
  }
  function modal(body) { return '<div class="lk-modal"><div class="lk-card lk-state">' + body + '</div></div>'; }

  var FLOWS = {
    pickup: {
      label: 'Pick up an order',
      steps: [
        { t: 'Choose', d: 'Pick up, or order here', tap: 'pick', html: function () {
          return '<div class="lk-scr lk-start">' + DOODLES + '<header class="lk-head">' + LOGO + '</header>' +
            '<b class="lk-start__t">Select your preference</b>' +
            '<div class="lk-choices"><span class="lk-choice" data-tap="pick">' + li('bag') + '<b>Pick up order</b><small>You ordered in the app</small></span>' +
            '<span class="lk-choice">' + li('kiosk') + '<b>Order now</b><small>Order here at the terminal</small></span></div>' +
            '<b class="lk-start__l">Choose your language</b><span class="lk-langs"><i>DE</i><i class="is-on">EN</i></span>' +
            '<footer>Powered by <b>BakerSoft</b></footer></div>';
        } },
        { t: 'Scan', d: 'QR code, or the order number', tap: 'input', html: function () { return scanCard(); } },
        { t: 'Type', d: 'A keypad for the number', tap: 'confirm', type: '4821', html: function (c) { return scanCard(c || ' ', true); } },
        { t: 'Placed', d: 'The order is found', html: function () { return stateScreen('check', 'Order placed!', 'Your order is being prepared.'); } },
        { t: 'Handout', d: 'The machine prepares it', html: function () { return stateScreen('slot', 'Handout in progress', 'This takes a few seconds.', '', true); } },
        { t: 'Cup', d: 'Bring your own cup', html: function () { return stateScreen('cup', 'Use your reusable cup', 'Place it in the slot. Reduce waste, enjoy sustainably.'); } },
        { t: 'Collect', d: 'Take the cup out', html: function () { return stateScreen('out', 'Please, remove your cup', ''); } },
        { t: 'Done', d: 'Handout was successful', tap: 'receipt', html: function () {
          return stateScreen('check', 'Thank you for your order!', 'Enjoy your coffee.', '<button type="button" class="lk-btn" data-tap="receipt">Get receipt</button>');
        } },
        { t: 'Receipt', d: 'Go paperless, or print', tap: 'print', html: function () {
          return shell('<div class="lk-card lk-state"><span class="lk-qr" aria-hidden="true"></span><b>Save trees, go paperless</b><p>Scan the QR code to get your receipt on your phone.</p><span class="lk-or">or</span><span class="lk-btn lk-btn--ghost" data-tap="print">Print receipt</span></div>');
        } },
        { t: 'Printed', d: 'Back to the start', html: function () { return stateScreen('receipt', 'The receipt was printed', 'Please take it from the printer below.'); } }
      ]
    },
    order: {
      label: 'Order at the terminal',
      steps: [
        { t: 'Browse', d: 'Offers and popular products', tap: 'add0', html: function () { return kioskHome(); } },
        { t: 'Add', d: 'One tap per product', tap: 'add2', html: function () { return kioskHome({ items: 1 }); } },
        { t: 'Card', d: 'Scan the customer card', tap: 'loyal', html: function () { return kioskHome({ items: 2 }); } },
        { t: 'Points', d: 'Collect points on the order', html: function () {
          return kioskHome({ items: 2, modal: modal('<span class="lk-qr" aria-hidden="true"></span><b>Customer card</b><p>Hold the QR code of your customer card under the scanner.</p>') });
        } },
        { t: 'Order', d: 'Check and order', tap: 'order', html: function () { return kioskHome({ items: 2, points: 45 }); } },
        { t: 'Pay', d: 'Card on the reader', html: function () { return stateScreen('card', 'Pay 3,70 €', 'Hold your card on the reader below.', '<span class="lk-down">' + li('down') + '</span>'); } },
        { t: 'Thanks', d: 'Order number to collect', html: function () { return stateScreen('check', 'Thank you for your order!', 'Your order number is <b class="lk-num">128</b>. We call it at the counter.'); } }
      ]
    }
  };

  window.KITS['lila-proto'] = {
    html: function () {
      return '<div class="lk-proto">' +
        '<div class="lk-proto__side">' +
          '<div class="lk-flows" role="tablist" aria-label="Flow">' + Object.keys(FLOWS).map(function (k, i) {
            return '<button type="button" role="tab" class="lk-flow" data-flow="' + k + '" aria-selected="' + (i === 0) + '">' + FLOWS[k].label + '</button>';
          }).join('') + '</div>' +
          '<ol class="lk-steps"></ol>' +
          '<p class="lk-hint"><span class="lk-hint__dot"></span><span class="lk-hint__t">Playing. Hover the screen to pause and tap through it yourself.</span></p>' +
        '</div>' +
        '<div class="lk-stage">' +
          (window.Portfolio && window.Portfolio.pixelArt ? window.Portfolio.pixelArt('lila-proto', '#D9B8DA') : '') +
          '<div class="lk-device">' +
            '<div class="lk-glass"><div class="lk-view"></div><span class="lk-finger" aria-hidden="true"></span></div>' +
            '<div class="lk-lower" aria-hidden="true"><i class="lk-printer"><i></i></i><i class="lk-reader"><i></i></i></div>' +
          '</div>' +
        '</div>' +
      '</div>';
    },
    init: function (root) {
      root = root.querySelector('.lk-proto') || root;
      var flowKey = 'pickup', i = 0, timer = null, typing = null, playing = !reduced, hovering = false, visible = false;
      var view = root.querySelector('.lk-view');
      var glass = root.querySelector('.lk-glass');
      var finger = root.querySelector('.lk-finger');
      var stepsEl = root.querySelector('.lk-steps');
      var hint = root.querySelector('.lk-hint');
      var hintT = root.querySelector('.lk-hint__t');

      function fit() { view.style.setProperty('--k', glass.clientWidth / 360); }
      if ('ResizeObserver' in window) new ResizeObserver(fit).observe(glass); else window.addEventListener('resize', fit);

      function renderSteps() {
        var steps = FLOWS[flowKey].steps;
        stepsEl.innerHTML = steps.map(function (s, k) {
          return '<li><button type="button" class="lk-step" data-i="' + k + '"><span class="lk-step__n">' + String(k + 1).padStart(2, '0') + '</span><span><b>' + s.t + '</b><small>' + s.d + '</small></span><i class="lk-step__bar"></i></button></li>';
        }).join('');
      }

      function current() { return FLOWS[flowKey].steps[i]; }
      function dur() { var s = current(); return s.type ? 3600 : (s.tap ? 2600 : 2100); }

      function show(k, instant) {
        clearTimeout(timer); clearInterval(typing);
        var steps = FLOWS[flowKey].steps;
        i = (k + steps.length) % steps.length;
        var s = current();
        root.setAttribute('data-step', flowKey + '-' + s.t.toLowerCase());
        var next = document.createElement('div');
        next.className = 'lk-page' + (instant ? '' : ' is-enter');
        next.innerHTML = s.html();
        view.querySelectorAll('.lk-page').forEach(function (old) {
          old.classList.add('is-leave');
          setTimeout(function () { old.remove(); }, 450);
        });
        view.appendChild(next);
        finger.classList.remove('is-on', 'is-tap');
        stepsEl.querySelectorAll('.lk-step').forEach(function (b, n) {
          b.classList.toggle('is-done', n < i);
          b.classList.toggle('is-on', n === i);
          b.setAttribute('aria-current', n === i ? 'step' : 'false');
        });
        var target = s.tap && next.querySelector('[data-tap="' + s.tap + '"]');
        if (target) target.classList.add('is-target');
        if (s.type) startTyping(next, s);
        schedule();
      }

      function startTyping(page, s) {
        var n = 0;
        typing = setInterval(function () {
          n++;
          var em = page.querySelector('.lk-input em');
          if (em) em.textContent = s.type.slice(0, n);
          var keys = page.querySelectorAll('.lk-keys span');
          var key = [].filter.call(keys, function (x) { return x.textContent === s.type.charAt(n - 1); })[0];
          if (key) { key.classList.add('is-press'); setTimeout(function () { key.classList.remove('is-press'); }, 220); }
          if (n >= s.type.length) clearInterval(typing);
        }, reduced ? 10 : 420);
      }

      function schedule() {
        clearTimeout(timer);
        var bar = stepsEl.querySelector('.lk-step.is-on .lk-step__bar');
        if (bar) { bar.style.transition = 'none'; bar.style.transform = 'scaleX(0)'; }
        if (!playing || hovering || !visible) return;
        var d = dur();
        if (bar) { void bar.offsetWidth; bar.style.transition = 'transform ' + d + 'ms linear'; bar.style.transform = 'scaleX(1)'; }
        var s = current();
        if (s.tap) setTimeout(function () { if (playing && !hovering) pointAt(s.tap); }, d - 1100);
        timer = setTimeout(function () { show(i + 1); }, d);
      }

      function pointAt(tap) {
        var t = view.querySelector('.lk-page:last-child [data-tap="' + tap + '"]');
        if (!t) return;
        var g = glass.getBoundingClientRect(), r = t.getBoundingClientRect();
        finger.style.transform = 'translate(' + (r.left - g.left + r.width / 2) + 'px,' + (r.top - g.top + r.height / 2) + 'px)';
        finger.classList.add('is-on');
        setTimeout(function () { finger.classList.add('is-tap'); t.classList.add('is-press'); }, 650);
      }

      function setHint() {
        root.classList.toggle('is-paused', hovering || !playing);
        hintT.textContent = hovering || !playing
          ? 'Paused. Tap the highlighted button, or pick a step.'
          : 'Playing. Hover the screen to pause and tap through it yourself.';
      }

      /* Manual: the highlighted target advances */
      view.addEventListener('click', function (e) {
        var s = current();
        var t = e.target.closest('[data-tap]');
        if (t && s.tap && t.getAttribute('data-tap') === s.tap) show(i + 1);
        else if (!s.tap) show(i + 1);
      });
      stepsEl.addEventListener('click', function (e) {
        var b = e.target.closest('.lk-step');
        if (b) show(+b.dataset.i);
      });
      root.querySelectorAll('.lk-flow').forEach(function (f) {
        f.addEventListener('click', function () {
          root.querySelectorAll('.lk-flow').forEach(function (x) { x.setAttribute('aria-selected', String(x === f)); });
          flowKey = f.dataset.flow;
          renderSteps();
          show(0);
        });
      });
      var stage = root.querySelector('.lk-stage');
      stage.addEventListener('mouseenter', function () { hovering = true; setHint(); schedule(); finger.classList.remove('is-on'); });
      stage.addEventListener('mouseleave', function () { hovering = false; setHint(); schedule(); });

      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (en) { visible = en[0].isIntersecting; schedule(); }, { threshold: .35 }).observe(root);
      } else visible = true;

      renderSteps();
      fit();
      show(0, true);
      setHint();
    }
  };

  /* Every state the machine can be in, side by side */
  window.KITS['lila-states'] = {
    html: function () {
      var states = [
        ['Scan failed', stateScreen('x', 'Something went wrong', 'Please scan the QR code again.')],
        ['Pickup time expired', shell('<div class="lk-card lk-state lk-warn">' + badge('clock') + '<b>Oops! Your pickup time has expired.</b><p>These products are still available:</p><span class="lk-mini">' + PRODUCTS.map(function (p) { return '<img src="' + p.img + '" alt="">'; }).join('') + '</span><span class="lk-btn">Order available products</span></div>')],
        ['Handout failed', stateScreen('x', 'Handout has failed!', 'Sorry, something went wrong with the machine.')],
        ['Refund', stateScreen('refund', 'Refund your money', 'The amount goes back to the card you paid with, usually within a few days.')],
        ['Machine busy', stateScreen('hand', 'Kindly wait', 'The machine is currently busy.')],
        ['Next free slot', stateScreen('slot', 'Pick up your order', 'from the next available slot.')]
      ];
      return '<ul class="lk-states">' + states.map(function (s) {
        return '<li><div class="lk-mini-dev"><div class="lk-view" style="--k:.5"><div class="lk-page">' + s[1] + '</div></div></div><span>' + s[0] + '</span></li>';
      }).join('') + '</ul>';
    },
    init: function (root) {
      function fit() {
        root.querySelectorAll('.lk-mini-dev').forEach(function (d) { d.querySelector('.lk-view').style.setProperty('--k', d.clientWidth / 360); });
      }
      if ('ResizeObserver' in window) new ResizeObserver(fit).observe(root); else window.addEventListener('resize', fit);
      fit();
    }
  };
})();
