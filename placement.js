/* placement.js — اختبار تحديد المستوى (12 سؤالا: 4 A1 + 4 A2 + 4 B1)
   يعمل دون إنترنت، بدون مكتبات خارجية.
   يستعمل المتغيرات العامة من التطبيق: store, esc (اختياري)، saveStore (إن وُجد) */
(function () {
  'use strict';
/* أيقونات SVG صغيرة داخلية — الإيموجي يظهر كمربع فارغ على بعض الأجهزة */
var ICO = (function () { var m = { eyeoff: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.2A9.7 9.7 0 0 1 12 5c5 0 9 4.6 9 7 0 .9-.6 2-1.7 3.2"/><path d="M6.7 6.7C4.6 8.1 3 10.1 3 12c0 2.4 4 7 9 7 1.6 0 3-.4 4.3-1.2"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>', eye: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z"/><circle cx="12" cy="12" r="3"/></svg>', globe: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3z"/></svg>', check: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>', cross: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>' }; return function (n) { return m[n] || ''; }; })();
/* ltrNum — يحمي الأرقام والنسب داخل جملة عربية من قلب الاتجاه */
function ltrNum(s) { return '<span dir="ltr" style="display:inline-block;white-space:nowrap">' + s + '</span>'; }


  /* كل سؤال: prompt بالألمانية، 3 خيارات بالألمانية، correct = رقم الجواب الصحيح (0-2) */
  var QUESTIONS = [
    /* ---- A1: تحيات، أرقام، مفردات أساسية ---- */
    { lvl: 'A1', q: 'Wie sagt man „صباح الخير" auf Deutsch?', opts: ['Guten Morgen', 'Gute Nacht', 'Auf Wiedersehen'], correct: 0 },
    { lvl: 'A1', q: 'Wie viel ist drei + vier?', opts: ['sechs', 'sieben', 'acht'], correct: 1 },
    { lvl: 'A1', q: 'Welches Wort bedeutet auf Arabisch „تفاحة"?', opts: ['die Banane', 'der Apfel', 'das Brot'], correct: 1 },
    { lvl: 'A1', q: 'Was antwortet man auf „Wie geht es dir?"?', opts: ['Ich bin zwanzig Jahre alt.', 'Ich wohne in Tanger.', 'Mir geht es gut.'], correct: 2 },
    /* ---- A2: الحياة اليومية، Perfekt، حروف الجر مع Dativ ---- */
    { lvl: 'A2', q: 'Gestern ___ ich einen Film gesehen.', opts: ['habe', 'bin', 'hat'], correct: 0 },
    { lvl: 'A2', q: 'Ich fahre ___ dem Bus zur Arbeit.', opts: ['bei', 'mit', 'ohne'], correct: 1 },
    { lvl: 'A2', q: 'Wo kauft man Brot?', opts: ['in der Apotheke', 'in der Bäckerei', 'im Kino'], correct: 1 },
    { lvl: 'A2', q: 'Was ist das Gegenteil von „schnell"?', opts: ['wichtig', 'müde', 'langsam'], correct: 2 },
    /* ---- B1: مفردات العمل/الأوسبيلدونغ، الروابط، Passiv و Konjunktiv II ---- */
    { lvl: 'B1', q: 'Wer lernt einen Beruf in einem Betrieb?', opts: ['der Ausbilder', 'der Auszubildende', 'der Chef'], correct: 1 },
    { lvl: 'B1', q: 'Ich lerne Deutsch, ___ ich in Deutschland arbeiten möchte.', opts: ['obwohl', 'weil', 'aber'], correct: 1 },
    { lvl: 'B1', q: 'Wenn ich mehr Zeit ___, würde ich mehr lernen.', opts: ['habe', 'hatte', 'hätte'], correct: 2 },
    { lvl: 'B1', q: 'Der Vertrag ___ morgen unterschrieben.', opts: ['hat', 'ist', 'wird'], correct: 2 }
  ];

  /* قاعدة التقييم: B1 إذا أجاب صحيحا على 3+ من أسئلة B1،
     وإلا A2 إذا أجاب صحيحا على 3+ من أسئلة A2، وإلا A1 */
  function levelForScores(a1, a2, b1) {
    if (b1 >= 3) return 'B1';
    if (a2 >= 3) return 'A2';
    return 'A1';
  }

  var EXPLAIN = {
    A1: 'مستواك الحالي A1 — الأساسيات. ابدأ ببطاقات A1: التحيات، الأرقام، العائلة والأكل، ثم انتقل تدريجيا إلى A2.',
    A2: 'مستواك الحالي A2 — عندك أساس جيد في الحياة اليومية والقواعد البسيطة. ركّز على بطاقات A2 وابدأ تدريجيا في مفردات B1.',
    B1: 'مستواك الحالي B1 — ممتاز! عندك أساس قوي في قواعد B1 ومفردات العمل والأوسبيلدونغ. ركّز على بطاقات B1 والاستعداد لامتحان B1.'
  };

  function todayStr() {
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (day < 10 ? '0' : '') + day;
  }

  function escHtml(s) {
    if (typeof esc === 'function') return esc(s);
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function render(container, onDone) {
    var state = { idx: 0, scores: { A1: 0, A2: 0, B1: 0 }, answered: false };

    function renderIntro() {
      var prev = (typeof store !== 'undefined' && store && store.placement) ? store.placement : null;
      var prevHtml = '';
      if (prev) {
        prevHtml = '<p class="muted">آخر نتيجة لك: <b>' + escHtml(prev.level) + '</b> (' + escHtml(prev.date) + ') — A1: ' + prev.a1 + '/4، A2: ' + prev.a2 + '/4، B1: ' + prev.b1 + '/4.</p>';
      }
      container.innerHTML =
        '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h10l6 6v10H4z"/><path d="M14 4v6h6"/><path d="M8 14h8"/><path d="M8 17h5"/></svg> اختبار تحديد المستوى</h2>' +
        '<p>12 سؤالا (4 أسئلة لكل مستوى: A1 و A2 و B1) لتحديد مستواك الحالي في الألمانية.</p>' +
        prevHtml +
        '<p class="muted">الأسئلة بالألمانية، ولكل سؤال 3 خيارات وجواب واحد صحيح. خذ وقتك — لا يوجد توقيت.</p>' +
        '<button class="btn btn-gold" data-action="start">▶ ابدأ الاختبار</button></div>';
    }

    function renderQuestion() {
      var q = QUESTIONS[state.idx];
      var optsHtml = q.opts.map(function (o, i) {
        return '<button class="opt" dir="ltr" data-opt="' + i + '">' + escHtml(o) + '</button>';
      }).join('');
      container.innerHTML =
        '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h10l6 6v10H4z"/><path d="M14 4v6h6"/><path d="M8 14h8"/><path d="M8 17h5"/></svg> اختبار تحديد المستوى</h2>' +
        '<p class="muted" style="text-align:center">السؤال ' + (state.idx + 1) + ' من ' + QUESTIONS.length + ' — المستوى ' + q.lvl + '</p>' +
        '<p class="q-word" dir="ltr" style="font-size:20px">' + escHtml(q.q) + '</p>' +
        optsHtml +
        '<div class="gm-msg" id="plMsg" style="text-align:center;font-weight:800;margin-top:10px"></div>' +
        '<div id="plNext"></div></div>';
    }

    function finish() {
      var s = state.scores;
      var level = levelForScores(s.A1, s.A2, s.B1);
      if (typeof store !== 'undefined' && store) {
        store.placement = { level: level, date: todayStr(), a1: s.A1, a2: s.A2, b1: s.B1 };
      }
      if (typeof saveStore === 'function') saveStore();
      container.innerHTML =
        '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 16.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg> نتيجتك</h2>' +
        '<p class="score-big">' + level + '</p>' +
        '<p style="text-align:center">' + escHtml(EXPLAIN[level]) + '</p>' +
        '<p style="text-align:center"><b>نتائجك حسب المستوى:</b></p>' +
        '<p dir="ltr" style="text-align:center">A1: ' + s.A1 + ' / 4 &nbsp;•&nbsp; A2: ' + s.A2 + ' / 4 &nbsp;•&nbsp; B1: ' + s.B1 + ' / 4</p>' +
        '<button class="btn btn-gold" data-action="done"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3c3 2.2 4.5 5.2 4.5 8.4L14.5 15h-5L7.5 11.4C7.5 8.2 9 5.2 12 3z"/><circle cx="12" cy="9" r="1.6"/><path d="M9.5 15l-2.5 6 4-2"/><path d="M14.5 15l2.5 6-4-2"/></svg> ابدأ التعلم بهذا المستوى</button>' +
        '<button class="btn btn-outline" data-action="retake"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.8-6.3"/><path d="M21 4v5h-5"/></svg> أعد الاختبار</button></div>';
    }

    renderIntro();

    container.onclick = function (ev) {
      var t = ev.target || ev.srcElement;
      while (t && t !== container && !t.getAttribute) t = t.parentNode;
      if (!t || t === container) return;
      var action = t.getAttribute && t.getAttribute('data-action');

      if (action === 'start') {
        state.idx = 0;
        state.scores = { A1: 0, A2: 0, B1: 0 };
        state.answered = false;
        renderQuestion();
        return;
      }
      if (action === 'retake') { renderIntro(); return; }
      if (action === 'done') {
        if (typeof onDone === 'function') {
          var lvl = (typeof store !== 'undefined' && store && store.placement) ? store.placement.level : levelForScores(state.scores.A1, state.scores.A2, state.scores.B1);
          onDone(lvl);
        }
        return;
      }
      if (action === 'next') {
        state.idx++;
        state.answered = false;
        if (state.idx >= QUESTIONS.length) finish();
        else renderQuestion();
        return;
      }

      var optIdx = t.getAttribute && t.getAttribute('data-opt');
      if (optIdx !== null && optIdx !== undefined) {
        if (state.answered) return;
        state.answered = true;
        var q = QUESTIONS[state.idx];
        var chosen = parseInt(optIdx, 10);
        var correct = chosen === q.correct;
        if (correct) state.scores[q.lvl]++;

        // لوّن الخيارات: الصحيح بالأخضر، والخاطئ المختار بالأحمر
        var btns = container.querySelectorAll ? container.querySelectorAll('.opt') : [];
        for (var i = 0; i < btns.length; i++) {
          btns[i].disabled = true;
          if (i === q.correct) btns[i].classList.add('correct');
          else if (i === chosen) btns[i].classList.add('wrong');
        }
        var msg = container.querySelector ? container.querySelector('#plMsg') : null;
        if (msg) {
          if (correct) {
            msg.style.color = '#1e7d4f';
            msg.innerHTML = ICO('check') + 'صحيح! برافو عليك';
          } else {
            msg.style.color = '#c0392b';
            msg.innerHTML = ICO('cross') + 'الجواب الصحيح هو: ' + q.opts[q.correct];
          }
        }
        var next = container.querySelector ? container.querySelector('#plNext') : null;
        if (next) {
          next.innerHTML = '<button class="btn btn-navy" data-action="next">' +
            (state.idx + 1 >= QUESTIONS.length ? '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 3v18"/><path d="M5 4h11l-1.6 3.2L16 10.5H5z"/></svg> عرض النتيجة' : 'التالي ⏭') + '</button>';
        }
        return;
      }
    };
  }

  window.Placement = {
    render: render,
    _levelForScores: levelForScores,
    _questions: QUESTIONS
  };
})();
