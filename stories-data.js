'use strict';
/* أيقونات SVG صغيرة داخلية — الإيموجي يظهر كمربع فارغ على بعض الأجهزة */
var ICO = (function () { var m = { eyeoff: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18"/><path d="M10.6 5.2A9.7 9.7 0 0 1 12 5c5 0 9 4.6 9 7 0 .9-.6 2-1.7 3.2"/><path d="M6.7 6.7C4.6 8.1 3 10.1 3 12c0 2.4 4 7 9 7 1.6 0 3-.4 4.3-1.2"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>', eye: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7z"/><circle cx="12" cy="12" r="3"/></svg>', globe: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3z"/></svg>', check: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg>', cross: '<svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg>' }; return function (n) { return m[n] || ''; }; })();
/* ltrNum — يحمي الأرقام والنسب داخل جملة عربية من قلب الاتجاه */
function ltrNum(s) { return '<span dir="ltr" style="display:inline-block;white-space:nowrap">' + s + '</span>'; }

/* قصص قصيرة للاستماع والقراءة — Feature 5
   الصوت في stories-audio.js (window.STORY_AUDIO). إن لم يوجد الصوت،
   نستعمل speechSynthesis كبديل. */

window.STORIES = [
  {
    id: 'story1',
    title: 'Ein Tag in Tanger',
    titleAr: 'يوم في طنجة',
    level: 'A1',
    sentences: [
      'Mohamed wohnt in Tanger.',
      'Jeden Morgen steht er um sieben Uhr auf.',
      'Er trinkt einen Tee und isst Brot mit Käse.',
      'Danach lernt er Deutsch.',
      'Am Nachmittag geht er in ein Café und trinkt einen Kaffee.',
      'Abends lernt er neue Wörter und geht um zehn Uhr ins Bett.',
      'Er möchte in Deutschland eine Ausbildung machen.'
    ],
    textAr: 'محمد يسكن في طنجة. كل صباح يستيقظ في السابعة. يشرب الشاي ويأكل الخبز مع الجبن. بعد ذلك يتعلم الألمانية. في العصر يذهب إلى مقهى ويشرب قهوة. في المساء يتعلم كلمات جديدة ويذهب إلى السرير في العاشرة. يريد أن يعمل تكويناً مهنياً في ألمانيا.',
    questions: [
      {
        q: 'Wo wohnt Mohamed?',
        qAr: 'أين يسكن محمد؟',
        opts: ['In Tanger', 'In Berlin', 'In Paris'],
        answer: 0
      },
      {
        q: 'Um wie viel Uhr steht Mohamed auf?',
        qAr: 'في أي ساعة يستيقظ محمد؟',
        opts: ['Um acht Uhr', 'Um sieben Uhr', 'Um zehn Uhr'],
        answer: 1
      },
      {
        q: 'Was trinkt Mohamed am Morgen?',
        qAr: 'ماذا يشرب محمد في الصباح؟',
        opts: ['Kaffee', 'Wasser', 'Tee'],
        answer: 2
      }
    ]
  },
  {
    id: 'story2',
    title: 'Die Wohnungssuche',
    titleAr: 'البحث عن شقة',
    level: 'A2',
    sentences: [
      'Anna wohnt in Hamburg und sucht eine neue Wohnung.',
      'Die alte Wohnung ist zu klein und zu teuer.',
      'Sie liest jeden Tag Anzeigen im Internet.',
      'Am Montag findet sie eine schöne Wohnung in der Stadtmitte.',
      'Die Wohnung hat zwei Zimmer, eine Küche und ein Bad.',
      'Die Miete ist 600 Euro im Monat.',
      'Anna ruft den Vermieter an und macht einen Termin.',
      'Am Dienstag besichtigt sie die Wohnung.',
      'Die Wohnung gefällt ihr sehr gut und sie unterschreibt den Vertrag.'
    ],
    textAr: 'آنا تسكن في هامبورغ وتبحث عن شقة جديدة. الشقة القديمة صغيرة جداً وغالية جداً. تقرأ كل يوم إعلانات في الإنترنت. يوم الاثنين تجد شقة جميلة في وسط المدينة. الشقة فيها غرفتان ومطبخ وحمام. الإيجار 600 يورو في الشهر. تتصل آنا بصاحب الشقة وتحدد موعداً. يوم الثلاثاء تزور الشقة. الشقة تعجبها كثيراً وتوقع العقد.',
    questions: [
      {
        q: 'Warum sucht Anna eine neue Wohnung?',
        qAr: 'لماذا تبحث آنا عن شقة جديدة؟',
        opts: ['Die alte Wohnung ist zu klein und zu teuer', 'Sie möchte in Tanger wohnen', 'Sie hat keine Arbeit'],
        answer: 0
      },
      {
        q: 'Wie viele Zimmer hat die neue Wohnung?',
        qAr: 'كم غرفة في الشقة الجديدة؟',
        opts: ['Ein Zimmer', 'Zwei Zimmer', 'Drei Zimmer'],
        answer: 1
      },
      {
        q: 'Was macht Anna am Dienstag?',
        qAr: 'ماذا تفعل آنا يوم الثلاثاء؟',
        opts: ['Sie unterschreibt den Vertrag', 'Sie besichtigt die Wohnung', 'Sie ruft den Vermieter an'],
        answer: 1
      }
    ]
  },
  {
    id: 'story3',
    title: 'Im Supermarkt',
    titleAr: 'في السوق الممتاز',
    level: 'A2',
    sentences: [
      'Heute geht Mohamed in den Supermarkt.',
      'Er braucht Brot, Milch, Käse und Obst.',
      'Im Supermarkt ist es sehr voll, weil heute Samstag ist.',
      'Er nimmt einen Einkaufswagen und sucht die Milch.',
      'Die Milch kostet zwei Euro, das Brot kostet einen Euro.',
      'Er kauft auch einen Kaffee für seine Freundin.',
      'An der Kasse steht eine lange Schlange.',
      'Mohamed bezahlt mit seiner Karte.',
      'Die Verkäuferin sagt: „Einen schönen Tag noch!"',
      'Mohamed geht nach Hause und kocht ein leckeres Abendessen.'
    ],
    textAr: 'اليوم يذهب محمد إلى السوق الممتاز. يحتاج الخبز والحليب والجبن والفاكهة. السوق مزدحم جداً لأن اليوم سبت. يأخذ عربة تسوق ويبحث عن الحليب. الحليب ثمنه يوروان، والخبز ثمنه يورو واحد. يشتري أيضاً قهوة لصديقته. عند الصندوق يوجد طابور طويل. يدفع محمد ببطاقته. تقول البائعة: «يوماً سعيداً!». يعود محمد إلى البيت ويطبخ عشاءً لذيذاً.',
    questions: [
      {
        q: 'Was braucht Mohamed im Supermarkt?',
        qAr: 'ماذا يحتاج محمد في السوق؟',
        opts: ['Brot, Milch, Käse und Obst', 'Fleisch, Fisch und Reis', 'Schuhe und eine Jacke'],
        answer: 0
      },
      {
        q: 'Wie bezahlt Mohamed?',
        qAr: 'كيف يدفع محمد؟',
        opts: ['Mit seiner Karte', 'Mit Bargeld', 'Mit seinem Handy'],
        answer: 0
      },
      {
        q: 'Warum ist der Supermarkt sehr voll?',
        qAr: 'لماذا السوق مزدحم جداً؟',
        opts: ['Weil heute Samstag ist', 'Weil alles billig ist', 'Weil es regnet'],
        answer: 0
      }
    ]
  },
  {
    id: 'story4',
    title: 'Der erste Tag in der Ausbildung',
    titleAr: 'أول يوم في التكوين',
    level: 'B1',
    sentences: [
      'Heute beginnt für Mohamed die Ausbildung in der Systemgastronomie.',
      'Er ist nervös, aber er freut sich sehr.',
      'Um acht Uhr kommt er pünktlich in den Betrieb.',
      'Seine Ausbilderin, Frau Schmidt, begrüßt ihn freundlich.',
      'Sie zeigt ihm die Küche, das Lager und die Speisekarte.',
      'Mohamed lernt die Kollegen kennen und hilft ihnen bei der Arbeit.',
      'In der Mittagspause essen alle zusammen und sprechen über die Ausbildung.',
      'Am Nachmittag lernt Mohamed, wie man eine Bestellung richtig aufnimmt.',
      'Nach der Arbeit schreibt er die neuen Wörter in sein Heft.',
      'Abends ruft er seine Familie an und sagt: „Der erste Tag war super!"'
    ],
    textAr: 'اليوم يبدأ تكوين محمد المهني في مجال المطاعم. هو متوتر قليلاً لكنه سعيد جداً. في الثامنة يصل إلى الشركة في الوقت. مكونته، السيدة شميت، ترحب به بلطف. تُريه المطبخ والمخزن وقائمة الطعام. يتعرف محمد على الزملاء ويساعدهم في العمل. في استراحة الغداء يأكل الجميع معاً ويتحدثون عن التكوين. في العصر يتعلم محمد كيف يسجل طلباً بشكل صحيح. بعد العمل يكتب الكلمات الجديدة في دفتره. في المساء يتصل بعائلته ويقول: «اليوم الأول كان رائعاً!»',
    questions: [
      {
        q: 'Wo beginnt Mohamed seine Ausbildung?',
        qAr: 'أين يبدأ محمد تكوينه؟',
        opts: ['In der Systemgastronomie', 'In einem Krankenhaus', 'In einer Schule'],
        answer: 0
      },
      {
        q: 'Wer begrüßt Mohamed am ersten Tag?',
        qAr: 'من يرحب بمحمد في اليوم الأول؟',
        opts: ['Sein Kollege', 'Seine Ausbilderin Frau Schmidt', 'Der Chef'],
        answer: 1
      },
      {
        q: 'Was macht Mohamed nach der Arbeit?',
        qAr: 'ماذا يفعل محمد بعد العمل؟',
        opts: ['Er fährt sofort nach Hause', 'Er geht einkaufen', 'Er schreibt die neuen Wörter in sein Heft'],
        answer: 2
      }
    ]
  }
];

/* ================= تشغيل صوت القصة ================= */
var storyAudioCache = {};   // storyId -> blob: object URL
var currentStoryAudio = null;

function stopStoryAudio() {
  try {
    if (currentStoryAudio) { currentStoryAudio.pause(); currentStoryAudio = null; }
    if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel();
  } catch (e) {}
}

function speakStory(story) {
  try {
    if (!('speechSynthesis' in window)) return false;
    window.speechSynthesis.cancel();
    var u = new SpeechSynthesisUtterance(story.sentences.join(' '));
    u.lang = 'de-DE';
    u.rate = 0.85;
    window.speechSynthesis.speak(u);
    return true;
  } catch (e) { return false; }
}

window.playStoryAudio = function (storyId) {
  try {
    stopStoryAudio();
    var story = null;
    for (var i = 0; i < window.STORIES.length; i++) {
      if (window.STORIES[i].id === storyId) { story = window.STORIES[i]; break; }
    }
    if (!story) return;
    var b64 = window.STORY_AUDIO && window.STORY_AUDIO[storyId];
    if (b64 && typeof atob !== 'undefined' && typeof Blob !== 'undefined' && window.URL && window.URL.createObjectURL) {
      var url = storyAudioCache[storyId];
      if (!url) {
        var bin = atob(b64);
        var bytes = new Uint8Array(bin.length);
        for (var j = 0; j < bin.length; j++) bytes[j] = bin.charCodeAt(j);
        url = window.URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' }));
        storyAudioCache[storyId] = url;
      }
      var audio = new Audio(url);
      currentStoryAudio = audio;
      var p = audio.play();
      if (p && p.catch) p.catch(function () { speakStory(story); });
      return;
    }
    speakStory(story);
  } catch (e) {
    try { speakStory(null); } catch (e2) {}
  }
};

/* ================= عرض القصص ================= */
window.Stories = {
  render: function (containerEl) {
    if (!containerEl) return;
    var LEVEL_COLOR = { A1: '#1e7d4f', A2: '#0f2a4a', B1: '#d4a017' };
    var LEVEL_BG = { A1: '#e3f2e9', A2: '#e8eef5', B1: '#fff8e1' };

    function levelBadge(level) {
      return '<span style="display:inline-block;background:' + LEVEL_BG[level] +
        ';color:' + LEVEL_COLOR[level] + ';font-size:12px;font-weight:800;' +
        'padding:3px 10px;border-radius:99px;border:2px solid ' + LEVEL_COLOR[level] + '">' +
        esc(level) + '</span>';
    }

    function showList() {
      stopStoryAudio();
      var html = '<div class="panel"><h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg> قصص قصيرة</h2>' +
        '<p class="muted">استمع للقصة بالألمانية، اقرأها، وبعدها أجب على الأسئلة. كل جواب صحيح = 10 نقاط XP.</p></div>';
      window.STORIES.forEach(function (s) {
        html += '<div class="panel">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
          '<h3 style="margin:0">' + esc(s.titleAr) + '</h3>' + levelBadge(s.level) + '</div>' +
          '<p dir="ltr" style="margin:6px 0 0;font-weight:700;color:#0f2a4a;text-align:left">' + esc(s.title) + '</p>' +
          '<p class="muted" style="margin:4px 0 0">' + s.sentences.length + ' جمل • 3 أسئلة</p>' +
          '<button class="btn btn-gold" data-open-story="' + esc(s.id) + '"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg> استمع واقرأ</button>' +
          '</div>';
      });
      containerEl.innerHTML = html;
      var btns = containerEl.querySelectorAll('[data-open-story]');
      for (var i = 0; i < btns.length; i++) {
        btns[i].addEventListener('click', function () { showStory(this.getAttribute('data-open-story')); });
      }
    }

    function showStory(storyId) {
      stopStoryAudio();
      var story = null;
      for (var i = 0; i < window.STORIES.length; i++) {
        if (window.STORIES[i].id === storyId) { story = window.STORIES[i]; break; }
      }
      if (!story) { showList(); return; }
      var qi = 0;          // رقم السؤال الحالي
      var score = 0;
      var answered = false;

      function renderStory() {
        var html = '<button class="btn btn-outline" id="storiesBack">⬅ رجوع للقصص</button>' +
          '<div class="panel" style="margin-top:12px">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px">' +
          '<h2 style="margin:0">' + esc(story.titleAr) + '</h2>' + levelBadge(story.level) + '</div>' +
          '<p dir="ltr" style="margin:6px 0 0;font-weight:700;color:#0f2a4a;text-align:left">' + esc(story.title) + '</p>' +
          '<button class="btn btn-gold" id="storiesListen">🔊 استمع للقصة</button>' +
          '<div dir="ltr" style="text-align:left;background:#f4f1e8;border-radius:12px;padding:12px 14px;margin-top:12px;font-size:17px;line-height:1.9;color:#1c2733">' +
          story.sentences.map(function (s) { return esc(s); }).join('<br>') +
          '</div>' +
          '<button class="btn btn-outline" id="storiesToggleTr"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3c2.5 2.5 3.8 5.6 3.8 9s-1.3 6.5-3.8 9c-2.5-2.5-3.8-5.6-3.8-9S9.5 5.5 12 3z"/></svg> أظهر الترجمة</button>' +
          '<div id="storiesTr" style="display:none;background:#fffdf4;border:1px dashed #d4a017;border-radius:12px;padding:12px 14px;margin-top:8px;font-size:16px">' + esc(story.textAr) + '</div>' +
          '</div>' +
          '<div id="storiesQuiz"></div>';
        containerEl.innerHTML = html;
        el('storiesBack').addEventListener('click', showList);
        el('storiesListen').addEventListener('click', function () { window.playStoryAudio(story.id); });
        el('storiesToggleTr').addEventListener('click', function () {
          var t = el('storiesTr');
          var show = t.style.display === 'none';
          t.style.display = show ? '' : 'none';
          this.innerHTML = show ? ICO('globe') + 'أخفِ الترجمة' : ICO('globe') + 'أظهر الترجمة';
        });
        renderQuestion();
      }

      function renderQuestion() {
        var box = el('storiesQuiz');
        if (!box) return;
        if (qi >= story.questions.length) {
          box.innerHTML = '<div class="panel" style="text-align:center">' +
            '<h2><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z"/><path d="M18.5 16.5l.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z"/></svg> خلصت القصة!</h2>' +
            '<div class="score-big">' + ltrNum(score + ' / ' + story.questions.length) + '</div>' +
            '<p class="muted">أجوبة صحيحة — أحسنت! </p>' +
            '<button class="btn btn-gold" id="storiesAgain"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 2l4 4-4 4"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/></svg> اقرأ القصة مرة أخرى</button>' +
            '<button class="btn btn-outline" id="storiesBack2">⬅ رجوع للقصص</button>' +
            '</div>';
          el('storiesAgain').addEventListener('click', function () { qi = 0; score = 0; renderStory(); });
          el('storiesBack2').addEventListener('click', showList);
          return;
        }
        var q = story.questions[qi];
        answered = false;
        var html = '<div class="panel">' +
          '<h3>❓ السؤال ' + (qi + 1) + ' من ' + story.questions.length + '</h3>' +
          '<p dir="ltr" style="text-align:left;font-size:18px;font-weight:800;color:#0f2a4a;margin:6px 0">' + esc(q.q) + '</p>' +
          '<p class="muted" style="margin:0 0 6px">' + esc(q.qAr) + '</p>' +
          '<div id="storiesOpts">' +
          q.opts.map(function (o, idx) {
            return '<button class="opt" dir="ltr" style="text-align:left" data-idx="' + idx + '">' + esc(o) + '</button>';
          }).join('') +
          '</div>' +
          '<div id="storiesFb" style="margin-top:10px;font-weight:800"></div>' +
          '<button class="btn btn-navy" id="storiesNext" style="display:none">السؤال التالي ⬅</button>' +
          '</div>';
        box.innerHTML = html;
        var opts = box.querySelectorAll('#storiesOpts .opt');
        for (var i = 0; i < opts.length; i++) {
          opts[i].addEventListener('click', function () {
            if (answered) return;
            answered = true;
            var chosen = parseInt(this.getAttribute('data-idx'), 10);
            var fb = el('storiesFb');
            for (var k = 0; k < opts.length; k++) {
              opts[k].disabled = true;
              if (k === q.answer) opts[k].classList.add('correct');
            }
            if (chosen === q.answer) {
              this.classList.add('correct');
              score++;
              try { if (typeof addXP === 'function') addXP(10); } catch (e) {}
              fb.innerHTML = '<span style="color:#1e7d4f"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6L9 17l-5-5"/></svg> صحيح! +10 XP</span>';
            } else {
              this.classList.add('wrong');
              fb.innerHTML = '<span style="color:#c0392b"><svg class="ico" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 6L6 18"/><path d="M6 6l12 12"/></svg> خطأ — الجواب الصحيح هو: <span dir="ltr" style="display:inline-block">' + esc(q.opts[q.answer]) + '</span></span>';
            }
            var next = el('storiesNext');
            next.textContent = (qi + 1 >= story.questions.length) ? 'شوف النتيجة' : 'السؤال التالي ⬅';
            next.style.display = '';
            next.addEventListener('click', function () { qi++; renderQuestion(); });
          });
        }
      }

      renderStory();
    }

    showList();
  }
};
