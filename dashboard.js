/* dashboard.js — لوحة المهارات الست
   --------------------------------------------------------------------------
   كتعرض لكل مهارة: وين واصل دابا (على آخر النتائج)، والاتجاه (كيطلع /
   واقف / نازل) مقارنة مع النتائج اللي قبلها. إلا ما كانتش نتائج كتقول
   ديك الساعة بصراحة، وإلا كانت غير نتيجة ولا جوج كتقول "الصورة مازال ضعيفة".
   -------------------------------------------------------------------------- */
(function () {
  'use strict';
/* ltrNum — يحمي الأرقام والنسب داخل جملة عربية من قلب الاتجاه */
function ltrNum(s) { return '<span dir="ltr" style="display:inline-block;white-space:nowrap">' + s + '</span>'; }

  var TITLES = { grammar: 'القواعد', vocabulary: 'المفردات', listening: 'الاستماع', speaking: 'التحدث', reading: 'القراءة', writing: 'الكتابة' };
  var HINTS = {
    grammar: 'دروس القواعد وتدريباتها',
    vocabulary: 'البطاقات والاختبارات وكلمات الملحق',
    listening: 'وحدات Hören',
    speaking: 'مهام Sprechen والتقييم الذاتي',
    reading: 'امتحان Lesen الكامل والتدريب السريع',
    writing: 'مهام Schreiben'
  };

  function esc(s) {
    return String(s === undefined || s === null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function pct(x) { return Math.round((x || 0) * 100); }

  /* جمع عربي صحيح: 1 نتيجة، 2 نتيجتين، 3-10 نتائج، 11+ نتيجة */
  function resultsWord(n) {
    if (n === 1) return 'نتيجة وحدة';
    if (n === 2) return 'نتيجتين';
    if (n >= 3 && n <= 10) return n + ' نتائج';
    return n + ' نتيجة';
  }
  /* الرقم بلاتيني داخل النص العربي باش ما ينقلبش (34- بدل -34) */
  function num(x) {
    return '<span dir="ltr">' + Math.abs(Math.round(x)) + '</span>';
  }

  function bar(acc) {
    var w = Math.max(0, Math.min(100, pct(acc)));
    return '<div class="dash-bar"><span style="width:' + w + '%"></span></div>';
  }

  function cardHtml(s) {
    var name = TITLES[s.skill] || s.skill;
    var head = '<div class="dash-head"><b>' + esc(name) + '</b>' +
      '<span class="dash-de" dir="ltr">' + esc(s.de || '') + '</span></div>';
    var body = '<p class="dash-hint">' + esc(HINTS[s.skill] || '') + '</p>';

    if (s.empty) {
      return '<div class="dash-card empty">' + head + body +
        '<p class="dash-empty">ما عندك حتى نتيجة فهاد المهارة دابا — منين تدير أول تمرين، غادي يبان هنا وين واصل.</p></div>';
    }

    var stand = s.standing ? s.standing.ar : '—';
    var standCls = s.standing ? s.standing.key : '';
    var accTxt = s.recentAcc === null ? '—' : ltrNum(pct(s.recentAcc) + '%');

    var dirHtml;
    if (s.thin) {
      dirHtml = '<span class="dash-chip thin">الصورة مازال ضعيفة — نتيجة ولا جوج ما كافيينش باش نحكم على الاتجاه</span>';
    } else if (!s.direction) {
      dirHtml = '<span class="dash-chip thin">باقي شوية نتائج باش يبان الاتجاه</span>';
    } else if (s.direction.key === 'up') {
      dirHtml = '<span class="dash-chip up">كيطلع بـ ' + num(pct(s.delta)) + ' نقطة على اللي قبل</span>';
    } else if (s.direction.key === 'down') {
      dirHtml = '<span class="dash-chip down">نازل بـ ' + num(pct(s.delta)) + ' نقطة على اللي قبل</span>';
    } else {
      dirHtml = '<span class="dash-chip flat">واقف فبلاصتو — الفرق ' + num(pct(s.delta)) + ' نقطة برك</span>';
    }

    return '<div class="dash-card ' + standCls + '">' + head + body +
      '<div class="dash-row"><span class="dash-acc">' + accTxt + '</span><span class="dash-stand ' + standCls + '">' + esc(stand) + '</span></div>' +
      bar(s.recentAcc) +
      dirHtml +
      '<p class="dash-meta">آخر ' + resultsWord(s.attempts) + ' • ' + ltrNum(s.correct + '/' + s.answered) + ' جواب صحيح من البداية</p>' +
      '</div>';
  }

  function render(container) {
    if (!container) return;
    if (!window.Skills) {
      container.innerHTML = '<div class="panel"><h2>المهارات الست</h2><p class="muted">ما قدرناش نحمّلوا سجل النتائج.</p></div>';
      return;
    }
    var all = window.Skills.all();
    var withData = all.filter(function (s) { return !s.empty; }).length;
    var improving = all.filter(function (s) { return s.direction && s.direction.key === 'up'; }).length;
    var dropping = all.filter(function (s) { return s.direction && s.direction.key === 'down'; }).length;

    var summary;
    if (withData === 0) {
      summary = 'مازال ما عندك حتى نتيجة مسجلة. دير أي تمرين فالتطبيق وغادي تبان هنا المهارة ديالو.';
    } else {
      summary = 'مسجل عندك نتائج فـ ' + withData + ' من 6 مهارات. ' +
        (improving === 1 ? 'مهارة وحدة كتطلع. ' : improving ? improving + ' كيطلعو. ' : '') +
        (dropping === 1 ? 'ومهارة وحدة نازلة — هي أولوية المراجعة. ' : dropping ? dropping + ' نازلين — هادوك أولوية المراجعة. ' : '') +
        (withData < 6 ? 'الباقي مازال بلا نتائج.' : '');
    }

    container.innerHTML =
      '<div class="panel">' +
        '<h2>المهارات الست</h2>' +
        '<p class="muted" style="margin:0 0 10px">' + esc(summary) + '</p>' +
        '<div class="dash-grid">' + all.map(cardHtml).join('') + '</div>' +
        '<p class="dash-note">الحالة كتتحسب على آخر 3 نتائج، والاتجاه كيقارن آخر 3 نتائج مع اللي قبلهم. التحدث والكتابة نقاطهم ذاتية (تقييم ذاتي)، ماشي تصحيح آلي.</p>' +
      '</div>';
  }

  window.Dashboard = { render: render, TITLES: TITLES };
})();
