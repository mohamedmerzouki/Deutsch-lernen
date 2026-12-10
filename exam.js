/* exam.js — الامتحان التجريبي B1 (صيغة ÖSD): Lesen / Hören / Schreiben / Sprechen
   يعمل دون إنترنت، بدون مكتبات خارجية.
   يستعمل المتغيرات العامة من التطبيق: addXP, esc, el
   ومصادر البيانات: window.EXAM_DATA (Lesen/Schreiben/Sprechen) و window.EXAM_HOEREN
   (Hören المعتمد) و window.EXAM_AUDIO (صوت Hören، يُحمَّل كسولاً عند فتح قسم الامتحان).

   تنبيه: قسم Hören الموجود داخل EXAM_DATA يُتجاهل تماماً ولا يُستعمل هنا —
   Hören المعتمد هو EXAM_HOEREN فقط.

   كيف تُحسب النقاط (كل قسم من 100، والنجاح 60):
   - Lesen:    (الإجابات الصحيحة / 15) × 100 — تصحيح تلقائي.
   - Hören:    (الإجابات الصحيحة / 15) × 100 — تصحيح تلقائي.
   - Schreiben: (عناصر الـchecklist المحدَّدة / 15) × 100 — نقاط ذاتية، ليست تصحيحاً
     تلقائياً: المتعلم يقارن نصه بنموذج الإجابة ويحدد بنفسه ما حققه.
   - Sprechen: (عناصر التقييم الذاتي المحدَّدة / 9) × 100 — نقاط ذاتية أيضاً
     (3 عناصر لكل جزء × 3 أجزاء)، ليست تصحيحاً تلقائياً.
   عند إكمال كل قسم لأول مرة يمنح التطبيق 20 نقطة XP عبر addXP. */
