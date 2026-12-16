/* scenarios.js — قسم «مواقف B1»: حوارات واقعية + جمل جاهزة + تمارين بالشرح
   ----------------------------------------------------------------------------
   البيانات كتجي من scenarios-b1/scenarios-b1-data.js (window.SCENARIO_PACKS_B1).
   هذا الملف كيعرض فقط: ما كيعدلش ولا كيزيد أي محتوى.
   التصحيح: الجواب كيتقارن مع answer + alt_answers، بعد trim وتوحيد الحروف.
   بعد كل جواب كيبان: الشرح العربي، اسم القاعدة بالألمانية، ومثال ثاني بالعربية.
   -------------------------------------------------------------------------- */
(function () {
  'use strict';
  var ICO_OK = '<svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg>';
  var ICO_NO = '<svg class="i-no" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var ICO_CHAT = '<svg class="sc-ico" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H8l-5 3 1.5-5A8 8 0 1 1 21 12z"/></svg>';

  var RESULTS_KEY = 'deKarten.scenarios.v1';
  var view = { packId: null };

  function packs() {
    return (typeof window !== 'undefined' && Array.isArray(window.SCENARIO_PACKS_B1)) ? window.SCENARIO_PACKS_B1 : [];
  }
  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function el(id) { return document.getElementById(id); }
  function results() {
    try { return JSON.parse(localStorage.getItem(RESULTS_KEY) || '{}') || {}; } catch (e) { return {}; }
  }
  function saveResults(r) {
    try { localStorage.setItem(RESULTS_KEY, JSON.stringify(r)); } catch (e) { /* التخزين ممتلئ: نكمل */ }
  }
  function norm(s) { return String(s == null ? '' : s).trim().toLowerCase(); }

  /* التصحيح: answer + alt_answers (trim + case-insensitive) */
  function gradeExercise(ex, value) {
    var v = norm(value);
    if (v === '') return false;
    var accepted = [ex.answer].concat(ex.alt_answers || []);
    for (var i = 0; i < accepted.length; i++) {
      if (norm(accepted[i]) === v) return true;
    }
    return false;
  }
  function recordAnswer(packId, exId, ok) {
    /* المحرّك الموحّد: التمرين عندو قوة وتاريخ استحقاق بحال الكلمات */
    if (window.Srs) window.Srs.record('ex:' + packId + ':' + exId, ok);
    /* لوحة المهارات: تمرين المواقف كيمشي للمهارة المكتوبة فيه (قواعد/مفردات) */
    if (window.Skills) {
      var sk = 'vocabulary';
      try {
        var pack = packs().filter(function (x) { return x.id === packId; })[0];
        var ex = ((pack && pack.exercises) || []).filter(function (x) { return x.id === exId; })[0];
        if (ex && ex.skill === 'grammar') sk = 'grammar';
        else if (ex && ex.skill === 'vocabulary') sk = 'vocabulary';
      } catch (e) {}
      window.Skills.log(sk, ok ? 1 : 0, 1);
    }
    var r = results();
    if (!r[packId]) r[packId] = { answered: {}, correct: 0 };
    if (r[packId].answered[exId] === undefined) {
      r[packId].answered[exId] = ok ? 1 : 0;
      if (ok) r[packId].correct += 1;
      saveResults(r);
    }
  }
  function packScore(pack) {
    var r = results()[pack.id];
    if (!r) return { done: 0, correct: 0, total: pack.exercises.length };
    var done = Object.keys(r.answered).length;
    return { done: done, correct: r.correct || 0, total: pack.exercises.length };
  }
  function roleName(pack, key) {
    var role = (pack.roles || []).filter(function (x) { return x.key === key; })[0];
    return role ? (role.ar + ' — ' + role.de) : key;
  }

  /* ================= قائمة المواقف ================= */
  function renderPackList(container) {
    var list = packs();
    if (!list.length) {
      container.innerHTML = '<div class="panel"><h2>' + ICO_CHAT + ' مواقف B1</h2><p class="muted">ما قدرناش نحمّلوا المواقف. أعد فتح التطبيق.</p></div>';
      return;
    }
    var html = '<div class="panel"><h2>' + ICO_CHAT + ' مواقف من الحياة الحقيقية</h2>' +
      '<p class="muted">خمس حالات (مقابلة عمل، فندق، طبيب، مطار، الجيران) — حوار كامل بالترجمة، جمل جاهزة، وتمارين كل جواب فيها بشرحو ومثال ثاني.</p>';
    list.forEach(function (p) {
      var sc = packScore(p);
      html += '<button class="sc-pack" data-pack="' + esc(p.id) + '">' +
        '<span class="sc-pack-t">' + esc(p.title.ar) + '</span>' +
        '<span class="sc-pack-d" dir="ltr">' + esc(p.title.de) + '</span>' +
        '<span class="sc-pack-g">' + esc(p.goal.ar) + '</span>' +
        '<span class="sc-pack-m">' + (p.dialogue || []).length + ' سطر حوار • ' + (p.phrases || []).length + ' جملة • ' + (p.exercises || []).length + ' تمرين' +
        (sc.done ? ' • ' + ICO_OK + ' ' + sc.correct + '/' + sc.total : '') + '</span>' +
        '</button>';
    });
    html += '</div>';
    container.innerHTML = html;
    container.querySelectorAll('[data-pack]').forEach(function (b) {
      b.addEventListener('click', function () {
        view.packId = b.getAttribute('data-pack');
        render(container);
        try { window.scrollTo(0, 0); } catch (e) {}
      });
    });
  }

  /* ================= موقف واحد ================= */
  function feedbackHtml(ex, ok, value) {
    var accepted = [ex.answer].concat(ex.alt_answers || []);
    var altLine = accepted.length > 1 ? '<p class="muted" style="margin:4px 0 0">كيتقبل حتى: ' + accepted.map(function (a) { return '<b dir="ltr">' + esc(a) + '</b>'; }).join(' • ') + '</p>' : '';
    return '<div class="sc-fb ' + (ok ? 'ok' : 'bad') + '">' +
      '<p class="sc-verdict">' + (ok ? ICO_OK + ' صحيح' : ICO_NO + ' ماشي صحيح — الجواب: <b dir="ltr">' + esc(ex.answer) + '</b>') + '</p>' +
      altLine +
      '<p class="sc-why">' + esc(ex.explanation_ar || '') + '</p>' +
      (ex.rule ? '<p class="sc-rule" dir="ltr">' + esc(ex.rule) + '</p>' : '') +
      (ex.example ? '<div class="sc-ex"><b>مثال ثاني:</b>'
        + '<div class="sc-exm" dir="ltr">' + esc(ex.example.de) + '</div>'
        + '<div class="sc-exm-ar">' + esc(ex.example.ar) + '</div></div>' : '') +
      '</div>';
  }

  function exerciseHtml(ex, idx, answered) {
    var q = ex.question || ex.sentence || {};
    var html = '<div class="sc-ex-item" id="sc-ex-' + esc(ex.id) + '">' +
      '<p class="sc-ex-q" dir="ltr"><b>' + (idx + 1) + '.</b> <span dir="ltr">' + esc(q.de) + '</span></p>' +
      (q.ar ? '<p class="sc-ex-ar">' + esc(q.ar) + '</p>' : '');
    if (ex.type === 'multiple_choice') {
      html += '<div class="ex-opts">';
      (ex.options || []).forEach(function (opt, i) {
        var cls = 'ex-opt';
        if (answered) {
          if (i === ex.answer_index) cls += ' ok';
          else if (norm(opt) === norm(answered.value)) cls += ' bad';
        }
        html += '<button class="' + cls + '" dir="ltr"' + (answered ? ' disabled' : '') +
          ' data-answer="' + esc(ex.id) + '" data-opt="' + i + '">' + esc(opt) + '</button>';
      });
      html += '</div>';
    } else {
      html += '<div class="sc-gap">' +
        '<input class="type-input" id="sc-in-' + esc(ex.id) + '" type="text" lang="de" dir="ltr" placeholder="..." autocomplete="off"' +
        (answered ? ' disabled value="' + esc(answered.value) + '"' : '') + '>' +
        (answered ? '' : '<button class="btn btn-gold" data-check="' + esc(ex.id) + '">تأكيد</button>') +
        '</div>';
    }
    html += '<div id="sc-fb-' + esc(ex.id) + '">' + (answered ? feedbackHtml(ex, answered.ok, answered.value) : '') + '</div>' +
      '</div>';
    return html;
  }

  function renderPack(container, pack) {
    var answers = (typeof view.answers === 'object' && view.answers) ? view.answers : (view.answers = {});
    var mine = answers[pack.id] || {};
    var sc = packScore(pack);
    var html = '<div class="panel">' +
      '<button class="btn btn-outline" id="scBack" style="margin:0 0 10px">↩️ كل المواقف</button>' +
      '<h2>' + esc(pack.title.ar) + '</h2>' +
      '<p class="muted" dir="ltr">' + esc(pack.title.de) + '</p>' +
      '<p>' + esc(pack.goal.ar) + '</p>' +
      '<p class="muted">' + esc(pack.setting.ar) + '</p>' +
      '<p class="ex-wc">' + (sc.done ? 'جاوبت على ' + sc.done + ' من ' + sc.total + ' — صحيح: ' + sc.correct : 'ما زال ما جاوبتي على والو') + '</p>' +
      '</div>';

    /* الحوار */
    html += '<div class="panel"><h2>' + ICO_CHAT + ' الحوار</h2>';
    (pack.dialogue || []).forEach(function (turn) {
      html += '<div class="sc-turn">' +
        '<div class="sc-who">' + esc(roleName(pack, turn.speaker)) + '</div>' +
        '<div class="sc-de" dir="ltr">' + esc(turn.de) + '</div>' +
        '<div class="sc-ar">' + esc(turn.ar) + '</div>' +
        '</div>';
    });
    html += '</div>';

    /* الجمل الجاهزة */
    html += '<div class="panel"><h2>🔑 جمل جاهزة</h2>';
    (pack.phrases || []).forEach(function (ph) {
      html += '<div class="sc-phrase">' +
        '<div class="sc-de" dir="ltr">' + esc(ph.de) + '</div>' +
        '<div class="sc-ar">' + esc(ph.ar) + '</div>' +
        (ph.note_ar ? '<div class="sc-note">⚠️ ' + esc(ph.note_ar) + '</div>' : '') +
        '</div>';
    });
    html += '</div>';

    /* التمارين */
    html += '<div class="panel"><h2>✏️ تمارين (' + (pack.exercises || []).length + ')</h2>' +
      '<p class="muted">كل جواب كيبان مع الشرح واسم القاعدة ومثال ثاني.</p>';
    (pack.exercises || []).forEach(function (ex, i) {
      html += exerciseHtml(ex, i, mine[ex.id]);
    });
    html += '</div>';
    container.innerHTML = html;

    el('scBack').addEventListener('click', function () {
      view.packId = null;
      render(container);
      try { window.scrollTo(0, 0); } catch (e) {}
    });

    container.querySelectorAll('[data-answer]').forEach(function (b) {
      b.addEventListener('click', function () {
        var exId = b.getAttribute('data-answer');
        var ex = (pack.exercises || []).filter(function (x) { return x.id === exId; })[0];
        if (!ex || mine[exId]) return;
        var opt = parseInt(b.getAttribute('data-opt'), 10);
        var value = (ex.options || [])[opt];
        var ok = gradeExercise(ex, value);
        mine[exId] = { value: value, ok: ok };
        recordAnswer(pack.id, exId, ok);
        refreshExercise(container, pack, ex, mine);
      });
    });
    container.querySelectorAll('[data-check]').forEach(function (b) {
      b.addEventListener('click', function () { submitGap(container, pack, b.getAttribute('data-check'), mine); });
    });
    container.querySelectorAll('.sc-gap input').forEach(function (inp) {
      inp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') {
          var id = inp.id.replace('sc-in-', '');
          submitGap(container, pack, id, mine);
        }
      });
    });
  }

  function submitGap(container, pack, exId, mine) {
    var ex = (pack.exercises || []).filter(function (x) { return x.id === exId; })[0];
    if (!ex || mine[exId]) return;
    var inp = el('sc-in-' + exId);
    if (!inp) return;
    var value = inp.value;
    if (norm(value) === '') return;
    var ok = gradeExercise(ex, value);
    mine[exId] = { value: value, ok: ok };
    recordAnswer(pack.id, exId, ok);
    refreshExercise(container, pack, ex, mine);
  }

  function refreshExercise(container, pack, ex, mine) {
    var item = el('sc-ex-' + ex.id);
    if (!item) return;
    var idx = (pack.exercises || []).map(function (x) { return x.id; }).indexOf(ex.id);
    var wrap = document.createElement('div');
    wrap.innerHTML = exerciseHtml(ex, idx, mine[ex.id]);
    var fresh = wrap.firstChild;
    item.parentNode.replaceChild(fresh, item);
    /* بعد التصحيح: نربط الأزرار الجديدة (التمارين الأخرى) */
    var packEl = container;
    var sc = packScore(pack);
    var wc = packEl.querySelector('.ex-wc');
    if (wc) wc.textContent = 'جاوبت على ' + sc.done + ' من ' + sc.total + ' — صحيح: ' + sc.correct;
    packEl.querySelectorAll('[data-answer]').forEach(function (b) {
      if (b.__bound) return;
      b.__bound = true;
      b.addEventListener('click', function () {
        var exId = b.getAttribute('data-answer');
        var exx = (pack.exercises || []).filter(function (x) { return x.id === exId; })[0];
        if (!exx || mine[exId]) return;
        var opt = parseInt(b.getAttribute('data-opt'), 10);
        var value = (exx.options || [])[opt];
        var ok = gradeExercise(exx, value);
        mine[exId] = { value: value, ok: ok };
        recordAnswer(pack.id, exId, ok);
        refreshExercise(container, pack, exx, mine);
      });
    });
    packEl.querySelectorAll('[data-check]').forEach(function (b) {
      if (b.__bound) return;
      b.__bound = true;
      b.addEventListener('click', function () { submitGap(container, pack, b.getAttribute('data-check'), mine); });
    });
    packEl.querySelectorAll('.sc-gap input').forEach(function (inp) {
      if (inp.__bound) return;
      inp.__bound = true;
      inp.addEventListener('keydown', function (ev) {
        if (ev.key === 'Enter') submitGap(container, pack, inp.id.replace('sc-in-', ''), mine);
      });
    });
  }

  function render(container) {
    if (!container) return;
    if (view.packId) {
      var pack = packs().filter(function (p) { return p.id === view.packId; })[0];
      if (pack) { renderPack(container, pack); return; }
    }
    renderPackList(container);
  }

  window.Scenarios = {
    render: render,
    openPack: function (id) { view.packId = id; },
    gradeExercise: gradeExercise,
    results: results
  };
})();
