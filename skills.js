/* skills.js — سجل نتائج المهارات الست
   --------------------------------------------------------------------------
   كل نتيجة تُسجَّل مع الوقت والمهارة التي جاءت منها:
     grammar, vocabulary, listening, speaking, reading, writing
   من هنا يُحسب الاتجاه (يرتفع / ثابت / يحتاج عملاً) من آخر النتائج مقابل
   الذي قبلها، لا من معدل العمر كله الذي يخفي الانحدار.

   الاستعمال:
     Skills.log('reading', 22, 30)     // 22 صحيح من 30
     Skills.summary('reading')         // الحالة والاتجاه
     Skills.all()                      // الست مهارات كاملة
   -------------------------------------------------------------------------- */
(function () {
  'use strict';

  var KEY = 'deKarten.skills.v1';
  var MAX_EVENTS = 400;          // يكفي لسنين، وليس كبيراً في التخزين
  var RECENT_WINDOW = 2;         // آخر نتيجتين = "الآن"
  var THIN_RESULTS = 3;          // أقل من 3 نتائج: الصورة لا تزال ضعيفة (نتيجة أو اثنتان لا تكفيان)
  var DELTA = 0.08;              // 8 نقط مئوية = تحسّن/تراجع واضح

  var SKILLS = [
    { k: 'grammar', ar: 'القواعد', de: 'Grammatik' },
    { k: 'vocabulary', ar: 'المفردات', de: 'Wortschatz' },
    { k: 'listening', ar: 'الاستماع', de: 'Hören' },
    { k: 'speaking', ar: 'التحدث', de: 'Sprechen' },
    { k: 'reading', ar: 'القراءة', de: 'Lesen' },
    { k: 'writing', ar: 'الكتابة', de: 'Schreiben' }
  ];

  function blank() { return { v: 1, log: [] }; }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === 'object' && Array.isArray(p.log)) {
          p.log = p.log.filter(function (e) {
            return e && typeof e === 'object' && typeof e.k === 'string' &&
              typeof e.t === 'number' && typeof e.c === 'number' && typeof e.n === 'number' && e.n > 0;
          });
          return { v: 1, log: p.log };
        }
      }
    } catch (e) { /* تخزين تالف */ }
    return blank();
  }

  var db = load();

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {}
  }

  function isSkill(k) {
    for (var i = 0; i < SKILLS.length; i++) if (SKILLS[i].k === k) return true;
    return false;
  }

  function acc(events) {
    var c = 0, n = 0;
    events.forEach(function (e) { c += e.c; n += e.n; });
    return n > 0 ? c / n : null;
  }

  var api = {
    KEY: KEY,
    SKILLS: SKILLS,

    /** تسجّل نتيجة واحدة. n=عدد الأسئلة، c=عدد الصحيح. */
    log: function (skill, correct, total, when) {
      if (!isSkill(skill)) return false;
      var n = Number(total), c = Number(correct);
      if (!isFinite(n) || n <= 0) return false;
      if (!isFinite(c) || c < 0) c = 0;
      if (c > n) c = n;
      db.log.push({ k: skill, c: c, n: n, t: when || Date.now() });
      if (db.log.length > MAX_EVENTS) db.log = db.log.slice(db.log.length - MAX_EVENTS);
      save();
      return true;
    },

    events: function (skill) {
      return db.log.filter(function (e) { return e.k === skill; });
    },

    /** الحالة + الاتجاه لمهارة وحدة. */
    summary: function (skill) {
      var evs = api.events(skill);
      var answered = 0, correct = 0;
      evs.forEach(function (e) { answered += e.n; correct += e.c; });
      var last = evs.slice(-RECENT_WINDOW);
      var lastAcc = acc(last);

      var out = {
        skill: skill,
        attempts: evs.length,
        answered: answered,
        correct: correct,
        recentAcc: lastAcc,
        empty: evs.length === 0,
        thin: evs.length > 0 && evs.length < THIN_RESULTS,
        // الحالة: على آخر النتائج، ليس على العمر كامل
        standing: null,
        // الاتجاه: null إلا كانت المعطيات قليلة
        direction: null,
        delta: null,
        firstAt: evs.length ? evs[0].t : null,
        lastAt: evs.length ? evs[evs.length - 1].t : null
      };

      if (lastAcc !== null) {
        if (lastAcc >= 0.8) out.standing = { key: 'strong', ar: 'قوي', de: 'stark' };
        else if (lastAcc >= 0.6) out.standing = { key: 'ok', ar: 'متوسط', de: 'mittel' };
        else out.standing = { key: 'weak', ar: 'محتاج خدمة', de: 'schwach' };
      }

      if (evs.length >= THIN_RESULTS) {
        var recent = evs.slice(-RECENT_WINDOW);
        var earlier = evs.slice(0, Math.max(1, evs.length - RECENT_WINDOW));
        var aR = acc(recent), aE = acc(earlier);
        if (aR !== null && aE !== null) {
          out.delta = aR - aE;
          if (out.delta >= DELTA) out.direction = { key: 'up', ar: 'يرتفع', de: 'steigend' };
          else if (out.delta <= -DELTA) out.direction = { key: 'down', ar: 'نازل', de: 'fallend' };
          else out.direction = { key: 'flat', ar: 'واقف فبلاصتو', de: 'gleichbleibend' };
        }
      }
      return out;
    },

    all: function () {
      return SKILLS.map(function (s) {
        var sum = api.summary(s.k);
        sum.ar = s.ar;
        sum.de = s.de;
        return sum;
      });
    },

    /** عدد النتائج المسجلة لكل مهارة (للتشخيص). */
    counts: function () {
      var out = {};
      SKILLS.forEach(function (s) { out[s.k] = api.events(s.k).length; });
      return out;
    },

    reset: function () {
      db = blank();
      save();
    },

    dump: function () { return db.log.slice(); }
  };

  window.Skills = api;
})();
