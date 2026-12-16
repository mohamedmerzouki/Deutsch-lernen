/* grammar.js — قسم القواعد A1 / A2 / B1
   يعمل دون إنترنت، بدون مكتبات خارجية.
   يستعمل المتغيرات العامة من التطبيق: addXP, esc, el
   ومصادر البيانات: window.GRAMMAR_A1 و window.GRAMMAR_A2 و window.GRAMMAR_B1
   (36 موضوعاً: 11 في A1 و 12 في A2 و 13 في B1).

   الشاشات (التنقل داخلي، بلا ما يخرب showView):
   1. المستويات: 3 بطاقات (A1 / A2 / B1) مع عدد المواضيع وعدد المواضيع المكمَّلة.
   2. قائمة المواضيع: عنوان المستوى + لائحة المواضيع (عربي + ألماني + ملخص).
   3. الموضوع: الشرح، الجدول (إن وُجد)، الأمثلة، النصائح، ثم تدريب من 4 أسئلة
      بتصحيح فوري (أخضر للصحيح، أحمر للغلط + إظهار الجواب الصحيح والشرح).

   نقاط XP: عند إكمال تدريب موضوع (الإجابة عن الأسئلة الأربعة) لأول مرة
   يمنح التطبيق 10 نقاط XP عبر addXP — مرة واحدة لكل موضوع.
   الحالة محفوظة في localStorage بمفتاح مستقل (deKarten.grammar-xp.v1)
   حتى تبقى بعد إغلاق التطبيق وإعادة فتحه. */
