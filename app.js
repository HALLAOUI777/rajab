/* رجب — تطبيق صفحة واحدة، بلا شبكة بعد أول فتح. */
(function () {
  'use strict';

  var D = window.RAJAB;
  var KEY = 'rajab.v1';
  var app = document.getElementById('app');
  var lightbox = document.getElementById('lightbox');

  var state = load();
  function load() {
    var base = { done: {}, quiz: {}, pos: {}, greet: '', theme: 'mix' };
    try {
      var raw = JSON.parse(localStorage.getItem(KEY) || '{}');
      for (var k in base) if (raw[k] !== undefined) base[k] = raw[k];
    } catch (e) {}
    return base;
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  function todayKey(d) {
    d = d || new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  function dayIndex(d) {
    d = d || new Date();
    return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86400000);
  }

  var CHEV = '<svg class="chev" width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9.5 3.5 5 8l4.5 4.5"/></svg>';
  var BACK = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12.5 4.5 7 10l5.5 5.5"/></svg>';

  /* ---------- رسم الماكينة (SVG أصلي، نفس الرسم في الباب وفي الدرس) ---------- */
  function machineSVG(numbered) {
    var s = [];
    s.push('<svg viewBox="0 0 520 470" role="img" aria-label="رسم ماكينة خياطة بأجزائها" xmlns="http://www.w3.org/2000/svg">');
    s.push('<defs><linearGradient id="rgGrad" gradientUnits="userSpaceOnUse" x1="140" y1="70" x2="480" y2="430"><stop offset="0" stop-color="#2f5d43"/><stop offset="1" stop-color="#5a4b8f"/></linearGradient></defs>');
    s.push('<g fill="none" stroke="#6f6f6f" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">');
    /* الهيكل: رأس الإبرة، الذراع، العمود، القاعدة */
    s.push('<path d="M190 286V144a26 26 0 0 1 26-26h198a26 26 0 0 1 26 26v192"/>');
    s.push('<path d="M190 286h52"/>');
    s.push('<path d="M220 132h190" stroke-width="1.1"/>');
    s.push('<path d="M198 150v120" stroke-width="1.1"/>');
    s.push('<path d="M242 286V198a22 22 0 0 1 22-22h88a22 22 0 0 1 22 22v138"/>');
    s.push('<rect x="140" y="336" width="300" height="42" rx="14"/>');
    s.push('<path d="M140 351h300" stroke-width="1.2"/>');
    s.push('<rect x="166" y="376" width="36" height="8" rx="4"/>');
    s.push('<rect x="366" y="376" width="36" height="8" rx="4"/>');
    /* لوح الإبرة وأسنان التغذية */
    s.push('<rect x="190" y="322" width="118" height="14" rx="3"/>');
    s.push('<path d="M212 326v6M222 326v6M232 326v6M242 326v6M252 326v6M262 326v6" stroke-width="1.1"/>');
    /* ساق الدواية ودواية الضغط والإبرة */
    s.push('<rect x="206" y="286" width="16" height="9" rx="2"/>');
    s.push('<path d="M196 304h46a7 7 0 0 0 7-7v-1h-60v1a7 7 0 0 0 7 7z"/>');
    s.push('<line x1="222" y1="296" x2="222" y2="320" stroke-width="2"/>');
    s.push('<path d="M222 316l3.2 4.4h-6.4z" fill="#6f6f6f" stroke="none"/>');
    /* منظم شدّ الخيط */
    s.push('<circle cx="214" cy="196" r="13"/>');
    s.push('<circle cx="214" cy="196" r="4"/>');
    s.push('<path d="M214 183v-9"/>');
    /* عمود البكرة والبكرة */
    s.push('<line x1="330" y1="118" x2="330" y2="76"/>');
    s.push('<rect x="304" y="70" width="52" height="7" rx="3.5"/>');
    s.push('<rect x="311" y="77" width="38" height="35" rx="4"/>');
    s.push('<path d="M311 86h38M311 95h38M311 104h38" stroke-width="1"/>');
    /* ملف الخيط الجانبي */
    s.push('<line x1="384" y1="118" x2="384" y2="107"/>');
    s.push('<circle cx="384" cy="100" r="7"/>');
    /* منظم الغرزة ومنظم طول الغرزة على واجهة العمود */
    s.push('<circle cx="396" cy="152" r="14"/>');
    s.push('<circle cx="396" cy="152" r="4"/>');
    s.push('<path d="M396 138v-8" stroke-width="1.2"/>');
    s.push('<circle cx="396" cy="238" r="14"/>');
    s.push('<circle cx="396" cy="238" r="4"/>');
    s.push('<path d="M396 224v-8M396 252v8" stroke-width="1.2"/>');
    /* العجلة اليدوية */
    s.push('<circle cx="452" cy="200" r="24"/>');
    s.push('<circle cx="452" cy="200" r="8"/>');
    s.push('<path d="M452 176v-8M452 224v8" stroke-width="1.2"/>');
    /* المكوك وبيته تحت اللوح */
    s.push('<rect x="252" y="342" width="56" height="20" rx="3" stroke-dasharray="4 4" stroke-width="1.2"/>');
    s.push('<circle cx="280" cy="352" r="8" stroke-width="1.2"/>');
    /* دواسة التشغيل */
    s.push('<path d="M428 378c6 14 9 26 11 36"/>');
    s.push('<rect x="398" y="414" width="82" height="18" rx="7"/>');
    s.push('</g>');
    /* مسار الخيط: من البكرة إلى منظم الشد */
    s.push('<path d="M311 100c-26 6-50 16-64 36l-24 36" fill="none" stroke="#c2c2c7" stroke-width="1.1" stroke-linecap="round"/>');

    if (numbered) {
      var m = [
        [1, 496, 44, 349, 74],
        [2, 34, 180, 201, 196],
        [3, 34, 240, 206, 286],
        [5, 34, 290, 196, 300],
        [4, 34, 330, 222, 318],
        [6, 34, 366, 190, 322],
        [7, 280, 452, 280, 362],
        [8, 496, 145, 410, 152],
        [10, 496, 205, 476, 200],
        [9, 496, 265, 410, 238],
        [11, 496, 400, 480, 420]
      ];
      s.push('<g class="lead" stroke="currentColor" stroke-width="1" fill="none">');
      m.forEach(function (p) { s.push('<line x1="' + p[1] + '" y1="' + p[2] + '" x2="' + p[3] + '" y2="' + p[4] + '"/>'); });
      s.push('</g>');
      s.push('<g class="num" font-family="Cairo,sans-serif" font-size="12.5" font-weight="600" text-anchor="middle" dominant-baseline="central">');
      m.forEach(function (p) {
        s.push('<circle cx="' + p[1] + '" cy="' + p[2] + '" r="11" fill="#fff" stroke="currentColor" stroke-width="1"/>');
        s.push('<text x="' + p[1] + '" y="' + (p[2] + 0.5) + '">' + p[0] + '</text>');
      });
      s.push('</g>');
    }
    s.push('</svg>');
    return s.join('');
  }

  /* ---------- الصفحات ---------- */
  function viewHome() {
    var rows = D.lessons.map(function (l) {
      var done = state.done[l.id];
      var sub = done ? 'تم' : l.sub;
      return '<a class="row" href="#/lesson/' + l.id + '">' +
        '<span class="row-main">' +
          '<span class="row-title">' + l.title + '</span>' +
          '<span class="row-sub' + (done ? ' done' : '') + '">' + (done ? 'تمّ — ' + l.sub : l.sub) + '</span>' +
        '</span>' + CHEV + '</a>';
    }).join('');

    var joke = D.jokes[((dayIndex() % D.jokes.length) + D.jokes.length) % D.jokes.length];

    return '<div class="home">' +
      '<button class="theme-btn" id="themeBtn" type="button" aria-label="تغيير لون التطبيق"><span class="dot"></span></button>' +
      '<div class="wrap">' +
        '<div class="hero"><img src="img/machine.webp" alt="ماكينة خياطة مرسومة بخطوط رقيقة" width="900" height="900"></div>' +
        '<h1 class="brand">' + D.appName + '</h1>' +
        '<p class="tagline">' + D.tagline + '</p>' +
        '<nav class="rows">' + rows + '</nav>' +
        '<p class="joke"><b>مزحة اليوم</b>' + joke + '</p>' +
        '<div class="foot"><a href="#/glossary">المعجم</a><span>·</span>يعمل بلا إنترنت</div>' +
      '</div>' +
    '</div>';
  }

  function toolCard(t) {
    return '<li class="tool">' +
      '<button class="tool-media" data-img="' + t.img + '" data-alt="' + t.alt + '" aria-label="تكبير صورة ' + t.name + '">' +
        '<img src="' + t.img + '" alt="' + t.alt + '" loading="lazy" decoding="async">' +
      '</button>' +
      '<div class="tool-body">' +
        '<h2 class="tool-name">' + t.name + '</h2>' +
        '<p><span class="k">وظيفته</span>' + t.what + '</p>' +
        '<p><span class="k">طريقة الاستعمال</span>' + t.how + '</p>' +
        '<p class="warn"><span class="k">خطأ شائع</span>' + t.mistake + '</p>' +
        (t.note ? '<p class="note">' + t.note + '</p>' : '') +
      '</div>' +
    '</li>';
  }

  function quizBlock(lesson) {
    var qs = lesson.quiz.map(function (q, i) {
      var opts = q.options.map(function (o, j) {
        return '<button class="opt" data-q="' + i + '" data-i="' + j + '">' + o + '</button>';
      }).join('');
      return '<div class="q" data-q="' + i + '">' +
        '<p class="q-text">' + (i + 1) + '. ' + q.q + '</p>' +
        '<div class="opts">' + opts + '</div>' +
        '<p class="fb"></p>' +
      '</div>';
    }).join('');
    return '<section class="quiz" id="quiz">' +
      '<h2>تمرين سريع</h2>' +
      '<p class="quiz-sub">' + lesson.quiz.length + ' أسئلة. الخطأ هنا لا يُحسب عليك.</p>' +
      qs +
    '</section>';
  }

  function blockHTML(b) {
    var h = b.h ? '<h2 class="sec">' + b.h + '</h2>' : '';
    if (b.type === 'steps') {
      return h + '<ol class="steps">' + b.items.map(function (it, i) {
        return '<li class="step"><span class="step-n">' + (i + 1) + '</span>' +
          '<p class="step-t">' + it.t + '</p>' + (it.x ? '<p class="step-x">' + it.x + '</p>' : '') + '</li>';
      }).join('') + '</ol>';
    }
    if (b.type === 'note') return h + '<p class="note">' + b.text + '</p>';
    return h + '<ul class="plain">' + b.items.map(function (it) {
      return '<li><b>' + it.t + '</b><span>' + it.d + '</span></li>';
    }).join('') + '</ul>';
  }

  function viewLesson(id) {
    var lesson = D.lessons.filter(function (l) { return String(l.id) === String(id); })[0];
    if (!lesson) return viewHome();
    var next = D.lessons.filter(function (l) { return l.id === lesson.id + 1; })[0];
    var done = !!state.done[lesson.id];
    var body = '';

    if (lesson.blocks) {
      body = '<p class="intro">' + lesson.intro + '</p>' + lesson.blocks.map(blockHTML).join('');
    } else if (lesson.tools) {
      body = '<p class="intro">' + lesson.intro + '</p>' +
        '<ul class="tools">' + lesson.tools.map(toolCard).join('') + '</ul>';
    } else {
      body = '<p class="intro">' + lesson.intro + '</p>' +
        '<div class="diagram">' + machineSVG(true) + '</div>' +
        '<p class="cap">ماكينتك قد تختلف قليلاً في الشكل، والأجزاء هي نفسها.</p>' +
        '<ul class="parts">' + lesson.parts.map(function (p) {
          return '<li class="part"><span class="badge">' + p.n + '</span>' +
            '<span><span class="part-name">' + p.name + '</span>' +
            '<p class="part-fn">' + p.fn + '</p></span></li>';
        }).join('') + '</ul>' +
        '<h2 class="sec">أول غرزة، خطوة خطوة</h2>' +
        '<ol class="steps">' + lesson.steps.map(function (st, i) {
          return '<li class="step"><span class="step-n">' + (i + 1) + '</span>' +
            '<p class="step-t">' + st.t + '</p><p class="step-x">' + st.x + '</p></li>';
        }).join('') + '</ol>';
    }

    var after = '';
    if (next) {
      after = '<a class="cta" href="#/lesson/' + next.id + '">الدرس التالي: ' + next.title + '</a>';
    } else {
      after = '<a class="cta ghost" href="#/">عد إلى الباب</a>';
    }

    return '<div class="bar">' +
        '<a class="back" href="#/" aria-label="رجوع">' + BACK + '</a>' +
        '<span class="bar-title">' + lesson.short + '</span>' +
        (done ? '<span class="bar-done">تمّ</span>' : '') +
      '</div>' +
      '<div class="lesson">' +
        '<h1 class="title">' + lesson.title + '</h1>' +
        body +
        quizBlock(lesson) +
        '<button class="cta" id="finish" data-lesson="' + lesson.id + '"' + (done ? ' disabled style="opacity:.5"' : '') + '>' +
          (done ? 'أنهيت هذا الدرس ✓' : 'أنهيت هذا الدرس') +
        '</button>' +
        after +
        '<p class="cta-note">تقدّمك محفوظ في هذا الجهاز وحده.</p>' +
      '</div>';
  }

  function viewGlossary() {
    return '<div class="bar">' +
        '<a class="back" href="#/" aria-label="رجوع">' + BACK + '</a>' +
        '<span class="bar-title">المعجم</span>' +
      '</div>' +
      '<div class="lesson">' +
        '<h1 class="title">المعجم</h1>' +
        '<p class="intro">المصطلحات التي تسمعها في محلّ القماش وفي دروس الخياطة، بجُمل قصيرة.</p>' +
        '<dl class="gloss">' + D.glossary.map(function (g) {
          return '<dt>' + g.t + '</dt><dd>' + g.d + '</dd>';
        }).join('') + '</dl>' +
      '</div>';
  }

  /* ---------- التوجيه ---------- */
  var lastLesson = null;

  function currentRoute() {
    var h = location.hash.replace(/^#/, '');
    var m = h.match(/^\/lesson\/(\d+)$/);
    if (m) return { name: 'lesson', id: m[1] };
    if (h === '/glossary') return { name: 'glossary' };
    return { name: 'home' };
  }

  function render() {
    var r = currentRoute();
    if (r.name === 'lesson') {
      app.innerHTML = viewLesson(r.id);
      bindLesson(r.id);
      lastLesson = r.id;
      var pos = state.pos[r.id];
      if (!state.done[r.id] && pos && pos > 300) {
        requestAnimationFrame(function () { window.scrollTo(0, pos); });
      } else {
        window.scrollTo(0, 0);
      }
    } else if (r.name === 'glossary') {
      app.innerHTML = viewGlossary();
      lastLesson = null;
      window.scrollTo(0, 0);
    } else {
      app.innerHTML = viewHome();
      lastLesson = null;
      window.scrollTo(0, 0);
      bindTheme();
    }
  }

  /* ---------- تفاعل الدرس ---------- */
  function bindLesson(id) {
    var lesson = D.lessons.filter(function (l) { return String(l.id) === String(id); })[0];
    if (!lesson) return;

    app.querySelectorAll('.tool-media').forEach(function (b) {
      b.addEventListener('click', function () {
        var img = lightbox.querySelector('img');
        img.src = b.dataset.img;
        img.alt = b.dataset.alt || '';
        lightbox.hidden = false;
      });
    });

    var rightCount = 0;
    var answeredCount = 0;
    var totalQ = lesson.quiz.length;

    app.querySelectorAll('.q').forEach(function (qEl) {
      var qi = Number(qEl.dataset.q);
      var q = lesson.quiz[qi];
      qEl.querySelectorAll('.opt').forEach(function (btn) {
        btn.addEventListener('click', function () {
          if (qEl.dataset.answered) return;
          qEl.dataset.answered = '1';
          var pick = Number(btn.dataset.i);
          qEl.querySelectorAll('.opt').forEach(function (b, i) {
            b.disabled = true;
            if (i === q.ok) b.classList.add('correct');
            else if (i === pick) b.classList.add('wrong');
          });
          var fb = qEl.querySelector('.fb');
          if (pick === q.ok) {
            rightCount++;
            fb.textContent = 'صحيح.';
          } else {
            fb.textContent = 'الصواب: ' + q.options[q.ok] + '.';
          }
          answeredCount++;
          if (answeredCount === totalQ) {
            state.quiz[lesson.id] = { ok: rightCount, total: totalQ };
            save();
          }
        });
      });
    });

    var finish = document.getElementById('finish');
    if (finish) {
      finish.addEventListener('click', function () {
        if (state.done[lesson.id]) return;
        state.done[lesson.id] = true;
        save();
        finish.textContent = 'أنهيت هذا الدرس ✓';
        finish.disabled = true;
        finish.style.opacity = '.5';
        var chip = document.createElement('span');
        chip.className = 'bar-done';
        chip.textContent = 'تمّ';
        var bar = app.querySelector('.bar');
        if (bar && !bar.querySelector('.bar-done')) bar.appendChild(chip);
        toast('أُضيف إلى تقدّمك');
      });
    }
  }

  /* ---------- لون التطبيق ---------- */
  var THEMES = ['green', 'purple', 'mix'];
  var THEME_NAMES = { green: 'أخضر', purple: 'بنفسجي', mix: 'مزيج' };
  function applyTheme() {
    var t = THEMES.indexOf(state.theme) < 0 ? 'mix' : state.theme;
    document.documentElement.setAttribute('data-theme', t);
  }
  function bindTheme() {
    var b = document.getElementById('themeBtn');
    if (!b) return;
    b.addEventListener('click', function () {
      var i = THEMES.indexOf(state.theme);
      state.theme = THEMES[(i + 1) % THEMES.length];
      save();
      applyTheme();
      toast('اللون: ' + THEME_NAMES[state.theme]);
    });
  }

  /* ---------- الترحيب والمزحة ---------- */
  var greetModal = document.getElementById('greetModal');
  var greetText = document.getElementById('greetText');
  var greetClose = document.getElementById('greetClose');
  function showGreet() {
    if (!greetModal || state.greet === todayKey()) return;
    state.greet = todayKey();
    save();
    greetText.textContent = D.greeting;
    greetModal.hidden = false;
    requestAnimationFrame(function () { greetModal.classList.add('show'); });
  }
  function hideGreet() {
    if (!greetModal || greetModal.hidden) return;
    greetModal.classList.remove('show');
    setTimeout(function () { greetModal.hidden = true; }, 320);
  }
  if (greetModal) {
    greetModal.addEventListener('click', function (e) { if (e.target === greetModal) hideGreet(); });
    if (greetClose) greetClose.addEventListener('click', hideGreet);
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hideGreet(); });
  }

  /* ---------- صندوق الصورة ---------- */
  lightbox.addEventListener('click', function () { lightbox.hidden = true; });

  /* ---------- حفظ الموضع ---------- */
  var posTimer = null;
  window.addEventListener('scroll', function () {
    clearTimeout(posTimer);
    posTimer = setTimeout(function () {
      if (!lastLesson) return;
      if (state.done[lastLesson]) return;
      state.pos[lastLesson] = Math.round(window.scrollY);
      save();
    }, 300);
  }, { passive: true });

  /* ---------- تنبيه صغير ---------- */
  var toastEl = null;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    requestAnimationFrame(function () { toastEl.classList.add('show'); });
    setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  /* ---------- بدء ---------- */
  applyTheme();
  window.addEventListener('hashchange', render);
  render();
  showGreet();

  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
