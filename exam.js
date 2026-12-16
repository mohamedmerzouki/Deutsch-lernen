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
/* أيقونات SVG صغيرة داخلية — الإيموجي يظهر كمربع فارغ على بعض الأجهزة */
var ICO = window.H.ICO;
/* ltrNum — يحمي الأرقام والنسب داخل جملة عربية من قلب الاتجاه */
function ltrNum(s) { return window.H.ltrNum(s); }


  var STYLE_ID = 'exam-style';
  var XP_PER_SECTION = 20;
  var PASS = 60;
  var currentAudio = null;
  var examAudioUrls = {};   // audioKey -> blob: object URL
  var examAudioLoading = false;
  var timerId = null;

  /* الامتحان مختصر: نصف أسئلة امتحان ÖSD الحقيقي، فالمدة نصف مدة القسم الحقيقي.
     ÖSD Zertifikat B1: Lesen = 5 أجزاء و30 سؤالاً في 65 دقيقة، Hören = 4 أجزاء
     و30 سؤالاً في حوالي 40 دقيقة. هنا 15 سؤالاً في كل قسم. */
  var LESE_MIN = 33;   /* 65 دقيقة لـ 30 سؤالاً ← 33 دقيقة لـ 15 سؤالاً */
  var HOER_MIN = 20;   /* حوالي 40 دقيقة لـ 30 سؤالاً ← 20 دقيقة لـ 15 سؤالاً */
  var LESE_FULL_MIN = 65; /* امتحان القراءة الكامل: نفس ورقة ÖSD */
  var HOER_TTS_MIN = 40;  /* Hören بالصوت التلقائي: 4 أجزاء، 30 سؤالاً، ~40 دقيقة */

  /* عناصر التقييم الذاتي لقسم Sprechen (3 لكل جزء) */
  var SPRECH_SELFCHECK = [
    'تحدثتُ بصوت عالٍ طوال مدة المؤقت (أو قريباً منها).',
    'استعملتُ جملاً كاملة، لا كلمات منفردة.',
    'قارنتُ كلامي مع نموذج الإجابة ولاحظتُ ما يمكنني تحسينه.'
  ];
  /* التقسيم الرسمي الخاص بـ ÖSD Zertifikat B1 (Durchführungsbestimmungen، Stand Oktober 2023):
     SCHREIBEN: Teil 1 = 40، Teil 2 = 40، Teil 3 = 20 — المجموع 100.
     SPRECHEN:  Teil 1 = 28، Teil 2 = 40، Teil 3 = 16، + Aussprache 16 — المجموع 100.
     النجاح فكل وحدة: 60 من 100. النقط كتقرّب للفوق (Kommawerte werden aufgerundet). */
  var SCHREIBEN_POINTS = { schreiben1: 40, schreiben2: 40, schreiben3: 20 };
  var SPRECHEN_POINTS = { sprechen1: 28, sprechen2: 40, sprechen3: 16 };
  var AUSSPRACHE_POINTS = 16;
  var AUSSPRACHE_CHECKS = [
    'نطقي واضح ومفهوم من أول مرة.',
    'الأصوات الصعبة (ch، ü، ö، r) خرجو مقبولين.',
    'النبر والإيقاع الخاص بـ الجملة مزيانين.',
    'ما وقفتش كثيراً كنقلّب على الكلمات.'
  ];

  function freshState() {
    return {
      section: null,
      answers: { lesen: {}, hoeren: {}, lesenFull: {}, hoerenTts: {} },
      checked: { lesen: false, hoeren: false, lesenFull: false, hoerenTts: false },
      detail: {},        // section -> سطر تفصيلي يُعرض مع النتيجة (مثل عدد الإجابات الصحيحة)
      scores: { lesen: null, hoeren: null, lesenFull: null, hoerenTts: null, schreiben: null, sprechen: null },
      xpGiven: { lesen: false, hoeren: false, lesenFull: false, hoerenTts: false, schreiben: false, sprechen: false },
      playsUsed: {},      // partId -> عدد مرات التشغيل المستعملة
      trainMode: {},      // partId -> true عند انتهاء مرات التشغيل (استماع حر للتدريب)
      schreibText: {},    // taskId -> نص المتعلم
      schreibModel: {},   // taskId -> true إذا أُظهر نموذج الإجابة
      schreibChecks: {},  // taskId -> [bool, ...]
      sprechModel: {},    // partId -> true إذا أُظهر نموذج الإجابة
      sprechChecks: {},   // partId -> [bool, ...]
      ttsTranscript: {},  // partId -> true إذا كان النص ظاهر
      ttsPlaying: null,   // partId الذي كيتقرا الآن
      ttsNoVoice: false,  // لا يوجد صوت ألماني ولا فشل الوسط التلاوة
      ttsVoicesHooked: false,
      ttsVoiceChecks: 0,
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
  function stopTts() {
    try { if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    state.ttsPlaying = null;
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
      '.ex-note{font-size:14px;color:#5b6b7c;text-align:center}' +
      '.ex-select{width:100%;border:2px solid #0f2a4a;border-radius:12px;padding:10px 12px;font-size:15px;font-family:inherit;background:#fff;color:#0f2a4a;direction:ltr;text-align:left}' +
      '.ex-ads{display:flex;flex-direction:column;gap:8px;margin:10px 0}' +
      '.ex-ad{background:#fff;border:1px solid #e3ddcc;border-radius:10px;padding:8px 10px;font-size:14px;color:#0f2a4a;line-height:1.55}' +
      '.ex-used{color:#c0392b;font-weight:800}' +
      '.ex-example{background:#e3f2e9;border:1px solid #1e7d4f;border-radius:10px;padding:10px;margin:10px 0;font-size:14px;color:#0f2a4a;line-height:1.6}' +
      '.ex-review{margin:12px 0;border-top:2px solid #ece7d8;padding-top:10px}' +
      '.ex-review h4{margin:8px 0;color:#0f2a4a}' +
      '.ex-rev{font-size:14px;color:#0f2a4a;margin:6px 0;line-height:1.6}' +
      '.ex-rev span{color:#5b6b7c}';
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
  function lesenFullData() {
    return (typeof window !== 'undefined' && window.EXAM_LESEN_FULL) || { parts: [], totalItems: 30, durationMin: 65 };
  }
  function hoerenTtsData() {
    return (typeof window !== 'undefined' && window.EXAM_HOEREN_TTS) || { parts: [], totalItems: 15, durationMin: 30 };
  }
  function sectionMeta(key) {
    var d = window.EXAM_DATA || {};
    if (key === 'lesenFull') {
      return { de: 'Lesen', ar: 'القراءة — امتحان كامل', min: LESE_FULL_MIN, desc: '5 أجزاء • 30 سؤالاً (نفس شكل ورقة ÖSD)' };
    }
    if (key === 'hoerenTts') {
      return { de: 'Hören', ar: 'الاستماع — امتحان كامل', min: HOER_TTS_MIN, desc: '4 أجزاء • 30 سؤالاً (صوت Google TTS — آلي)' };
    }
    if (key === 'hoeren') {
      var h = window.EXAM_HOEREN || {};
      return { de: 'Hören', ar: 'الاستماع — تدريب سريع', min: HOER_MIN, desc: '3 أجزاء • 15 سؤالاً (صوت Google TTS — آلي)' };
    }
    if (key === 'echt') {
      return { de: 'Hören · echt', ar: 'استماع حقيقي — أصوات رسمية', min: 0, desc: '' };
    }
    var s = d[key] || {};
    var count = key === 'lesen' ? 15 : (key === 'schreiben' ? 3 : 3);
    var unit = key === 'lesen' ? 'سؤالاً' : (key === 'schreiben' ? 'مهام كتابة' : 'أجزاء تحدث');
    var min = key === 'lesen' ? LESE_MIN : (s.durationMin || 0);
    var desc = count + ' ' + unit + (key === 'lesen' ? ' (تدريب سريع: الحقيقي 30 سؤالاً)' : '');
    return { de: s.title || key, ar: s.titleAr || key, min: min, desc: desc };
  }
  function sectionStatus(key) {
    var sc = state.scores[key];
    if (sc === null || sc === undefined) return '<div class="ex-status">لم يبدأ بعد</div>';
    var ok = sc >= PASS;
    return '<div class="ex-status ' + (ok ? 'ok' : 'bad') + '">' + sc + ' / 100 — ' + (ok ? '<svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg> ناجح' : '<svg class="i-no" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg> راسب') + '</div>';
  }
  /* ================= استماع حقيقي (أصوات رسمية، خارج الامتحان) ================= */
  /* تسجيلات بشرية حقيقية. كل ملف كيتقرا من سيرفر الناشر نفسه — ما كنعاودوش نرفعو حتى ملف. */
  var ECHT_DW = [
    {
      t: 'Kann Musik unser Gehirn schützen?',
      d: '15 دجنبر 2026',
      min: '2:35',
      page: 'https://learngerman.dw.com/de/kann-musik-unser-gehirn-sch%C3%BCtzen/l-80227638',
      mp3: 'https://radiodownloaddw-a.akamaihd.net/Events/podcasts/de/2296_DKpodcast_topthemamitvokabeln_de/3B61CFA2_2-podcast-2296-80227638.mp3'
    },
    {
      t: 'Warum Audi jetzt in die USA geht',
      d: '3 نونبر 2026',
      min: '2:49',
      page: 'https://learngerman.dw.com/de/warum-audi-jetzt-in-die-usa-geht/l-79836372',
      mp3: 'https://radiodownloaddw-a.akamaihd.net/Events/podcasts/de/2296_DKpodcast_topthemamitvokabeln_de/4530A1E2_2-podcast-2296-79836372.mp3'
    },
    {
      t: 'Bezahlbarer Wohnraum für alle – aber wie?',
      d: '29 شتنبر 2026',
      min: '2:49',
      page: 'https://learngerman.dw.com/de/bezahlbarer-wohnraum-f%C3%BCr-alle-aber-wie/l-79474016',
      mp3: 'https://radiodownloaddw-a.akamaihd.net/Events/podcasts/de/2296_DKpodcast_topthemamitvokabeln_de/2B02F5F7_2-podcast-2296-79474016.mp3'
    }
  ];
  var ECHT_GOETHE = [
    { t: 'B1-Modellsatz Erwachsene', min: '37:21' },
    { t: 'B1-Übungssatz Erwachsene', min: '39:13' },
    { t: 'B1-Modellsatz Jugendliche', min: '36:38' }
  ];
  var ECHT_GOETHE_PAGE = 'https://www.goethe.de/ins/de/de/prf/gzb1/ueb.html';
  var ECHT_OSD_PAGE = 'https://osd.at/downloads/';

  function echtCard() {
    return '<div class="ex-card">' +
      '<div class="ex-de">Hören · echt</div>' +
      '<h3>استماع حقيقي — أصوات رسمية</h3>' +
      '<div class="ex-meta">🎧 ناس حقيقيين من DW وGoethe • تدريب زايد، ليس من الامتحان</div>' +
      '<div class="ex-status">بلا نقط</div>' +
      '<button class="btn btn-navy" data-action="open" data-section="echt">▶ افتح</button>' +
      '</div>';
  }

  function renderEcht(container) {
    stopTimer();
    stopAudio();
    stopTts();
    var dw = ECHT_DW.map(function (e) {
      return '<div style="border:1px solid #e3ddcc;border-radius:12px;padding:10px 12px;margin:10px 0">' +
        '<div class="ex-de" dir="ltr" style="text-align:left">' + safeEsc(e.t) + '</div>' +
        '<div class="ex-meta">' + safeEsc(e.d) + ' • ' + safeEsc(e.min) + ' دقيقة</div>' +
        '<audio controls preload="metadata" dir="ltr" style="width:100%;margin-top:8px;display:block" src="' + e.mp3 + '"></audio>' +
        '<div class="ex-note" style="margin:8px 0 0">© DW — Top-Thema mit Vokabeln. الصوت من عند DW مباشرة. ' +
        '<a href="' + e.page + '" target="_blank" rel="noopener">النص والفوكابولير</a></div>' +
        '</div>';
    }).join('');
    var goethe = ECHT_GOETHE.map(function (e) {
      return '<li style="margin:6px 0"><span dir="ltr" style="display:inline-block">' + safeEsc(e.t) + ' · ' + safeEsc(e.min) + '</span></li>';
    }).join('');
    container.innerHTML =
      '<div class="panel"><h2>🎧 استماع حقيقي — أصوات رسمية</h2>' +
      '<p class="muted">هنا كتسمع ناس حقيقيين، ليس صوت المتصفح. كلشي كيجي من عند الناشر نفسه: DW كتسمح بالربط والتضمين، وGoethe كنفتحو لصفحتهم لكي تسمع من عندهم. هذا القسم تدريب زايد على السماع — ليس جزء من الامتحان التجريبي، وما كاينش عليه نقط.</p>' +
      '<h3 style="margin-top:14px">DW — Top-Thema mit Vokabeln (B1)</h3>' +
      '<p class="muted">نصوص قصيرة بالصوت البشري، ولكل واحد منها المفردات والنص مكتوبان في DW. المسموع بين 2 و3 دقائق.</p>' +
      dw +
      '<h3 style="margin-top:18px">Goethe-Institut — B1 Hören كامل</h3>' +
      '<p class="muted">هاذي تسجيلات الامتحان الرسمي الخاص بـ Goethe-Zertifikat B1، كاملة (36–39 دقيقة). كنفتحو لصفحة Goethe، ومنها «direkt anhören» كتسمع بلا ما تحمّل شي شيء.</p>' +
      '<ul style="padding-inline-start:20px;margin:8px 0">' + goethe + '</ul>' +
      '<div class="btn-row"><a class="btn btn-gold" style="text-decoration:none" href="' + ECHT_GOETHE_PAGE + '" target="_blank" rel="noopener">🎧 افتح صفحة Goethe</a></div>' +
      '<h3 style="margin-top:18px">ÖSD — الموديلسات الرسمي</h3>' +
      '<p class="muted">الصوت الرسمي الخاص بـ ÖSD ما عندوش رابط مباشر: كيجي داخل ملف ZIP مع الـ PDF فصفحة التحميلات ديالهم (ZB1: حوالي 27 ميغا، ZDÖ B1: حوالي 46 ميغا). حمّلو من تمّ.</p>' +
      '<div class="btn-row"><a class="btn btn-outline" style="text-decoration:none" href="' + ECHT_OSD_PAGE + '" target="_blank" rel="noopener">📥 تحميلات ÖSD</a></div>' +
      '<p class="ex-note" style="margin-top:14px">لماذا لا يوجد صوت ÖSD هنا؟ لأن لا يوجد رابط صوت مباشر، وحقوق النشر ما كتسمحش لينا نرفعو ملفاتهم عندنا. الفرق كبير: هنا كتسمع بشر بلهجات وسرعات مختلفة، وديك هي الحاجة الذي كتحتاجها فـ الامتحان الحقيقي.</p>' +
      '<p class="ex-note">ملاحظة بصراحة: قسم «الاستماع» داخل الامتحان التجريبي كيستعمل صوت Google TTS، ليس تسجيل رسمي. هذا القسم هو البديل الحقيقي.</p>' +
      '<div class="btn-row" style="margin-top:14px"><button class="btn btn-outline" data-action="menu">🏠 رجوع لقائمة الامتحان</button></div>' +
      '</div>';
    container.onclick = function (ev) {
      var t = ev.target || ev.srcElement;
      while (t && t !== container && !t.getAttribute) t = t.parentNode;
      if (!t || t === container) return;
      if (t.getAttribute && t.getAttribute('data-action') === 'menu') renderMenu(container);
    };
    container.oninput = null;
    container.onchange = null;
  }

  /* ================= تشغيل تسجيل رسمي من هاتفك (ملف محلي، ما كيتصيفطش) ================= */
  /* الملف كيتخزّن فـ IndexedDB الخاص بـ الهاتف/المتصفح. ما موجود حتى طلب شبكة فهاد القسم. */
  var EIGEN_DB = 'deutsch-eigen-audio';
  var EIGEN_STORE = 'files';
  var EIGEN_KEY = 'hoeren';
  var EIGEN_MAX_MB = 120;
  var EIGEN_TOTAL = 40 * 60;
  var eigenLeft = EIGEN_TOTAL;
  var eigenTicker = null;
  var eigenUrl = null;

  function eigenCard() {
    return '<div class="ex-card">' +
      '<div class="ex-de">Hören · dein Gerät</div>' +
      '<h3>شغّل تسجيل رسمي من هاتفك</h3>' +
      '<div class="ex-meta"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></svg> ملف من هاتفك • لا يُرسل إلى أي مكان • مؤقّت 40:00</div>' +
      '<div class="ex-status">بلا نقط</div>' +
      '<button class="btn btn-navy" data-action="open" data-section="eigen">▶ افتح</button>' +
      '</div>';
  }

  function eigenFmt(s) {
    if (s < 0) s = 0;
    var m = Math.floor(s / 60);
    var r = s % 60;
    return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r;
  }
  function eigenMb(bytes) {
    return (Math.round((bytes / (1024 * 1024)) * 10) / 10) + ' ميغا';
  }
  function eigenDb() {
    return new Promise(function (resolve, reject) {
      if (typeof indexedDB === 'undefined' || !indexedDB) { reject(new Error('blocked')); return; }
      var req;
      try { req = indexedDB.open(EIGEN_DB, 1); } catch (e) { reject(new Error('blocked')); return; }
      req.onupgradeneeded = function () {
        try { req.result.createObjectStore(EIGEN_STORE); } catch (e) {}
      };
      req.onerror = function () { reject(new Error('blocked')); };
      req.onblocked = function () { reject(new Error('blocked')); };
      req.onsuccess = function () { resolve(req.result); };
    });
  }
  function eigenGet() {
    return eigenDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(EIGEN_STORE, 'readonly');
        var r = tx.objectStore(EIGEN_STORE).get(EIGEN_KEY);
        r.onsuccess = function () { resolve(r.result || null); };
        r.onerror = function () { reject(new Error('read')); };
      });
    });
  }
  function eigenPut(rec) {
    return eigenDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(EIGEN_STORE, 'readwrite');
        tx.objectStore(EIGEN_STORE).put(rec, EIGEN_KEY);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { reject(new Error('write')); };
        tx.onabort = function () { reject(new Error('write')); };
      });
    });
  }
  function eigenDel() {
    return eigenDb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(EIGEN_STORE, 'readwrite');
        tx.objectStore(EIGEN_STORE).delete(EIGEN_KEY);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { reject(new Error('write')); };
      });
    });
  }
  function eigenProbe(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var a = document.createElement('audio');
      var settled = false;
      var guard = setTimeout(function () {
        if (settled) return;
        settled = true; URL.revokeObjectURL(url); reject(new Error('timeout'));
      }, 12000);
      a.preload = 'metadata';
      a.onloadedmetadata = function () {
        if (settled) return;
        settled = true; clearTimeout(guard); resolve({ url: url, dur: a.duration });
      };
      a.onerror = function () {
        if (settled) return;
        settled = true; clearTimeout(guard); URL.revokeObjectURL(url); reject(new Error('decode'));
      };
      a.src = url;
    });
  }

  function renderEigen(container) {
    stopTimer();
    stopAudio();
    stopTts();
    eigenStopTick();
    if (eigenUrl) { try { URL.revokeObjectURL(eigenUrl); } catch (e) {} eigenUrl = null; }
    eigenLeft = EIGEN_TOTAL;
    container.innerHTML =
      '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/></svg> شغّل تسجيل رسمي من هاتفك</h2>' +
      '<p class="muted">حمّل الملف الصوتي الرسمي (MP3) من صفحة الناشر، ومن بعد اختارو من هنا. التطبيق كيشغّلو ليك بمؤقّت الخاص بـ 40:00 بحال الامتحان.</p>' +
      '<p class="ex-note">الملف كيبقى فالهاتف ديالك: كيتخزّن محلياً فالمتصفح، ما كيتصيفطش لأي سيرفر، وما كيتحفظش فهاد الموقع.</p>' +
      '<p class="ex-note">الأسئلة الخاص بـ داك التسجيل موجودة فالـ PDF الرسمي الذي كيجي مع الملف — حل الورقة قدامك وسمع، ومن بعد صحّح.</p>' +
      '<div class="btn-row">' +
      '<input id="eigen-file" type="file" accept="audio/*,.mp3,.m4a,.aac,.wav,.ogg,.opus" style="display:none">' +
      '<button class="btn btn-gold" data-action="eigen-pick"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg> اختار ملف الصوت</button>' +
      '</div>' +
      '<div id="eigen-msg" class="ex-note" style="display:none;margin-top:10px"></div>' +
      '<div id="eigen-box" style="display:none;margin-top:12px">' +
      '<div id="eigen-info" class="ex-meta"></div>' +
      '<audio id="eigen-audio" controls preload="metadata" dir="ltr" style="width:100%;margin-top:8px;display:block"></audio>' +
      '<div style="display:flex;align-items:center;gap:10px;margin-top:12px;flex-wrap:wrap">' +
      '<div id="eigen-clock" dir="ltr" style="font-variant-numeric:tabular-nums;font-size:26px;font-weight:700;letter-spacing:1px">' + eigenFmt(EIGEN_TOTAL) + '</div>' +
      '<button class="btn btn-navy" data-action="eigen-start" id="eigen-start">▶ ابدأ المؤقّت</button>' +
      '<button class="btn btn-outline" data-action="eigen-reset">↺ رجّع لـ 40:00</button>' +
      '</div>' +
      '<div class="btn-row" style="margin-top:12px"><button class="btn btn-outline" data-action="eigen-remove"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h16"/><path d="M9 7V5h6v2"/><path d="M6 7l1 13h10l1-13"/></svg> حيّد الملف من الهاتف</button></div>' +
      '</div>' +
      '<div class="btn-row" style="margin-top:14px"><button class="btn btn-outline" data-action="menu">🏠 رجوع لقائمة الامتحان</button></div>' +
      '</div>';

    var msgEl = function () { return container.querySelector('#eigen-msg'); };
    var setMsg = function (text, isErr) {
      var el = msgEl();
      if (!el) return;
      el.textContent = text;
      el.style.display = text ? 'block' : 'none';
      el.style.color = isErr ? '#b3261e' : '';
    };
    var setClock = function () {
      var el = container.querySelector('#eigen-clock');
      if (el) el.textContent = eigenFmt(eigenLeft);
    };
    var showPlayer = function (name, size, url, remember) {
      var box = container.querySelector('#eigen-box');
      var info = container.querySelector('#eigen-info');
      var audio = container.querySelector('#eigen-audio');
      if (!box || !info || !audio) return;
      if (eigenUrl) { try { URL.revokeObjectURL(eigenUrl); } catch (e) {} }
      eigenUrl = url;
      audio.src = url;
      info.textContent = name + ' • ' + eigenMb(size) + (remember ? ' • محفوظ فالهاتف' : ' • غير هذا المرة');
      box.style.display = 'block';
    };

    eigenGet().then(function (rec) {
      if (rec && rec.blob && container.querySelector('#eigen-box')) {
        showPlayer(rec.name || 'تسجيل', rec.size || rec.blob.size || 0, URL.createObjectURL(rec.blob), true);
      }
    }).catch(function () {
      setMsg('التخزين المحلي مسدود فهاد المتصفح. يمكنك تشغّل الملف، ولكن ما غاديش يبقى من بعد ما تسدّ الصفحة.', true);
    });

    container.onclick = function (ev) {
      var t = ev.target || ev.srcElement;
      while (t && t !== container && !t.getAttribute) t = t.parentNode;
      if (!t || t === container) return;
      var action = t.getAttribute && t.getAttribute('data-action');
      var input = container.querySelector('#eigen-file');
      var audio = container.querySelector('#eigen-audio');
      if (action === 'menu') { eigenStopTick(); renderMenu(container); return; }
      if (action === 'eigen-pick') { if (input) input.click(); return; }
      if (action === 'eigen-start') {
        if (!audio) return;
        if (eigenTicker) {
          eigenStopTick();
          try { audio.pause(); } catch (e) {}
          t.textContent = '▶ كمّل المؤقّت';
          return;
        }
        if (eigenLeft <= 0) { setMsg('المؤقّت وصل لـ 00:00. رجّعو لـ 40:00 لكي تعاود.', true); return; }
        try { audio.play(); } catch (e) {}
        t.textContent = '⏸ وقّف المؤقّت';
        eigenTicker = setInterval(function () {
          eigenLeft = eigenLeft - 1;
          setClock();
          if (eigenLeft <= 0) {
            eigenStopTick();
            var b = container.querySelector('#eigen-start');
            if (b) b.textContent = '▶ ابدأ المؤقّت';
            try { audio.pause(); } catch (e) {}
            setMsg('سالا الوقت: 40:00. إلا كنت باقي كتسمع، رجّع المؤقّت.', false);
          }
        }, 1000);
        return;
      }
      if (action === 'eigen-reset') {
        eigenStopTick();
        eigenLeft = EIGEN_TOTAL;
        setClock();
        setMsg('', false);
        var sb = container.querySelector('#eigen-start');
        if (sb) sb.textContent = '▶ ابدأ المؤقّت';
        if (audio) { try { audio.pause(); audio.currentTime = 0; } catch (e) {} }
        return;
      }
      if (action === 'eigen-remove') {
        eigenStopTick();
        if (audio) { try { audio.pause(); } catch (e) {} }
        eigenDel().then(function () {
          var box = container.querySelector('#eigen-box');
          if (box) box.style.display = 'none';
          if (eigenUrl) { try { URL.revokeObjectURL(eigenUrl); } catch (e) {} eigenUrl = null; }
          eigenLeft = EIGEN_TOTAL;
          setClock();
          setMsg('تحيّد الملف من هذا الهاتف.', false);
        }).catch(function () {
          setMsg('ما قدرناش نحيّدو من التخزين. عاود جرّب من بعد ما تعاود تحمّل الصفحة.', true);
        });
        return;
      }
    };

    var fileInput = container.querySelector('#eigen-file');
    if (fileInput) {
      fileInput.onchange = function () {
        var file = fileInput.files && fileInput.files[0];
        if (!file) return;
        setMsg('', false);
        if (file.size > EIGEN_MAX_MB * 1024 * 1024) {
          setMsg('الملف كبير كثيراً (' + eigenMb(file.size) + '). الحد الأقصى ' + EIGEN_MAX_MB + ' ميغا.', true);
          fileInput.value = '';
          return;
        }
        eigenProbe(file).then(function (probe) {
          var audio = container.querySelector('#eigen-audio');
          if (!audio) return;
          audio.src = probe.url;
          eigenUrl = probe.url;
          var info = container.querySelector('#eigen-info');
          var box = container.querySelector('#eigen-box');
          if (info) info.textContent = file.name + ' • ' + eigenMb(file.size) + ' • كيتشغّل من هاتفك';
          if (box) box.style.display = 'block';
          eigenPut({ name: file.name, size: file.size, type: file.type, blob: file, saved: Date.now() })
            .then(function () {
              if (info) info.textContent = file.name + ' • ' + eigenMb(file.size) + ' • محفوظ فالهاتف';
              setMsg('', false);
            })
            .catch(function () {
              setMsg('قدرنا نشغّلو، ولكن ما قدرناش نخبّيوه فالهاتف (التخزين ممنوع ولا عامر). إلا سدّيتي الصفحة، سوف تحتاج تختارو من جديد.', true);
            });
          fileInput.value = '';
        }).catch(function (err) {
          fileInput.value = '';
          if (err && err.message === 'timeout') {
            setMsg('المتصفح تأخّر كثيراً فقراية الملف. جرب ملف أصغر ولا صيغة MP3.', true);
          } else {
            setMsg('المتصفح ما قدرش يقرا هذا الملف. تأكد أنه ملف صوتي صحيح (MP3 / M4A / WAV).', true);
          }
        });
      };
    }
  }
  function eigenStopTick() {
    if (eigenTicker) { clearInterval(eigenTicker); eigenTicker = null; }
  }

  function renderMenu(container) {
    stopTimer();
    stopAudio();
    stopTts();
    state.section = null;
    var keys = ['lesenFull', 'lesen', 'hoerenTts', 'hoeren', 'schreiben', 'sprechen'].filter(function (k) {
      if (k === 'lesenFull') return !!window.EXAM_LESEN_FULL;
      if (k === 'hoerenTts') return !!window.EXAM_HOEREN_TTS;
      return true;
    });
    var cards = keys.map(function (k) {
      var m = sectionMeta(k);
      return '<div class="ex-card">' +
        '<div class="ex-de">' + safeEsc(m.de) + '</div>' +
        '<h3>' + safeEsc(m.ar) + '</h3>' +
        '<div class="ex-meta">⏱ ' + m.min + ' دقيقة • ' + safeEsc(m.desc) + ' • من 100 نقطة</div>' +
        sectionStatus(k) +
        '<button class="btn btn-gold" data-action="open" data-section="' + k + '">▶ ابدأ القسم</button>' +
        '</div>';
    }).join('');
    var doneCount = keys.filter(function (k) { return state.scores[k] !== null && state.scores[k] !== undefined; }).length;
    container.innerHTML =
      '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h10l6 6v10H4z"/><path d="M14 4v6h6"/><path d="M8 14h8"/><path d="M8 17h5"/></svg> امتحان B1 التجريبي</h2>' +
      '<p class="muted">صيغة ÖSD Zertifikat B1 — كل قسم من 100 نقطة والنجاح 60 نقطة. افتح قسماً واحداً في كل مرة، وكل قسم مكتمل = 20 نقطة XP.</p>' +
      '<p class="ex-note"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg> «القراءة — امتحان كامل» = 5 أجزاء و30 سؤالاً في 65 دقيقة، بنفس شكل ورقة ÖSD. 🎧 «الاستماع — امتحان كامل» = 4 أجزاء و30 سؤالاً في 40 دقيقة بصوت Google Translate TTS (آلي، ليس تسجيل رسمي) على نصوص كتبناها. الأقسام الذي مكتوب عليها «تدريب سريع» هي نسخ أقصر بنفس النوعيات. كلشي مكتوب عندنا للتدريب، ليست ورقة رسمية من ÖSD.</p>' +
      '<div class="ex-grid">' + cards + echtCard() + eigenCard() + '</div>' +
      '<div class="btn-row" style="margin-top:14px">' +
      '<button class="btn btn-navy" data-action="results"' + (doneCount === 0 ? ' disabled' : '') + '>📊 عرض النتائج ' + ltrNum('(' + doneCount + ' / ' + keys.length + ')') + '</button>' +
      '<button class="btn btn-outline" data-action="reset"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.8-6.3"/><path d="M21 4v5h-5"/></svg> إعادة الامتحان من جديد</button>' +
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
      '<button class="btn btn-outline" data-action="reset"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.8-6.3"/><path d="M21 4v5h-5"/></svg> إعادة الامتحان من جديد</button>' +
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
    stopTts();
    if (key === 'lesenFull') renderLesenFull(container);
    else if (key === 'hoerenTts') renderHoerenTts(container);
    else if (key === 'lesen') renderLesen(container);
    else if (key === 'hoeren') renderHoeren(container);
    else if (key === 'echt') renderEcht(container);
    else if (key === 'eigen') renderEigen(container);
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
    var html = '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg> Lesen — القراءة</h2>' +
      '<p class="muted">⏱ ' + LESE_MIN + ' دقيقة • 15 سؤالاً • النجاح 60 / 100 — ' + safeEsc(d.instructionsAr || '') + '</p>' +
      '<p class="ex-note">نسخة مختصرة: 15 سؤالاً بدل 30، والمدة ' + LESE_MIN + ' دقيقة بدل 65.</p>' +
      '<div class="ex-timer" id="exTimer-lesen">' + fmtTime(timerRemaining('lesen')) + '</div>' +
      '<div class="btn-row">' +
      '<button class="btn btn-gold" data-action="timer-start" data-part="lesen" data-min="' + LESE_MIN + '">▶ ابدأ المؤقت (' + LESE_MIN + ' دقيقة)</button>' +
      '<button class="btn btn-outline" data-action="timer-reset" data-part="lesen"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.8-6.3"/><path d="M21 4v5h-5"/></svg> صفّر المؤقت</button>' +
      '</div>';
    d.parts.forEach(function (part, pi) {
      html += '<h3 style="color:#0f2a4a;margin-top:18px">' + safeEsc(part.titleAr || part.title) + '</h3>' +
        '<div class="ex-text">' + nl2br(part.text) + '</div>';
      part.questions.forEach(function (q, qi) {
        html += questionHtml(part.id + '-' + qi, q, 'lesen', pi * 5 + qi + 1);
      });
    });
    html += '<div id="exResult"></div>' +
      (state.checked.lesen ? '' : '<button class="btn btn-gold" data-action="check-lesen" style="margin-top:14px"><svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg> صحّح إجاباتي</button>') +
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
  function sectionQuestionList(section) {
    var out = [];
    if (section === 'lesenFull') {
      (lesenFullData().parts || []).forEach(function (p) {
        (p.questions || []).forEach(function (q) { out.push({ q: q, id: p.id + '-' + q.n, part: p }); });
      });
    } else if (section === 'hoerenTts') {
      (hoerenTtsData().parts || []).forEach(function (p) {
        (p.questions || []).forEach(function (q) { out.push({ q: q, id: p.id + '-' + q.n, part: p }); });
      });
    } else if (section === 'lesen') {
      ((window.EXAM_DATA && window.EXAM_DATA.lesen && window.EXAM_DATA.lesen.parts) || []).forEach(function (p) {
        p.questions.forEach(function (q, i) { out.push({ q: q, id: p.id + '-' + i }); });
      });
    } else {
      ((window.EXAM_HOEREN && window.EXAM_HOEREN.parts) || []).forEach(function (p) {
        p.questions.forEach(function (q, i) { out.push({ q: q, id: p.id + '-' + i }); });
      });
    }
    return out;
  }
  function checkSection(container, section, total) {
    var correct = 0;
    var answered = 0;
    var qs = sectionQuestionList(section);
    qs.forEach(function (item) {
      var c = state.answers[section][item.id];
      if (c !== null && c !== undefined && c !== '') answered++;
      var ok = (section === 'lesenFull' || section === 'hoerenTts') ? fullCorrect(item.q, c) : isCorrect(item.q, c);
      if (ok) correct++;
    });
    var score = Math.round((correct / total) * 100);
    state.scores[section] = score;
    state.checked[section] = true;
    /* لوحة المهارات: القراءة والاستماع من هنا */
    if (window.Skills) {
      var skillOf = (section === 'lesen' || section === 'lesenFull') ? 'reading'
        : ((section === 'hoeren' || section === 'hoerenTts') ? 'listening' : null);
      if (skillOf) window.Skills.log(skillOf, correct, total);
    }
    state.detail[section] = 'أجبت صحيحاً على ' + correct + ' من ' + total + ' سؤالاً.' +
      (section === 'hoeren' ? ' النصوص المكتوبة ظهرت أعلاه للمراجعة.' : '') +
      (section === 'lesenFull' ? ' شرح كل سؤال موجود تحت الجزء ديالو.' : '') +
      (section === 'hoerenTts' ? ' شرح كل سؤال موجود تحت الجزء ديالو.' : '');
    awardXP(section);
    return { correct: correct, total: total, answered: answered, score: score };
  }
  function showSectionScore(container, section, nameAr) {
    var res = container.querySelector('#exResult');
    if (!res) return;
    var score = state.scores[section];
    var ok = score >= PASS;
    var adv = adviceFor(section, score);
    res.innerHTML = '<div class="ex-score">نتيجتك في ' + nameAr + ': <span class="' + (ok ? 'pass' : 'fail') + '">' + score + ' / 100 — ' + (ok ? '<svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg> ناجح' : '<svg class="i-no" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg> راسب') + '</span></div>' +
      (state.detail[section] ? '<p class="ex-advice">' + safeEsc(state.detail[section]) + '</p>' : '') +
      '<p class="ex-advice">' + safeEsc(adv) + '</p>';
  }

  /* ================= Lesen كامل (شكل ورقة ÖSD) ================= */
  function fullCorrect(q, chosen) {
    if (chosen === null || chosen === undefined || chosen === '') return false;
    if (q.answer === true || q.answer === false) return q.answer === (chosen === 0);
    return q.answer === chosen;
  }
  function fullAnswerText(q, part) {
    if (q.answer === true) return 'Richtig';
    if (q.answer === false) return 'Falsch';
    if (part && part.type === 'select') return q.answer === '0' ? '0 (keine Anzeige passt)' : String(q.answer).toUpperCase();
    return (q.opts && q.opts[q.answer] !== undefined) ? q.opts[q.answer] : String(q.answer);
  }
  function fullAdOptions(part) {
    var opts = (part.ads || []).map(function (a) { return { key: a.key, label: a.key + ') ' + a.text }; });
    opts.push({ key: '0', label: '0) keine Anzeige passt' });
    return opts;
  }
  function fullQuestionHtml(part, q, section) {
    var checked = state.checked[section];
    var qid = part.id + '-' + q.n;
    var chosen = state.answers[section][qid];
    var html = '';
    if (q.text) html += '<div class="ex-text">' + nl2br(q.text) + '</div>';
    html += '<p class="ex-q">' + q.n + '. <span dir="ltr">' + safeEsc(q.q) + '</span></p>';
    if (q.qAr) html += '<p class="ex-qar">' + safeEsc(q.qAr) + '</p>';
    if (part.type === 'select') {
      var optsS = fullAdOptions(part);
      html += '<select class="ex-select" data-select-qid="' + qid + '" data-section="' + section + '"' + (checked ? ' disabled' : '') + '>';
      html += '<option value="">— اختر إعلانة —</option>';
      optsS.forEach(function (o) {
        var sel = (chosen === o.key) ? ' selected' : '';
        html += '<option value="' + safeEsc(o.key) + '"' + sel + '>' + safeEsc(o.label) + '</option>';
      });
      return html + '</select>';
    }
    var opts = part.type === 'tf' ? ['Richtig', 'Falsch'] : (q.opts || []);
    html += '<div class="ex-opts">';
    for (var i = 0; i < opts.length; i++) {
      var cls = 'ex-opt';
      if (chosen === i) cls += ' sel';
      if (checked) {
        if (fullCorrect(q, i)) cls += ' ok';
        else if (chosen === i) cls += ' bad';
      }
      html += '<button class="' + cls + '" dir="ltr"' + (checked ? ' disabled' : '') +
        ' data-action="answer" data-qid="' + qid + '" data-opt="' + i + '" data-section="' + section + '">' +
        safeEsc(opts[i]) + '</button>';
    }
    return html + '</div>';
  }
  function fullReviewHtml(part) {
    var rows = (part.questions || []).map(function (q) {
      return '<div class="ex-rev"><b>' + q.n + '.</b> <span dir="ltr">' + safeEsc(fullAnswerText(q, part)) + '</span>' +
        (q.why ? '<br><span>' + safeEsc(q.why) + '</span>' : '') + '</div>';
    }).join('');
    return '<div class="ex-review"><h4><svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg> التصحيح: الجواب الصحيح وشرحه</h4>' + rows + '</div>';
  }
  function renderLesenFull(container) {
    var d = lesenFullData();
    var total = d.totalItems || 30;
    var minutes = d.durationMin || LESE_FULL_MIN;
    var answered = Object.keys(state.answers.lesenFull || {}).length;
    var html = '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg> Lesen — امتحان كامل</h2>' +
      '<p class="muted">⏱ ' + minutes + ' دقيقة • 5 أجزاء • 30 سؤالاً • النجاح 60 / 100 (18 سؤالاً صحيحاً)</p>' +
      '<p class="ex-note">هذه نسخة تدريبية مكتوبة عندنا على نفس شكل ورقة ÖSD Zertifikat B1 (5 أجزاء و30 سؤالاً في 65 دقيقة) — ليست ورقة رسمية من ÖSD.</p>' +
      '<div class="ex-timer" id="exTimer-lesenFull">' + fmtTime(timerRemaining('lesenFull')) + '</div>' +
      '<div class="btn-row">' +
      '<button class="btn btn-gold" data-action="timer-start" data-part="lesenFull" data-min="' + minutes + '">▶ ابدأ المؤقت (' + minutes + ' دقيقة)</button>' +
      '<button class="btn btn-outline" data-action="timer-reset" data-part="lesenFull"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.8-6.3"/><path d="M21 4v5h-5"/></svg> صفّر المؤقت</button>' +
      '</div>' +
      '<p class="ex-wc" id="exFullCount">أجبت على ' + answered + ' من ' + total + ' سؤالاً</p>';
    (d.parts || []).forEach(function (part) {
      html += '<h3 style="color:#0f2a4a;margin-top:22px">' + safeEsc(part.title) + '</h3>' +
        (part.titleAr ? '<p class="ex-note" style="text-align:right">' + safeEsc(part.titleAr) + '</p>' : '') +
        '<p class="muted"><span dir="ltr">' + safeEsc(part.instructions || '') + '</span><br>' + safeEsc(part.instructionsAr || '') + '</p>';
      if (part.intro) html += '<div class="ex-text">' + nl2br(part.intro) + '</div>';
      if (part.text) html += '<div class="ex-text">' + nl2br(part.text) + '</div>';
      if (part.ads) {
        html += '<div class="ex-ads">' + part.ads.map(function (a) {
          var used = part.exampleAdKey === a.key;
          return '<div class="ex-ad" dir="ltr"><b>' + safeEsc(a.key) + ')</b> ' + safeEsc(a.text) +
            (used ? ' <span class="ex-used" dir="rtl">(مثال — مستعملة)</span>' : '') + '</div>';
        }).join('') + '</div>';
      }
      if (part.example) {
        html += '<div class="ex-example"><b>مثال محلول:</b> <span dir="ltr">' + safeEsc(part.example.q) + '</span> — <b>' +
          safeEsc(String(part.example.answer).toUpperCase()) + '</b><br>' + safeEsc(part.example.qAr || '') + '</div>';
      }
      (part.questions || []).forEach(function (q) {
        html += fullQuestionHtml(part, q, 'lesenFull');
      });
      if (state.checked.lesenFull) html += fullReviewHtml(part);
    });
    html += '<div id="exResult"></div>' +
      (state.checked.lesenFull ? '' : '<button class="btn btn-gold" data-action="check-lesen-full" style="margin-top:14px"><svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg> صحّح إجاباتي</button>') +
      backButton() + '</div>';
    container.innerHTML = html;
    if (state.checked.lesenFull) showSectionScore(container, 'lesenFull', 'القراءة (امتحان كامل)');
    bindCommon(container);
    /* عدّاد الإجابات: كيتحدث بعد كل جواب (زر أو قائمة) */
    var updateCount = function () {
      var wc = container.querySelector('#exFullCount');
      if (wc) wc.textContent = 'أجبت على ' + Object.keys(state.answers.lesenFull || {}).length + ' من ' + total + ' سؤالاً';
    };
    var prevClick = container.onclick;
    container.onclick = function (ev) { if (prevClick) prevClick(ev); updateCount(); };
    /* أسئلة الإعلانات كتختار من قائمة، ليس بزر */
    container.onchange = function (ev) {
      var t = ev.target || ev.srcElement;
      if (!t || !t.getAttribute) return;
      var qid = t.getAttribute('data-select-qid');
      if (!qid) return;
      var section = t.getAttribute('data-section');
      if (state.checked[section]) return;
      var v = t.value;
      if (v === '') delete state.answers[section][qid];
      else state.answers[section][qid] = v;
      updateCount();
    };
  }

  /* ================= Hören كامل (Google TTS + احتياط المتصفح) ================= */
  function transcriptHtml(part) {
    return (part.script || []).map(function (seg) {
      return '<p style="margin:6px 0"><b>' + safeEsc(seg.s) + ':</b> ' + safeEsc(seg.t) + '</p>';
    }).join('');
  }
  function allVoices() {
    try { return (window.speechSynthesis && window.speechSynthesis.getVoices()) || []; } catch (e) { return []; }
  }
  function germanVoice() {
    var vs = allVoices();
    var any = null;
    for (var i = 0; i < vs.length; i++) {
      var l = String(vs[i].lang || '').toLowerCase().replace('_', '-');
      if (l === 'de-de' || l === 'de-at' || l === 'de-ch') return vs[i];
      if (!any && l.indexOf('de') === 0) any = vs[i];
    }
    return any;
  }
  /* هل المتصفح يقدر ينطق بالألمانية؟ three states: ok / loading / no-german / no-api */
  function ttsSupport() {
    if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
      return { ok: false, reason: 'no-api' };
    }
    if (state.ttsNoVoice) return { ok: false, reason: 'no-german' };
    var vs = allVoices();
    if (!vs.length) return { ok: false, reason: 'loading' };
    var v = germanVoice();
    return v ? { ok: true, voice: v, reason: 'ok' } : { ok: false, reason: 'no-german' };
  }
  function playPartTts(container, part) {
    stopTts();
    var support = ttsSupport();
    if (!support.ok) { state.ttsNoVoice = true; renderHoerenTts(container); return; }
    var i = 0;
    state.ttsPlaying = part.id;
    var run = function () {
      if (state.ttsPlaying !== part.id) return;
      if (i >= part.script.length) { state.ttsPlaying = null; renderHoerenTts(container); return; }
      var seg = part.script[i++];
      try {
        var u = new SpeechSynthesisUtterance(seg.t);
        try { if (support.voice) u.voice = support.voice; } catch (e) { /* voice غير صالح: كنكملو باللغة */ }
        u.lang = (support.voice && support.voice.lang) || 'de-DE';
        u.rate = 0.9;
        u.onend = run;
        /* إلا فشل الصوت في وسط الجملة (ليس توقيف من عندنا): نوقف ونبيّن النص */
        u.onerror = function (ev) {
          var err = ev && ev.error;
          if (err === 'interrupted' || err === 'canceled') return;
          state.ttsNoVoice = true;
          state.ttsPlaying = null;
          renderHoerenTts(container);
        };
        window.speechSynthesis.speak(u);
      } catch (e) { state.ttsNoVoice = true; state.ttsPlaying = null; renderHoerenTts(container); }
    };
    run();
    renderHoerenTts(container);
  }
  function renderHoerenTts(container) {
    var d = hoerenTtsData();
    var total = d.totalItems || 15;
    var minutes = d.durationMin || HOER_TTS_MIN;
    var answered = Object.keys(state.answers.hoerenTts || {}).length;
    var support = ttsSupport();
    if (support.reason === 'loading' && !state.ttsVoicesHooked) {
      state.ttsVoicesHooked = true;
      try {
        window.speechSynthesis.addEventListener('voiceschanged', function () {
          if (state.section === 'hoerenTts') renderHoerenTts(container);
        });
      } catch (e) {}
      var retry = function () {
        if (state.section !== 'hoerenTts') return;
        if (allVoices().length) { renderHoerenTts(container); return; }
        if (state.ttsVoiceChecks < 1) { state.ttsVoiceChecks++; renderHoerenTts(container); return; }
        /* بعد ما جربنا: ما موجود حتى صوت فالمتصفح → نعاملوها بحال «لا يوجد صوت ألماني» */
        state.ttsNoVoice = true;
        renderHoerenTts(container);
      };
      setTimeout(retry, 800);
      setTimeout(retry, 2000);
    }
    var noVoiceNote = '';
    if (support.reason === 'no-german') {
      noVoiceNote = '⚠ هذا الجهاز ما عندوش صوت ألماني فالمتصفح — النصوص مكتوبة تحت وتقدر تقراها، وتقدر تسمعها من متصفح آخر (Chrome ولا Safari) ولا من الرابط الرسمي.';
    } else if (support.reason === 'no-api') {
      noVoiceNote = '⚠ هذا المتصفح ما كيدعمش النطق (SpeechSynthesis) — النصوص مكتوبة تحت وتقدر تقراها.';
    } else if (support.reason === 'loading') {
      noVoiceNote = '… كنشوفو هل موجود صوت ألماني فالمتصفح.';
    }
    var html = '<div class="panel"><h2>🎧 Hören — امتحان كامل</h2>' +
      '<p class="muted">⏱ ' + minutes + ' دقيقة • ' + ltrNum(String((d.parts || []).length)) + ' أجزاء • ' + ltrNum(String(total)) + ' سؤالاً • النجاح 60 / 100</p>' +
      '<p class="ex-note">الصوت هنا آلي: تسجيل Google Translate TTS (ليس تسجيل رسمي الخاص بـ ÖSD)، والنطق الخاص بـ المتصفح (SpeechSynthesis) كيتستعمل غير كاحتياط إلا ما تحمّلش الملف. لكي تسمع أصوات بشرية حقيقية، دخل لقسم «استماع حقيقي — أصوات رسمية».</p>' +
      (noVoiceNote ? '<p class="ex-note" id="exTtsVoiceNote" style="font-weight:700;color:#c0392b">' + safeEsc(noVoiceNote) + '</p>' : '<p class="ex-note" id="exTtsVoiceNote"></p>') +
      '<div class="ex-timer" id="exTimer-hoerenTts">' + fmtTime(timerRemaining('hoerenTts')) + '</div>' +
      '<div class="btn-row">' +
      '<button class="btn btn-gold" data-action="timer-start" data-part="hoerenTts" data-min="' + minutes + '">▶ ابدأ المؤقت (' + minutes + ' دقيقة)</button>' +
      '<button class="btn btn-outline" data-action="timer-reset" data-part="hoerenTts"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.8-6.3"/><path d="M21 4v5h-5"/></svg> صفّر المؤقت</button>' +
      '</div>' +
      (d.credit ? '<p class="ex-note" id="exTtsStatus">' + safeEsc(d.credit.labelAr || d.credit.label || '') +
        (d.credit.url ? ' <a href="' + safeEsc(d.credit.url) + '" target="_blank" rel="noopener">نموذج ÖSD الرسمي ↗</a>' : '') + '</p>' : '<p class="ex-note" id="exTtsStatus"></p>') +
      '<p class="ex-wc" id="exTtsCount">أجبت على ' + answered + ' من ' + total + ' سؤالاً</p>';
    (d.parts || []).forEach(function (part) {
      var showT = !!state.ttsTranscript[part.id] || (support.reason !== 'ok');
      var playing = state.ttsPlaying === part.id;
      html += '<h3 style="color:#0f2a4a;margin-top:22px">' + safeEsc(part.title) + '</h3>' +
        (part.titleAr ? '<p class="ex-note" style="text-align:right">' + safeEsc(part.titleAr) + '</p>' : '') +
        '<p class="muted"><span dir="ltr">' + safeEsc(part.instructions || '') + '</span><br>' + safeEsc(part.instructionsAr || '') + '</p>' +
        '<div class="btn-row">' +
        (support.ok
          ? '<button class="btn btn-gold" data-action="tts-play" data-part="' + part.id + '">' + (playing ? '⏹ وقّف الصوت' : '▶ شغّل الجزء') + '</button>'
          : '<button class="btn btn-gold" disabled>' + (support.reason === 'loading' ? '… كنشوفو الصوت' : '🔇 لا يوجد صوت ألماني') + '</button>') +
        '<button class="btn btn-outline" data-action="tts-transcript" data-part="' + part.id + '">' + (showT ? '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.2A9.7 9.7 0 0 1 12 5c5 0 9 4.6 9 7 0 .9-.6 2-1.7 3.2"/><path d="M6.7 6.7C4.6 8.1 3 10.1 3 12c0 2.4 4 7 9 7 1.6 0 3-.4 4.3-1.2"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg> خبّي النص' : '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg> النص (Transcript)') + '</button>' +
        '</div>' +
        '<div class="ex-text" id="exTtsScript-' + part.id + '" style="display:' + (showT ? '' : 'none') + '">' + transcriptHtml(part) + '</div>';
      (part.questions || []).forEach(function (q) {
        html += fullQuestionHtml({ id: part.id, type: 'mc' }, q, 'hoerenTts');
      });
      if (state.checked.hoerenTts) html += fullReviewHtml(part);
    });
    html += '<div id="exResult"></div>' +
      (state.checked.hoerenTts ? '' : '<button class="btn btn-gold" data-action="check-hoeren-tts" style="margin-top:14px"><svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg> صحّح إجاباتي</button>') +
      backButton() + '</div>';
    container.innerHTML = html;
    if (state.checked.hoerenTts) showSectionScore(container, 'hoerenTts', 'الاستماع (امتحان كامل)');
    bindCommon(container);
    var updateCount = function () {
      var wc = container.querySelector('#exTtsCount');
      if (wc) wc.textContent = 'أجبت على ' + Object.keys(state.answers.hoerenTts || {}).length + ' من ' + total + ' سؤالاً';
    };
    var prevClick = container.onclick;
    container.onclick = function (ev) { if (prevClick) prevClick(ev); updateCount(); };
  }

  /* ================= Hören ================= */
  function renderHoeren(container) {
    var h = window.EXAM_HOEREN || { parts: [] };
    var html = '<div class="panel"><h2>🎧 Hören — الاستماع</h2>' +
      '<p class="muted">⏱ ' + HOER_MIN + ' دقيقة • 15 سؤالاً • النجاح 60 / 100 — استمع إلى كل جزء ثم أجب عن أسئلته. بعد التصحيح يُعرض النص المكتوب للمراجعة.</p>' +
      '<p class="ex-note">نسخة مختصرة: 15 سؤالاً بدل 30، والمدة ' + HOER_MIN + ' دقيقة بدل حوالي 40.</p>' +
      '<p class="ex-note">الصوت هنا آلي: تسجيل Google Translate TTS (ليس تسجيل رسمي الخاص بـ ÖSD). لكي تسمع أصوات بشرية حقيقية، دخل لقسم «استماع حقيقي — أصوات رسمية».</p>' +
      '<div class="ex-timer" id="exTimer-hoeren">' + fmtTime(timerRemaining('hoeren')) + '</div>' +
      '<div class="btn-row">' +
      '<button class="btn btn-gold" data-action="timer-start" data-part="hoeren" data-min="' + HOER_MIN + '">▶ ابدأ المؤقت (' + HOER_MIN + ' دقيقة)</button>' +
      '<button class="btn btn-outline" data-action="timer-reset" data-part="hoeren"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.8-6.3"/><path d="M21 4v5h-5"/></svg> صفّر المؤقت</button>' +
      '</div>';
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
        '<button class="btn btn-outline" data-action="train-play" data-part="' + part.id + '"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg> استمع مرة أخرى (وضع التدريب)</button>' +
        '</div>';
      part.questions.forEach(function (q, qi) {
        var num = 0;
        for (var j = 0; j < pi; j++) num += h.parts[j].questions.length;
        html += questionHtml(part.id + '-' + qi, q, 'hoeren', num + qi + 1);
      });
      if (state.checked.hoeren) {
        html += '<h4 style="color:#0f2a4a"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg> النص المكتوب (للمراجعة):</h4><div class="ex-text">' + nl2br(part.transcript) + '</div>';
      }
    });
    html += '<div id="exResult"></div>' +
      (state.checked.hoeren ? '' : '<button class="btn btn-gold" data-action="check-hoeren" style="margin-top:14px"><svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg> صحّح إجاباتي</button>') +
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
  /* عدّاد الكلمات: كيبيّن المجال (80–120) وكينبّه إلا كان النص قصير ولا طويل */
  function wordCountLabel(text, task) {
    var n = wordCount(text);
    var min = task.minWords || 80;
    var max = task.maxWords || 120;
    var hint = '';
    if (n === 0) hint = ' — اكتب نصك الآن';
    else if (n < min) hint = ' — باقي ' + (min - n) + ' كلمة على الأقل';
    else if (n > max) hint = ' — زايد ' + (n - max) + ' كلمة، اختصر';
    else hint = ' <svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg> داخل المجال';
    return 'الكلمات: ' + ltrNum(n) + ' (المطلوب ' + ltrNum(min + '–' + max) + ')' + hint;
  }
  function renderSchreiben(container) {
    var d = (window.EXAM_DATA && window.EXAM_DATA.schreiben) || { tasks: [] };
    var html = '<div class="panel"><h2>✍ Schreiben — الكتابة</h2>' +
      '<p class="muted">⏱ 60 دقيقة • 3 مهام • النجاح 60 / 100 — ' + safeEsc(d.instructionsAr || '') + '</p>' +
      '<p class="ex-note">التقسيم الرسمي الخاص بـ ÖSD ZB1: الجزء 1 = 40 نقطة، الجزء 2 = 40، الجزء 3 = 20. المجموع 100 والنجاح 60.</p>' +
      '<p class="ex-note">⚠ نقاط الكتابة ذاتية: قارن نصك مع نموذج الإجابة وحدّد في لائحة التحقق ما حققته فعلاً — هذا ليس تصحيحاً تلقائياً، ولكن الحساب يذهب بالتقسيم الرسمي.</p>';
    d.tasks.forEach(function (task, ti) {
      var checks = state.schreibChecks[task.id] || [];
      var showModel = !!state.schreibModel[task.id];
      var txt = state.schreibText[task.id] || '';
      html += '<h3 style="color:#0f2a4a;margin-top:18px">' + safeEsc(task.titleAr || task.title) + ' <span class="muted">(' + (SCHREIBEN_POINTS[task.id] || 0) + ' نقطة)</span></h3>' +
        '<div class="ex-text">' + nl2br(task.prompt) + '</div>' +
        (task.promptAr ? '<p class="muted">' + safeEsc(task.promptAr) + '</p>' : '') +
        '<textarea class="ex-area" data-task="' + task.id + '" placeholder="اكتب نصك هنا بالألمانية...">' + safeEsc(txt) + '</textarea>' +
        '<p class="ex-wc" id="exWc-' + task.id + '">' + wordCountLabel(txt, task) + '</p>' +
        '<button class="btn btn-navy" data-action="toggle-model" data-task="' + task.id + '">' + (showModel ? '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.2A9.7 9.7 0 0 1 12 5c5 0 9 4.6 9 7 0 .9-.6 2-1.7 3.2"/><path d="M6.7 6.7C4.6 8.1 3 10.1 3 12c0 2.4 4 7 9 7 1.6 0 3-.4 4.3-1.2"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg> أخفِ نموذج الإجابة' : ICO('eye') + 'أظهر نموذج الإجابة') + '</button>' +
        '<div class="ex-model" id="exModel-' + task.id + '" style="display:' + (showModel ? '' : 'none') + '">' + nl2br(task.modelAnswer) + '</div>' +
        '<h4 style="color:#0f2a4a;margin-top:12px"><svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg> لائحة التحقق — حدّد ما حققته في نصك:</h4>';
      task.checklist.forEach(function (item, ci) {
        html += '<label class="ex-check"><input type="checkbox" data-task="' + task.id + '" data-check="' + ci + '"' + (checks[ci] ? ' checked' : '') + '> <span>' + safeEsc(item) + '</span></label>';
      });
    });
    html += '<div id="exResult"></div>' +
      '<p class="ex-wc" id="exSchreibScore"></p>' +
      '<button class="btn btn-gold" data-action="check-schreiben" style="margin-top:10px"><svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg> احسب نقاطي</button>' +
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
        if (wc && task) wc.innerHTML = wordCountLabel(t.value, task);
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
  /* النقط تُحسب بالتقسيم الرسمي 40/40/20: كل مهمة كتعطي نسبة من عناصر التحقق
     المقابلة لها × وزنها الرسمي، والمجموع كيتقرّب للفوق بحال ما يفعلون المصححين. */
  function schreibenTotals() {
    var total = 0, done = 0, score = 0;
    var rows = [];
    (window.EXAM_DATA.schreiben.tasks || []).forEach(function (task, i) {
      var checks = state.schreibChecks[task.id] || [];
      var tDone = 0, tTotal = (task.checklist || []).length;
      (task.checklist || []).forEach(function (_, ci) { if (checks[ci]) tDone++; });
      total += tTotal; done += tDone;
      var pts = SCHREIBEN_POINTS[task.id] || 0;
      var got = tTotal ? (tDone / tTotal) * pts : 0;
      score += got;
      rows.push({ id: task.id, n: i + 1, done: tDone, total: tTotal, points: pts, got: got });
    });
    return { total: total, done: done, score: Math.ceil(score), rows: rows };
  }
  function updateSchreibenPreview(container) {
    var p = container.querySelector('#exSchreibScore');
    if (!p) return;
    var t = schreibenTotals();
    if (!t.total) { p.textContent = ''; return; }
    var parts = t.rows.map(function (r) {
      return 'الجزء ' + r.n + ': ' + r.done + '/' + r.total + ' → ' + Math.round(r.got) + ' من ' + r.points;
    }).join(' · ');
    p.textContent = parts + ' — المجموع: ' + t.score + ' / 100 (التقسيم الرسمي 40/40/20)';
  }
  function checkSchreiben(container) {
    var t = schreibenTotals();
    if (t.total === 0) return;
    var score = t.score;
    state.scores.schreiben = score;
    if (window.Skills) window.Skills.log('writing', t.done, t.total);
    awardXP('schreiben');
    showSectionScore(container, 'schreiben', 'الكتابة');
  }

  /* ================= Sprechen ================= */
  function renderSprechen(container) {
    var d = (window.EXAM_DATA && window.EXAM_DATA.sprechen) || { parts: [] };
    var html = '<div class="panel"><h2>🗣 Sprechen — التحدث</h2>' +
      '<p class="muted">⏱ ' + (d.durationMin || 15) + ' دقيقة • 3 أجزاء • النجاح 60 / 100 — ' + safeEsc(d.instructionsAr || '') + '</p>' +
      '<p class="ex-note">التقسيم الرسمي الخاص بـ ÖSD ZB1: الجزء 1 = 28 نقطة، الجزء 2 = 40، الجزء 3 = 16، والنطق (Aussprache) = 16. المجموع 100 والنجاح 60.</p>' +
      '<p class="ex-note">⚠ نقاط التحدث ذاتية: تدرّب بالمؤقت، ثم قارن كلامك مع نموذج الإجابة وحدّد في التقييم الذاتي ما حققته — هذا ليس تصحيحاً تلقائياً، ولكن الحساب يذهب بالتقسيم الرسمي.</p>';
    d.parts.forEach(function (part, pi) {
      var showModel = !!state.sprechModel[part.id];
      var checks = state.sprechChecks[part.id] || [];
      var isTimerPart = state.timer.partId === part.id;
      var rem = isTimerPart ? state.timer.remaining : part.durationMin * 60;
      html += '<h3 style="color:#0f2a4a;margin-top:18px">' + safeEsc(part.titleAr || part.title) + ' <span class="muted">(' + (SPRECHEN_POINTS[part.id] || 0) + ' نقطة)</span></h3>' +
        '<p class="muted">' + safeEsc(part.instructions || '') + '</p>' +
        '<div class="ex-text">' + nl2br(part.prompt) + '</div>' +
        (part.promptAr ? '<p class="muted">' + safeEsc(part.promptAr) + '</p>' : '') +
        '<div class="ex-timer" id="exTimer-' + part.id + '">' + fmtTime(rem) + '</div>' +
        '<div class="btn-row">' +
        '<button class="btn btn-gold" data-action="timer-start" data-part="' + part.id + '" data-min="' + part.durationMin + '">▶ ابدأ المؤقت (' + part.durationMin + ' دقائق)</button>' +
        '<button class="btn btn-outline" data-action="timer-reset" data-part="' + part.id + '"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.8-6.3"/><path d="M21 4v5h-5"/></svg> صفّر المؤقت</button>' +
        '</div>' +
        '<button class="btn btn-navy" data-action="toggle-sprech-model" data-part="' + part.id + '">' + (showModel ? '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.2A9.7 9.7 0 0 1 12 5c5 0 9 4.6 9 7 0 .9-.6 2-1.7 3.2"/><path d="M6.7 6.7C4.6 8.1 3 10.1 3 12c0 2.4 4 7 9 7 1.6 0 3-.4 4.3-1.2"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg> أخفِ نموذج الإجابة' : ICO('eye') + 'أظهر نموذج الإجابة بعد المحاولة') + '</button>' +
        '<div class="ex-model" id="exSprechModel-' + part.id + '" style="display:' + (showModel ? '' : 'none') + '">' + nl2br(part.modelAnswer) + '</div>' +
        (part.phrases && part.phrases.length
          ? '<h4 style="color:#0f2a4a;margin-top:12px">🗣 جمل جاهزة (Redemittel):</h4><ul class="ex-tips">' +
            part.phrases.map(function (ph) { return '<li dir="ltr" style="text-align:left">' + safeEsc(ph) + '</li>'; }).join('') + '</ul>'
          : '') +
        '<h4 style="color:#0f2a4a;margin-top:12px"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/><path d="M9.5 19h5"/><path d="M10.5 21.5h3"/></svg> نصائح:</h4><ul class="ex-tips">' +
        part.tips.map(function (tip) { return '<li>' + safeEsc(tip) + '</li>'; }).join('') + '</ul>' +
        '<h4 style="color:#0f2a4a;margin-top:12px"><svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg> التقييم الذاتي — حدّد ما حققته:</h4>';
      SPRECH_SELFCHECK.forEach(function (item, ci) {
        html += '<label class="ex-check"><input type="checkbox" data-sprech="' + part.id + '" data-check="' + ci + '"' + (checks[ci] ? ' checked' : '') + '> <span>' + safeEsc(item) + '</span></label>';
      });
    });
    var ausChecks = state.sprechChecks['aussprache'] || [];
    html += '<h3 style="color:#0f2a4a;margin-top:22px">Aussprache — النطق <span class="muted">(' + AUSSPRACHE_POINTS + ' نقطة)</span></h3>' +
      '<p class="muted">تقييم النطق لديه 16 نقطة مستقلة فالتقسيم الرسمي. سجّل راسك فالتيليفون وسمع، ولا اترك شي حد يسمعك، ومن بعد حدّد.</p>';
    AUSSPRACHE_CHECKS.forEach(function (item, ci) {
      html += '<label class="ex-check"><input type="checkbox" data-sprech="aussprache" data-check="' + ci + '"' + (ausChecks[ci] ? ' checked' : '') + '> <span>' + safeEsc(item) + '</span></label>';
    });
    html += '<div id="exResult"></div>' +
      '<p class="ex-wc" id="exSprechScore"></p>' +
      '<button class="btn btn-gold" data-action="check-sprechen" style="margin-top:10px"><svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg> احسب نقاطي</button>' +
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
  /* التقسيم الرسمي: Teil 1 = 28، Teil 2 = 40، Teil 3 = 16، + Aussprache 16. */
  function sprechenTotals() {
    var total = 0, done = 0, score = 0;
    var rows = [];
    (window.EXAM_DATA.sprechen.parts || []).forEach(function (part, i) {
      var checks = state.sprechChecks[part.id] || [];
      var tDone = 0, tTotal = SPRECH_SELFCHECK.length;
      SPRECH_SELFCHECK.forEach(function (_, ci) { if (checks[ci]) tDone++; });
      total += tTotal; done += tDone;
      var pts = SPRECHEN_POINTS[part.id] || 0;
      var got = tTotal ? (tDone / tTotal) * pts : 0;
      score += got;
      rows.push({ id: part.id, n: i + 1, done: tDone, total: tTotal, points: pts, got: got });
    });
    var ach = state.sprechChecks['aussprache'] || [];
    var aDone = 0, aTotal = AUSSPRACHE_CHECKS.length;
    AUSSPRACHE_CHECKS.forEach(function (_, ci) { if (ach[ci]) aDone++; });
    total += aTotal; done += aDone;
    var aGot = aTotal ? (aDone / aTotal) * AUSSPRACHE_POINTS : 0;
    score += aGot;
    rows.push({ id: 'aussprache', n: 'A', done: aDone, total: aTotal, points: AUSSPRACHE_POINTS, got: aGot });
    return { total: total, done: done, score: Math.ceil(score), rows: rows };
  }
  function updateSprechenPreview(container) {
    var p = container.querySelector('#exSprechScore');
    if (!p) return;
    var t = sprechenTotals();
    if (!t.total) { p.textContent = ''; return; }
    var parts = t.rows.map(function (r) {
      var label = r.id === 'aussprache' ? 'Aussprache' : ('الجزء ' + r.n);
      return label + ': ' + r.done + '/' + r.total + ' → ' + Math.round(r.got) + ' من ' + r.points;
    }).join(' · ');
    p.textContent = parts + ' — المجموع: ' + t.score + ' / 100 (التقسيم الرسمي 28/40/16 + 16 للنطق)';
  }
  function checkSprechen(container) {
    var t = sprechenTotals();
    if (t.total === 0) return;
    var score = t.score;
    state.scores.sprechen = score;
    if (window.Skills) window.Skills.log('speaking', t.done, t.total);
    awardXP('sprechen');
    showSectionScore(container, 'sprechen', 'التحدث');
  }
  /* ثواني المؤقت الافتراضية: Lesen/Hören بالمدة المختصرة، وأجزاء Sprechen من بياناتها. */
  function timerSecondsFor(partId) {
    if (partId === 'lesenFull') return LESE_FULL_MIN * 60;
    if (partId === 'hoerenTts') return HOER_TTS_MIN * 60;
    if (partId === 'lesen') return LESE_MIN * 60;
    if (partId === 'hoeren') return HOER_MIN * 60;
    var parts = (window.EXAM_DATA && window.EXAM_DATA.sprechen && window.EXAM_DATA.sprechen.parts) || [];
    var p = parts.filter(function (x) { return x.id === partId; })[0];
    return p ? p.durationMin * 60 : 0;
  }
  function timerRemaining(partId) {
    return state.timer.partId === partId ? state.timer.remaining : timerSecondsFor(partId);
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
        if (d) d.textContent = 'انتهى الوقت!';
      }
    }, 1000);
  }

  /* ================= النتائج ================= */
  function adviceFor(section, score) {
    var good = score >= PASS;
    if (section === 'lesenFull' || section === 'lesen') return good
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
    var keys = ['lesenFull', 'lesen', 'hoerenTts', 'hoeren', 'schreiben', 'sprechen'];
    var names = { lesenFull: 'القراءة — امتحان كامل (Lesen)', lesen: 'القراءة — تدريب سريع (Lesen)', hoerenTts: 'الاستماع — امتحان كامل (Hören)', hoeren: 'الاستماع — تدريب سريع (Hören)', schreiben: 'الكتابة (Schreiben)', sprechen: 'التحدث (Sprechen)' };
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
        '<span style="font-weight:800;color:' + (sc >= PASS ? '#1e7d4f' : '#c0392b') + '">' + ltrNum(sc + ' / 100') + ' ' + (sc >= PASS ? '<svg class="i-ok" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12.5l5 5 11-11"/></svg>' : '<svg class="i-no" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>') + '</span></div>';
    }).join('');
    var avg = done ? Math.round(sum / done) : 0;
    var verdict = done === keys.length
      ? (allPass
        ? '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 16.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg> مبروك! نجحت في كل أقسام الامتحان التجريبي — أنت جاهز تقريباً لامتحان B1 الحقيقي. واصل المراجعة قبل فبراير.'
        : 'أكملت كل الأقسام لكن بعضها تحت 60 — راجع النصائح أعلاه وأعد الأقسام الضعيفة.')
      : 'أكملت ' + done + ' من ' + keys.length + ' أقسام — أكمل باقي الأقسام لترى نتيجتك الكاملة.';
    container.innerHTML =
      '<div class="panel"><h2>📊 نتائج الامتحان التجريبي B1</h2>' +
      rows +
      '<div class="ex-score">المعدل العام: ' + ltrNum(avg + ' / 100') + '</div>' +
      '<p class="ex-advice">' + verdict + '</p>' +
      '<div class="btn-row" style="margin-top:14px">' +
      '<button class="btn btn-gold" data-action="menu">🏠 رجوع لقائمة الامتحان</button>' +
      '<button class="btn btn-outline" data-action="reset"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.8-6.3"/><path d="M21 4v5h-5"/></svg> إعادة الامتحان من جديد</button>' +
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
    if (action === 'tts-play') {
      var ttsId = t.getAttribute('data-part');
      var ttsPart = (hoerenTtsData().parts || []).filter(function (p) { return p.id === ttsId; })[0];
      if (state.ttsPlaying === ttsId) { stopTts(); renderHoerenTts(container); }
      else if (ttsPart) playPartTts(container, ttsPart);
      return;
    }
    if (action === 'tts-transcript') {
      var trId = t.getAttribute('data-part');
      state.ttsTranscript[trId] = !state.ttsTranscript[trId];
      renderHoerenTts(container);
      return;
    }
    if (action === 'check-hoeren-tts') {
      stopTts();
      checkSection(container, 'hoerenTts', (hoerenTtsData().totalItems || 30));
      renderHoerenTts(container);
      return;
    }
    if (action === 'check-lesen-full') {
      checkSection(container, 'lesenFull', 30);
      renderLesenFull(container);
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
      t.innerHTML = state.schreibModel[taskId] ? ICO('eyeoff') + 'أخفِ نموذج الإجابة' : ICO('eye') + 'أظهر نموذج الإجابة';
      return;
    }
    if (action === 'check-schreiben') { checkSchreiben(container); return; }
    if (action === 'toggle-sprech-model') {
      var pid = t.getAttribute('data-part');
      state.sprechModel[pid] = !state.sprechModel[pid];
      var m2 = container.querySelector('#exSprechModel-' + pid);
      if (m2) m2.style.display = state.sprechModel[pid] ? '' : 'none';
      t.innerHTML = state.sprechModel[pid] ? ICO('eyeoff') + 'أخفِ نموذج الإجابة' : ICO('eye') + 'أظهر نموذج الإجابة بعد المحاولة';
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
      var d = container.querySelector('#exTimer-' + pId);
      if (d) d.textContent = fmtTime(timerSecondsFor(pId));
      state.timer = { partId: null, remaining: 0, total: 0, running: false };
      return;
    }
  }

  /* ================= نقطة الدخول ================= */
  function render(container) {
    injectStyle();
    if (typeof window === 'undefined' || !window.EXAM_DATA || !window.EXAM_HOEREN) {
      container.innerHTML = '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h10l6 6v10H4z"/><path d="M14 4v6h6"/><path d="M8 14h8"/><path d="M8 17h5"/></svg> امتحان B1 التجريبي</h2>' +
        '<p class="muted">تعذّر تحميل بيانات الامتحان. تأكد من اتصالك ثم أعد فتح التطبيق.</p></div>';
      return;
    }
    renderMenu(container);
  }

  window.Exam = { render: render };
})();
