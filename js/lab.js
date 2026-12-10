/* Lab: small widgets in the site's pixel language. The music is played
   live with Web Audio, the game, the clock and the little computer run
   right here in the page, and the design classics are pixel drawings
   made ahead of time. */
(function () {
  'use strict';

  var P = window.Portfolio;
  var esc = P.esc;
  var wall = document.getElementById('lab-wall');
  if (!wall) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function pressGroup(group, btn) {
    group.querySelectorAll('button').forEach(function (b) { b.setAttribute('aria-pressed', String(b === btn)); });
  }
  function inView(el, cb, t) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver(function (en) { cb(en[0].isIntersecting); }, { threshold: t || .2 }).observe(el);
  }
  /* rows of palette letters → SVG; "." is empty */
  function sprite(rows, pal) {
    var out = '';
    rows.forEach(function (r, y) {
      for (var x = 0; x < r.length;) {
        var c = r[x];
        if (!pal[c]) { x++; continue; }
        var s = x;
        while (x < r.length && r[x] === c) x++;
        out += '<rect x="' + s + '" y="' + y + '" width="' + (x - s) + '" height="1" fill="' + pal[c] + '"/>';
      }
    });
    return '<svg viewBox="0 0 ' + rows[0].length + ' ' + rows.length + '" shape-rendering="crispEdges" aria-hidden="true">' + out + '</svg>';
  }

  /* The status light in a widget's top bar */
  function lamp(el, on) { var c = el.closest('.wd'); if (c) c.classList.toggle('is-live', !!on); }

  /* One audio context for the record player */
  var AUD = null;
  function audio() {
    if (!AUD) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (C) AUD = new C();
    }
    if (AUD && AUD.state === 'suspended') AUD.resume();
    return AUD;
  }


  /* ---------- Wall theme ---------- */
  var themeSeg = document.getElementById('lab-theme');
  themeSeg.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    pressGroup(themeSeg, b);
    wall.dataset.theme = b.dataset.theme;
  });

  /* ======================================================================
     Record player: five public-domain classical pieces, played live with
     Web Audio from the note data in js/lab-music.js. The record spins,
     the tonearm drops, a dot meter follows the level and a little vinyl
     crackle runs under the music.
     ====================================================================== */
  (function () {
    var root = document.getElementById('mu');
    var DATA = window.LAB_MUSIC;
    if (!root || !DATA) return;

    var TRACKS = [
      { key: 'wachet', title: 'Wachet auf, ruft uns die Stimme', short: 'Bach', by: 'J. S. Bach · Chorale, BWV 140', bpm: 72 },
      { key: 'mazurka', title: 'Mazurka in C-sharp minor', short: 'Chopin', by: 'F. Chopin · Op. 6 No. 2', bpm: 126 },
      { key: 'passion', title: 'Passion Chorale', short: 'Bach', by: 'J. S. Bach · St Matthew Passion, BWV 244', bpm: 60 },
      { key: 'linden', title: 'Der Lindenbaum', short: 'Schubert', by: 'F. Schubert · Winterreise, D. 911', bpm: 80 },
      { key: 'traenen', title: 'Aus meinen Tränen spriessen', short: 'Schumann', by: 'R. Schumann · Dichterliebe, Op. 48', bpm: 56 }
    ];
    /* Unpack [delta, note, length, voice] into [beat, note, beats, voice] */
    TRACKS.forEach(function (tr) {
      var d = DATA[tr.key], ev = [], t = 0;
      for (var i = 0; i < d.ev.length; i += 4) {
        t += d.ev[i];
        ev.push([t / d.q, d.ev[i + 1], d.ev[i + 2] / d.q, d.ev[i + 3]]);
      }
      tr.ev = ev;
      tr.spb = 60 / tr.bpm;
      tr.beats = d.ticks / d.q + 2.5;
    });

    var seek = document.getElementById('mu-seek');
    var tEl = document.getElementById('mu-t'), dEl = document.getElementById('mu-d');
    var playBtn = root.querySelector('[data-mu="play"]');
    var vu = document.getElementById('mu-vu');
    vu.innerHTML = new Array(21).join('<i></i>');
    var dotsVu = vu.querySelectorAll('i'), shownVu = [-1, -1];
    var ctx = null, master = null, analyser = null, data = null, verb = null, crackle = null, bus = null, hiss = null;
    var cur = 0, playing = false, pos = 0, startAt = 0, idx = 0, timer = null, raf = null;

    function fmt(s) { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
    function hz(n) { return 440 * Math.pow(2, (n - 69) / 12); }
    function setup() {
      if (ctx) return;
      ctx = audio();
      if (!ctx) return;
      master = ctx.createGain();
      master.gain.value = .55;
      var comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.ratio.value = 3; comp.attack.value = .01; comp.release.value = .25;
      analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      data = new Uint8Array(analyser.frequencyBinCount);
      master.connect(comp);
      comp.connect(analyser);
      analyser.connect(ctx.destination);
      /* A small hall: a convolver fed with decaying noise */
      verb = ctx.createConvolver();
      var len = Math.floor(ctx.sampleRate * 2.6), ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (var ch = 0; ch < 2; ch++) {
        var d = ir.getChannelData(ch);
        for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.2);
      }
      verb.buffer = ir;
      var wet = ctx.createGain();
      wet.gain.value = .3;
      verb.connect(wet);
      wet.connect(master);
      /* Vinyl crackle: sparse clicks over a faint hiss, looped */
      var cl = Math.floor(ctx.sampleRate * 3);
      crackle = ctx.createBuffer(1, cl, ctx.sampleRate);
      var cd = crackle.getChannelData(0);
      for (var k = 0; k < cl; k++) cd[k] = (Math.random() * 2 - 1) * (Math.random() < .0005 ? .6 : .01);
    }

    /* Three instruments: a soft piano, a singing line for the songs and a
       small organ for the chorales */
    function voice(t, n, dur, kind) {
      var f = hz(n), g = ctx.createGain(), lp = ctx.createBiquadFilter(), oscs = [], end;
      lp.type = 'lowpass';
      lp.connect(g);
      g.connect(bus);
      function osc(type, freq, gain, detune) {
        var o = ctx.createOscillator(), og = ctx.createGain();
        o.type = type; o.frequency.value = freq; o.detune.value = detune || 0;
        og.gain.value = gain;
        o.connect(og); og.connect(lp);
        oscs.push(o);
        return o;
      }
      if (kind === 0) {
        /* Piano: bright on the hammer, mellowing as it rings; low notes ring longer */
        var vel = .3 * Math.min(1.25, Math.pow(261 / f, .18));
        var ring = Math.min(3.6, 1.2 + 260 / f);
        lp.frequency.setValueAtTime(Math.min(9000, f * 10), t);
        lp.frequency.exponentialRampToValueAtTime(Math.max(420, f * 2.4), t + .9);
        osc('sine', f, .8);
        osc('triangle', f, .3, 3);
        osc('sine', f * 2, .32, -2);
        osc('sine', f * 3.01, .1);
        var off = t + Math.max(.12, dur), d0 = t + .16, v0 = vel * .45;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(vel, t + .005);
        g.gain.exponentialRampToValueAtTime(v0, d0);
        if (off + .3 < t + ring) {
          /* the key comes up: follow the decay to that point, then damp */
          if (off > d0) g.gain.exponentialRampToValueAtTime(v0 * Math.pow(.05 / .45, (off - d0) / (ring - .16)), off);
          g.gain.setTargetAtTime(.0001, Math.max(off, d0), .07);
          end = Math.max(off, d0) + .4;
        } else {
          g.gain.exponentialRampToValueAtTime(vel * .05, t + ring);
          g.gain.linearRampToValueAtTime(0, t + ring + .1);
          end = t + ring + .1;
        }
      } else if (kind === 1) {
        /* The voice line: soft, with a vibrato that arrives late */
        var v1 = .16;
        lp.frequency.value = 2400;
        var a = osc('triangle', f, .8), b = osc('sine', f * 2, .14);
        var lfo = ctx.createOscillator(), lg = ctx.createGain();
        lfo.frequency.value = 5.1;
        lg.gain.setValueAtTime(0, t);
        lg.gain.linearRampToValueAtTime(f * .006, t + Math.min(.6, dur * .8));
        lfo.connect(lg); lg.connect(a.frequency); lg.connect(b.frequency);
        oscs.push(lfo);
        end = t + dur + .22;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(v1, t + .08);
        g.gain.setValueAtTime(v1 * .9, t + Math.max(.08, dur - .04));
        g.gain.linearRampToValueAtTime(0, end);
      } else {
        /* Organ: the top line a little louder, the bass a little rounder */
        var v2 = kind === 2 ? .13 : kind === 4 ? .12 : .08;
        lp.frequency.value = kind === 4 ? 1400 : 3200;
        osc('sine', f, .7);
        osc('sine', f * 2, .32, 2);
        osc('sine', f * 4, .07);
        if (kind === 4) osc('sine', f / 2, .3);
        end = t + dur + .18;
        g.gain.setValueAtTime(0, t);
        g.gain.linearRampToValueAtTime(v2, t + .05);
        g.gain.setValueAtTime(v2, t + Math.max(.05, dur - .02));
        g.gain.linearRampToValueAtTime(0, end);
      }
      oscs.forEach(function (o) { o.start(t); o.stop(end + .05); });
    }
    function beatNow() { return (ctx.currentTime - startAt) / TRACKS[cur].spb; }
    function scheduler() {
      var tr = TRACKS[cur];
      var until = (ctx.currentTime + .2 - startAt) / tr.spb;
      while (idx < tr.ev.length && tr.ev[idx][0] < until) {
        var e = tr.ev[idx++];
        var at = startAt + e[0] * tr.spb;
        if (at >= ctx.currentTime - .02) voice(Math.max(at, ctx.currentTime), e[1], e[2] * tr.spb, e[3]);
      }
      if (beatNow() >= tr.beats) go(cur + 1, true);
    }
    function newBus() {
      if (bus) {
        var old = bus;
        old.gain.setTargetAtTime(0, ctx.currentTime, .06);
        setTimeout(function () { old.disconnect(); }, 700);
      }
      bus = ctx.createGain();
      bus.connect(master);
      bus.connect(verb);
    }
    function from(beat) {
      var tr = TRACKS[cur];
      pos = Math.max(0, Math.min(beat, tr.beats));
      idx = 0;
      while (idx < tr.ev.length && tr.ev[idx][0] < pos) idx++;
      if (playing) {
        newBus();
        startAt = ctx.currentTime + .08 - pos * tr.spb;
      }
    }
    function crackleOn(on) {
      if (hiss) { try { hiss.stop(); } catch (e) {} hiss = null; }
      if (!on || !ctx) return;
      hiss = ctx.createBufferSource();
      hiss.buffer = crackle; hiss.loop = true;
      var hp = ctx.createBiquadFilter(), hg = ctx.createGain();
      hp.type = 'highpass'; hp.frequency.value = 1200; hg.gain.value = .16;
      hiss.connect(hp); hp.connect(hg); hg.connect(master);
      hiss.start();
    }
    function show() {
      var tr = TRACKS[cur];
      if (playing) pos = Math.max(0, Math.min(beatNow(), tr.beats));
      var p = pos / tr.beats;
      seek.value = Math.round(p * 1000);
      seek.style.setProperty('--p', (p * 100).toFixed(2) + '%');
      tEl.textContent = fmt(pos * tr.spb);
    }
    /* Dot meter: low and high halves of the spectrum, ten dots each */
    function meter(a, b) {
      [a, b].forEach(function (v, col) {
        var n = Math.round(Math.min(1, v) * 10);
        if (n === shownVu[col]) return;
        shownVu[col] = n;
        for (var i = 0; i < 10; i++) dotsVu[col * 10 + i].classList.toggle('on', 9 - i < n);
      });
    }
    function draw() {
      if (playing && analyser) {
        analyser.getByteFrequencyData(data);
        var lo = 0, hi = 0;
        for (var i = 1; i < 12; i++) lo += data[i];
        for (var j = 12; j < 48; j++) hi += data[j];
        lo = lo / 11 / 255; hi = hi / 36 / 255;
        meter(Math.pow(lo, .8) * 1.25, Math.pow(hi, .7) * 1.6);
        root.style.setProperty('--lv', lo.toFixed(3));
        show();
        raf = requestAnimationFrame(draw);
      } else {
        meter(0, 0);
        raf = null;
      }
    }
    function start() {
      setup();
      if (!ctx) return;
      playing = true;
      if (pos >= TRACKS[cur].beats - .5) pos = 0;
      from(pos);
      clearInterval(timer);
      timer = setInterval(scheduler, 40);
      crackleOn(true);
      root.classList.add('is-playing');
      lamp(root, true);
      playBtn.setAttribute('aria-label', 'Pause');
      if (!raf) draw();
    }
    function stop() {
      if (playing) pos = Math.max(0, beatNow());
      playing = false;
      clearInterval(timer);
      if (bus) newBus();
      crackleOn(false);
      root.classList.remove('is-playing');
      lamp(root, false);
      root.style.setProperty('--lv', 0);
      playBtn.setAttribute('aria-label', 'Play');
    }
    function go(i, keep) {
      cur = (i + TRACKS.length) % TRACKS.length;
      var tr = TRACKS[cur];
      document.getElementById('mu-title').textContent = tr.title;
      document.getElementById('mu-sub').textContent = tr.by;
      document.getElementById('mu-ltitle').textContent = tr.short;
      document.getElementById('mu-n').textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(TRACKS.length).padStart(2, '0');
      dEl.textContent = fmt(tr.beats * tr.spb);
      pos = 0;
      if (keep && playing) from(0); else idx = 0;
      show();
    }

    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-mu]');
      if (!b) {
        /* Tapping the record plays or pauses, like lifting the needle */
        if (e.target.closest('.mu__platter')) { if (playing) stop(); else start(); }
        return;
      }
      if (b.dataset.mu === 'play') { if (playing) stop(); else start(); }
      else go(cur + (b.dataset.mu === 'next' ? 1 : -1), true);
    });
    seek.addEventListener('input', function () {
      from(seek.value / 1000 * TRACKS[cur].beats);
      show();
    });
    /* Stop when it scrolls away or the tab is hidden, so nothing plays unseen */
    inView(root, function (v) { if (!v && playing) stop(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden && playing) stop(); });

    go(0);
  })();

  /* ======================================================================
     Design classics, drawn as pixel art on grey. The pixel maps are made
     ahead of time (one PNG pixel per cell, transparent backdrop), so only
     the drawings ship, never the source photos. Each map is scaled up with
     no smoothing, so every cell stays a crisp square; switching dissolves
     one drawing into the next, cell by cell.
     ====================================================================== */
  (function () {
    var root = document.getElementById('ph');
    if (!root) return;
    var ITEMS = [
      { src: 'savoye.png', title: 'Villa Savoye', by: 'Le Corbusier', year: '1931', bg: '#DADAD7', bgDark: '#202023',
        desc: 'A white box lifted on thin columns, with a roof garden and a ramp through the middle of the house.' },
      { src: 'lcw.png', title: 'LCW chair', by: 'Charles and Ray Eames', year: '1945', bg: '#E4E2DE', bgDark: '#222120',
        desc: 'Plywood bent in two directions, so a chair could be comfortable without any upholstery.' },
      { src: 'juicy.png', title: 'Juicy Salif', by: 'Philippe Starck', year: '1990', bg: '#E3E4E5', bgDark: '#1E1F21',
        desc: 'A lemon squeezer on three long legs, better known as a sculpture than as a kitchen tool.' },
      { src: 'tp1.png', title: 'TP 1', by: 'Dieter Rams for Braun', year: '1959', bg: '#D8D8D4', bgDark: '#202022',
        desc: 'A pocket radio and a record player that clip together into one portable unit.' }
    ];
    var cv = document.getElementById('ph-canvas'), g = cv.getContext('2d');
    var buf = document.createElement('canvas'), bg2 = buf.getContext('2d');
    var cur = 0, prev = -1, t = 1, anim = null, W = 0, H = 0, liked = {}, loaded = false;

    function dark() { return wall.dataset.theme === 'dark'; }
    /* Read each pixel map once, with a random order for the dissolve */
    function load() {
      if (loaded) return;
      loaded = true;
      ITEMS.forEach(function (p, i) {
        var im = new Image();
        im.onload = function () {
          var c = document.createElement('canvas'); c.width = im.naturalWidth; c.height = im.naturalHeight;
          var x = c.getContext('2d'); x.drawImage(im, 0, 0);
          p.w = c.width; p.h = c.height;
          p.px = x.getImageData(0, 0, p.w, p.h).data;
          p.order = new Float32Array(p.w * p.h);
          for (var k = 0; k < p.order.length; k++) p.order[k] = Math.random();
          p.img = c;
          if (i === cur || i === prev) draw();
        };
        im.src = 'assets/lab/' + p.src;
      });
    }
    function size() {
      var dpr = Math.min(2, window.devicePixelRatio || 1);
      W = Math.max(1, Math.round(cv.clientWidth * dpr));
      H = Math.max(1, Math.round(cv.clientHeight * dpr));
      if (cv.width !== W || cv.height !== H) { cv.width = W; cv.height = H; }
    }
    /* Whole device pixels per cell where there is room, so cells stay square */
    function place(p) {
      var s = Math.min(W * .84 / p.w, H * .86 / p.h);
      if (s >= 1) s = Math.floor(s);
      var w = Math.round(p.w * s), h = Math.round(p.h * s);
      return { x: Math.round((W - w) / 2), y: Math.round((H - h) / 2), w: w, h: h };
    }
    /* keep(order) decides which cells show during a dissolve */
    function paint(p, keep) {
      if (!p || !p.img) return;
      var r = place(p), src = p.img;
      if (keep) {
        buf.width = p.w; buf.height = p.h;
        var out = bg2.createImageData(p.w, p.h), d = out.data;
        for (var k = 0, n = p.w * p.h; k < n; k++) {
          if (!keep(p.order[k])) continue;
          var j = k * 4;
          d[j] = p.px[j]; d[j + 1] = p.px[j + 1]; d[j + 2] = p.px[j + 2]; d[j + 3] = p.px[j + 3];
        }
        bg2.putImageData(out, 0, 0);
        src = buf;
      }
      g.imageSmoothingEnabled = false;
      g.drawImage(src, r.x, r.y, r.w, r.h);
    }
    function draw() {
      var a = ITEMS[cur], b = prev > -1 && t < 1 ? ITEMS[prev] : null, dk = dark();
      var back = b && t < .5 ? b : a;
      g.fillStyle = dk ? back.bgDark : back.bg;
      g.fillRect(0, 0, W, H);
      if (b) {
        paint(b, function (o) { return o >= t; });
        paint(a, function (o) { return o < t; });
      } else paint(a);
    }
    function meta() {
      var p = ITEMS[cur];
      document.getElementById('ph-title').textContent = p.title;
      document.getElementById('ph-by').textContent = p.by;
      document.getElementById('ph-year').textContent = p.year;
      document.getElementById('ph-desc').textContent = p.desc;
      document.getElementById('ph-count').textContent = String(cur + 1).padStart(2, '0') + ' / ' + String(ITEMS.length).padStart(2, '0');
      cv.setAttribute('aria-label', 'Pixel drawing of ' + p.title + ' by ' + p.by + ', ' + p.year);
      document.getElementById('ph-like').setAttribute('aria-pressed', String(!!liked[cur]));
    }
    function move(next) {
      next = (next + ITEMS.length) % ITEMS.length;
      if (next === cur) return;
      prev = cur; cur = next;
      meta();
      cancelAnimationFrame(anim);
      if (reduced) { t = 1; size(); draw(); return; }
      var t0 = performance.now();
      (function tick(now) {
        t = Math.min(1, (now - t0) / 700);
        size(); draw();
        if (t < 1) anim = requestAnimationFrame(tick);
      })(t0);
    }
    function like() {
      liked[cur] = !liked[cur];
      meta();
      if (liked[cur]) { root.classList.remove('is-liked'); void root.offsetWidth; root.classList.add('is-liked'); }
    }

    root.addEventListener('click', function (e) {
      var nav = e.target.closest('[data-ph]');
      if (nav) { move(cur + +nav.dataset.ph); return; }
      if (e.target.closest('#ph-like')) like();
    });
    root.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); move(cur + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); move(cur - 1); }
    });
    var px0 = null;
    root.addEventListener('pointerdown', function (e) { if (!e.target.closest('button, a')) px0 = e.clientX; });
    root.addEventListener('pointerup', function (e) {
      if (px0 === null) return;
      var dx = e.clientX - px0; px0 = null;
      if (Math.abs(dx) > 40) move(cur + (dx < 0 ? 1 : -1));
    });
    root.addEventListener('dblclick', function (e) { if (!e.target.closest('button, a') && !liked[cur]) like(); });
    if ('ResizeObserver' in window) new ResizeObserver(function () { size(); draw(); }).observe(cv);
    new MutationObserver(function () { size(); draw(); }).observe(wall, { attributes: true, attributeFilter: ['data-theme'] });
    inView(root, function (v) { if (v) load(); }, .01);

    meta();
    size();
    draw();
  })();

  /* ======================================================================
     Stack: a falling-block game. Keys work while the game has focus.
     ====================================================================== */
  (function () {
    var root = document.getElementById('gm');
    if (!root) return;
    var COLS = 10, ROWS = 18;
    var field = document.getElementById('gm-field');
    var cv = document.getElementById('gm-canvas'), g = cv.getContext('2d');
    var nv = document.getElementById('gm-next'), ng = nv.getContext('2d');
    var over = document.getElementById('gm-over'), msg = document.getElementById('gm-msg');
    var startBtn = document.getElementById('gm-start');
    var scoreEl = document.getElementById('gm-score'), linesEl = document.getElementById('gm-lines'), bestEl = document.getElementById('gm-best');

    var SHAPES = {
      I: { size: 4, cells: [[0, 1], [1, 1], [2, 1], [3, 1]], c: '#FFC700' },
      O: { size: 4, cells: [[1, 0], [2, 0], [1, 1], [2, 1]], c: '#FFD84D' },
      T: { size: 3, cells: [[1, 0], [0, 1], [1, 1], [2, 1]], c: '#F5F5F2' },
      S: { size: 3, cells: [[1, 0], [2, 0], [0, 1], [1, 1]], c: '#FFB020' },
      Z: { size: 3, cells: [[0, 0], [1, 0], [1, 1], [2, 1]], c: '#FF8A3D' },
      J: { size: 3, cells: [[0, 0], [0, 1], [1, 1], [2, 1]], c: '#E8E6DF' },
      L: { size: 3, cells: [[2, 0], [0, 1], [1, 1], [2, 1]], c: '#FFE58A' }
    };
    var KEYS = Object.keys(SHAPES);

    var board, piece, next, bag = [], score, lines, level, state = 'idle', acc = 0, last = 0, raf = null;
    var best = 0;
    try { best = +localStorage.getItem('ha-stack-best') || 0; } catch (e) { best = 0; }
    bestEl.textContent = best;

    function take() {
      if (!bag.length) {
        bag = KEYS.slice();
        for (var i = bag.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = bag[i]; bag[i] = bag[j]; bag[j] = t; }
      }
      var k = bag.pop();
      return { k: k, size: SHAPES[k].size, cells: SHAPES[k].cells.map(function (c) { return c.slice(); }), c: SHAPES[k].c, x: 0, y: 0 };
    }
    function hit(cells, x, y) {
      return cells.some(function (c) {
        var cx = c[0] + x, cy = c[1] + y;
        return cx < 0 || cx >= COLS || cy >= ROWS || (cy >= 0 && board[cy][cx]);
      });
    }
    function spawn() {
      piece = next || take();
      next = take();
      piece.x = Math.floor((COLS - piece.size) / 2);
      piece.y = piece.k === 'I' ? -1 : 0;
      drawNext();
      if (hit(piece.cells, piece.x, piece.y)) end();
    }
    function speed() { return Math.max(90, 680 - level * 60); }
    function move(dx) { if (state === 'play' && !hit(piece.cells, piece.x + dx, piece.y)) { piece.x += dx; draw(); } }
    function rotate() {
      if (state !== 'play' || piece.k === 'O') return;
      var n = piece.size;
      var cells = piece.cells.map(function (c) { return [n - 1 - c[1], c[0]]; });
      var kicks = [0, -1, 1, -2, 2];
      for (var i = 0; i < kicks.length; i++) {
        if (!hit(cells, piece.x + kicks[i], piece.y)) { piece.cells = cells; piece.x += kicks[i]; draw(); return; }
      }
    }
    function fall() {
      if (!hit(piece.cells, piece.x, piece.y + 1)) { piece.y++; return true; }
      lock();
      return false;
    }
    function soft() { if (state === 'play') { if (fall()) { score += 1; stats(); } acc = 0; draw(); } }
    function drop() {
      if (state !== 'play') return;
      var d = 0;
      while (!hit(piece.cells, piece.x, piece.y + 1)) { piece.y++; d++; }
      score += d * 2;
      lock();
      draw();
    }
    function lock() {
      piece.cells.forEach(function (c) {
        var y = c[1] + piece.y;
        if (y >= 0) board[y][c[0] + piece.x] = piece.c;
      });
      var full = [];
      board.forEach(function (row, y) { if (row.every(Boolean)) full.push(y); });
      if (full.length) {
        full.forEach(function (y) { board.splice(y, 1); board.unshift(new Array(COLS).fill(null)); });
        lines += full.length;
        score += [0, 100, 300, 500, 800][full.length] * (level + 1);
        level = Math.floor(lines / 8);
        field.classList.remove('is-clear'); void field.offsetWidth; field.classList.add('is-clear');
      }
      stats();
      spawn();
    }
    function stats() {
      scoreEl.textContent = score;
      linesEl.textContent = lines;
      if (score > best) { best = score; bestEl.textContent = best; try { localStorage.setItem('ha-stack-best', best); } catch (e) { /* private mode */ } }
    }

    /* Drawing: rounded cells on a dark board, a ghost where the piece will land */
    var cell = 16, dpr = 1;
    /* The dark screen hugs the board, so its padding is the same on every side */
    function sizeUp() {
      var gs = getComputedStyle(root), pad = parseFloat(getComputedStyle(field).paddingTop) || 0;
      var w = root.clientWidth - parseFloat(gs.paddingLeft) - parseFloat(gs.paddingRight) - pad * 2;
      var row = root.clientHeight - parseFloat(gs.paddingTop) - parseFloat(gs.paddingBottom);
      /* Read the layout from the CSS itself, so JS and the breakpoint never disagree */
      var wide = gs.gridTemplateColumns.trim().split(/\s+/).length > 1;
      var h = row - pad * 2;
      if (wide) w -= 140 + (parseFloat(gs.columnGap) || 12);
      else h -= root.querySelector('.gm__side').offsetHeight + (parseFloat(gs.rowGap) || 12);
      cell = Math.max(8, Math.floor(Math.min(w / COLS, h / ROWS)));
      /* Side by side, the screen runs the full height of the controls where
         it can, with the same margin on all four sides of the board */
      if (wide) {
        var m = Math.floor(Math.min(row - ROWS * cell, w + pad * 2 - COLS * cell) / 2);
        field.style.width = COLS * cell + 2 * m + 'px';
        field.style.height = ROWS * cell + 2 * m + 'px';
      } else field.style.width = field.style.height = '';
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = COLS * cell * dpr; cv.height = ROWS * cell * dpr;
      cv.style.width = COLS * cell + 'px'; cv.style.height = ROWS * cell + 'px';
      g.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    }
    function sq(ctx, x, y, s, fill, stroke) {
      var p = Math.max(1, Math.round(s * .09)), w = s - p * 2, r = Math.max(1.5, s * .16);
      ctx.beginPath();
      if (ctx.roundRect) ctx.roundRect(x + p, y + p, w, w, r); else ctx.rect(x + p, y + p, w, w);
      if (fill) { ctx.fillStyle = fill; ctx.fill(); }
      if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = Math.max(1, s * .08); ctx.stroke(); }
    }
    function draw() {
      if (!board) return;
      g.clearRect(0, 0, COLS * cell, ROWS * cell);
      for (var y = 0; y < ROWS; y++) for (var x = 0; x < COLS; x++) sq(g, x * cell, y * cell, cell, board[y][x] || '#232326');
      if (piece && state !== 'idle') {
        var gy = piece.y;
        while (!hit(piece.cells, piece.x, gy + 1)) gy++;
        piece.cells.forEach(function (c) { if (c[1] + gy >= 0) sq(g, (c[0] + piece.x) * cell, (c[1] + gy) * cell, cell, null, 'rgba(255,199,0,.45)'); });
        piece.cells.forEach(function (c) { if (c[1] + piece.y >= 0) sq(g, (c[0] + piece.x) * cell, (c[1] + piece.y) * cell, cell, piece.c); });
      }
    }
    function drawNext() {
      var s = 10, d = Math.min(window.devicePixelRatio || 1, 2);
      nv.width = 4 * s * d; nv.height = 4 * s * d; nv.style.width = 4 * s + 'px'; nv.style.height = 4 * s + 'px';
      ng.setTransform(d, 0, 0, d, 0, 0);
      ng.clearRect(0, 0, 4 * s, 4 * s);
      /* The readout sits on the light card, so its empty cells follow the theme */
      var dark = document.getElementById('lab-wall').getAttribute('data-theme') === 'dark';
      for (var y = 0; y < 4; y++) for (var x = 0; x < 4; x++) sq(ng, x * s, y * s, s, dark ? 'rgba(255,255,255,.08)' : 'rgba(17,17,19,.08)');
      if (!next) return;
      var xs = next.cells.map(function (c) { return c[0]; }), ys = next.cells.map(function (c) { return c[1]; });
      var ox = Math.floor((4 - (Math.max.apply(0, xs) - Math.min.apply(0, xs) + 1)) / 2) - Math.min.apply(0, xs);
      var oy = Math.floor((4 - (Math.max.apply(0, ys) - Math.min.apply(0, ys) + 1)) / 2) - Math.min.apply(0, ys);
      next.cells.forEach(function (c) { sq(ng, (c[0] + ox) * s, (c[1] + oy) * s, s, next.c, dark ? null : 'rgba(17,17,19,.28)'); });
    }

    function loop(t) {
      raf = requestAnimationFrame(loop);
      if (state !== 'play') { last = t; return; }
      acc += t - last; last = t;
      if (acc >= speed()) { acc = 0; fall(); }
      draw();
    }
    function show(title, text, btn) {
      over.querySelector('.gm__logo').textContent = title;
      msg.textContent = text;
      startBtn.textContent = btn;
      over.hidden = false;
    }
    function begin() {
      board = []; for (var y = 0; y < ROWS; y++) board.push(new Array(COLS).fill(null));
      score = 0; lines = 0; level = 0; next = null; bag = []; acc = 0;
      stats();
      spawn();
      state = 'play';
      lamp(root, true);
      over.hidden = true;
      root.focus({ preventScroll: true });
      if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
    }
    function pause() {
      if (state !== 'play') return;
      state = 'pause';
      lamp(root, false);
      show('PAUSED', 'Score ' + score + ' · ' + lines + ' lines', 'Resume');
    }
    function resume() { state = 'play'; lamp(root, true); over.hidden = true; root.focus({ preventScroll: true }); }
    function end() {
      state = 'over';
      lamp(root, false);
      show('GAME OVER', 'Score ' + score + (score >= best && score > 0 ? ' · a new best' : '') + '. One more?', 'Play again');
    }

    startBtn.addEventListener('click', function () { if (state === 'pause') resume(); else begin(); });

    /* Buttons repeat while held, like a real pad */
    var hold = null;
    function act(a) {
      if (a === 'left') move(-1);
      else if (a === 'right') move(1);
      else if (a === 'rotate') rotate();
      else if (a === 'drop') drop();
      else if (a === 'pause') { if (state === 'play') pause(); else if (state === 'pause') resume(); }
    }
    root.querySelector('.gm__pad').addEventListener('pointerdown', function (e) {
      var b = e.target.closest('[data-gm]');
      if (!b) return;
      e.preventDefault();
      if (state === 'idle' || state === 'over') { if (b.dataset.gm !== 'pause') begin(); return; }
      var a = b.dataset.gm;
      act(a);
      clearTimeout(hold);
      if (a === 'left' || a === 'right') hold = setTimeout(function rep() { act(a); hold = setTimeout(rep, 60); }, 200);
    });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(function (ev) { root.querySelector('.gm__pad').addEventListener(ev, function () { clearTimeout(hold); }); });
    root.querySelector('.gm__pad').addEventListener('keydown', function (e) {
      var b = e.target.closest('[data-gm]');
      if (b && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); if (state === 'idle' || state === 'over') begin(); else act(b.dataset.gm); }
    });
    root.addEventListener('keydown', function (e) {
      if (e.target.closest('.gm__pad')) return;
      var k = e.key;
      if (state === 'play') {
        if (k === 'ArrowLeft') move(-1);
        else if (k === 'ArrowRight') move(1);
        else if (k === 'ArrowUp' || k === 'x') rotate();
        else if (k === 'ArrowDown') soft();
        else if (k === ' ') drop();
        else if (k === 'p' || k === 'Escape') pause();
        else return;
        e.preventDefault();
      } else if ((k === 'Enter' || k === ' ') && e.target === root) {
        e.preventDefault();
        if (state === 'pause') resume(); else begin();
      }
    });

    inView(root, function (v) { if (!v) pause(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) pause(); });
    new MutationObserver(drawNext).observe(document.getElementById('lab-wall'), { attributes: true, attributeFilter: ['data-theme'] });
    /* The controls can change height after icons and fonts load, so watch them too */
    if ('ResizeObserver' in window) { var ro = new ResizeObserver(sizeUp); ro.observe(root); ro.observe(root.querySelector('.gm__side')); } else window.addEventListener('resize', sizeUp);

    board = []; for (var y = 0; y < ROWS; y++) board.push(new Array(COLS).fill(null));
    /* A few settled blocks so the board doesn't start empty */
    [[17, '##..####.#'], [16, '#...##...#'], [15, '....#.....']].forEach(function (r) {
      for (var x = 0; x < COLS; x++) if (r[1][x] === '#') board[r[0]][x] = x % 3 ? '#FFC700' : '#E8E6DF';
    });
    next = take();
    sizeUp();
    drawNext();
  })();

  /* ======================================================================
     Dubai clock on an LCD: 12 or 24 hours, and a backlight switch
     ====================================================================== */
  (function () {
    var root = document.getElementById('tm');
    if (!root) return;
    var timeEl = document.getElementById('tm-time'), ampmEl = document.getElementById('tm-ampm');
    var secEl = document.getElementById('tm-sec'), dateEl = document.getElementById('tm-date');
    var bar = document.getElementById('tm-bar'), modeBtn = document.getElementById('tm-mode'), sw = document.getElementById('tm-go');
    var h24 = false, parts = null;
    bar.innerHTML = new Array(31).join('<i></i>');
    var segs = bar.querySelectorAll('i');
    try {
      parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Dubai', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23', weekday: 'short', day: '2-digit', month: 'short' });
    } catch (e) { parts = null; }

    function now() {
      var o = {};
      if (parts) parts.formatToParts(new Date()).forEach(function (p) { o[p.type] = p.value; });
      else {
        /* Dubai is UTC+4 all year, with no daylight saving */
        var d = new Date(Date.now() + 4 * 3600000);
        o = { hour: String(d.getUTCHours()).padStart(2, '0'), minute: String(d.getUTCMinutes()).padStart(2, '0'), second: String(d.getUTCSeconds()).padStart(2, '0'), weekday: '', day: String(d.getUTCDate()).padStart(2, '0'), month: '' };
      }
      return o;
    }
    function tick() {
      var o = now(), h = +o.hour % 24, s = +o.second;
      var shown = h24 ? String(h).padStart(2, '0') : String(h % 12 || 12).padStart(2, '0');
      timeEl.innerHTML = shown + '<i class="tm__col"></i>' + o.minute;
      timeEl.setAttribute('aria-label', 'Dubai time ' + shown + ':' + o.minute + (h24 ? '' : (h < 12 ? ' AM' : ' PM')));
      ampmEl.textContent = h24 ? '24H' : (h < 12 ? 'AM' : 'PM');
      secEl.textContent = o.second;
      dateEl.textContent = (o.weekday + ' ' + o.day + ' ' + o.month).trim();
      segs.forEach(function (g, i) { g.classList.toggle('is-on', i < Math.floor(s / 2) + 1); });
    }
    modeBtn.addEventListener('click', function () {
      h24 = !h24;
      modeBtn.textContent = h24 ? '24H' : '12H';
      modeBtn.setAttribute('aria-pressed', String(h24));
      tick();
    });
    sw.addEventListener('click', function () {
      var on = sw.getAttribute('aria-checked') !== 'true';
      sw.setAttribute('aria-checked', String(on));
      root.classList.toggle('is-on', on);
      lamp(root, on);
    });
    tick();
    setInterval(tick, 1000);
  })();

  /* ======================================================================
     Activity: steps and calories burned (demo numbers)
     ====================================================================== */
  (function () {
    var root = document.getElementById('ac');
    if (!root) return;
    var GOAL = 10000, KCAL_PER_STEP = .04, START = 6400;
    var steps = START, shownSteps = 0;
    var WEEK = [8200, 10400, 6100, 11800, 9300, 7600];
    var cv = document.getElementById('ac-rings'), g = cv.getContext('2d');
    var stepsEl = document.getElementById('ac-steps'), kcalEl = document.getElementById('ac-kcal');
    var msg = document.getElementById('ac-msg');
    var week = document.getElementById('ac-week');
    var man = document.getElementById('ac-man');
    var MAN = [
      ['..kk..', '..kk..', '.kkkk.', 'k.kk.k', '..kk..', '.k..k.', 'k....k'],
      ['..kk..', '..kk..', '.kkkk.', '.kkkk.', '..kk..', '..kk..', '.k.k..']
    ];
    var frame = 0, walkT = null;

    /* Pixel rings: cells on a circle, lit up to the fraction done */
    var RINGS = [17, 12].map(function (r) {
      var cells = [];
      for (var y = 0; y < 40; y++) for (var x = 0; x < 40; x++) {
        var dx = x + .5 - 20, dy = y + .5 - 20, d = Math.sqrt(dx * dx + dy * dy);
        if (d >= r - 1.6 && d <= r + 1.6) cells.push([x, y, (Math.atan2(dx, -dy) / (2 * Math.PI) + 1) % 1]);
      }
      return cells;
    });
    function ring(cells, frac, on, off) { cells.forEach(function (c) { g.fillStyle = c[2] <= frac ? on : off; g.fillRect(c[0], c[1], 1, 1); }); }
    function draw() {
      var off = wall.dataset.theme === 'dark' ? '#34343A' : '#E7E5DE';
      g.clearRect(0, 0, 40, 40);
      ring(RINGS[0], Math.min(1, shownSteps / GOAL), '#FFC700', off);
      ring(RINGS[1], Math.min(1, shownSteps * KCAL_PER_STEP / 500), wall.dataset.theme === 'dark' ? '#F2F2F0' : '#111113', off);
    }
    function nums() {
      stepsEl.textContent = Math.round(shownSteps).toLocaleString('en-US');
      kcalEl.textContent = Math.round(shownSteps * KCAL_PER_STEP);
    }
    function weekBars() {
      var all = WEEK.concat([steps]);
      var days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
      week.innerHTML = all.map(function (v, i) {
        return '<span class="' + (i === all.length - 1 ? 'is-today' : '') + (v >= GOAL ? ' is-goal' : '') + '"><i style="--h:' + Math.max(1, Math.round(Math.min(1, v / 12000) * 8)) + '"></i><small>' + days[i] + '</small></span>';
      }).join('');
    }
    function walk(on) {
      clearInterval(walkT);
      root.classList.toggle('is-walking', on);
      lamp(root, on);
      if (on && !reduced) walkT = setInterval(function () { frame = 1 - frame; man.innerHTML = sprite(MAN[frame], { k: 'currentColor' }); }, 140);
    }
    function animateTo(target) {
      var from = shownSteps, t0 = null, dur = reduced ? 1 : 900;
      walk(true);
      requestAnimationFrame(function stepFn(t) {
        if (!t0) t0 = t;
        var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        shownSteps = from + (target - from) * e;
        draw(); nums();
        if (p < 1) requestAnimationFrame(stepFn); else walk(false);
      });
    }
    man.innerHTML = sprite(MAN[0], { k: 'currentColor' });

    document.getElementById('ac-add').addEventListener('click', function () {
      if (steps >= 15000) {
        steps = START;
        msg.textContent = 'A new day. Back to the start.';
        root.classList.remove('is-goal');
      } else {
        var before = steps;
        steps += 1000;
        if (before < GOAL && steps >= GOAL) { msg.textContent = 'Goal reached. Nice walk.'; root.classList.add('is-goal'); }
        else if (steps < GOAL) msg.textContent = (GOAL - steps).toLocaleString('en-US') + ' steps to go.';
        else msg.textContent = (steps - GOAL).toLocaleString('en-US') + ' over the goal.';
      }
      weekBars();
      animateTo(steps);
    });

    weekBars();
    draw(); nums();
    var started = false;
    inView(root, function (v) { if (v && !started) { started = true; animateTo(steps); } });
    new MutationObserver(function () { draw(); }).observe(wall, { attributes: true, attributeFilter: ['data-theme'] });
  })();

  /* ======================================================================
     A little computer: press power, the screen warms up and writes hello,
     then greets you in a few more languages
     ====================================================================== */
  (function () {
    var root = document.getElementById('cp');
    if (!root) return;
    var power = document.getElementById('cp-power'), screen = document.getElementById('cp-screen');
    var path = document.getElementById('cp-path'), word = document.getElementById('cp-word');
    var hint = document.getElementById('cp-hint'), live = document.getElementById('cp-live');
    var WORDS = [['مرحبا', 'ar'], ['hola', 'es'], ['bonjour', 'fr'], ['ciao', 'it'], ['olá', 'pt'], ['merhaba', 'tr']];
    var on = false, timers = [], len = path.getTotalLength ? Math.ceil(path.getTotalLength()) : 600;

    path.style.strokeDasharray = len;
    path.style.strokeDashoffset = len;

    function later(fn, ms) { timers.push(setTimeout(fn, reduced ? Math.min(ms, 60) : ms)); }
    function clear() { timers.forEach(clearTimeout); timers = []; }
    function write() {
      root.classList.remove('is-word', 'is-dot');
      path.style.transition = 'none';
      path.style.strokeDashoffset = len;
      void path.getBoundingClientRect();
      path.style.transition = reduced ? 'none' : 'stroke-dashoffset 2.6s cubic-bezier(.45, .05, .35, 1)';
      path.style.strokeDashoffset = 0;
      later(function () { root.classList.add('is-dot'); }, 2500);
      later(function () { cycle(0); }, 4200);
    }
    function cycle(i) {
      if (i >= WORDS.length) { write(); return; }
      word.textContent = WORDS[i][0];
      word.lang = WORDS[i][1];
      word.dir = WORDS[i][1] === 'ar' ? 'rtl' : 'ltr';
      root.classList.add('is-word');
      word.classList.remove('is-in'); void word.offsetWidth; word.classList.add('is-in');
      later(function () { cycle(i + 1); }, 1500);
    }
    function set(next) {
      on = next;
      clear();
      power.setAttribute('aria-checked', String(on));
      power.setAttribute('aria-label', on ? 'Power off' : 'Power on');
      root.classList.remove('is-word', 'is-dot');
      if (on) {
        root.classList.remove('is-off-anim');
        root.classList.add('is-on');
        lamp(root, true);
        hint.textContent = 'Press to switch off';
        live.textContent = 'The computer is on. It says hello.';
        path.style.transition = 'none';
        path.style.strokeDashoffset = len;
        later(write, 700);
      } else {
        root.classList.remove('is-on');
        lamp(root, false);
        root.classList.add('is-off-anim');
        hint.textContent = 'Press power';
        live.textContent = 'The computer is off.';
      }
    }
    power.addEventListener('click', function () { set(!on); });
    screen.addEventListener('click', function () { if (!on) set(true); });
    /* Switch it off when it scrolls away, so nothing loops unseen */
    inView(root, function (v) { if (!v && on) set(false); });
  })();

  /* ======================================================================
     Certificates folder: three certificates peek out of a folder. Open it
     and they spread out; pick one to read it up close.
     ====================================================================== */
  (function () {
    var root = document.getElementById('fo');
    if (!root) return;
    var stage = document.getElementById('fo-stage'), box = document.getElementById('fo-photos');
    var front = document.getElementById('fo-front'), closeBtn = document.getElementById('fo-close');
    var view = document.getElementById('fo-view'), doc = document.getElementById('fo-doc');
    /* From the certificate PDFs. id is the Coursera verification code */
    var VERIFY = 'https://coursera.org/verify/';
    var CERTS = [
      { title: 'Google UX Design', short: 'UX Design', kind: 'Professional Certificate · 7 courses', date: 'Nov 2023', id: 'professional-cert/7SFVR5CTMZSU', c: '#2E90FA' },
      { title: 'Google AI', short: 'AI', kind: 'Professional Certificate · 7 courses', date: 'Mar 2026', id: 'professional-cert/80ICBAR7SL99', c: '#7A5AF8' },
      { title: 'Agile Project Management', short: 'Agile PM', kind: 'Course certificate', date: 'Mar 2026', id: 'K692CTTJ4NND', c: '#1F957A' },
      { title: 'Project Planning: Putting It All Together', short: 'Project Planning', kind: 'Course certificate', date: 'Mar 2026', id: '1ZO9AF92DNS6', c: '#F79009' },
      { title: 'Project Initiation: Starting a Successful Project', short: 'Project Initiation', kind: 'Course certificate', date: 'Feb 2026', id: '2VTG9PV0RNWT', c: '#F04438' }
    ];
    var N = CERTS.length;
    var open = false, peek = false, cur = 0;

    var SUN = ['.....o.....', '.o...o...o.', '..o.yyy.o..', '...yyyyy...', '..yyyyyyy..', 'ooyyyyyyyoo', '..yyyyyyy..', '...yyyyy...', '..o.yyy.o..', '.o...o...o.', '.....o.....'];
    var MEDAL = ['..rr...rr..', '..rrr.rrr..', '...rr.rr...', '...rr.rr...', '....yyy....', '..yyyyyyy..', '.yyyowoyyy.', '.yyowwwoyy.', '.yyyowoyyy.', '..yyyyyyy..', '....yyy....'];
    var STAR = ['....#....', '...###...', '#########', '.#######.', '..#####..', '.###.###.', '.##...##.'];
    document.getElementById('fo-stamp').innerHTML = sprite(SUN, { y: '#FDB022', o: '#F79009' });
    document.getElementById('fo-sticker').innerHTML = sprite(MEDAL, { r: '#F04438', y: '#FDB022', o: '#E48A00', w: '#FFF4D6' });
    document.getElementById('fo-count').textContent = CERTS.length + ' files';

    function seal(c) { return '<span class="fo__seal" style="--c:' + c + '">' + sprite(STAR, { '#': '#fff' }) + '</span>'; }
    box.innerHTML = CERTS.map(function (k, i) {
      return '<button type="button" class="fo__ph" data-i="' + i + '" tabindex="-1" style="--c:' + k.c + '" aria-label="' + esc(k.title + ', ' + k.kind + ', ' + k.date) + '">' +
        '<span class="fo__mini"><small class="mono">Certificate</small><b>' + esc(k.short) + '</b><span class="mono fo__by">Google</span>' + seal(k.c) + '</span></button>';
    }).join('');
    var cards = Array.prototype.slice.call(box.querySelectorAll('.fo__ph'));

    /* Closed: a fan peeking out of the folder. Open: rows of up to three */
    var CLOSED = cards.map(function (c, i) { var t = N > 1 ? i / (N - 1) - .5 : 0; return [t * .6, t * 18 + (i % 2 ? 2 : -1)]; });
    var TILT = [-4, 2, 4, -2, 3];
    var PER = 3;
    function layout() {
      var W = stage.clientWidth, H = stage.clientHeight;
      var fw = front.offsetWidth, fh = front.offsetHeight, top = H - fh;
      var gap = 12, pw = Math.min(W * .3, 150), ph = pw * .7;
      var s = Math.min(1, (W - 16) / (PER * pw + (PER - 1) * gap));
      var rows = Math.ceil(N / PER);
      var drop = fh * .62;
      /* Centre the closed folder, counting its tab and the certificates peeking out */
      var bh = stage.querySelector('.fo__back').offsetHeight;
      var rest = -Math.max(0, Math.min(H - bh - 13, top - ph * .46)) / 2;
      stage.style.setProperty('--drop', drop + 'px');
      stage.style.setProperty('--rest', rest + 'px');
      cards.forEach(function (c, i) {
        var x, y, r, sc = 1;
        if (open) {
          var area = H - (fh - drop);
          var row = Math.floor(i / PER), inRow = Math.min(PER, N - row * PER), col = i - row * PER;
          var rh = Math.min(ph * s + gap, (area - 12) / rows);
          sc = Math.min(s, (rh - gap * .6) / ph);
          x = W / 2 + (col - (inRow - 1) / 2) * (pw * sc + gap);
          y = Math.max(6, area / 2 - (rows * rh) / 2) + row * rh + rh / 2;
          r = TILT[i % TILT.length];
        } else {
          x = W / 2 + CLOSED[i][0] * fw;
          y = top + rest + ph * .08 - (peek ? 16 : 0);
          r = CLOSED[i][1] * (peek ? 1.3 : 1);
          sc = .86;
        }
        c.style.width = pw + 'px';
        c.style.height = ph + 'px';
        c.style.transform = 'translate(' + (x - pw / 2) + 'px,' + (y - ph / 2) + 'px) rotate(' + r + 'deg) scale(' + sc + ')';
        c.style.transitionDelay = open ? (i * 50) + 'ms' : ((N - 1 - i) * 25) + 'ms';
      });
    }
    function setOpen(v) {
      open = v;
      root.classList.toggle('is-open', v);
      lamp(root, v);
      front.setAttribute('aria-expanded', String(v));
      front.setAttribute('aria-label', v ? 'Close the certificates folder' : 'Open the certificates folder');
      closeBtn.hidden = !v;
      cards.forEach(function (c) { c.tabIndex = v ? 0 : -1; });
      if (!v) showView(false);
      layout();
      if (v && root.contains(document.activeElement)) cards[0].focus({ preventScroll: true });
    }
    function showView(on, i) {
      root.classList.toggle('is-viewing', !!on);
      if (!on) { if (!view.hidden) { view.hidden = true; if (open) cards[cur].focus({ preventScroll: true }); } return; }
      cur = (i + N) % N;
      var k = CERTS[cur];
      doc.style.setProperty('--c', k.c);
      doc.innerHTML =
        '<span class="fo__doc-top mono"><span>Google · Coursera</span><span>' + (cur + 1) + ' / ' + N + '</span></span>' +
        '<span class="fo__doc-body"><small class="mono">' + esc(k.date) + '</small><b>' + esc(k.title) + '</b><span>' + esc(k.kind) + '</span></span>' +
        '<span class="fo__doc-foot"><a class="fo__verify mono" href="' + esc(VERIFY + k.id) + '" target="_blank" rel="noopener">Verify on Coursera ↗</a>' + seal(k.c) + '</span>';
      doc.classList.remove('is-in'); void doc.offsetWidth; doc.classList.add('is-in');
      if (view.hidden) { view.hidden = false; document.getElementById('fo-x').focus({ preventScroll: true }); }
    }

    front.addEventListener('click', function () { setOpen(!open); });
    closeBtn.addEventListener('click', function () { setOpen(false); front.focus({ preventScroll: true }); });
    box.addEventListener('click', function (e) {
      var c = e.target.closest('.fo__ph');
      if (!c) return;
      if (!open) setOpen(true); else showView(true, +c.dataset.i);
    });
    view.addEventListener('click', function (e) {
      var n = e.target.closest('[data-fo]');
      if (n) showView(true, cur + +n.dataset.fo);
      else if (e.target.closest('#fo-x') || e.target === view) showView(false);
    });
    root.addEventListener('keydown', function (e) {
      if (!view.hidden) {
        if (e.key === 'ArrowRight') { e.preventDefault(); showView(true, cur + 1); }
        else if (e.key === 'ArrowLeft') { e.preventDefault(); showView(true, cur - 1); }
        else if (e.key === 'Escape') showView(false);
      } else if (e.key === 'Escape' && open) { setOpen(false); front.focus({ preventScroll: true }); }
    });
    [front, box].forEach(function (el) {
      el.addEventListener('pointerenter', function () { if (!open) { peek = true; layout(); } });
      el.addEventListener('pointerleave', function () { if (peek) { peek = false; layout(); } });
    });
    front.addEventListener('focus', function () { if (!open) { peek = true; layout(); } });
    front.addEventListener('blur', function () { if (peek) { peek = false; layout(); } });
    if ('ResizeObserver' in window) new ResizeObserver(layout).observe(stage); else window.addEventListener('resize', layout);
    layout();
  })();

  /* ======================================================================
     Pixel pad: a 24 × 24 grid, six colors, an eraser, and save as a PNG
     ====================================================================== */
  (function () {
    var cv = document.getElementById('pd-canvas');
    if (!cv) return;
    var root = document.getElementById('pd');
    var g = cv.getContext('2d');
    var N = 24, S = cv.width / N;
    var COLORS = ['#111927', '#F04438', '#F79009', '#FFC700', '#1F957A', '#2E90FA'];
    var px = new Array(N * N).fill(null);
    var color = COLORS[0], erase = false, hover = -1, down = false;
    /* A first drawing: a small sailboat */
    var SEED = [
      '........................',
      '........................',
      '........................',
      '...........krrr.........',
      '...........krrr.........',
      '...........ky...........',
      '...........kyy..........',
      '...........kyyy.........',
      '..........okyyyy........',
      '.........ookyyyyy.......',
      '........oookyyyyyy......',
      '.......ooookyyyyyyy.....',
      '......oooookyyyyyyyy....',
      '.....ooooookyyyyyyyyy...',
      '....oooooookyyyyyyyyy...',
      '...........k............',
      '...kkkkkkkkkkkkkkkkkk...',
      '....kkkkkkkkkkkkkkkk....',
      '.....kkkkkkkkkkkkkk.....',
      '........................',
      '.bb...bbb...bbb...bbb...',
      '...bbb...bbb...bbb...bb.',
      '........................',
      '........................'
    ];
    var MAP = { k: '#111927', y: '#FFC700', r: '#F04438', o: '#F79009', b: '#2E90FA' };
    SEED.forEach(function (row, y) { for (var x = 0; x < N; x++) if (MAP[row[x]]) px[y * N + x] = MAP[row[x]]; });

    function draw() {
      /* The paper stays light in both themes, so every color reads */
      for (var i = 0; i < px.length; i++) {
        var x = i % N, y = Math.floor(i / N);
        g.fillStyle = px[i] || ((x + y) % 2 ? '#F1F0EC' : '#FAF9F6');
        g.fillRect(x * S, y * S, S, S);
      }
      if (hover > -1) {
        g.strokeStyle = erase ? '#F04438' : '#111927';
        g.lineWidth = 2;
        g.strokeRect((hover % N) * S + 1, Math.floor(hover / N) * S + 1, S - 2, S - 2);
      }
    }
    function at(e) {
      var r = cv.getBoundingClientRect();
      var x = Math.floor((e.clientX - r.left) / r.width * N), y = Math.floor((e.clientY - r.top) / r.height * N);
      return x < 0 || y < 0 || x >= N || y >= N ? -1 : y * N + x;
    }
    cv.addEventListener('pointerdown', function (e) {
      var i = at(e);
      if (i < 0) return;
      down = true;
      cv.setPointerCapture(e.pointerId);
      px[i] = erase ? null : color;
      draw();
    });
    cv.addEventListener('pointermove', function (e) {
      hover = at(e);
      if (down && hover > -1) px[hover] = erase ? null : color;
      draw();
    });
    function up() { down = false; }
    cv.addEventListener('pointerup', up);
    cv.addEventListener('pointercancel', up);
    cv.addEventListener('pointerleave', function () { hover = -1; draw(); });

    var pal = document.getElementById('pd-pal');
    var eraseBtn = root.querySelector('[data-act="erase"]');
    pal.innerHTML = COLORS.map(function (c, i) {
      return '<button type="button" role="radio" aria-checked="' + (i === 0) + '" aria-label="Color ' + c + '" data-c="' + c + '" style="--c:' + c + '"></button>';
    }).join('');
    function setErase(v) { erase = v; eraseBtn.setAttribute('aria-pressed', String(v)); cv.dataset.tool = v ? 'erase' : 'pen'; }
    pal.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      color = b.dataset.c;
      pal.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-checked', String(x === b)); });
      setErase(false);
    });
    root.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (!b) return;
      if (b.dataset.act === 'erase') setErase(!erase);
      else if (b.dataset.act === 'clear') { px.fill(null); draw(); }
      else if (b.dataset.act === 'save') save();
    });
    function save() {
      var c = document.createElement('canvas'), k = 16;
      c.width = N * k; c.height = N * k;
      var x2 = c.getContext('2d');
      px.forEach(function (p, i) { if (p) { x2.fillStyle = p; x2.fillRect((i % N) * k, Math.floor(i / N) * k, k, k); } });
      var a = document.createElement('a');
      a.href = c.toDataURL('image/png');
      a.download = 'pixel-pad.png';
      a.click();
    }
    setErase(false);
    draw();
  })();
})();
