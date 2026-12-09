/*
  Unified Admission Platform (UAP): live kits for the case study.
  Pixel art carries the ideas; outlines carry the layouts; nothing here is a
  screenshot of the real product. Sample content is made up.

    uap-method     the sprint loop, and where AI and our own skills came in
    uap-personas   three people the platform is designed for, with drawn avatars
    uap-benchmark  seven admission systems, side by side
    uap-research   the five research methods and who each one listened to
    uap-journey    the student journey as a map: doing, thinking, feeling, pain, design
    uap-layouts    back-office page structure, as outlines only
    uap-student    two student screens, rebuilt in code with sample data
    uap-insights   after launch: a Clarity heatmap before and after, and tickets (illustrative)
*/
(function () {
  'use strict';

  window.KITS = window.KITS || {};
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function px(name, cls) { return window.PX ? window.PX.svg(name, cls) : ''; }
  function mx(name) { return window.PX ? window.PX.matrix(name) : ''; }

  function inView(el, cb, t) {
    if (!('IntersectionObserver' in window)) { cb(true); return; }
    new IntersectionObserver(function (en) { cb(en[0].isIntersecting); }, { threshold: t || .3 }).observe(el);
  }

  function tabs(name, items, cur) {
    return '<div class="u-tabs" role="tablist" data-tabs="' + name + '">' + items.map(function (it) {
      return '<button type="button" role="tab" data-v="' + it[0] + '" aria-selected="' + (it[0] === cur) + '">' + it[1] + '</button>';
    }).join('') + '</div>';
  }
  function wireTabs(root, name, onPick) {
    var g = root.querySelector('[data-tabs="' + name + '"]');
    g.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b) return;
      g.querySelectorAll('button').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
      onPick(b.dataset.v);
    });
  }

  /* ======================================================================
     Method: agile sprints, user-centred, AI-assisted
     ====================================================================== */
  var STATIONS = [
    ['search', 'Discover', 'Interviews with the universities, student conversations online, benchmarks.'],
    ['target', 'Define', 'Personas, journeys and the requirements of every entity, in one backlog.'],
    ['grid', 'Design', 'From outlines to Platforms Code components, with every case and state covered.'],
    ['users', 'Test', 'Usability tests with students in Maze, then fix what they showed.'],
    ['layers', 'Build', 'Handed off each sprint, then reviewed in the build with the developers.'],
    ['chart', 'Measure', 'Clarity, Analytics and support tickets after release feed the next sprint.']
  ];
  var AI = [
    ['bulb', 'AI for ideas', 'Explored directions and edge cases faster at the start of each feature.'],
    ['doc', 'A content skill', 'Our own AI skill that drafts and checks screen copy, help text and messages in one voice, in Arabic and English.'],
    ['eye', 'A design review skill', 'Our own AI skill that reviews a design against our checklist: states, accessibility and Platforms Code components.'],
    ['gov', 'Platforms Code', 'The platform uses the Digital Government Authority identity and the Platforms Code components.']
  ];

  window.KITS['uap-method'] = {
    html: function () {
      return '<div class="u-method">' +
        '<div class="u-loop">' +
          '<ol class="u-loop__list">' + STATIONS.map(function (s, i) {
            return '<li class="u-st" data-i="' + i + '"><span class="u-st__ic">' + mx(s[0]) + '</span>' +
              '<span class="u-st__n mono">' + String(i + 1).padStart(2, '0') + '</span><b>' + s[1] + '</b><span class="u-st__d">' + s[2] + '</span></li>';
          }).join('') + '</ol>' +
          '<p class="u-loop__back mono">' + px('arrow-right', 'u-flip') + 'Every two weeks, back to the start</p>' +
        '</div>' +
        '<ul class="u-ai">' + AI.map(function (a) {
          return '<li><span class="u-ai__ic">' + px(a[0]) + '</span><b>' + a[1] + '</b><span>' + a[2] + '</span></li>';
        }).join('') + '</ul>' +
      '</div>';
    },
    init: function (root) {
      var st = root.querySelectorAll('.u-st');
      var i = 0, timer = null;
      function step() {
        st.forEach(function (s, n) { s.classList.toggle('is-on', n === i); });
        i = (i + 1) % st.length;
      }
      st.forEach(function (s, n) { s.addEventListener('mouseenter', function () { clearInterval(timer); timer = null; i = n; step(); }); });
      inView(root, function (v) {
        clearInterval(timer); timer = null;
        if (v && !reduced) { step(); timer = setInterval(step, 1600); }
        else if (v) st.forEach(function (s) { s.classList.add('is-on'); });
      });
    }
  };

  /* ======================================================================
     Personas, with drawn avatars (no real people)
     ====================================================================== */
  var SKIN = { a: '#EDBE95', b: '#C68A5E', c: '#E2A77C' };
  function eyes(y, x1, x2) {
    return '<circle cx="' + x1 + '" cy="' + y + '" r="1.9" fill="#1F2A37"/><circle cx="' + x2 + '" cy="' + y + '" r="1.9" fill="#1F2A37"/>';
  }
  function smile(y) { return '<path d="M43 ' + y + ' Q48 ' + (y + 4) + ' 53 ' + y + '" fill="none" stroke="#7A3E22" stroke-width="1.7" stroke-linecap="round"/>'; }
  function cheeks(y) { return '<circle cx="39" cy="' + y + '" r="2.6" fill="#F08C78" opacity=".3"/><circle cx="57" cy="' + y + '" r="2.6" fill="#F08C78" opacity=".3"/>'; }
  var AVATARS = {
    /* The applicant: a secondary-school student in a hijab, phone in hand */
    student: function (c) {
      return '<path d="M12 96 C12 76 29 66 48 66 C67 66 84 76 84 96 Z" fill="#1F2A37"/>' +
        '<path d="M48 15 C29 15 23 31 23 46 C23 58 26 66 20 75 C33 81 63 81 76 75 C70 66 73 58 73 46 C73 31 67 15 48 15 Z" fill="' + c + '"/>' +
        '<ellipse cx="48" cy="47" rx="14" ry="17" fill="' + SKIN.a + '"/>' +
        '<path d="M33 42 C35 31 41 27 48 27 C55 27 61 31 63 42 C59 35 54 33 48 33 C42 33 37 35 33 42 Z" fill="' + c + '"/>' +
        '<path d="M30 70 C38 74 58 74 66 70" fill="none" stroke="rgba(0,0,0,.18)" stroke-width="1.5"/>' +
        eyes(48, 42, 54) + cheeks(53) + smile(55) +
        '<rect x="59" y="70" width="15" height="23" rx="3.5" fill="#111927"/><rect x="61.5" y="73" width="10" height="15" rx="1.5" fill="#F5BD02"/>' +
        '<ellipse cx="62" cy="88" rx="6.5" ry="5" fill="' + SKIN.a + '"/>';
    },
    /* The admissions officer: ghutra and agal, glasses, a folder of programs */
    officer: function (c) {
      return '<path d="M12 96 C12 76 29 66 48 66 C67 66 84 76 84 96 Z" fill="#FBFBFA" stroke="#D2D6DB" stroke-width="1.2"/>' +
        '<path d="M43 66 L48 76 L53 66" fill="none" stroke="#C9CDD2" stroke-width="1.4"/>' +
        '<path d="M48 13 C28 13 21 30 21 45 C21 60 19 71 13 84 L31 86 C33 72 34 63 34 52 L62 52 C62 63 63 72 65 86 L83 84 C77 71 75 60 75 45 C75 30 68 13 48 13 Z" fill="#FFFFFF" stroke="#D2D6DB" stroke-width="1.2"/>' +
        '<path d="M25 60 C27 70 27 76 24 83 M71 60 C69 70 69 76 72 83" fill="none" stroke="#E5E7EB" stroke-width="1.4"/>' +
        '<ellipse cx="48" cy="47" rx="13" ry="16" fill="' + SKIN.b + '"/>' +
        '<path d="M34 39 Q48 31 62 39 L62 35 Q48 27 34 35 Z" fill="#FFFFFF"/>' +
        '<path d="M26 27 Q48 15 70 27" fill="none" stroke="#111927" stroke-width="3.6" stroke-linecap="round"/>' +
        '<path d="M27 32 Q48 21 69 32" fill="none" stroke="#111927" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M35 51 C35 62 42 66 48 66 C54 66 61 62 61 51 C58 57 54 59 48 59 C42 59 38 57 35 51 Z" fill="#2A1E18"/>' +
        '<path d="M42 54.5 Q48 51.5 54 54.5 Q48 56 42 54.5 Z" fill="#2A1E18"/>' +
        '<rect x="37" y="43" width="9.5" height="7.5" rx="2.2" fill="rgba(255,255,255,.25)" stroke="#111927" stroke-width="1.6"/>' +
        '<rect x="49.5" y="43" width="9.5" height="7.5" rx="2.2" fill="rgba(255,255,255,.25)" stroke="#111927" stroke-width="1.6"/>' +
        '<path d="M46.5 46 L49.5 46" stroke="#111927" stroke-width="1.6"/>' +
        eyes(46.8, 41.8, 54.2) +
        '<rect x="14" y="74" width="23" height="18" rx="2.5" fill="' + c + '"/><path d="M14 77 L22 77 L24 74" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.4"/>' +
        '<rect x="18" y="81" width="14" height="2" rx="1" fill="rgba(255,255,255,.55)"/><rect x="18" y="85" width="9" height="2" rx="1" fill="rgba(255,255,255,.55)"/>';
    },
    /* The platform admin: headset on, a laptop open on every entity */
    admin: function (c) {
      return '<path d="M12 96 C12 76 29 66 48 66 C67 66 84 76 84 96 Z" fill="' + c + '"/>' +
        '<path d="M40 66 Q48 72 56 66" fill="none" stroke="rgba(255,255,255,.35)" stroke-width="1.6"/>' +
        '<rect x="43" y="56" width="10" height="11" rx="3" fill="' + SKIN.c + '"/>' +
        '<circle cx="34.5" cy="46" r="3.6" fill="' + SKIN.c + '"/><circle cx="61.5" cy="46" r="3.6" fill="' + SKIN.c + '"/>' +
        '<ellipse cx="48" cy="44" rx="14" ry="17" fill="' + SKIN.c + '"/>' +
        '<path d="M33 42 C31 25 40 19 49 19 C59 19 66 26 63 42 C61 33 56 30 48 30 C41 30 36 33 33 42 Z" fill="#231B16"/>' +
        '<path d="M30 46 C30 22 66 22 66 46" fill="none" stroke="#111927" stroke-width="3" stroke-linecap="round"/>' +
        '<rect x="27" y="40" width="7.5" height="12" rx="3.5" fill="#111927"/><rect x="61.5" y="40" width="7.5" height="12" rx="3.5" fill="#111927"/>' +
        '<path d="M30.5 51 Q31 60 41 60" fill="none" stroke="#111927" stroke-width="2" stroke-linecap="round"/><circle cx="42" cy="60" r="2.3" fill="#F5BD02"/>' +
        eyes(45, 42, 54) + cheeks(50) + smile(52) +
        '<path d="M24 73 L72 73 L72 87 L24 87 Z" fill="#D2D6DB"/><circle cx="48" cy="80" r="2.2" fill="#F5BD02"/>' +
        '<path d="M17 87 L79 87 L83 94 L13 94 Z" fill="#9DA4AE"/>';
    }
  };
  function avatar(id, c) {
    return '<svg class="u-pe__svg" viewBox="0 0 96 96" aria-hidden="true">' + AVATARS[id](c) + '</svg>';
  }
  var PERSONAS = [
    { id: 'student', c: '#1B8354', role: 'The applicant', who: 'Finishing secondary school, applying for the first time, often on a phone',
      quote: 'I just want to know which programs I can get into, and not miss a date.',
      goals: ['Pick the programs that fit their grades and interests', 'Know every date before it arrives', 'Get one clear answer, and confirm it'],
      needs: ['Data filled in from government records', 'Plain words for admission terms', 'Status and next step, always visible'],
      pains: ['Many portals, each with its own rules', 'Fear that one wrong choice costs a year', 'Slow pages on a weak connection'] },
    { id: 'officer', c: '#2C5947', role: 'The admissions officer', who: 'Runs admission and registration at a university',
      quote: 'Our criteria have to be right before the cycle opens. There is no time to fix them after.',
      goals: ['Set ranking criteria from the colleges’ needs', 'Send programs to the dean of admission for review', 'Enter interview and test results', 'Update accepted students by grades and extra criteria'],
      needs: ['Send programs and follow their status', 'Notifications and alerts', 'Fast support for questions'],
      pains: ['Little time to set up programs', 'Systems that must connect so results are not delayed'] },
    { id: 'admin', c: '#526E7A', role: 'The platform admin', who: 'Runs the platform for all participating entities',
      quote: 'Thirty entities, thirty sets of rules. I need to see all of it in one place.',
      goals: ['Open and close admission cycles on time', 'Bring entities on board and check their setup', 'Watch progress and step in early'],
      needs: ['One view across every entity', 'A clear trail of who changed what', 'Reports the ministry can read'],
      pains: ['Different rules for every entity', 'Peaks when results are published', 'Requests that arrive by email, not in the system'] }
  ];

  window.KITS['uap-personas'] = {
    html: function () {
      function list(t, items) { return '<div class="u-pe__l"><b class="mono">' + t + '</b><ul>' + items.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>'; }
      return '<div class="u-pe">' + PERSONAS.map(function (p) {
        return '<article class="u-pe__card" style="--c:' + p.c + '">' +
          '<header class="u-pe__h"><span class="u-pe__av">' + avatar(p.id, p.c) + '</span>' +
            '<span><b>' + p.role + '</b><small>' + p.who + '</small></span></header>' +
          '<p class="u-pe__q">“' + p.quote + '”</p>' +
          list('Goals', p.goals) + list('Needs', p.needs) + list('Frustrations', p.pains) +
        '</article>';
      }).join('') + '</div>';
    }
  };

  /* ======================================================================
     Benchmark: seven admission systems
     ====================================================================== */
  var SYS = ['UAE', 'Jordan', 'Oman', 'Egypt', 'UCAS (UK)', 'Common App (US)', 'TACs (Australia)'];
  var ROWS = [
    ['Choices a student can make', ['6', '30', '50', '75', 'Up to 5 universities', 'Up to 20', '6–12'], null],
    ['Application window', ['3 months', '2 weeks', '2 months', '3 weeks', '5 months', '6 months', '2–3 months'], null],
    ['Student data', ['Pulled from the ID, some files attached', 'Typed by the student', 'Typed by the student', 'Typed by the student', 'Typed by hand', 'Typed by hand', 'Typed by hand'], [1, 0, 0, 0, 0, 0, 0]],
    ['Scholarships as a choice', ['Yes', 'No', 'Yes', 'No', 'No', 'No', 'No'], 'yn'],
    ['More than one ranking round', ['Yes', 'Yes', 'Yes', 'No', 'Yes', 'No', 'Yes'], 'yn'],
    ['Stages', ['Apply › Results › Confirm', 'Apply › Results', 'Apply › Results', 'Apply › Results', 'Apply › Shortlist › Results', 'Apply › Individual offers', 'Several rounds'], null],
    ['Appeals', ['In an objection window', 'Yes', 'In an objection window', 'No', 'No', 'No', 'Yes'], null],
    ['Change choices after applying', ['Until it closes', 'No', 'Once', 'No', 'Yes', 'Yes', 'Yes'], null],
    ['Ranking', ['No simulation', 'No simulation', 'No simulation', 'No simulation', 'By each university', 'By each university', 'By each university'], null],
    ['Results announced by', ['Website and text message', 'Website and text message', 'Website and text message', 'Website and text message', 'Website and text message', 'Website and text message', 'Website and text message'], null],
    ['Support', ['Center, email, phone', 'Email only', 'Email only', 'Center, email, phone', 'Center, email, phone, FAQ', 'Center, email, phone, FAQ', 'Center, email, phone, FAQ'], null]
  ];
  var TAKE = [
    ['user', 'Most systems make students type their own data', 'Only one of seven pulled it from an ID. UAP fills it in from government records and asks the student to check it.'],
    ['steps', 'Only one asks students to confirm', 'Apply, results, then confirm. We kept that last step, so a seat is not held by a student who has already gone elsewhere.'],
    ['mail', 'Support is where systems differ most', 'Some offer email only. UAP puts help on every screen and lets a student open a ticket from where the problem is.']
  ];

  window.KITS['uap-benchmark'] = {
    html: function () {
      return '<div class="u-bm">' +
        '<div class="u-bm__scroll" tabindex="0" role="region" aria-label="Benchmark table, scrolls sideways">' +
          '<table class="u-bm__t"><thead><tr><th scope="col"><span class="mono">7 systems</span></th>' + SYS.map(function (s) { return '<th scope="col">' + s + '</th>'; }).join('') + '</tr></thead><tbody>' +
          ROWS.map(function (r) {
            return '<tr><th scope="row">' + r[0] + '</th>' + r[1].map(function (v, i) {
              var cls = r[2] === 'yn' ? (v === 'Yes' ? ' class="is-y"' : ' class="is-n"') : (r[2] && r[2][i] ? ' class="is-y"' : '');
              return '<td' + cls + '>' + (r[2] === 'yn' ? '<i></i>' : '') + v + '</td>';
            }).join('') + '</tr>';
          }).join('') + '</tbody></table>' +
        '</div>' +
        '<ul class="u-take">' + TAKE.map(function (t) { return '<li><span class="u-take__ic">' + px(t[0]) + '</span><b>' + t[1] + '</b><span>' + t[2] + '</span></li>'; }).join('') + '</ul>' +
      '</div>';
    },
    init: function (root) {
      var t = root.querySelector('.u-bm__t');
      t.addEventListener('mouseover', function (e) {
        var c = e.target.closest('td, th');
        if (!c) return;
        var col = c.cellIndex;
        t.querySelectorAll('.is-col').forEach(function (x) { x.classList.remove('is-col'); });
        if (col > 0) t.querySelectorAll('tr').forEach(function (r) { if (r.cells[col]) r.cells[col].classList.add('is-col'); });
      });
      t.addEventListener('mouseleave', function () { t.querySelectorAll('.is-col').forEach(function (x) { x.classList.remove('is-col'); }); });
    }
  };

  /* ======================================================================
     Research: five methods, each with who it listened to
     ====================================================================== */
  var METHODS = [
    ['target', 'Vision sessions', 'With the project owners, to set the goals and what success looks like.', 'Project owners'],
    ['users', 'Surveys and interviews', 'With representatives of the participating universities.', 'Universities'],
    ['grid', 'Benchmarks', 'Seven admission systems, in the region and worldwide.', 'Other systems'],
    ['quote', 'Social listening', 'Student conversations on social media, to hear the problems in their own words.', 'Students'],
    ['eye', 'Flow review', 'An existing scholarship application flow, to see what to keep and what to fix.', 'Existing flow']
  ];

  window.KITS['uap-research'] = {
    html: function () {
      return '<ol class="u-rs">' + METHODS.map(function (m, i) {
        return '<li class="u-rs__it">' +
          '<span class="u-rs__top"><span class="u-rs__ic">' + mx(m[0]) + '</span><span class="mono u-rs__n">' + String(i + 1).padStart(2, '0') + '</span></span>' +
          '<b>' + m[1] + '</b><span class="u-rs__d">' + m[2] + '</span>' +
          '<span class="u-rs__who mono">' + px('user') + m[3] + '</span>' +
        '</li>';
      }).join('') + '</ol>';
    }
  };

  /* ======================================================================
     Journey: six stages. Pick one to see the student, the problem, the fix
     ====================================================================== */
  var STAGES = [
    { ic: 'play', t: 'Welcome', mood: ['Unsure', 0], doing: 'Signs in and looks for where to start', think: 'Where do I even begin?', pain: 'Rules and dates spread over many sites', fix: 'A welcome screen with a short video, the timeline and the FAQ, before anything is asked' },
    { ic: 'user', t: 'Check data', mood: ['Doubtful', 0], doing: 'Reviews personal data, contact and address', think: 'Is this right? What if it’s not?', pain: 'Data that does not match, and no way to fix it here', fix: 'Data filled in from government records, an update button, and a support request from the same screen' },
    { ic: 'list', t: 'Choose programs', mood: ['Anxious', -1], doing: 'Compares programs and orders the choices', think: 'What if I put them in the wrong order?', pain: 'Admission terms that read like regulations', fix: 'Plain criteria on every program, and a list that is easy to reorder' },
    { ic: 'check', t: 'Submit', mood: ['Relieved', 1], doing: 'Reviews everything and submits', think: 'Done. I think.', pain: 'Not sure the application went through', fix: 'A summary before submitting and a clear confirmation after' },
    { ic: 'clock', t: 'Wait for results', mood: ['Impatient', -1], doing: 'Checks the status again and again', think: 'Why is it taking so long?', pain: 'Silence between submitting and results', fix: 'Status on the home screen, and a text and an email when something changes' },
    { ic: 'star', t: 'Confirm', mood: ['Excited', 1], doing: 'Accepts the offer before the deadline', think: 'I got in!', pain: 'Missing the confirmation deadline', fix: 'One main action and the time left, on every screen until it is done' }
  ];
  var MOOD = { '-1': 'neg', '0': 'mid', '1': 'pos' };

  /* The map: stages across, and for each one what the student does, thinks
     and feels, what got in the way, and what we designed. */
  var Y = { pos: 20, mid: 50, neg: 80 };
  window.KITS['uap-journey'] = {
    html: function () {
      var n = STAGES.length;
      function row(label, cls, fn) {
        return '<div class="u-jm__lab mono">' + label + '</div>' +
          STAGES.map(function (s, i) { return '<div class="u-jm__cell ' + cls + '" data-c="' + i + '">' + fn(s, i) + '</div>'; }).join('');
      }
      var pts = STAGES.map(function (s, i) { return [(i + .5) * 100, Y[MOOD[s.mood[1]]]]; });
      var d = 'M' + pts[0][0] + ' ' + pts[0][1] + pts.slice(1).map(function (p, i) {
        var q = pts[i];
        return ' C' + (q[0] + 50) + ' ' + q[1] + ' ' + (p[0] - 50) + ' ' + p[1] + ' ' + p[0] + ' ' + p[1];
      }).join('');
      return '<div class="u-jm">' +
        '<div class="u-jm__scroll" tabindex="0" aria-label="Student journey map">' +
          '<div class="u-jm__grid" style="--n:' + n + '">' +
            '<div class="u-jm__lab u-jm__lab--head mono">Stage</div>' +
            STAGES.map(function (s, i) {
              return '<div class="u-jm__stage" data-c="' + i + '"><span class="u-jm__dot">' + px(s.ic) + '</span>' +
                '<span class="mono u-jm__n">' + String(i + 1).padStart(2, '0') + '</span><b>' + s.t + '</b></div>';
            }).join('') +
            row('Doing', 'u-jm__do', function (s) { return '<p>' + s.doing + '</p>'; }) +
            row('Thinking', 'u-jm__think', function (s) { return '<p>“' + s.think + '”</p>'; }) +
            '<div class="u-jm__lab mono">Feeling</div>' +
            '<div class="u-jm__feel" aria-hidden="true">' +
              '<span class="u-jm__axis mono"><i>Good</i><i>Bad</i></span>' +
              '<svg viewBox="0 0 ' + n * 100 + ' 100" preserveAspectRatio="none"><line x1="0" y1="50" x2="' + n * 100 + '" y2="50" class="u-jm__base"/>' +
                '<path d="' + d + '" class="u-jm__curve"/></svg>' +
              STAGES.map(function (s, i) {
                return '<span class="u-jm__pt' + (s.mood[1] < 0 ? ' u-jm__pt--up' : '') + '" data-c="' + i + '" style="--i:' + i + ';--x:' + ((i + .5) / n * 100) + '%;--y:' + Y[MOOD[s.mood[1]]] + '%">' +
                  '<i class="is-' + MOOD[s.mood[1]] + '"></i><span class="u-jy__mood is-' + MOOD[s.mood[1]] + '">' + s.mood[0] + '</span></span>';
              }).join('') +
            '</div>' +
            '<p class="u-jm__sr">' + STAGES.map(function (s) { return s.t + ': ' + s.mood[0].toLowerCase(); }).join('. ') + '.</p>' +
            row('Pain points', 'u-jm__pain', function (s) { return '<p>' + s.pain + '</p>'; }) +
            row('What we designed', 'u-jm__fix', function (s) { return '<p>' + s.fix + '</p>'; }) +
          '</div>' +
        '</div>' +
        '<p class="u-jm__hint mono">' + px('arrow-right') + 'Swipe to see all six stages</p>' +
      '</div>';
    },
    init: function (root) {
      var grid = root.querySelector('.u-jm__grid');
      var on = null;
      function col(c) {
        if (c === on) return;
        on = c;
        grid.querySelectorAll('[data-c]').forEach(function (e) { e.classList.toggle('is-col', e.dataset.c === c); });
        grid.classList.toggle('is-focus', c !== null);
      }
      grid.addEventListener('mouseover', function (e) { var t = e.target.closest('[data-c]'); col(t ? t.dataset.c : null); });
      grid.addEventListener('mouseleave', function () { col(null); });
      var map = root.querySelector('.u-jm');
      inView(map, function (v) { if (v) map.classList.add('is-in'); }, .25);
    }
  };

  /* ======================================================================
     Back-office layouts, as outlines. Sample content only.
     ====================================================================== */
  function z(n, cls, inner) { return '<div class="u-z ' + cls + '" data-z="' + n + '"><i class="u-z__n">' + n + '</i>' + inner + '</div>'; }
  function line(w) { return '<span class="u-ln" style="width:' + w + '%"></span>'; }
  function kv(k) { return '<div class="u-kv"><span class="u-ic"></span><span>' + k + '</span>' + line(30) + '</div>'; }
  function side() {
    return z(1, 'u-wf__side', '<span class="u-box u-box--logo">Logo</span><span class="u-box"></span><span class="u-box"></span><span class="u-box"></span><span class="u-sp"></span><span class="u-box"></span><span class="u-box u-box--round"></span>');
  }
  function nav(crumbs) {
    return z(2, 'u-wf__nav', '<span class="u-box u-box--sm" title="Side bar toggle"></span><span class="u-crumbs">' + crumbs.join('<i>‹</i>') + '</span>');
  }
  function btn(t, primary) { return '<span class="u-btn' + (primary ? ' u-btn--p' : '') + '">' + t + '</span>'; }

  var LAYOUTS = {
    decision: {
      label: 'Review a request',
      html: function () {
        return side() + '<div class="u-wf__main">' +
          nav(['Dashboard', 'Requests', 'Request details']) +
          z(3, 'u-wf__head', '<b>Review request #10482</b><span class="u-row"><span class="u-chip">Applicant name</span><span class="u-chip">Status: In review</span><span class="u-chip">Submitted on</span></span>') +
          '<div class="u-wf__cols">' +
            '<div class="u-wf__col">' +
              z(4, 'u-card', '<b class="u-card__t">Program details</b>' + kv('Program name') + kv('Entity') + kv('Degree') + kv('Study length') + kv('Start date')) +
              z(5, 'u-card', '<b class="u-card__t">Entered by the student</b>' + kv('GPA') + kv('Aptitude test') + kv('Employer') + kv('Recommendation letter')) +
              z(6, 'u-card', '<b class="u-card__t">Decision</b><div class="u-radio"><i class="is-on"></i><span><b>Approve</b>' + line(70) + '</span></div><div class="u-radio"><i></i><span><b>Return for changes</b>' + line(80) + '</span></div>') +
            '</div>' +
            z(7, 'u-wf__files', '<div class="u-acc"><span>Admission conditions</span><span class="u-ic"></span></div><div class="u-acc"><span>Student file</span><span class="u-ic"></span></div>' +
              '<div class="u-acc u-acc--open"><div class="u-acc__h"><span>Attachment 1</span><span class="u-tool"><i></i><i></i><i></i><i></i></span></div>' +
                '<div class="u-doc"><span class="u-doc__pg">' + line(60) + line(90) + line(85) + line(40) + '<span class="u-sp"></span>' + line(70) + line(88) + line(55) + '</span></div></div>' +
              '<div class="u-acc"><span>Attachment 2</span><span class="u-ic"></span></div>') +
          '</div>' +
          z(8, 'u-wf__foot', btn('Back') + '<span class="u-sp"></span>' + btn('Confirm review', true)) +
        '</div>';
      },
      legend: [
        ['Side bar', 'The platform’s sections as icons. Help and the profile sit at the bottom.'],
        ['Nav bar', 'Opens and closes the side bar, then breadcrumbs, so reviewers always know where they are.'],
        ['Page header', 'Request number, applicant, status and date stay at the top of the page.'],
        ['Program data', 'What the student applied for.'],
        ['What the student entered', 'Read-only, next to the program, so the two can be compared without switching pages.'],
        ['Decision', 'Only the options this case allows, each saying what happens next.'],
        ['Files', 'The conditions, the student file and every attachment open beside the data, never in a new tab.'],
        ['Action bar', 'Back on one side, the confirming action on the other, always at the bottom.']
      ]
    },
    settings: {
      label: 'Set up a program',
      html: function () {
        var steps = ['Basic details', 'Admission conditions', 'Seats', 'Exceptions', 'Fees', 'Review'];
        return side() + '<div class="u-wf__main">' +
          nav(['Dashboard', 'Programs', 'Set up a program']) +
          '<div class="u-wf__cols u-wf__cols--set">' +
            z(3, 'u-wf__ctx', '<b>Program name</b><small>College · City</small>' + kv('Last updated') + kv('Qualification') + kv('Status') +
              '<ol class="u-steps">' + steps.map(function (s, i) { return '<li' + (i === 0 ? ' class="is-on"' : '') + '><i>' + (i + 1) + '</i><span>' + s + '</span></li>'; }).join('') + '</ol>') +
            '<div class="u-wf__form">' +
              z(4, 'u-intro', '<b>Basic details</b>' + line(80) + line(55)) +
              z(5, 'u-groups', '<div class="u-grp"><b>Tracks that can apply</b><div class="u-checks"><span><i class="is-on"></i>General</span><span><i></i>Sharia</span><span><i class="is-on"></i>Health</span><span><i></i>Engineering</span></div></div>' +
                '<div class="u-grp"><div class="u-tg"><b>General admission</b><i class="is-on"></i></div><div class="u-nest"><span class="u-fld">Number of seats</span><span class="u-fld">Minimum score</span></div></div>' +
                '<div class="u-grp"><div class="u-tg"><b>Applicants with disabilities</b><i class="is-on"></i></div><div class="u-nest"><span class="u-fld">Number of seats</span></div></div>' +
                '<div class="u-grp"><div class="u-tg"><b>Set a study start date</b><i></i></div></div>' +
                '<div class="u-grp"><b>Declaration text</b><span class="u-rte"><span class="u-tool"><i></i><i></i><i></i></span></span></div>') +
            '</div>' +
          '</div>' +
          z(6, 'u-wf__foot', btn('Back') + '<span class="u-sp"></span>' + btn('Save as draft') + btn('Next', true)) +
        '</div>';
      },
      legend: [
        ['Side bar', 'The same on every page of the back office.'],
        ['Nav bar', 'Side bar toggle and breadcrumbs, as on every page.'],
        ['Context panel', 'What is being set up, its status, and the six steps, so long setups never feel endless.'],
        ['Step intro', 'A title and one line on what this step decides.'],
        ['Setting groups', 'Related settings together. A switch opens its own fields only when it is on, so most entities see a short form.'],
        ['Action bar', 'Back, save as draft, and next. Long setups can be left and picked up later.']
      ]
    }
  };

  window.KITS['uap-layouts'] = {
    html: function () {
      return '<div class="u-lay">' +
        tabs('lay', [['decision', LAYOUTS.decision.label], ['settings', LAYOUTS.settings.label]], 'decision') +
        '<div class="u-lay__grid">' +
          '<div class="u-lay__view"><div class="u-wf">' + LAYOUTS.decision.html() + '</div><span class="u-lay__sizer"></span></div>' +
          '<ol class="u-leg">' + legend('decision') + '</ol>' +
        '</div>' +
        '<p class="u-note mono">Outlines only, with made-up labels in English. The real back office is in Arabic; this shows its structure, not its screens.</p>' +
      '</div>';
      function legend(k) { return LAYOUTS[k].legend.map(function (l, i) { return '<li data-z="' + (i + 1) + '"><i>' + (i + 1) + '</i><span><b>' + l[0] + '</b>' + l[1] + '</span></li>'; }).join(''); }
    },
    init: function (root) {
      var view = root.querySelector('.u-lay__view');
      var wf = root.querySelector('.u-wf');
      var sizer = root.querySelector('.u-lay__sizer');
      var leg = root.querySelector('.u-leg');
      var narrow = window.matchMedia('(max-width: 760px)');
      var W = 960, io = null;
      function fit() {
        /* On a phone the outline keeps a readable size and scrolls sideways */
        var s = narrow.matches ? .62 : Math.min(1, view.clientWidth / W);
        wf.style.transform = 'scale(' + s + ')';
        sizer.style.width = Math.ceil(W * s) + 'px';
        view.style.height = Math.ceil(wf.offsetHeight * s) + 'px';
        watch();
      }
      function hl(n) {
        root.querySelectorAll('.u-z, .u-leg li').forEach(function (e) { e.classList.toggle('is-hl', n !== null && e.dataset.z === String(n)); });
        wf.classList.toggle('is-focus', n !== null);
      }
      function showZone(n) {
        var z = wf.querySelector('.u-z[data-z="' + n + '"]');
        if (!z || view.scrollWidth <= view.clientWidth) return;
        var zr = z.getBoundingClientRect(), vr = view.getBoundingClientRect();
        view.scrollTo({ left: view.scrollLeft + zr.left - vr.left - 12, behavior: reduced ? 'auto' : 'smooth' });
      }
      /* Phone: the notes are a swipeable row; the note in view lights its zone */
      function watch() {
        if (io) { io.disconnect(); io = null; }
        if (!narrow.matches || !('IntersectionObserver' in window)) return;
        io = new IntersectionObserver(function (en) {
          en.forEach(function (e) { if (e.isIntersecting) { hl(e.target.dataset.z); showZone(e.target.dataset.z); } });
        }, { root: leg, threshold: .75 });
        leg.querySelectorAll('li').forEach(function (li) { io.observe(li); });
      }
      root.addEventListener('mouseover', function (e) { if (narrow.matches) return; var t = e.target.closest('[data-z]'); hl(t ? t.dataset.z : null); });
      root.addEventListener('mouseleave', function () { if (!narrow.matches) hl(null); });
      wf.addEventListener('click', function (e) {
        if (!narrow.matches) return;
        var t = e.target.closest('.u-z');
        if (!t) return;
        var li = leg.querySelector('li[data-z="' + t.dataset.z + '"]');
        if (li) leg.scrollTo({ left: li.offsetLeft - leg.offsetLeft, behavior: reduced ? 'auto' : 'smooth' });
      });
      wireTabs(root, 'lay', function (k) {
        wf.innerHTML = LAYOUTS[k].html();
        leg.innerHTML = LAYOUTS[k].legend.map(function (l, i) { return '<li data-z="' + (i + 1) + '"><i>' + (i + 1) + '</i><span><b>' + l[0] + '</b>' + l[1] + '</span></li>'; }).join('');
        leg.scrollLeft = 0; view.scrollLeft = 0;
        fit();
      });
      window.addEventListener('resize', fit);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
      fit();
    }
  };

  /* ======================================================================
     Student screens, rebuilt in code with sample data
     ====================================================================== */
  function appTop() {
    return '<div class="u-app__top"><b class="u-app__logo">قبول</b><span class="u-app__tools">' +
      '<span class="u-app__pill">' + px('user') + 'حسابي</span><span class="u-app__pill">' + px('globe') + 'English</span>' +
      '<span class="u-app__ib" title="Accessibility">' + px('a11y') + '</span><span class="u-app__ib" title="Dark mode">' + px('moon') + '</span><span class="u-app__ib" title="Support">' + px('phone') + '</span>' +
    '</span></div>';
  }
  function card(ic, t, d) { return '<div class="u-app__li"><span class="u-app__lic">' + px(ic) + '</span><span><b>' + t + '</b><small>' + d + '</small></span><span class="u-app__go">' + px('arrow-right', 'u-flip') + '</span></div>'; }
  function field(ic, label, value) { return '<div class="u-app__f"><span class="u-app__fic">' + px(ic) + '</span><span><small>' + label + '</small><b>' + value + '</b></span></div>'; }

  var SCREENS = {
    welcome: function () {
      var orbit = ['star', 'doc', 'globe', 'chart', 'bulb', 'target', 'layers', 'users'];
      return appTop() + '<div class="u-app__body u-app__body--welcome">' +
        '<div class="u-orbit"><i></i><i></i><i></i><span class="u-orbit__c">قبول</span>' +
          '<span class="u-orbit__ring">' + orbit.map(function (o, i) { return '<span class="u-orbit__it" style="--a:' + (i * 45) + 'deg">' + px(o) + '</span>'; }).join('') + '</span></div>' +
        '<h4>مرحبًا بك</h4><p class="u-app__sub">لنبدأ معًا مشوارك في الحصول على قبول</p>' +
        '<div class="u-app__list">' + card('play', 'فيديو تعليمي', 'تعرّف على طريقة التسجيل وإضافة الرغبات بخطوات سهلة.') +
          card('clock', 'الجدول الزمني للقبول', 'تعرّف على أهم المواعيد لتكون جاهزًا لكل مرحلة.') +
          card('quote', 'الأسئلة الشائعة', 'إجابات عن أكثر ما يسأل عنه المتقدمون.') + '</div>' +
      '</div><div class="u-app__foot"><button type="button" class="md-btn">' + '<span>ابدأ رحلة التقديم</span></button></div>';
    },
    verify: function () {
      return appTop() + '<div class="u-app__head"><b>تحقق من بياناتك</b><small>تأكد من صحة بياناتك قبل متابعة التسجيل.</small></div>' +
        '<div class="u-app__body">' +
          '<section class="u-app__card"><header><b>البيانات الشخصية</b><span class="u-app__act">' + px('download') + 'تحديث البيانات</span></header><small>جُلبت من السجلات الحكومية. إن وجدت خطأ، حدّث بياناتك.</small>' +
            '<div class="u-app__grid">' + field('user', 'الاسم الرباعي', 'طالب تجريبي') + field('pin', 'الجنسية', 'سعودي') + field('clock', 'تاريخ الميلاد', '01/01/2007') + field('user', 'الجنس', 'ذكر') + '</div></section>' +
          '<section class="u-app__card"><header><b>بيانات التواصل</b></header><small>نرسل عليها الإشعارات والمستجدات.</small>' +
            '<div class="u-app__row">' + field('phone', 'رقم الجوال', 'لم يُسترد رقم الجوال') + '<span class="u-app__act">' + px('plus') + 'إضافة</span></div>' +
            '<div class="u-app__row">' + field('mail', 'البريد الإلكتروني', 'لم يُسترد البريد الإلكتروني') + '<span class="u-app__act">' + px('plus') + 'إضافة</span></div></section>' +
          '<section class="u-app__card"><header><b>العنوان الوطني</b><span class="u-app__act">' + px('download') + 'تحديث البيانات</span></header><small>يُعرض من خدمة العنوان الوطني، ويُعدّل من هناك.</small>' +
            '<div class="u-app__addr"><span><small>المدينة</small><b>الرياض</b></span><span><small>الحي</small><b>حي تجريبي</b></span><span><small>رقم المبنى</small><b>0000</b></span><span><small>الرمز البريدي</small><b>00000</b></span></div></section>' +
          '<section class="u-app__help"><b>واجهتك مشكلة في البيانات؟ فريقنا جاهز لمساعدتك.</b><small>أنشئ تذكرة دعم وسنتواصل معك.</small><span class="u-app__dark">طلب دعم</span></section>' +
        '</div>' +
        '<div class="u-app__foot u-app__foot--two"><button type="button" class="md-btn" data-v="outline" data-c="neutral"><span>رجوع</span></button><button type="button" class="md-btn"><span>تأكيد ومتابعة</span></button></div>';
    }
  };

  window.KITS['uap-student'] = {
    html: function () {
      return '<div class="u-stu">' +
        tabs('stu', [['welcome', 'Welcome'], ['verify', 'Check your data']], 'welcome') +
        '<div class="u-stu__stage"><div class="u-app md" dir="rtl" lang="ar">' + SCREENS.welcome() + '</div></div>' +
        '<p class="u-note mono">Rebuilt in code with sample data. Icons redrawn in pixels.</p>' +
      '</div>';
    },
    init: function (root) {
      var app = root.querySelector('.u-app');
      wireTabs(root, 'stu', function (k) {
        app.classList.add('is-swap');
        setTimeout(function () { app.innerHTML = SCREENS[k](); app.classList.remove('is-swap'); }, reduced ? 0 : 200);
      });
    }
  };

  /* ======================================================================
     After launch: Clarity and tickets. ILLUSTRATIVE numbers, not real data.
     ====================================================================== */
  var KPIS = [
    ['Rage clicks', 6.8, 2.1, '%', 'down'],
    ['Dead clicks', 11.2, 4.6, '%', 'down'],
    ['Quick backs', 9.5, 5.3, '%', 'down'],
    ['Scroll depth', 54, 71, '%', 'up']
  ];
  /* Where people clicked on the page: [element, clicks before, clicks after] */
  var SPOTS = [
    ['update', 1, .22], ['address', 1.1, .16], ['fields', .2, .14], ['add', .22, .3],
    ['help', .12, .2], ['back', .3, .08], ['next', .3, 1]
  ];
  var FINDINGS = [
    ['update', 'Rage clicks on “Update data”', 'Students pressed it again and again while the address was still loading.', 'Show progress on the card, and keep the button busy until the data returns.'],
    ['address', 'Dead clicks on the address', 'Students tried to edit the national address in place.', 'Say where it comes from, and link to the service where it can be changed.'],
    [null, 'Quick backs from the timeline', 'On phones, students opened the timeline page and left at once.', 'Brought the key dates onto the welcome screen.']
  ];
  var TICKETS = [['Personal data and address', 31], ['Program choices', 22], ['Results and appeals', 18], ['Sign-in and account', 14], ['Documents', 9], ['Other', 6]];
  var TREND = [42, 38, 27, 24, 17, 15];
  var RELEASES = [2, 4];

  function trend() {
    var max = 45, H = 15, out = '';
    TREND.forEach(function (v, i) {
      var h = Math.round(v / max * H);
      for (var j = 0; j < h; j++) out += '<rect x="' + (i * 6 + 1) + '" y="' + (H - 1 - j) + '" width="4" height="1" fill="' + (j === h - 1 ? '#111927' : (RELEASES.indexOf(i) > -1 ? '#F5BD02' : '#D2D6DB')) + '"/>';
    });
    return '<svg class="u-trend__px" viewBox="0 0 ' + (TREND.length * 6) + ' ' + H + '" shape-rendering="crispEdges" aria-hidden="true">' + out + '</svg>';
  }

  /* The "Check your data" page as an outline, in English, for the heatmap to sit on */
  function clPage() {
    function f(w) { return '<span class="u-cl__f"><i></i><span style="width:' + w + '%"></span></span>'; }
    return '<div class="u-cl__page" aria-hidden="true">' +
      '<div class="u-cl__top"><b>UAP</b><span></span><span></span><span></span></div>' +
      '<div class="u-cl__h"><b>Check your data</b><small>Make sure your data is right before you continue.</small></div>' +
      '<div class="u-cl__card"><header><b>Personal data</b><span class="u-cl__btn" data-h="update">Update data</span></header>' +
        '<div class="u-cl__grid" data-h="fields">' + f(70) + f(45) + f(55) + f(35) + '</div></div>' +
      '<div class="u-cl__card"><header><b>Contact</b><span class="u-cl__btn" data-h="add">Add</span></header><div class="u-cl__grid">' + f(60) + f(75) + '</div></div>' +
      '<div class="u-cl__card"><header><b>National address</b></header><div class="u-cl__grid u-cl__grid--4" data-h="address">' + f(60) + f(70) + f(40) + f(50) + '</div></div>' +
      '<div class="u-cl__help"><span>Something wrong with your data?</span><span class="u-cl__btn" data-h="help">Get support</span></div>' +
      '<div class="u-cl__foot"><span class="u-cl__btn" data-h="back">Back</span><span class="u-cl__btn is-p" data-h="next">Confirm and continue</span></div>' +
    '</div>';
  }

  /* A smooth click heatmap: blurred points, then colored by density */
  var LUT = null;
  function lut() {
    if (LUT) return LUT;
    var c = document.createElement('canvas'); c.width = 256; c.height = 1;
    var x = c.getContext('2d'), g = x.createLinearGradient(0, 0, 256, 0);
    g.addColorStop(0, '#2E90FA'); g.addColorStop(.3, '#2E90FA'); g.addColorStop(.5, '#12B76A');
    g.addColorStop(.68, '#FACC15'); g.addColorStop(.84, '#F79009'); g.addColorStop(1, '#D92D20');
    x.fillStyle = g; x.fillRect(0, 0, 256, 1);
    return (LUT = x.getImageData(0, 0, 256, 1).data);
  }
  function rng(seed) { return function () { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }; }
  function gauss(r) { return (r() + r() + r() - 1.5) / 1.5; }

  function drawHeat(canvas, page, which) {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var W = page.clientWidth, H = page.clientHeight;
    if (!W || !H) return;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    var ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    var pr = page.getBoundingClientRect(), r = rng(which === 'before' ? 7 : 11);
    var rad = Math.max(18, W / 24);
    SPOTS.forEach(function (s) {
      var el = page.querySelector('[data-h="' + s[0] + '"]');
      if (!el) return;
      var b = el.getBoundingClientRect();
      var cx = b.left - pr.left + b.width / 2, cy = b.top - pr.top + b.height / 2;
      var n = Math.round((which === 'before' ? s[1] : s[2]) * 110);
      var sx = Math.max(b.width * .3, 22), sy = Math.max(b.height * .35, 12);
      for (var i = 0; i < n; i++) {
        var x = cx + gauss(r) * sx, y = cy + gauss(r) * sy;
        var g = ctx.createRadialGradient(x, y, 0, x, y, rad);
        g.addColorStop(0, 'rgba(0,0,0,.05)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2);
      }
    });
    var img = ctx.getImageData(0, 0, canvas.width, canvas.height), d = img.data, L = lut();
    for (var p = 0; p < d.length; p += 4) {
      var a = d[p + 3];
      if (a < 6) { d[p + 3] = 0; continue; }
      var k = Math.min(255, a * 1.05) | 0;
      d[p] = L[k * 4]; d[p + 1] = L[k * 4 + 1]; d[p + 2] = L[k * 4 + 2];
      d[p + 3] = Math.min(205, 40 + a * 1.6);
    }
    ctx.putImageData(img, 0, 0);
  }

  window.KITS['uap-insights'] = {
    html: function () {
      return '<div class="u-ins">' +
        '<p class="u-flag mono">' + px('lock') + 'Illustrative numbers. The real figures are confidential; these show the method, not the results.</p>' +
        tabs('ins', [['clarity', 'Microsoft Clarity'], ['tickets', 'Support tickets']], 'clarity') +
        '<div class="u-ins__p" data-p="clarity">' +
          '<div class="u-ins__grid">' +
            '<figure class="u-cl">' +
              '<figcaption class="u-cl__cap"><span class="mono">Check your data · click heatmap</span><span class="u-cl__key">Fewer clicks<i></i>More</span></figcaption>' +
              '<div class="u-cl__stage" style="--pos:50%">' + clPage() +
                '<canvas class="u-cl__hm" data-w="before"></canvas>' +
                '<canvas class="u-cl__hm u-cl__hm--after" data-w="after"></canvas>' +
                '<span class="u-cl__pin" data-pin="update">1</span><span class="u-cl__pin" data-pin="address">2</span>' +
                '<span class="u-cl__tag mono">Before the fixes</span><span class="u-cl__tag u-cl__tag--r mono">After the fixes</span>' +
                '<span class="u-cl__handle" aria-hidden="true">' + px('arrow-right', 'u-flip') + px('arrow-right') + '</span>' +
                '<input class="u-cl__range" type="range" min="0" max="100" value="50" aria-label="Drag to compare the heatmap before and after the fixes">' +
              '</div>' +
            '</figure>' +
            '<div class="u-cmp">' +
              '<div class="u-cmp__h"><span class="mono">Share of sessions</span><span class="u-cmp__lg"><i></i>Before<i class="is-a"></i>After</span></div>' +
              KPIS.map(function (k) {
                var max = Math.max(k[1], k[2]);
                var good = k[4] === 'down' ? k[2] < k[1] : k[2] > k[1];
                var delta = k[4] === 'down' ? '−' + Math.round((1 - k[2] / k[1]) * 100) + '%' : '+' + (k[2] - k[1]) + ' pts';
                return '<div class="u-cmp__r">' +
                  '<div class="u-cmp__t"><b>' + k[0] + '</b><span class="u-cmp__d' + (good ? ' is-good' : '') + '">' + delta + '</span></div>' +
                  '<div class="u-cmp__bars">' +
                    '<span class="u-cmp__b"><i style="--w:' + (k[1] / max * 100) + '%"></i><em>' + k[1] + k[3] + '</em></span>' +
                    '<span class="u-cmp__b is-a"><i style="--w:' + (k[2] / max * 100) + '%"></i><em>' + k[2] + k[3] + '</em></span>' +
                  '</div>' +
                '</div>';
              }).join('') +
              '<p class="u-cmp__n">Lower is better, except scroll depth.</p>' +
            '</div>' +
          '</div>' +
          '<ol class="u-find">' + FINDINGS.map(function (f, i) {
            return '<li' + (f[0] ? ' data-f="' + f[0] + '"' : '') + '><span class="u-find__n">' + (i + 1) + '</span><b>' + f[1] + '</b><span>' + f[2] + '</span><span class="u-find__fix">' + px('check') + f[3] + '</span></li>';
          }).join('') + '</ol>' +
        '</div>' +
        '<div class="u-ins__p" data-p="tickets" hidden>' +
          '<div class="u-ins__grid">' +
            '<div class="u-tk"><span class="u-heat__lbl mono">Tickets by topic · share of all tickets</span>' + TICKETS.map(function (t) {
              return '<div class="u-tk__r"><span>' + t[0] + '</span><span class="u-tk__bar"><i style="--w:' + t[1] / 31 * 100 + '%"></i></span><b class="mono">' + t[1] + '%</b></div>';
            }).join('') + '</div>' +
            '<div class="u-trend"><span class="u-heat__lbl mono">Tickets per 1,000 applicants · weekly</span>' + trend() +
              '<div class="u-trend__x mono">' + TREND.map(function (v, i) { return '<span>W' + (i + 1) + '<b>' + v + '</b></span>'; }).join('') + '</div>' +
              '<span class="u-trend__key mono"><i></i>Week with a release</span></div>' +
          '</div>' +
          '<ol class="u-flow">' + [['tag', 'Tag', 'Every ticket gets a topic and a screen'], ['flow', 'Group', 'Topics are grouped into patterns each week'], ['list', 'Backlog', 'The biggest patterns become stories'], ['layers', 'Release', 'Fixed in the next sprint'], ['chart', 'Measure', 'The topic’s share should fall']].map(function (s) {
            return '<li><span class="u-flow__ic">' + px(s[0]) + '</span><b>' + s[1] + '</b><span>' + s[2] + '</span></li>';
          }).join('') + '</ol>' +
        '</div>' +
      '</div>';
    },
    init: function (root) {
      var stage = root.querySelector('.u-cl__stage');
      var page = root.querySelector('.u-cl__page');
      var range = root.querySelector('.u-cl__range');
      var cmp = root.querySelector('.u-cmp');
      var drawn = false;

      function paint() {
        root.querySelectorAll('.u-cl__hm').forEach(function (c) { drawHeat(c, page, c.dataset.w); });
        var pr = page.getBoundingClientRect();
        root.querySelectorAll('.u-cl__pin').forEach(function (p) {
          var b = page.querySelector('[data-h="' + p.dataset.pin + '"]').getBoundingClientRect();
          p.style.left = (b.right - pr.left - 6) + 'px';
          p.style.top = (b.top - pr.top - 8) + 'px';
        });
        drawn = true;
      }
      function onTab(k) {
        root.querySelectorAll('.u-ins__p').forEach(function (p) { p.hidden = p.dataset.p !== k; });
        if (k === 'clarity') paint();
        if (k === 'tickets') bars.classList.add('is-in');
      }
      wireTabs(root, 'ins', onTab);
      range.addEventListener('input', function () { stage.style.setProperty('--pos', range.value + '%'); });

      /* Point at a finding to see where it happened */
      root.querySelector('.u-find').addEventListener('mouseover', function (e) {
        var li = e.target.closest('[data-f]');
        root.querySelectorAll('.u-cl__pin').forEach(function (p) { p.classList.toggle('is-hl', !!li && p.dataset.pin === li.dataset.f); });
      });
      root.querySelector('.u-find').addEventListener('mouseleave', function () {
        root.querySelectorAll('.u-cl__pin').forEach(function (p) { p.classList.remove('is-hl'); });
      });

      var bars = root.querySelector('.u-tk');
      inView(stage, function (v) {
        if (!v) return;
        if (!drawn) paint();
        cmp.classList.add('is-in');
        if (!reduced && !stage.dataset.played) {
          stage.dataset.played = '1';
          var t0 = null;
          (function sweep(ts) {
            if (t0 === null) t0 = ts;
            var k = Math.min(1, (ts - t0) / 1600);
            var v2 = 50 + Math.sin(k * Math.PI * 2) * 28;
            stage.style.setProperty('--pos', v2 + '%');
            range.value = v2;
            if (k < 1) requestAnimationFrame(sweep);
          })(performance.now());
        }
      }, .4);
      if ('ResizeObserver' in window) {
        var last = 0;
        new ResizeObserver(function () { var w = page.clientWidth; if (drawn && w !== last) { last = w; paint(); } }).observe(page);
      }
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (drawn) paint(); });
    }
  };
})();
