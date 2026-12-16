/* srs.js — محرّك التكرار المتباعد الموحّد
   --------------------------------------------------------------------------
   كل عنصر (كلمة، تمرين مواقف، سؤال امتحان) عندو قوة من 0 لـ5 وتاريخ استحقاق.
   القوة كتطلع مع الجواب الصحيح وكتنزل مع الغلط، والمسافة بين المراجعات
   كتطول مع القوة وكتقصّر مع الغلط. المعطيات القديمة (deKarten.v1) كتتحوّل
   مرة وحدة بلا ما يضيع تقدم المستخدم.

   الاستعمال:
     Srs.record('w:12', true)            // كلمة id=12، جواب صحيح
     Srs.record('ex:03-arztbesuch:a-01', false)
     Srs.strength('w:12') -> 0..5
     Srs.due('w:12') -> timestamp
     Srs.isDue('w:12')
     Srs.order(keys) -> keys مرتبة: المستحق أولا، والأضعف قبل
     Srs.dueKeys(keys)
     Srs.migrateWords(store.words)       // مرة وحدة
   -------------------------------------------------------------------------- */
(function () {
  'use strict';

  var KEY = 'deKarten.srs.v1';
  var MIN = 60 * 1000, DAY = 86400000;
  /* المسافة الأساسية بعد كل قوة: 10 دقايق، نهار، 3 أيام، 7 أيام، 14 يوم */
  var BASE = [0, 10 * MIN, DAY, 3 * DAY, 7 * DAY, 14 * DAY];
  var EASE_START = 2.3, EASE_MIN = 1.3, EASE_MAX = 2.8;
  var RELEARN_MS = 10 * MIN;   // الغلط: يرجع بعد 10 دقايق
  var MAX_STRENGTH = 5;

  var db = load();

  function blank() { return { v: 1, items: {}, migrated: false, exMigrated: false }; }

  function load() {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var p = JSON.parse(raw);
        if (p && typeof p === 'object' && p.items && typeof p.items === 'object') {
          p.v = 1;
          if (typeof p.migrated !== 'boolean') p.migrated = false;
          if (typeof p.exMigrated !== 'boolean') p.exMigrated = false;
          return p;
        }
      }
    } catch (e) { /* تخزين خايب: نبداو نقيين */ }
    return blank();
  }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) {}
  }

  function num(v, d) { return (typeof v === 'number' && isFinite(v)) ? v : d; }

  function item(key) {
    var it = db.items[key];
    if (!it || typeof it !== 'object') return null;
    return it;
  }

  function ensure(key) {
    var it = item(key);
    if (it) return it;
    it = { s: 0, e: EASE_START, d: 0, n: 0, r: 0, w: 0, t: 0 };
    db.items[key] = it;
    return it;
  }

  function intervalFor(strength, ease) {
    if (strength <= 0) return RELEARN_MS;
    var base = BASE[Math.min(strength, MAX_STRENGTH)];
    return Math.round(base * ease);
  }

  var api = {
    KEY: KEY,

    /** القوة الحالية 0..5 (0 = ما تعرفاتش / جديدة). */
    strength: function (key) {
      var it = item(key);
      return it ? Math.max(0, Math.min(MAX_STRENGTH, num(it.s, 0))) : 0;
    },

    /** عامل السهولة (1.3 .. 2.8): كيكبر مع الصحيح وكينقص مع الغلط. */
    ease: function (key) {
      var it = item(key);
      return it ? Math.max(EASE_MIN, Math.min(EASE_MAX, num(it.e, EASE_START))) : EASE_START;
    },

    /** تاريخ الاستحقاق (ms). 0 = مستحق دابا. */
    due: function (key) {
      var it = item(key);
      return it ? num(it.d, 0) : 0;
    },

    /** شحال باقي على المراجعة (ms، سالب = فات الوقت). */
    remaining: function (key, now) {
      return api.due(key) - (now || Date.now());
    },

    isDue: function (key, now) {
      var it = item(key);
      if (!it) return true;
      if (num(it.s, 0) <= 0) return true;
      return num(it.d, 0) <= (now || Date.now());
    },

    /** عدد المرات اللي تجاوب فيها (صحيح/غلط). */
    attempts: function (key) {
      var it = item(key);
      return it ? { total: num(it.n, 0), right: num(it.r, 0), wrong: num(it.w, 0) } : { total: 0, right: 0, wrong: 0 };
    },

    /** يسجّل جواب. correct=true كيقوّي ويكبّر المسافة، false كينقص ويقرّب الموعد. */
    record: function (key, correct, now) {
      if (!key) return null;
      var t = now || Date.now();
      var it = ensure(key);
      it.s = Math.max(0, Math.min(MAX_STRENGTH, num(it.s, 0)));
      it.e = Math.max(EASE_MIN, Math.min(EASE_MAX, num(it.e, EASE_START)));
      if (correct) {
        it.s = Math.min(MAX_STRENGTH, it.s + 1);
        it.e = Math.min(EASE_MAX, it.e + 0.12);
        it.d = t + intervalFor(it.s, it.e);
        it.r = num(it.r, 0) + 1;
      } else {
        it.s = Math.max(0, it.s - 2);
        it.e = Math.max(EASE_MIN, it.e - 0.35);
        it.d = t + RELEARN_MS;
        it.w = num(it.w, 0) + 1;
      }
      it.n = num(it.n, 0) + 1;
      it.t = t;
      save();
      return { strength: it.s, ease: it.e, due: it.d };
    },

    /** يرتّب المفاتيح: المستحق أولا (الأقدم استحقاقا)، وبعدها الأضعف. */
    order: function (keys, now) {
      var t = now || Date.now();
      return (keys || []).slice().sort(function (a, b) {
        var da = api.due(a), db_ = api.due(b);
        var ua = api.isDue(a, t) ? 0 : 1, ub = api.isDue(b, t) ? 0 : 1;
        if (ua !== ub) return ua - ub;
        if (ua === 0 && da !== db_) return da - db_;
        var sa = api.strength(a), sb = api.strength(b);
        if (sa !== sb) return sa - sb;
        if (da !== db_) return da - db_;
        return String(a) < String(b) ? -1 : 1;
      });
    },

    /** المفاتيح المستحقة فقط، مرتبة. */
    dueKeys: function (keys, now) {
      var t = now || Date.now();
      return api.order((keys || []).filter(function (k) { return api.isDue(k, t); }), t);
    },

    /** أقرب موعد استحقاق بين مجموعة مفاتيح (ms) أو null. */
    nextDue: function (keys) {
      var best = null;
      (keys || []).forEach(function (k) {
        var d = api.due(k);
        if (d > Date.now() && (best === null || d < best)) best = d;
      });
      return best;
    },

    /** إحصاءات للوحة التحكم: عدد العناصر لكل قوة. */
    stats: function (keys) {
      var out = { total: 0, due: 0, byStrength: [0, 0, 0, 0, 0, 0], learned: 0 };
      var now = Date.now();
      (keys || []).forEach(function (k) {
        out.total += 1;
        var s = api.strength(k);
        out.byStrength[s] += 1;
        if (s >= 3) out.learned += 1;
        if (api.isDue(k, now)) out.due += 1;
      });
      return out;
    },

    /** تحويل المعطيات القديمة (store.words: {l,d}) لعناصر المحرّك. مرة وحدة فقط. */
    migrateWords: function (words) {
      if (db.migrated) return 0;
      var n = 0;
      Object.keys(words || {}).forEach(function (id) {
        var v = words[id];
        if (!v || typeof v !== 'object') return;
        var key = 'w:' + id;
        if (item(key)) return;
        var l = Math.max(0, Math.min(MAX_STRENGTH, num(v.l, 0)));
        var d = num(v.d, 0);
        if (l === 0 && d === 0) return;
        db.items[key] = { s: l, e: EASE_START, d: d, n: 1, r: l > 0 ? 1 : 0, w: l > 0 ? 0 : 1, t: 0 };
        n += 1;
      });
      db.migrated = true;
      save();
      return n;
    },

    /** تحويل نتائج المواقف المسجلة (Scenarios.results) لعناصر المحرّك. مرة وحدة. */
    migrateExercises: function (results) {
      if (db.exMigrated) return 0;
      var n = 0;
      Object.keys(results || {}).forEach(function (packId) {
        var r = results[packId] || {};
        var answered = r.answered || {};
        Object.keys(answered).forEach(function (exId) {
          var key = 'ex:' + packId + ':' + exId;
          if (item(key)) return;
          var ok = answered[exId] ? 1 : 0;
          db.items[key] = {
            s: ok ? 2 : 0, e: EASE_START,
            d: ok ? Date.now() + DAY : Date.now(),
            n: 1, r: ok, w: ok ? 0 : 1, t: 0
          };
          n += 1;
        });
      });
      db.exMigrated = true;
      save();
      return n;
    },

    /** كل العناصر المخزّنة (للتصحيح والتشخيص). */
    dump: function () {
      var out = {};
      Object.keys(db.items).forEach(function (k) { out[k] = db.items[k]; });
      return out;
    },

    /** إعادة التخزين من الصفر (للاختبارات). */
    reset: function () {
      db = blank();
      save();
    }
  };

  window.Srs = api;
})();