(function () {
  'use strict';

  var STYLE_ID = 'exam-style';
  var XP_PER_SECTION = 20;
  var PASS = 60;
  var currentAudio = null;
  var examAudioUrls = {};   // audioKey -> blob: object URL
  var examAudioLoading = false;
  var timerId = null;

  /* عناصر التقييم الذاتي لقسم Sprechen (3 لكل جزء) */
  var SPRECH_SELFCHECK = [
    'تحدثتُ بصوت عالٍ طوال مدة المؤقت (أو قريباً منها).',
    'استعملتُ جملاً كاملة، لا كلمات منفردة.',
    'قارنتُ كلامي مع نموذج الإجابة ولاحظتُ ما يمكنني تحسينه.'
  ];

  function freshState() {
    return {
      section: null,
      answers: { lesen: {}, hoeren: {} },
      checked: { lesen: false, hoeren: false },
      detail: {},        // section -> سطر تفصيلي يُعرض مع النتيجة (مثل عدد الإجابات الصحيحة)
      scores: { lesen: null, hoeren: null, schreiben: null, sprechen: null },
      xpGiven: { lesen: false, hoeren: false, schreiben: false, sprechen: false },
      playsUsed: {},      // partId -> عدد مرات التشغيل المستعملة
      trainMode: {},      // partId -> true عند انتهاء مرات التشغيل (استماع حر للتدريب)
      schreibText: {},    // taskId -> نص المتعلم
      schreibModel: {},   // taskId -> true إذا أُظهر نموذج الإجابة
      schreibChecks: {},  // taskId -> [bool, ...]
      sprechModel: {},    // partId -> true إذا أُظهر نموذج الإجابة
      sprechChecks: {},   // partId -> [bool, ...]
      timer: { partId: null, remaining: 0, total: 0, running: false }
    };
  }
  var state = freshState();

  function safeEsc(s) {
    if (typeof esc === 'function') return esc(s);
    return String(s == null ? '' : s);
  }
  function awardXP(section) {
    if (state.xpGiven[section]) return;
    state.xpGiven[section] = true;
    if (typeof addXP === 'function') { try { addXP(XP_PER_SECTION); } catch (e) {} }
  }
  function stopTimer() {
    if (timerId !== null) { clearInterval(timerId); timerId = null; }
    state.timer.running = false;
  }
  function stopAudio() {
    if (currentAudio) { try { currentAudio.pause(); } catch (e) {} currentAudio = null; }
  }
  function fmtTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }
  function nl2br(s) { return safeEsc(s).replace(/\n/g, '<br>'); }

  function injectStyle() {
    if (typeof document === 'undefined' || !document.getElementById) return;
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent =
      '.ex-grid{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:10px}' +
      '.ex-card{background:#fffdf4;border:2px solid #d4a017;border-radius:14px;padding:14px;text-align:center}' +
      '.ex-card h3{margin:4px 0;color:#0f2a4a}' +
      '.ex-card .ex-de{font-weight:800;color:#0f2a4a;font-size:18px}' +
      '.ex-card .ex-meta{color:#5b6b7c;font-size:14px;margin:6px 0}' +
      '.ex-card .ex-status{font-weight:800;font-size:15px;margin:6px 0}' +
      '.ex-card .ex-status.ok{color:#1e7d4f}.ex-card .ex-status.bad{color:#c0392b}' +
      '.ex-text{background:#f4f1e8;border-radius:12px;padding:12px;margin:10px 0;text-align:left;direction:ltr;white-space:pre-line;line-height:1.7;color:#0f2a4a;font-size:15px}' +
      '.ex-q{margin:14px 0 6px;font-weight:800;color:#0f2a4a}' +
      '.ex-qar{color:#5b6b7c;font-size:14px;margin:0 0 8px}' +
      '.ex-opts{display:flex;flex-direction:column;gap:8px}' +
      '.ex-opt{text-align:right;border:2px solid #0f2a4a;background:#fff;color:#0f2a4a;border-radius:12px;padding:10px 12px;font-size:15px;font-weight:700;cursor:pointer;font-family:inherit}' +
      '.ex-opt[dir="ltr"]{text-align:left}' +
      '.ex-opt.sel{background:#0f2a4a;color:#fff}' +
      '.ex-opt.ok{background:#e3f2e9;border-color:#1e7d4f;color:#1e7d4f}' +
      '.ex-opt.bad{background:#fdeceb;border-color:#c0392b;color:#c0392b}' +
      '.ex-opt:disabled{cursor:default;opacity:.85}' +
      '.ex-score{text-align:center;font-size:22px;font-weight:800;color:#0f2a4a;margin:12px 0}' +
      '.ex-score .pass{color:#1e7d4f}.ex-score .fail{color:#c0392b}' +
      '.ex-advice{text-align:center;font-weight:700;color:#0f2a4a}' +
      '.ex-area{width:100%;min-height:140px;border:2px solid #0f2a4a;border-radius:12px;padding:10px;font-size:16px;font-family:inherit;direction:ltr;text-align:left;box-sizing:border-box}' +
      '.ex-wc{font-weight:800;color:#0f2a4a;margin:6px 0}' +
      '.ex-model{background:#fffdf4;border:2px solid #d4a017;border-radius:12px;padding:12px;margin-top:10px;text-align:left;direction:ltr;white-space:pre-line;line-height:1.7;color:#0f2a4a}' +
      '.ex-check{display:flex;gap:8px;align-items:flex-start;margin:8px 0;font-size:15px;color:#0f2a4a}' +
      '.ex-check input{width:22px;height:22px;flex-shrink:0;margin-top:2px}' +
      '.ex-timer{font-size:34px;font-weight:800;color:#0f2a4a;text-align:center;margin:8px 0}' +
      '.ex-tips{margin:8px 0;padding-right:18px;color:#0f2a4a}' +
      '.ex-tips li{margin:6px 0}' +
      '.ex-res-row{display:flex;justify-content:space-between;align-items:center;border-bottom:1px solid #ece7d8;padding:10px 0;font-size:16px}' +
      '.ex-res-row b{color:#0f2a4a}' +
      '.ex-note{font-size:14px;color:#5b6b7c;text-align:center}';
    if (document.head) document.head.appendChild(s);
  }

  /* ================= صوت Hören (كسول) ================= */
  function loadExamAudioScript(cb) {
    if (typeof window !== 'undefined' && window.EXAM_AUDIO) { cb(true); return; }
    if (examAudioLoading) { setTimeout(function () { cb(!!window.EXAM_AUDIO); }, 800); return; }
    examAudioLoading = true;
    try {
      var s = document.createElement('script');
      s.src = 'exam-audio.js';
      s.onload = function () { examAudioLoading = false; cb(true); };
      s.onerror = function () { examAudioLoading = false; cb(false); };
      document.head.appendChild(s);
    } catch (e) { examAudioLoading = false; cb(false); }
  }
  function examAudioUrl(key) {
    if (examAudioUrls[key]) return examAudioUrls[key];
    if (typeof window === 'undefined' || !window.EXAM_AUDIO || !window.EXAM_AUDIO[key]) return null;
    try {
      if (typeof atob === 'undefined' || typeof Blob === 'undefined' || !URL || !URL.createObjectURL) return null;
      var bin = atob(window.EXAM_AUDIO[key]);
      var bytes = new Uint8Array(bin.length);
      for (var i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
      var url = URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }));
      examAudioUrls[key] = url;
      return url;
    } catch (e) { return null; }
  }
  function speakText(text) {
    try {
      if (!('speechSynthesis' in window)) return false;
      window.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'de-DE';
      u.rate = 0.85;
      window.speechSynthesis.speak(u);
      return true;
    } catch (e) { return false; }
  }
  function playHoerenPart(part, container) {
    var used = state.playsUsed[part.id] || 0;
    var limit = part.plays || 0;
    var free = !!state.trainMode[part.id];
    if (!free && limit > 0 && used >= limit) return; // انتهت مرات التشغيل
    if (!free) {
      state.playsUsed[part.id] = used + 1;
      var rem = container.querySelector('#exPlays-' + part.id);
      if (rem) rem.textContent = 'مرات التشغيل المتبقية: ' + Math.max(0, limit - (used + 1)) + ' من ' + limit;
      if (used + 1 >= limit) {
        var btn = container.querySelector('[data-action="play"][data-part="' + part.id + '"]');
        if (btn) btn.disabled = true;
        var tr = container.querySelector('#exTrain-' + part.id);
        if (tr) tr.style.display = '';
      }
    }
    loadExamAudioScript(function (ok) {
      var url = ok ? examAudioUrl(part.audioKey) : null;
      if (url) {
        try {
          stopAudio();
          var a = new Audio(url);
          currentAudio = a;
          a.onerror = function () { speakText(part.transcript); };
          var p = null;
          try { p = a.play(); } catch (e) { speakText(part.transcript); return; }
          if (p && typeof p.catch === 'function') p.catch(function () { speakText(part.transcript); });
        } catch (e) { speakText(part.transcript); }
      } else {
        // احتياط: قراءة النص عبر speechSynthesis إن لم يتوفر الصوت المسجَّل
        speakText(part.transcript);
      }
    });
  }

  /* ================= القائمة الرئيسية ================= */
  function sectionMeta(key) {
    var d = window.EXAM_DATA || {};
    if (key === 'hoeren') {
      var h = window.EXAM_HOEREN || {};
      return { de: 'Hören', ar: 'الاستماع', min: h.timeMin || 40, desc: '3 أجزاء • 15 سؤالاً' };
    }
    var s = d[key] || {};
    var count = key === 'lesen' ? 15 : (key === 'schreiben' ? 3 : 3);
    var unit = key === 'lesen' ? 'سؤالاً' : (key === 'schreiben' ? 'مهام كتابة' : 'أجزاء تحدث');
    return { de: s.title || key, ar: s.titleAr || key, min: s.durationMin || 0, desc: count + ' ' + unit };
  }
  function sectionStatus(key) {
    var sc = state.scores[key];
    if (sc === null || sc === undefined) return '<div class="ex-status">لم يبدأ بعد</div>';
    var ok = sc >= PASS;
    return '<div class="ex-status ' + (ok ? 'ok' : 'bad') + '">' + sc + ' / 100 — ' + (ok ? '✅ ناجح' : '❌ راسب') + '</div>';
  }
  function renderMenu(container) {
    stopTimer();
    stopAudio();
    state.section = null;
    var keys = ['lesen', 'hoeren', 'schreiben', 'sprechen'];
    var cards = keys.map(function (k) {
      var m = sectionMeta(k);
      return '<div class="ex-card">' +
        '<div class="ex-de">' + safeEsc(m.de) + '</div>' +
        '<h3>' + safeEsc(m.ar) + '</h3>' +
        '<div class="ex-meta">⏱️ ' + m.min + ' دقيقة • ' + safeEsc(m.desc) + ' • من 100 نقطة</div>' +
        sectionStatus(k) +
        '<button class="btn btn-gold" data-action="open" data-section="' + k + '">▶️ ابدأ القسم</button>' +
        '</div>';
    }).join('');
    var doneCount = keys.filter(function (k) { return state.scores[k] !== null && state.scores[k] !== undefined; }).length;
    container.innerHTML =
      '<div class="panel"><h2>📝 امتحان B1 التجريبي</h2>' +
      '<p class="muted">صيغة ÖSD Zertifikat B1 — 4 أقسام، كل قسم من 100 نقطة والنجاح 60 نقطة. افتح قسماً واحداً في كل مرة، وكل قسم مكتمل = 20 نقطة XP.</p>' +
      '<div class="ex-grid">' + cards + '</div>' +
      '<div class="btn-row" style="margin-top:14px">' +
      '<button class="btn btn-navy" data-action="results"' + (doneCount === 0 ? ' disabled' : '') + '>📊 عرض النتائج (' + doneCount + ' / 4)</button>' +
      '<button class="btn btn-outline" data-action="reset">🔄 إعادة الامتحان من جديد</button>' +
      '</div>' +
      '<p class="ex-note">القراءة والاستماع بتصحيح تلقائي. الكتابة والتحدث بتقييم ذاتي مع نماذج إجابة.</p>' +
      '</div>';
    container.onclick = function (ev) {
      var t = ev.target || ev.srcElement;
      while (t && t !== container && !t.getAttribute) t = t.parentNode;
      if (!t || t === container) return;
      var action = t.getAttribute && t.getAttribute('data-action');
      if (action === 'open') openSection(container, t.getAttribute('data-section'));
      else if (action === 'results') renderResults(container);
      else if (action === 'reset') resetExam(container);
    };
    container.oninput = null;
    container.onchange = null;
  }

  function resetExam(container) {
    stopTimer();
    stopAudio();
    state = freshState();
    renderMenu(container);
  }

  function backButton() {
    return '<div class="btn-row" style="margin-top:14px">' +
      '<button class="btn btn-outline" data-action="menu">🏠 رجوع لقائمة الامتحان</button>' +
      '<button class="btn btn-outline" data-action="reset">🔄 إعادة الامتحان من جديد</button>' +
      '</div>';
  }
  function bindCommon(container) {
    container.onclick = function (ev) {
      var t = ev.target || ev.srcElement;
      while (t && t !== container && !t.getAttribute) t = t.parentNode;
      if (!t || t === container) return;
      var action = t.getAttribute && t.getAttribute('data-action');
      if (action === 'menu') { renderMenu(container); return; }
      if (action === 'reset') { resetExam(container); return; }
      handleAction(container, action, t);
    };
  }

  function openSection(container, key) {
    state.section = key;
    stopTimer();
    stopAudio();
    if (key === 'lesen') renderLesen(container);
    else if (key === 'hoeren') renderHoeren(container);
    else if (key === 'schreiben') renderSchreiben(container);
    else if (key === 'sprechen') renderSprechen(container);
  }

  /* ================= Lesen ================= */
  function optionButtons(qid, q, section) {
    var opts = q.type === 'tf' ? ['Richtig', 'Falsch'] : q.opts;
    var chosen = state.answers[section][qid];
    var checked = state.checked[section];
    var html = '';
    for (var i = 0; i < opts.length; i++) {
      var cls = 'ex-opt';
      var isDe = q.type !== 'tf';
      if (chosen === i) cls += ' sel';
      if (checked) {
        // tf في Lesen إجابته boolean، وفي EXAM_HOEREN إجابته رقم (فهرس الخيار)
        var correct = q.type === 'tf'
          ? (typeof q.answer === 'boolean' ? (q.answer === (i === 0)) : (q.answer === i))
          : (q.answer === i);
        if (correct) cls += ' ok';
        else if (chosen === i) cls += ' bad';
      }
      html += '<button class="' + cls + '"' + (isDe ? ' dir="ltr"' : '') +
        ' data-action="answer" data-qid="' + qid + '" data-opt="' + i + '" data-section="' + section + '"' +
        (checked ? ' disabled' : '') + '>' + safeEsc(opts[i]) + '</button>';
    }
    return '<div class="ex-opts">' + html + '</div>';
  }
  function questionHtml(qid, q, section, num) {
    return '<p class="ex-q">' + num + '. <span dir="ltr">' + safeEsc(q.q) + '</span></p>' +
      (q.qAr ? '<p class="ex-qar">' + safeEsc(q.qAr) + '</p>' : '') +
      optionButtons(qid, q, section);
  }
  function renderLesen(container) {
    var d = (window.EXAM_DATA && window.EXAM_DATA.lesen) || { parts: [] };
    var html = '<div class="panel"><h2>📖 Lesen — القراءة</h2>' +
      '<p class="muted">⏱️ 65 دقيقة • 15 سؤالاً • النجاح 60 / 100 — ' + safeEsc(d.instructionsAr || '') + '</p>';
    d.parts.forEach(function (part, pi) {
      html += '<h3 style="color:#0f2a4a;margin-top:18px">' + safeEsc(part.titleAr || part.title) + '</h3>' +
        '<div class="ex-text">' + nl2br(part.text) + '</div>';
      part.questions.forEach(function (q, qi) {
        html += questionHtml(part.id + '-' + qi, q, 'lesen', pi * 5 + qi + 1);
      });
    });
    html += '<div id="exResult"></div>' +
      (state.checked.lesen ? '' : '<button class="btn btn-gold" data-action="check-lesen" style="margin-top:14px">✅ صحّح إجاباتي</button>') +
      backButton() + '</div>';
    container.innerHTML = html;
    if (state.checked.lesen) showSectionScore(container, 'lesen', 'القراءة');
    bindCommon(container);
  }
  function isCorrect(q, chosen) {
    if (chosen === null || chosen === undefined) return false;
    if (q.type === 'tf') {
      // tf في Lesen إجابته boolean، وفي EXAM_HOEREN إجابته رقم (فهرس الخيار)
      if (typeof q.answer === 'boolean') return q.answer === (chosen === 0);
      return q.answer === chosen;
    }
    return q.answer === chosen;
  }
  function checkSection(container, section, total) {
    var correct = 0;
    var answered = 0;
    var qs = section === 'lesen'
      ? (window.EXAM_DATA.lesen.parts.reduce(function (a, p) { return a.concat(p.questions.map(function (q, i) { return { q: q, id: p.id + '-' + i }; })); }, []))
      : (window.EXAM_HOEREN.parts.reduce(function (a, p) { return a.concat(p.questions.map(function (q, i) { return { q: q, id: p.id + '-' + i }; })); }, []));
    qs.forEach(function (item) {
      var c = state.answers[section][item.id];
      if (c !== null && c !== undefined) answered++;
      if (isCorrect(item.q, c)) correct++;
    });
    var score = Math.round((correct / total) * 100);
    state.scores[section] = score;
    state.checked[section] = true;
    state.detail[section] = 'أجبت صحيحاً على ' + correct + ' من ' + total + ' سؤالاً.' +
      (section === 'hoeren' ? ' النصوص المكتوبة ظهرت أعلاه للمراجعة.' : '');
    awardXP(section);
    return { correct: correct, total: total, answered: answered, score: score };
  }
  function showSectionScore(container, section, nameAr) {
    var res = container.querySelector('#exResult');
    if (!res) return;
    var score = state.scores[section];
    var ok = score >= PASS;
    var adv = adviceFor(section, score);
    res.innerHTML = '<div class="ex-score">نتيجتك في ' + nameAr + ': <span class="' + (ok ? 'pass' : 'fail') + '">' + score + ' / 100 — ' + (ok ? '✅ ناجح' : '❌ راسب') + '</span></div>' +
      (state.detail[section] ? '<p class="ex-advice">' + safeEsc(state.detail[section]) + '</p>' : '') +
      '<p class="ex-advice">' + safeEsc(adv) + '</p>';
  }

  /* ================= Hören ================= */
  function renderHoeren(container) {
    var h = window.EXAM_HOEREN || { parts: [] };
    var html = '<div class="panel"><h2>🎧 Hören — الاستماع</h2>' +
      '<p class="muted">⏱️ ' + (h.timeMin || 40) + ' دقيقة • 15 سؤالاً • النجاح 60 / 100 — استمع إلى كل جزء ثم أجب عن أسئلته. بعد التصحيح يُعرض النص المكتوب للمراجعة.</p>';
    h.parts.forEach(function (part, pi) {
      var used = state.playsUsed[part.id] || 0;
      var limit = part.plays || 0;
      var exhausted = !state.trainMode[part.id] && limit > 0 && used >= limit;
      html += '<h3 style="color:#0f2a4a;margin-top:18px">' + safeEsc(part.titleAr || part.title) + '</h3>' +
        '<p class="muted">' + safeEsc(part.introAr || '') + '</p>' +
        '<div class="btn-row">' +
        '<button class="btn btn-gold" data-action="play" data-part="' + part.id + '"' + (exhausted ? ' disabled' : '') + '>🔊 استمع إلى الجزء</button>' +
        '</div>' +
        '<p class="ex-wc" id="exPlays-' + part.id + '">مرات التشغيل المتبقية: ' + (limit > 0 ? Math.max(0, limit - used) + ' من ' + limit : 'غير محدودة') + '</p>' +
        '<div id="exTrain-' + part.id + '" style="display:' + (exhausted ? '' : 'none') + '">' +
        '<p class="ex-note">انتهت مرات التشغيل المسموحة في الامتحان الحقيقي. للتدريب يمكنك الاستماع بحرية:</p>' +
        '<button class="btn btn-outline" data-action="train-play" data-part="' + part.id + '">🔁 استمع مرة أخرى (وضع التدريب)</button>' +
        '</div>';
      part.questions.forEach(function (q, qi) {
        var num = 0;
        for (var j = 0; j < pi; j++) num += h.parts[j].questions.length;
        html += questionHtml(part.id + '-' + qi, q, 'hoeren', num + qi + 1);
      });
      if (state.checked.hoeren) {
        html += '<h4 style="color:#0f2a4a">📄 النص المكتوب (للمراجعة):</h4><div class="ex-text">' + nl2br(part.transcript) + '</div>';
      }
    });
    html += '<div id="exResult"></div>' +
      (state.checked.hoeren ? '' : '<button class="btn btn-gold" data-action="check-hoeren" style="margin-top:14px">✅ صحّح إجاباتي</button>') +
      backButton() + '</div>';
    container.innerHTML = html;
    if (state.checked.hoeren) showSectionScore(container, 'hoeren', 'الاستماع');
    bindCommon(container);
  }

  /* ================= Schreiben ================= */
  function wordCount(text) {
    var t = (text || '').trim();
    return t ? t.split(/\s+/).length : 0;
  }
  function renderSchreiben(container) {
    var d = (window.EXAM_DATA && window.EXAM_DATA.schreiben) || { tasks: [] };
    var html = '<div class="panel"><h2>✍️ Schreiben — الكتابة</h2>' +
      '<p class="muted">⏱️ 60 دقيقة • 3 مهام • النجاح 60 / 100 — ' + safeEsc(d.instructionsAr || '') + '</p>' +
      '<p class="ex-note">⚠️ نقاط الكتابة ذاتية: قارن نصك مع نموذج الإجابة وحدّد في لائحة التحقق ما حققته فعلاً — هذا ليس تصحيحاً تلقائياً.</p>';
    d.tasks.forEach(function (task, ti) {
      var checks = state.schreibChecks[task.id] || [];
      var showModel = !!state.schreibModel[task.id];
      var txt = state.schreibText[task.id] || '';
      html += '<h3 style="color:#0f2a4a;margin-top:18px">' + safeEsc(task.titleAr || task.title) + '</h3>' +
        '<div class="ex-text">' + nl2br(task.prompt) + '</div>' +
        (task.promptAr ? '<p class="muted">' + safeEsc(task.promptAr) + '</p>' : '') +
        '<textarea class="ex-area" data-task="' + task.id + '" placeholder="اكتب نصك هنا بالألمانية...">' + safeEsc(txt) + '</textarea>' +
        '<p class="ex-wc" id="exWc-' + task.id + '">الكلمات: ' + wordCount(txt) + ' (المطلوب حوالي ' + (task.minWords || 80) + ' كلمة)</p>' +
        '<button class="btn btn-navy" data-action="toggle-model" data-task="' + task.id + '">' + (showModel ? '🙈 أخفِ نموذج الإجابة' : '👁️ أظهر نموذج الإجابة') + '</button>' +
        '<div class="ex-model" id="exModel-' + task.id + '" style="display:' + (showModel ? '' : 'none') + '">' + nl2br(task.modelAnswer) + '</div>' +
        '<h4 style="color:#0f2a4a;margin-top:12px">✅ لائحة التحقق — حدّد ما حققته في نصك:</h4>';
      task.checklist.forEach(function (item, ci) {
        html += '<label class="ex-check"><input type="checkbox" data-task="' + task.id + '" data-check="' + ci + '"' + (checks[ci] ? ' checked' : '') + '> <span>' + safeEsc(item) + '</span></label>';
      });
    });
    html += '<div id="exResult"></div>' +
      '<p class="ex-wc" id="exSchreibScore"></p>' +
      '<button class="btn btn-gold" data-action="check-schreiben" style="margin-top:10px">✅ احسب نقاطي</button>' +
      backButton() + '</div>';
    container.innerHTML = html;
    updateSchreibenPreview(container);
    if (state.scores.schreiben !== null && state.scores.schreiben !== undefined) showSectionScore(container, 'schreiben', 'الكتابة');
    bindCommon(container);
    container.oninput = function (ev) {
      var t = ev.target || ev.srcElement;
      if (t && t.getAttribute && t.getAttribute('data-task') && t.tagName === 'TEXTAREA') {
        var taskId = t.getAttribute('data-task');
        state.schreibText[taskId] = t.value;
        var wc = container.querySelector('#exWc-' + taskId);
        var task = (window.EXAM_DATA.schreiben.tasks.filter(function (x) { return x.id === taskId; }))[0];
        if (wc && task) wc.textContent = 'الكلمات: ' + wordCount(t.value) + ' (المطلوب حوالي ' + (task.minWords || 80) + ' كلمة)';
      }
    };
    container.onchange = function (ev) {
      var t = ev.target || ev.srcElement;
      if (t && t.type === 'checkbox' && t.getAttribute && t.getAttribute('data-task')) {
        var taskId2 = t.getAttribute('data-task');
        var ci = parseInt(t.getAttribute('data-check'), 10);
        if (!state.schreibChecks[taskId2]) state.schreibChecks[taskId2] = [];
        state.schreibChecks[taskId2][ci] = !!t.checked;
        updateSchreibenPreview(container);
      }
    };
  }
  function schreibenTotals() {
    var total = 0, done = 0;
    (window.EXAM_DATA.schreiben.tasks || []).forEach(function (task) {
      var checks = state.schreibChecks[task.id] || [];
      task.checklist.forEach(function (_, ci) {
        total++;
        if (checks[ci]) done++;
      });
    });
    return { total: total, done: done };
  }
  function updateSchreibenPreview(container) {
    var p = container.querySelector('#exSchreibScore');
    if (!p) return;
    var t = schreibenTotals();
    p.textContent = t.total ? ('عناصر محدَّدة: ' + t.done + ' من ' + t.total + ' — النقاط الحالية: ' + Math.round((t.done / t.total) * 100) + ' / 100') : '';
  }
  function checkSchreiben(container) {
    var t = schreibenTotals();
    if (t.total === 0) return;
    var score = Math.round((t.done / t.total) * 100);
    state.scores.schreiben = score;
    awardXP('schreiben');
    showSectionScore(container, 'schreiben', 'الكتابة');
  }

  /* ================= Sprechen ================= */
  function renderSprechen(container) {
    var d = (window.EXAM_DATA && window.EXAM_DATA.sprechen) || { parts: [] };
    var html = '<div class="panel"><h2>🗣️ Sprechen — التحدث</h2>' +
      '<p class="muted">⏱️ ' + (d.durationMin || 15) + ' دقيقة • 3 أجزاء • النجاح 60 / 100 — ' + safeEsc(d.instructionsAr || '') + '</p>' +
      '<p class="ex-note">⚠️ نقاط التحدث ذاتية: تدرّب بالمؤقت، ثم قارن كلامك مع نموذج الإجابة وحدّد في التقييم الذاتي ما حققته — هذا ليس تصحيحاً تلقائياً.</p>';
    d.parts.forEach(function (part, pi) {
      var showModel = !!state.sprechModel[part.id];
      var checks = state.sprechChecks[part.id] || [];
      var isTimerPart = state.timer.partId === part.id;
      var rem = isTimerPart ? state.timer.remaining : part.durationMin * 60;
      html += '<h3 style="color:#0f2a4a;margin-top:18px">' + safeEsc(part.titleAr || part.title) + '</h3>' +
        '<p class="muted">' + safeEsc(part.instructions || '') + '</p>' +
        '<div class="ex-text">' + nl2br(part.prompt) + '</div>' +
        (part.promptAr ? '<p class="muted">' + safeEsc(part.promptAr) + '</p>' : '') +
        '<div class="ex-timer" id="exTimer-' + part.id + '">' + fmtTime(rem) + '</div>' +
        '<div class="btn-row">' +
        '<button class="btn btn-gold" data-action="timer-start" data-part="' + part.id + '" data-min="' + part.durationMin + '">▶️ ابدأ المؤقت (' + part.durationMin + ' دقائق)</button>' +
        '<button class="btn btn-outline" data-action="timer-reset" data-part="' + part.id + '">🔄 صفّر المؤقت</button>' +
        '</div>' +
        '<button class="btn btn-navy" data-action="toggle-sprech-model" data-part="' + part.id + '">' + (showModel ? '🙈 أخفِ نموذج الإجابة' : '👁️ أظهر نموذج الإجابة بعد المحاولة') + '</button>' +
        '<div class="ex-model" id="exSprechModel-' + part.id + '" style="display:' + (showModel ? '' : 'none') + '">' + nl2br(part.modelAnswer) + '</div>' +
        '<h4 style="color:#0f2a4a;margin-top:12px">💡 نصائح:</h4><ul class="ex-tips">' +
        part.tips.map(function (tip) { return '<li>' + safeEsc(tip) + '</li>'; }).join('') + '</ul>' +
        '<h4 style="color:#0f2a4a;margin-top:12px">✅ التقييم الذاتي — حدّد ما حققته:</h4>';
      SPRECH_SELFCHECK.forEach(function (item, ci) {
        html += '<label class="ex-check"><input type="checkbox" data-sprech="' + part.id + '" data-check="' + ci + '"' + (checks[ci] ? ' checked' : '') + '> <span>' + safeEsc(item) + '</span></label>';
      });
    });
    html += '<div id="exResult"></div>' +
      '<p class="ex-wc" id="exSprechScore"></p>' +
      '<button class="btn btn-gold" data-action="check-sprechen" style="margin-top:10px">✅ احسب نقاطي</button>' +
      backButton() + '</div>';
    container.innerHTML = html;
    updateSprechenPreview(container);
    if (state.scores.sprechen !== null && state.scores.sprechen !== undefined) showSectionScore(container, 'sprechen', 'التحدث');
    bindCommon(container);
    container.onchange = function (ev) {
      var t = ev.target || ev.srcElement;
      if (t && t.type === 'checkbox' && t.getAttribute && t.getAttribute('data-sprech')) {
        var partId = t.getAttribute('data-sprech');
        var ci = parseInt(t.getAttribute('data-check'), 10);
        if (!state.sprechChecks[partId]) state.sprechChecks[partId] = [];
        state.sprechChecks[partId][ci] = !!t.checked;
        updateSprechenPreview(container);
      }
    };
  }
  function sprechenTotals() {
    var total = 0, done = 0;
    (window.EXAM_DATA.sprechen.parts || []).forEach(function (part) {
      var checks = state.sprechChecks[part.id] || [];
      SPRECH_SELFCHECK.forEach(function (_, ci) {
        total++;
        if (checks[ci]) done++;
      });
    });
    return { total: total, done: done };
  }
  function updateSprechenPreview(container) {
    var p = container.querySelector('#exSprechScore');
    if (!p) return;
    var t = sprechenTotals();
    p.textContent = t.total ? ('عناصر محدَّدة: ' + t.done + ' من ' + t.total + ' — النقاط الحالية: ' + Math.round((t.done / t.total) * 100) + ' / 100') : '';
  }
  function checkSprechen(container) {
    var t = sprechenTotals();
    if (t.total === 0) return;
    var score = Math.round((t.done / t.total) * 100);
    state.scores.sprechen = score;
    awardXP('sprechen');
    showSectionScore(container, 'sprechen', 'التحدث');
  }
  function startTimer(container, partId, min) {
    stopTimer();
    state.timer = { partId: partId, remaining: min * 60, total: min * 60, running: true };
    var disp = container.querySelector('#exTimer-' + partId);
    if (disp) disp.textContent = fmtTime(state.timer.remaining);
    timerId = setInterval(function () {
      state.timer.remaining--;
      var d = container.querySelector('#exTimer-' + partId);
      if (d) d.textContent = fmtTime(Math.max(0, state.timer.remaining));
      if (state.timer.remaining <= 0) {
        stopTimer();
        if (d) d.textContent = '⏰ انتهى الوقت!';
      }
    }, 1000);
  }

  /* ================= النتائج ================= */
  function adviceFor(section, score) {
    var good = score >= PASS;
    if (section === 'lesen') return good
      ? 'ممتاز! قراءتك قوية — واصل التدريب على النصوص الطويلة وحافظ على مستواك.'
      : 'راجع مفردات B1-EXAM واقرأ النص ببطء قبل الإجابة، ثم أعد قسم القراءة من جديد.';
    if (section === 'hoeren') return good
      ? 'سمعك جيد — استمع إلى الألمانية يومياً (بودكاست أو فيديو) للحفاظ على مستواك.'
      : 'أعد الاستماع أكثر من مرة وراجع النص المكتوب بعد الإجابة، وتدرّب على الاستماع كل يوم.';
    if (section === 'schreiben') return good
      ? 'كتابتك منظمة — راجع الأخطاء الإملائية وحروف الجر، واحفظ التراكيب الجاهزة.'
      : 'قارن نصك بنموذج الإجابة جملة بجملة، واحفظ تراكيب التحية والختام والروابط.';
    return good
      ? 'تحدثك جيد — تدرّب بصوت عالٍ كل يوم وزد مفرداتك تدريجياً.'
      : 'تحدث بصوت عالٍ يومياً ولو 5 دقائق واستعمل المؤقت؛ لا تحفظ نصاً حرفياً.';
  }
  function renderResults(container) {
    stopTimer();
    stopAudio();
    var keys = ['lesen', 'hoeren', 'schreiben', 'sprechen'];
    var names = { lesen: 'القراءة (Lesen)', hoeren: 'الاستماع (Hören)', schreiben: 'الكتابة (Schreiben)', sprechen: 'التحدث (Sprechen)' };
    var done = 0, sum = 0, allPass = true;
    var rows = keys.map(function (k) {
      var sc = state.scores[k];
      if (sc === null || sc === undefined) {
        allPass = false;
        return '<div class="ex-res-row"><span><b>' + names[k] + '</b></span><span>— لم يُكمل بعد</span></div>';
      }
      done++;
      sum += sc;
      if (sc < PASS) allPass = false;
      return '<div class="ex-res-row"><span><b>' + names[k] + '</b><br><span style="font-size:14px;color:#5b6b7c">' + safeEsc(adviceFor(k, sc)) + '</span></span>' +
        '<span style="font-weight:800;color:' + (sc >= PASS ? '#1e7d4f' : '#c0392b') + '">' + sc + ' / 100 ' + (sc >= PASS ? '✅' : '❌') + '</span></div>';
    }).join('');
    var avg = done ? Math.round(sum / done) : 0;
    var verdict = done === 4
      ? (allPass
        ? '🎉 مبروك! نجحت في الامتحان التجريبي كاملاً — أنت جاهز تقريباً لامتحان B1 الحقيقي. واصل المراجعة قبل فبراير.'
        : 'أكملت الأقسام الأربعة لكن بعضها تحت 60 — راجع النصائح أعلاه وأعد الأقسام الضعيفة.')
      : 'أكملت ' + done + ' من 4 أقسام — أكمل باقي الأقسام لترى نتيجتك الكاملة.';
    container.innerHTML =
      '<div class="panel"><h2>📊 نتائج الامتحان التجريبي B1</h2>' +
      rows +
      '<div class="ex-score">المعدل العام: ' + avg + ' / 100</div>' +
      '<p class="ex-advice">' + verdict + '</p>' +
      '<div class="btn-row" style="margin-top:14px">' +
      '<button class="btn btn-gold" data-action="menu">🏠 رجوع لقائمة الامتحان</button>' +
      '<button class="btn btn-outline" data-action="reset">🔄 إعادة الامتحان من جديد</button>' +
      '</div></div>';
    bindCommon(container);
  }

  /* ================= معالجة الأزرار ================= */
  function handleAction(container, action, t) {
    if (action === 'answer') {
      var section = t.getAttribute('data-section');
      var qid = t.getAttribute('data-qid');
      if (state.checked[section]) return;
      state.answers[section][qid] = parseInt(t.getAttribute('data-opt'), 10);
      // حدّث التحديد بصرياً دون إعادة بناء الصفحة
      var btns = container.querySelectorAll('[data-action="answer"][data-qid="' + qid + '"]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].classList.toggle('sel', btns[i] === t);
      }
      return;
    }
    if (action === 'check-lesen') {
      checkSection(container, 'lesen', 15);
      renderLesen(container);
      return;
    }
    if (action === 'check-hoeren') {
      checkSection(container, 'hoeren', 15);
      renderHoeren(container);
      return;
    }
    if (action === 'play') {
      var part = (window.EXAM_HOEREN.parts.filter(function (p) { return p.id === t.getAttribute('data-part'); }))[0];
      if (part) playHoerenPart(part, container);
      return;
    }
    if (action === 'train-play') {
      var partId = t.getAttribute('data-part');
      state.trainMode[partId] = true;
      var part2 = (window.EXAM_HOEREN.parts.filter(function (p) { return p.id === partId; }))[0];
      if (part2) playHoerenPart(part2, container);
      return;
    }
    if (action === 'toggle-model') {
      var taskId = t.getAttribute('data-task');
      state.schreibModel[taskId] = !state.schreibModel[taskId];
      var m = container.querySelector('#exModel-' + taskId);
      if (m) m.style.display = state.schreibModel[taskId] ? '' : 'none';
      t.textContent = state.schreibModel[taskId] ? '🙈 أخفِ نموذج الإجابة' : '👁️ أظهر نموذج الإجابة';
      return;
    }
    if (action === 'check-schreiben') { checkSchreiben(container); return; }
    if (action === 'toggle-sprech-model') {
      var pid = t.getAttribute('data-part');
      state.sprechModel[pid] = !state.sprechModel[pid];
      var m2 = container.querySelector('#exSprechModel-' + pid);
      if (m2) m2.style.display = state.sprechModel[pid] ? '' : 'none';
      t.textContent = state.sprechModel[pid] ? '🙈 أخفِ نموذج الإجابة' : '👁️ أظهر نموذج الإجابة بعد المحاولة';
      return;
    }
    if (action === 'check-sprechen') { checkSprechen(container); return; }
    if (action === 'timer-start') {
      startTimer(container, t.getAttribute('data-part'), parseInt(t.getAttribute('data-min'), 10));
      return;
    }
    if (action === 'timer-reset') {
      stopTimer();
      var pId = t.getAttribute('data-part');
      var part3 = (window.EXAM_DATA.sprechen.parts.filter(function (p) { return p.id === pId; }))[0];
      var d = container.querySelector('#exTimer-' + pId);
      if (d && part3) d.textContent = fmtTime(part3.durationMin * 60);
      state.timer = { partId: null, remaining: 0, total: 0, running: false };
      return;
    }
  }

  /* ================= نقطة الدخول ================= */
  function render(container) {
    injectStyle();
    if (typeof window === 'undefined' || !window.EXAM_DATA || !window.EXAM_HOEREN) {
      container.innerHTML = '<div class="panel"><h2>📝 امتحان B1 التجريبي</h2>' +
        '<p class="muted">تعذّر تحميل بيانات الامتحان. تأكد من اتصالك ثم أعد فتح التطبيق.</p></div>';
      return;
    }
    renderMenu(container);
  }

  window.Exam = { render: render };
})();
