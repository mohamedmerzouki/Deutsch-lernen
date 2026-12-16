/* games.js — ألعاب تعلم الألمانية: لعبة الذاكرة + رتّب الحروف
   يعمل دون إنترنت، بدون مكتبات خارجية.
   يستعمل المتغيرات العامة من التطبيق: WORDS, shuffle, addXP, playWordAudio, esc, deFull */
(function () {
  'use strict';
/* أيقونات SVG صغيرة داخلية — الإيموجي يظهر كمربع فارغ على بعض الأجهزة */
var ICO = (function () { var m = { eyeoff: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.2A9.7 9.7 0 0 1 12 5c5 0 9 4.6 9 7 0 .9-.6 2-1.7 3.2"/><path d="M6.7 6.7C4.6 8.1 3 10.1 3 12c0 2.4 4 7 9 7 1.6 0 3-.4 4.3-1.2"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>', eye: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z"/><circle cx="12" cy="12" r="3"/></svg>', globe: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3z"/></svg>', check: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>', cross: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>' }; return function (n) { return m[n] || ''; }; })();
/* ltrNum — يحمي الأرقام والنسب داخل جملة عربية من قلب الاتجاه */
function ltrNum(s) { return '<span dir="ltr" style="display:inline-block;white-space:nowrap">' + s + '</span>'; }


  var STYLE_ID = 'games-style';
  var timerId = null;

  function injectStyle() {
    if (typeof document === 'undefined' || !document.getElementById) return;
    if (document.getElementById(STYLE_ID)) return;
    var s = document.createElement('style');
    s.id = STYLE_ID;
    s.textContent =
      '.gm-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:10px}' +
      '.gm-card{aspect-ratio:1/1;perspective:600px;cursor:pointer}' +
      '.gm-inner{position:relative;width:100%;height:100%;transition:transform .4s;transform-style:preserve-3d}' +
      '.gm-card.flipped .gm-inner{transform:rotateY(180deg)}' +
      '.gm-face{position:absolute;inset:0;backface-visibility:hidden;-webkit-backface-visibility:hidden;display:flex;align-items:center;justify-content:center;text-align:center;border-radius:12px;padding:6px;font-weight:800;font-size:15px;border:2px solid #0f2a4a;background:#0f2a4a;color:#fff}' +
      '.gm-face.back{transform:rotateY(180deg);background:#fffdf4;border-color:#d4a017;color:#0f2a4a}' +
      '.gm-card.matched{cursor:default}' +
      '.gm-card.matched .gm-face.back{background:#e3f2e9;border-color:#1e7d4f;color:#1e7d4f}' +
      '.gm-card .gm-face.back.ar{font-size:14px}' +
      '.gm-tiles{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0}' +
      '.gm-tile{min-width:44px;height:48px;padding:0 10px;border-radius:12px;border:2px solid #0f2a4a;background:#fff;color:#0f2a4a;font-size:20px;font-weight:800;cursor:pointer;font-family:inherit}' +
      '.gm-tile:disabled{opacity:.25;cursor:default}' +
      '.gm-slots{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:12px 0;min-height:52px}' +
      '.gm-slot{min-width:40px;height:48px;padding:0 8px;border-radius:12px;border:2px dashed #d4a017;background:#fffdf4;color:#0f2a4a;font-size:20px;font-weight:800;cursor:pointer;font-family:inherit}' +
      '.gm-slot.empty{color:#b9b2a0}' +
      '.gm-clue{font-size:22px;font-weight:800;color:#0f2a4a;text-align:center}' +
      '.gm-score{font-weight:800;color:#0f2a4a;text-align:center}' +
      '.gm-msg{text-align:center;font-weight:800;margin-top:10px;font-size:16px}' +
      '.gm-msg.ok{color:#1e7d4f}.gm-msg.bad{color:#c0392b}';
    if (document.head) document.head.appendChild(s);
  }

  function stopTimer() {
    if (timerId !== null) { clearInterval(timerId); timerId = null; }
  }

  function fmtTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  function pickWords(n, filterFn) {
    var pool = WORDS.filter(filterFn || function () { return true; });
    return shuffle(pool.slice()).slice(0, Math.min(n, pool.length));
  }

  /* ================= القائمة ================= */
  function renderMenu(container) {
    stopTimer();
    container.innerHTML =
      '<div class="panel"><h2>🎮 الألعاب</h2>' +
      '<p class="muted">العب وتعلّم — كل لعبة تمنحك نقاط XP.</p>' +
      '<button class="btn btn-gold" data-action="menu-memory"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5a3 3 0 0 0-5 2 3 3 0 0 0-2 4 3 3 0 0 0 1 5 3 3 0 0 0 6 1z"/><path d="M12 5a3 3 0 0 1 5 2 3 3 0 0 1 2 4 3 3 0 0 1-1 5 3 3 0 0 1-6 1z"/></svg> لعبة الذاكرة</button>' +
      '<p class="muted">طابِق الكلمة الألمانية مع معناها بالعربية. 8 أزواج — كل زوج صحيح = 5 نقاط XP.</p>' +
      '<button class="btn btn-navy" data-action="menu-unscramble"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9"/><path d="M4 12h6"/><path d="M4 17h3"/><path d="M16 6v12"/><path d="M13 15l3 3 3-3"/></svg> رتّب الحروف</button>' +
      '<p class="muted">رتّب حروف الكلمة الألمانية من المعنى بالعربية. 10 جولات — كل جواب صحيح = 10 نقاط XP.</p>' +
      '</div>';
  }

  /* ================= لعبة الذاكرة ================= */
  function renderMemory(container) {
    stopTimer();
    var words = pickWords(8);
    var cards = [];
    words.forEach(function (w) {
      cards.push({ key: w.id, lang: 'de', text: deFull(w) });
      cards.push({ key: w.id, lang: 'ar', text: w.ar });
    });
    cards = shuffle(cards);

    var state = { flipped: [], matched: 0, moves: 0, lock: false, seconds: 0, done: false };

    function cardHtml(c, i) {
      var cls = c.lang === 'ar' ? ' back ar' : ' back';
      return '<div class="gm-card" data-card="' + i + '" data-key="' + c.key + '">' +
        '<div class="gm-inner">' +
        '<div class="gm-face">؟</div>' +
        '<div class="gm-face' + cls + '"' + (c.lang === 'de' ? ' dir="ltr"' : '') + '>' + esc(c.text) + '</div>' +
        '</div></div>';
    }

    container.innerHTML =
      '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 5a3 3 0 0 0-5 2 3 3 0 0 0-2 4 3 3 0 0 0 1 5 3 3 0 0 0 6 1z"/><path d="M12 5a3 3 0 0 1 5 2 3 3 0 0 1 2 4 3 3 0 0 1-1 5 3 3 0 0 1-6 1z"/></svg> لعبة الذاكرة</h2>' +
      '<p class="gm-score"><span id="gmMoves">المحاولات: 0</span> &nbsp;•&nbsp; <span id="gmTime">الوقت: 0:00</span> &nbsp;•&nbsp; <span id="gmPairs">الأزواج: ' + ltrNum('0 / 8') + '</span></p>' +
      '<div class="gm-grid">' + cards.map(cardHtml).join('') + '</div>' +
      '<div class="gm-msg" id="gmMsg"></div>' +
      '<div class="btn-row" style="margin-top:10px">' +
      '<button class="btn btn-gold" data-action="memory-new"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.8-6.3"/><path d="M21 4v5h-5"/></svg> لعبة جديدة</button>' +
      '<button class="btn btn-outline" data-action="menu">🏠 القائمة</button>' +
      '</div></div>';

    timerId = setInterval(function () {
      if (state.done) return;
      state.seconds++;
      var t = container.querySelector('#gmTime');
      if (t) t.textContent = 'الوقت: ' + fmtTime(state.seconds);
    }, 1000);

    container.onclick = function (ev) {
      var t = ev.target || ev.srcElement;
      while (t && t !== container && !t.getAttribute) t = t.parentNode;
      if (!t || t === container) return;
      var action = t.getAttribute && t.getAttribute('data-action');
      if (action === 'memory-new') { renderMemory(container); return; }
      if (action === 'menu') { renderMenu(container); return; }
      var cardEl = t.closest ? t.closest('.gm-card') : null;
      if (!cardEl) return;
      if (state.lock || state.done) return;
      if (cardEl.classList.contains('flipped') || cardEl.classList.contains('matched')) return;

      cardEl.classList.add('flipped');
      state.flipped.push(cardEl);

      if (state.flipped.length === 2) {
        state.moves++;
        var mv = container.querySelector('#gmMoves');
        if (mv) mv.textContent = 'المحاولات: ' + state.moves;
        var a = state.flipped[0], b = state.flipped[1];
        if (a.getAttribute('data-key') === b.getAttribute('data-key')) {
          // زوج صحيح
          state.flipped = [];
          state.matched++;
          a.classList.add('matched');
          b.classList.add('matched');
          addXP(5);
          var pr = container.querySelector('#gmPairs');
          if (pr) pr.innerHTML = 'الأزواج: ' + ltrNum(state.matched + ' / 8');
          if (state.matched === 8) {
            state.done = true;
            stopTimer();
            var msg = container.querySelector('#gmMsg');
            if (msg) msg.innerHTML = '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 16.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg> برافو! أكملت اللعبة في ' + state.moves + ' محاولة و ' + fmtTime(state.seconds) + ' — كسبت 40 نقطة XP!';
          }
        } else {
          state.lock = true;
          var f1 = a, f2 = b;
          state.flipped = [];
          setTimeout(function () {
            f1.classList.remove('flipped');
            f2.classList.remove('flipped');
            state.lock = false;
          }, 900);
        }
      }
    };
  }

  /* ================= رتّب الحروف ================= */
  function scrambleLetters(word) {
    var letters = word.split('');
    var s;
    var tries = 0;
    do {
      s = shuffle(letters.slice()).join('');
      tries++;
    } while (s === word && tries < 20);
    return s;
  }

  function renderUnscramble(container) {
    stopTimer();
    var pool = WORDS.filter(function (w) {
      return /^[A-Za-zÄÖÜäöüß]+$/.test(w.de) && w.de.length >= 4 && w.de.length <= 10;
    });
    var words = shuffle(pool.slice()).slice(0, 10);
    if (words.length === 0) words = shuffle(WORDS.slice()).slice(0, 10);

    var state = { round: 0, score: 0, built: [], used: [], hintUsed: false, answered: false, cur: null, letters: '' };

    function loadRound() {
      var w = words[state.round];
      state.cur = w;
      state.built = [];
      state.used = [];
      state.hintUsed = false;
      state.answered = false;
      state.letters = scrambleLetters(w.de);
      renderRound();
    }

    function renderRound() {
      var w = state.cur;
      var tiles = state.letters.split('').map(function (ch, i) {
        return '<button class="gm-tile" dir="ltr" data-tile="' + i + '"' + (state.used[i] ? ' disabled' : '') + '>' + esc(ch) + '</button>';
      }).join('');
      var slots = '';
      for (var i = 0; i < w.de.length; i++) {
        var b = state.built[i];
        slots += b
          ? '<button class="gm-slot" dir="ltr" data-slot="' + i + '">' + esc(b.ch) + '</button>'
          : '<button class="gm-slot empty" data-slot="' + i + '">_</button>';
      }
      container.innerHTML =
        '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 7h9"/><path d="M4 12h6"/><path d="M4 17h3"/><path d="M16 6v12"/><path d="M13 15l3 3 3-3"/></svg> رتّب الحروف</h2>' +
        '<p class="gm-score">الجولة ' + (state.round + 1) + ' من ' + words.length + ' &nbsp;•&nbsp; النقاط: ' + state.score + '</p>' +
        '<p class="muted" style="text-align:center">رتّب الحروف لتكوين الكلمة الألمانية التي تعني:</p>' +
        '<p class="gm-clue">' + esc(w.ar) + '</p>' +
        '<div class="gm-slots" dir="ltr">' + slots + '</div>' +
        '<div class="gm-tiles">' + tiles + '</div>' +
        '<div class="gm-msg" id="gmMsg"></div>' +
        '<div id="gmSpeak"></div>' +
        '<div class="btn-row" style="margin-top:10px">' +
        '<button class="btn btn-green" data-action="check"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg> تحقق</button>' +
        '<button class="btn btn-outline" data-action="hint"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3z"/><path d="M9.5 19h5"/><path d="M10.5 21.5h3"/></svg> تلميح</button>' +
        '<button class="btn btn-outline" data-action="skip">⏭ تخطي</button>' +
        '</div>' +
        '<div id="gmNext"></div>' +
        '<button class="btn btn-outline" data-action="menu">🏠 القائمة</button>' +
        '</div>';
    }

    function builtWord() {
      return state.built.map(function (b) { return b ? b.ch : ''; }).join('');
    }

    function nextRound() {
      state.round++;
      if (state.round >= words.length) {
        stopTimer();
        container.innerHTML =
          '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 16.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg> انتهت اللعبة!</h2>' +
          '<p class="score-big">' + ltrNum(state.score + ' / ' + words.length) + '</p>' +
          '<p style="text-align:center">أجبت صحيحا على ' + state.score + ' من ' + words.length + ' كلمة — كسبت ' + (state.score * 10) + ' نقطة XP!</p>' +
          '<button class="btn btn-gold" data-action="unscramble-new"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 12a8.5 8.5 0 1 1-2.8-6.3"/><path d="M21 4v5h-5"/></svg> العب مرة أخرى</button>' +
          '<button class="btn btn-outline" data-action="menu">🏠 القائمة</button></div>';
      } else {
        loadRound();
      }
    }

    function showNextButton() {
      var n = container.querySelector('#gmNext');
      if (n) n.innerHTML = '<button class="btn btn-navy" data-action="next">التالي ⏭</button>';
    }

    loadRound();

    container.onclick = function (ev) {
      var t = ev.target || ev.srcElement;
      while (t && t !== container && !t.getAttribute) t = t.parentNode;
      if (!t || t === container) return;
      var action = t.getAttribute && t.getAttribute('data-action');
      if (action === 'menu') { renderMenu(container); return; }
      if (action === 'unscramble-new') { renderUnscramble(container); return; }
      if (action === 'next') { nextRound(); return; }
      if (action === 'speak') {
        var wid = t.getAttribute('data-id');
        if (wid !== null) playWordAudio(parseInt(wid, 10));
        return;
      }
      if (action === 'skip') { nextRound(); return; }
      if (action === 'hint') {
        if (state.answered || state.hintUsed) return;
        var w = state.cur;
        var first = w.de.charAt(0);
        // ضع الحرف الأول الصحيح في الخانة الأولى
        var idx = -1;
        for (var i = 0; i < state.letters.length; i++) {
          if (!state.used[i] && state.letters[i] === first) { idx = i; break; }
        }
        if (idx === -1) return;
        // إذا كانت الخانة الأولى مشغولة بحرف آخر، أرجعه أولا
        if (state.built[0]) state.used[state.built[0].tile] = false;
        state.built[0] = { ch: first, tile: idx };
        state.used[idx] = true;
        state.hintUsed = true;
        renderRound();
        return;
      }
      if (action === 'check') {
        if (state.answered) return;
        var built = builtWord();
        var w2 = state.cur;
        var msg = container.querySelector('#gmMsg');
        state.answered = true;
        if (built === w2.de) {
          state.score++;
          addXP(10);
          if (msg) { msg.className = 'gm-msg ok'; msg.innerHTML = ICO('check') + 'صحيح! برافو عليك — +10 نقاط XP'; }
          var sp = container.querySelector('#gmSpeak');
          if (sp) sp.innerHTML = '<p style="text-align:center"><span dir="ltr" style="font-weight:800;font-size:20px;color:#0f2a4a">' + esc(deFull(w2)) + '</span> — ' + esc(w2.ar) + ' <button class="btn btn-outline" style="display:inline-block;width:auto;padding:6px 14px;margin-top:4px" data-action="speak" data-id="' + w2.id + '">🔊 اسمعها</button></p>';
        } else {
          if (msg) { msg.className = 'gm-msg bad'; msg.innerHTML = '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg> خطأ — الكلمة الصحيحة هي: <span dir="ltr">' + esc(deFull(w2)) + '</span> (' + esc(w2.ar) + ')'; }
        }
        showNextButton();
        return;
      }
      var tileIdx = t.getAttribute && t.getAttribute('data-tile');
      if (tileIdx !== null && tileIdx !== undefined && !state.answered) {
        var ti = parseInt(tileIdx, 10);
        if (state.used[ti]) return;
        // ضع الحرف في أول خانة فارغة
        var slot = -1;
        for (var j = 0; j < state.cur.de.length; j++) {
          if (!state.built[j]) { slot = j; break; }
        }
        if (slot === -1) return;
        state.built[slot] = { ch: state.letters[ti], tile: ti };
        state.used[ti] = true;
        renderRound();
        return;
      }
      var slotIdx = t.getAttribute && t.getAttribute('data-slot');
      if (slotIdx !== null && slotIdx !== undefined && !state.answered) {
        var si = parseInt(slotIdx, 10);
        var b = state.built[si];
        if (!b) return;
        state.used[b.tile] = false;
        state.built[si] = undefined;
        renderRound();
        return;
      }
    };
  }

  /* ================= نقطة الدخول ================= */
  function render(container) {
    injectStyle();
    renderMenu(container);
    container.onclick = function (ev) {
      var t = ev.target || ev.srcElement;
      while (t && t !== container && !t.getAttribute) t = t.parentNode;
      if (!t || t === container) return;
      var action = t.getAttribute && t.getAttribute('data-action');
      if (action === 'menu-memory') renderMemory(container);
      else if (action === 'menu-unscramble') renderUnscramble(container);
    };
  }

  window.Games = { render: render };
})();