(function () {
  'use strict';
/* ltrNum — يحمي الأرقام والنسب داخل جملة عربية من قلب الاتجاه */
function ltrNum(s) { return '<span dir="ltr" style="display:inline-block;white-space:nowrap">' + s + '</span>'; }

  var STYLE_ID = 'grammar-style';
  var XP_PER_TOPIC = 10;
  var XP_KEY = 'deKarten.grammar-xp.v1';

  var state = {
    level: null,      // 'A1' | 'A2' | 'B1' | null (شاشة المستويات)
    topicId: null,    // id الموضوع المعروض | null
    answers: {},      // رقم السؤال -> فهرس الجواب المختار
    finished: false   // true بعد الإجابة عن الأسئلة الأربعة
  };

  /* ================= أدوات مساعدة ================= */
  function safeEsc(s) {
    if (typeof esc === 'function') return esc(s);
    return String(s == null ? '' : s);
  }

  /* حالة XP: أي مواضيع أُكمل تدريبها من قبل (موضوع -> true) */
  function loadXpGiven() {
    try {
      var raw = localStorage.getItem(XP_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') return parsed;
      }
    } catch (e) { /* تخزين تالف أو غير متاح: نبدأ من جديد */ }
    return {};
  }
  function saveXpGiven() {
    try { localStorage.setItem(XP_KEY, JSON.stringify(xpGiven)); } catch (e) {}
  }
  var xpGiven = loadXpGiven();

  /* يمنح 10 XP مرة واحدة لكل موضوع؛ يرجع true إذا مُنحت الآن */
  function awardXP(topicId) {
    if (xpGiven[topicId]) return false;
    xpGiven[topicId] = true;
    saveXpGiven();
    if (typeof addXP === 'function') { try { addXP(XP_PER_TOPIC); } catch (e) {} }
    return true;
  }

  function levels() {
    return [
      { key: 'A1', data: (typeof window !== 'undefined' && window.GRAMMAR_A1) || [], desc: 'الأساسيات: الضمائر، المضارع، أدوات التعريف، ترتيب الجملة.' },
      { key: 'A2', data: (typeof window !== 'undefined' && window.GRAMMAR_A2) || [], desc: 'التوسّع: الماضي، حالة Dativ، المقارنة، الجمل الفرعية.' },
      { key: 'B1', data: (typeof window !== 'undefined' && window.GRAMMAR_B1) || [], desc: 'المستوى المتوسط: المبني للمجهول، Konjunktiv II، الجمل الموصولة.' }
    ];
  }
  function findTopic(id) {
    var all = levels();
    for (var i = 0; i < all.length; i++) {
      for (var j = 0; j < all[i].data.length; j++) {
        if (all[i].data[j].id === id) return all[i].data[j];
      }
    }
    return null;
  }
  function countDone(levelData) {
    var n = 0;
    for (var i = 0; i < levelData.length; i++) {
      if (xpGiven[levelData[i].id]) n++;
    }
    return n;
  }

  function injectStyle() {
    if (typeof document === 'undefined' || !document.getElementById) return;
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent =
      '.gr-grid{display:grid;grid-template-columns:1fr;gap:10px;margin-top:10px}' +
      '.gr-card{background:#fffdf4;border:2px solid #d4a017;border-radius:14px;padding:16px;text-align:center}' +
      '.gr-card h3{margin:4px 0;color:#0f2a4a;font-size:22px}' +
      '.gr-card .gr-de{font-weight:800;color:#0f2a4a;font-size:18px}' +
      '.gr-card .gr-meta{color:#5b6b7c;font-size:14px;margin:6px 0}' +
      '.gr-topic{display:block;width:100%;text-align:start;background:#fff;border:2px solid #e3ddcc;border-radius:14px;padding:12px 14px;margin-top:8px;cursor:pointer;font-family:inherit;font-size:15px;color:#1c2733}' +
      '.gr-topic:hover{border-color:#0f2a4a}' +
      '.gr-topic .gr-t-ar{font-weight:800;color:#0f2a4a;font-size:16px}' +
      '.gr-topic .gr-t-de{font-weight:700;color:#0f2a4a;direction:ltr;text-align:left}' +
      '.gr-topic .gr-t-sum{color:#5b6b7c;font-size:13px;margin-top:4px}' +
      '.gr-topic .gr-done{color:#1e7d4f;font-weight:800;font-size:13px}' +
      '.gr-h-de{font-size:18px;font-weight:800;color:#0f2a4a;direction:ltr;text-align:left;margin:2px 0 10px}' +
      '.gr-p{margin:10px 0;color:#1c2733;line-height:1.8}' +
      '.gr-table{width:100%;border-collapse:collapse;margin:12px 0;font-size:14px}' +
      '.gr-table th{background:#0f2a4a;color:#fff;padding:8px 10px;text-align:start}' +
      '.gr-table td{border:1px solid #e3ddcc;padding:8px 10px}' +
      '.gr-table tr:nth-child(even) td{background:#faf8f1}' +
      '.gr-ex{margin:8px 0;background:#f4f1e8;border-radius:12px;padding:10px 12px}' +
      '.gr-ex .gr-ex-de{font-weight:800;color:#0f2a4a;direction:ltr;text-align:left}' +
      '.gr-ex .gr-ex-ar{color:#5b6b7c;font-size:14px}' +
      '.gr-tips{margin:8px 0;padding-right:18px;color:#0f2a4a}' +
      '.gr-tips li{margin:6px 0}' +
      '.gr-q{margin:16px 0 6px;font-weight:800;color:#0f2a4a}' +
      '.gr-opts{display:flex;flex-direction:column;gap:8px}' +
      '.gr-opt{text-align:right;border:2px solid #0f2a4a;background:#fff;color:#0f2a4a;border-radius:12px;padding:10px 12px;font-size:15px;font-weight:700;cursor:pointer;font-family:inherit}' +
      '.gr-opt[dir="ltr"]{text-align:left}' +
      '.gr-opt.ok{background:#e3f2e9;border-color:#1e7d4f;color:#1e7d4f}' +
      '.gr-opt.bad{background:#fdeceb;border-color:#c0392b;color:#c0392b}' +
      '.gr-opt:disabled{cursor:default;opacity:.85}' +
      '.gr-explain{background:#fffdf4;border:2px solid #d4a017;border-radius:12px;padding:10px 12px;margin-top:8px;font-size:14px;color:#0f2a4a}' +
      '.gr-score{text-align:center;font-size:22px;font-weight:800;color:#0f2a4a;margin:14px 0}' +
      '.gr-score .pass{color:#1e7d4f}.gr-score .fail{color:#c0392b}' +
      '.gr-note{font-size:14px;color:#5b6b7c;text-align:center}';
    if (document.head) document.head.appendChild(s);
  }

  /* ================= شاشة المستويات ================= */
  function renderLevels(container) {
    state.level = null;
    state.topicId = null;
    var lv = levels();
    var total = 0, done = 0;
    var cards = lv.map(function (l) {
      var d = countDone(l.data);
      total += l.data.length;
      done += d;
      return '<div class="gr-card">' +
        '<div class="gr-de">Deutsch</div>' +
        '<h3>المستوى ' + safeEsc(l.key) + '</h3>' +
        '<div class="gr-meta">' + safeEsc(l.desc) + '</div>' +
        '<div class="gr-meta">📚 ' + l.data.length + ' موضوعاً • <svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg> أكملت ' + d + ' من ' + l.data.length + '</div>' +
        '<button class="btn btn-gold" data-action="level" data-level="' + l.key + '">▶ افتح مواضيع ' + safeEsc(l.key) + '</button>' +
        '</div>';
    }).join('');
    container.innerHTML =
      '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg> القواعد</h2>' +
      '<p class="muted">قواعد الألمانية مشروحة بالعربية من A1 إلى B1 — ' + total + ' موضوعاً، كل موضوع فيه شرح وأمثلة وتدريب من 4 أسئلة. أكمل تدريب أي موضوع = 10 نقاط XP.</p>' +
      '<p class="muted">تقدّمك: <svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg> أكملت ' + done + ' من ' + total + ' موضوعاً.</p>' +
      '<div class="gr-grid">' + cards + '</div>' +
      '</div>';
    bindContainer(container);
  }

  /* ================= قائمة المواضيع ================= */
  function renderTopicList(container, levelKey) {
    state.level = levelKey;
    state.topicId = null;
    var l = null;
    var lv = levels();
    for (var i = 0; i < lv.length; i++) {
      if (lv[i].key === levelKey) { l = lv[i]; break; }
    }
    if (!l) { renderLevels(container); return; }
    var items = l.data.map(function (t, idx) {
      var isDone = !!xpGiven[t.id];
      return '<button class="gr-topic" data-action="topic" data-topic="' + safeEsc(t.id) + '">' +
        '<div class="gr-t-ar">' + (idx + 1) + '. ' + safeEsc(t.titleAr) + (isDone ? ' <span class="gr-done"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg> مكتمل (+10 XP)</span>' : '') + '</div>' +
        '<div class="gr-t-de">' + safeEsc(t.titleDe) + '</div>' +
        '<div class="gr-t-sum">' + safeEsc(t.summaryAr || '') + '</div>' +
        '</button>';
    }).join('');
    container.innerHTML =
      '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg> قواعد المستوى ' + safeEsc(l.key) + '</h2>' +
      '<p class="muted">' + safeEsc(l.desc) + ' — ' + l.data.length + ' موضوعاً • أكملت ' + countDone(l.data) + ' منها.</p>' +
      items +
      '<div class="btn-row" style="margin-top:14px">' +
      '<button class="btn btn-outline" data-action="levels">🏠 رجوع للمستويات</button>' +
      '</div></div>';
    bindContainer(container);
  }

  /* ================= شاشة الموضوع ================= */
  function tableHtml(table) {
    if (!table || !table.headers || !table.rows) return '';
    var html = '<table class="gr-table"><thead><tr>';
    table.headers.forEach(function (h) { html += '<th>' + safeEsc(h) + '</th>'; });
    html += '</tr></thead><tbody>';
    table.rows.forEach(function (row) {
      html += '<tr>';
      row.forEach(function (cell) { html += '<td>' + safeEsc(cell) + '</td>'; });
      html += '</tr>';
    });
    html += '</tbody></table>';
    return html;
  }

  function renderTopic(container, topicId) {
    var t = findTopic(topicId);
    if (!t) { renderLevels(container); return; }
    state.topicId = topicId;
    state.answers = {};
    state.finished = false;
    var html = '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg> ' + safeEsc(t.titleAr) + '</h2>' +
      '<div class="gr-h-de">' + safeEsc(t.titleDe) + ' • المستوى ' + safeEsc(t.level || '') + '</div>';
    (t.explanation || []).forEach(function (p) {
      html += '<p class="gr-p">' + safeEsc(p) + '</p>';
    });
    html += tableHtml(t.table);
    if (t.examples && t.examples.length) {
      html += '<h3 style="color:#0f2a4a;margin-top:16px"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H8l-5 3 1.5-5A8 8 0 1 1 21 12z"/></svg> أمثلة:</h3>';
      t.examples.forEach(function (ex) {
        html += '<div class="gr-ex"><div class="gr-ex-de">' + safeEsc(ex.de) + '</div>' +
          '<div class="gr-ex-ar">' + safeEsc(ex.ar) + '</div></div>';
      });
    }
    if (t.tips && t.tips.length) {
      html += '<h3 style="color:#0f2a4a;margin-top:16px"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/><path d="M9.5 19h5"/><path d="M10.5 21.5h3"/></svg> نصائح:</h3><ul class="gr-tips">' +
        t.tips.map(function (tip) { return '<li>' + safeEsc(tip) + '</li>'; }).join('') + '</ul>';
    }
    html += '<h3 style="color:#0f2a4a;margin-top:18px">✏ تدريب — ' + (t.quiz ? t.quiz.length : 0) + ' أسئلة</h3>' +
      '<p class="muted">اختر جواباً لكل سؤال — التصحيح فوري. أكمل الأسئلة الأربعة لتحصل على 10 نقاط XP (مرة واحدة لهذا الموضوع).</p>';
    (t.quiz || []).forEach(function (q, qi) {
      html += '<p class="gr-q">' + (qi + 1) + '. ' + safeEsc(q.q) + '</p><div class="gr-opts">';
      q.opts.forEach(function (opt, oi) {
        html += '<button class="gr-opt" data-action="quiz-answer" data-q="' + qi + '" data-opt="' + oi + '">' + safeEsc(opt) + '</button>';
      });
      html += '</div><div id="grExplain-' + qi + '"></div>';
    });
    html += '<div id="grResult"></div>' +
      '<div class="btn-row" style="margin-top:14px">' +
      '<button class="btn btn-outline" data-action="list">📚 رجوع لقائمة المواضيع</button>' +
      '<button class="btn btn-outline" data-action="levels">🏠 رجوع للمستويات</button>' +
      '</div></div>';
    container.innerHTML = html;
    bindContainer(container);
  }

  /* ================= التدريب ================= */
  function finishQuizIfDone(container, topic) {
    if (state.finished) return;
    var total = (topic.quiz || []).length;
    var answered = 0, correct = 0;
    for (var i = 0; i < total; i++) {
      if (state.answers[i] !== undefined && state.answers[i] !== null) {
        answered++;
        if (state.answers[i] === topic.quiz[i].answer) correct++;
      }
    }
    if (answered < total) return;
    state.finished = true;
    if (window.Skills) window.Skills.log('grammar', correct, total);
    var gotXP = awardXP(topic.id);
    var res = container.querySelector('#grResult');
    if (res) {
      var allOk = correct === total;
      res.innerHTML = '<div class="gr-score">نتيجتك: <span class="' + (allOk ? 'pass' : 'fail') + '">' + ltrNum(correct + ' / ' + total) + '</span></div>' +
        '<p class="gr-note">' +
        (allOk ? '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 16.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg> ممتاز! أجبت عن كل الأسئلة صحيحاً.' : 'راجع الشرح والأمثلة أعلاه، ثم أعد التدريب من جديد.') +
        (gotXP ? ' <b>+10 XP <svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 16.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg></b>' : ' (نقاط XP لهذا الموضوع أُخذت من قبل)') +
        '</p>' +
        '<div class="btn-row" style="margin-top:10px">' +
        '<button class="btn btn-gold" data-action="retry"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.8-6.3"/><path d="M21 4v5h-5"/></svg> إعادة التدريب</button>' +
        '<button class="btn btn-outline" data-action="list">📚 رجوع لقائمة المواضيع</button>' +
        '</div>';
    }
  }

  function handleQuizAnswer(container, btn) {
    var topic = findTopic(state.topicId);
    if (!topic || !topic.quiz) return;
    var qi = parseInt(btn.getAttribute('data-q'), 10);
    var oi = parseInt(btn.getAttribute('data-opt'), 10);
    if (state.answers[qi] !== undefined && state.answers[qi] !== null) return; // سؤال مجاب عنه من قبل
    state.answers[qi] = oi;
    var q = topic.quiz[qi];
    var btns = container.querySelectorAll('[data-action="quiz-answer"][data-q="' + qi + '"]');
    for (var i = 0; i < btns.length; i++) {
      btns[i].disabled = true;
      if (i === q.answer) btns[i].classList.add('ok');
      else if (i === oi) btns[i].classList.add('bad');
    }
    var ex = container.querySelector('#grExplain-' + qi);
    if (ex) {
      var right = oi === q.answer;
      ex.innerHTML = '<div class="gr-explain">' + (right ? '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg> صحيح! ' : '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg> الجواب الصحيح: <b>' + safeEsc(q.opts[q.answer]) + '</b> — ') +
        safeEsc(q.explainAr || '') + '</div>';
    }
    finishQuizIfDone(container, topic);
  }

  /* ================= التوجيه الداخلي ================= */
  function bindContainer(container) {
    container.onclick = function (ev) {
      var t = ev.target || ev.srcElement;
      while (t && t !== container && !t.getAttribute) t = t.parentNode;
      if (!t || t === container) return;
      var action = t.getAttribute && t.getAttribute('data-action');
      if (!action) return;
      if (action === 'level') { renderTopicList(container, t.getAttribute('data-level')); return; }
      if (action === 'topic') { renderTopic(container, t.getAttribute('data-topic')); return; }
      if (action === 'levels') { renderLevels(container); return; }
      if (action === 'list') { renderTopicList(container, state.level || 'A1'); return; }
      if (action === 'retry') { renderTopic(container, state.topicId); return; }
      if (action === 'quiz-answer') { handleQuizAnswer(container, t); return; }
    };
  }

  /* ================= نقطة الدخول ================= */
  function render(container) {
    injectStyle();
    if (typeof window === 'undefined' ||
        (!window.GRAMMAR_A1 && !window.GRAMMAR_A2 && !window.GRAMMAR_B1)) {
      container.innerHTML = '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg> القواعد</h2>' +
        '<p class="muted">تعذّر تحميل بيانات القواعد. تأكد من اتصالك ثم أعد فتح التطبيق.</p></div>';
      return;
    }
    // عند كل فتح للقسم نرجع لشاشة المستويات (الحالة الداخلية تُصفَّر)
    state.level = null;
    state.topicId = null;
    renderLevels(container);
  }

  window.Grammar = { render: render };
})();
