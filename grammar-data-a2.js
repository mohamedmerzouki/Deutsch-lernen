'use strict';
/* قواعد اللغة الألمانية — مستوى A2
   12 موضوعاً: شرح بالعربية + أمثلة + اختبار قصير لكل موضوع.
   كل المحتوى أصلي من تأليف فريق المدونة، وفق المنهج القياسي لمستوى A2. */

window.GRAMMAR_A2 = [
  {
    id: 'a2-perfekt',
    level: 'A2',
    titleAr: 'زمن الماضي Perfekt',
    titleDe: 'Perfekt',
    summaryAr: 'الزمن الماضي الأكثر استعمالاً في الكلام اليومي: haben أو sein + التصريف الثالث للفعل (Partizip II).',
    explanation: [
      'يتكوّن زمن Perfekt من فعل مساعد في الحاضر (haben أو sein) + التصريف الثالث للفعل (Partizip II) في آخر الجملة. مثال: Ich habe gelernt. / Ich bin gegangen.',
      'نستعمل sein مع أفعال الحركة من مكان إلى آخر (gehen، kommen، fahren، fliegen) ومع أفعال تغيّر الحالة (aufstehen، einschlafen، werden)، ومع الفعل sein نفسه. ومع باقي الأفعال نستعمل haben.',
      'التصريف الثالث (Partizip II): الأفعال النظامية تأخذ ge- في البداية و -t في النهاية (machen ← gemacht، lernen ← gelernt). الأفعال غير النظامية تأخذ غالباً -en مع تغيير في الجذر (sprechen ← gesprochen، trinken ← getrunken، sehen ← gesehen). الأفعال التي تبدأ ببادئة لا تنفصل مثل be- و ver- و er- لا تأخذ ge- (besuchen ← besucht، verstehen ← verstanden)، وكذلك الأفعال المنتهية بـ -ieren (studieren ← studiert).'
    ],
    table: {
      headers: ['الفعل المساعد', 'متى نستعمله', 'مثال'],
      rows: [
        ['haben', 'مع معظم الأفعال', 'Ich habe Deutsch gelernt.'],
        ['sein', 'أفعال الحركة وتغيّر الحالة', 'Ich bin nach Berlin gefahren.'],
        ['sein', 'الفعل sein نفسه', 'Ich bin gestern zu Hause gewesen.']
      ]
    },
    examples: [
      { de: 'Ich habe Deutsch gelernt.', ar: 'لقد تعلّمتُ الألمانية.' },
      { de: 'Wir sind nach Berlin gefahren.', ar: 'سافرنا إلى برلين.' },
      { de: 'Er hat ein interessantes Buch gelesen.', ar: 'قرأ كتاباً مثيراً للاهتمام.' },
      { de: 'Sie ist gestern früh aufgestanden.', ar: 'استيقظت مبكراً أمس.' },
      { de: 'Hast du schon gegessen?', ar: 'هل أكلتَ بالفعل؟' }
    ],
    tips: [
      'في الكلام اليومي نستعمل Perfekt تقريباً دائماً للحديث عن الماضي، أما Präteritum فيُستعمل أكثر في الكتابة والقصص.',
      'تذكّر: الفعل المساعد يأتي في المرتبة الثانية، والتصريف الثالث يأتي في آخر الجملة.'
    ],
    quiz: [
      { q: 'أكمل الجملة: Ich ___ gestern einen Film gesehen.', opts: ['habe', 'bin', 'hat'], answer: 0, explainAr: 'الفعل sehen ليس فعل حركة ولا تغيّر حالة، لذلك نستعمل haben.' },
      { q: 'أكمل الجملة: Wir ___ nach Hamburg gefahren.', opts: ['haben', 'sind', 'sein'], answer: 1, explainAr: 'الفعل fahren فعل حركة من مكان إلى آخر، لذلك نستعمل sein.' },
      { q: 'ما هو Partizip II للفعل sprechen؟', opts: ['gesprecht', 'gesprochen', 'gespricht'], answer: 1, explainAr: 'sprechen فعل غير نظامي: sprechen – sprach – gesprochen.' },
      { q: 'أي جملة صحيحة في Perfekt؟', opts: ['Ich bin ein Buch gelesen.', 'Ich habe nach Berlin gefahren.', 'Ich habe gestern lange geschlafen.'], answer: 2, explainAr: 'schlafen ليس فعل حركة، لذلك نستعمل haben، والتصريف الثالث هو geschlafen.' }
    ]
  },
  {
    id: 'a2-praeteritum-sein-haben-modal',
    level: 'A2',
    titleAr: 'Präteritum لـ sein و haben والأفعال الشرطية',
    titleDe: 'Präteritum: sein, haben und Modalverben',
    summaryAr: 'في الماضي البسيط (Präteritum) نستعمل war و hatte والأفعال الشرطية مثل konnte و musste بكثرة في الكلام اليومي.',
    explanation: [
      'بخلاف باقي الأفعال التي نستعمل معها Perfekt في الكلام، فإن sein و haben والأفعال الشرطية (Modalverben) تُستعمل في Präteritum حتى في الكلام اليومي. فنقول war بدلاً من bin gewesen، و hatte بدلاً من habe gehabt.',
      'تصريف sein في Präteritum: ich war، du warst، er war، wir waren، ihr wart، sie waren. وتصريف haben: ich hatte، du hattest، er hatte، wir hatten، ihr hattet، sie hatten.',
      'الأفعال الشرطية في Präteritum تفقد الـ Umlaut (النقطتان فوق الحرف) وتأخذ النهايات نفسها: können ← konnte، müssen ← musste، dürfen ← durfte، sollen ← sollte، wollen ← wollte، mögen ← mochte.'
    ],
    table: {
      headers: ['الفعل', 'ich (Präteritum)', 'du (Präteritum)'],
      rows: [
        ['sein', 'war', 'warst'],
        ['haben', 'hatte', 'hattest'],
        ['können', 'konnte', 'konntest'],
        ['müssen', 'musste', 'musstest'],
        ['dürfen', 'durfte', 'durftest'],
        ['sollen', 'sollte', 'solltest'],
        ['wollen', 'wollte', 'wolltest'],
        ['mögen', 'mochte', 'mochtest']
      ]
    },
    examples: [
      { de: 'Ich war gestern krank.', ar: 'كنتُ مريضاً أمس.' },
      { de: 'Wir hatten keine Zeit.', ar: 'لم يكن لدينا وقت.' },
      { de: 'Er konnte nicht kommen.', ar: 'لم يستطع أن يأتي.' },
      { de: 'Sie musste lange arbeiten.', ar: 'اضطرت أن تعمل طويلاً.' },
      { de: 'Ich wollte dich anrufen.', ar: 'أردتُ أن أتصل بك.' }
    ],
    tips: [
      'احفظ war و hatte جيداً: هما أكثر كلمتين تستعملهما للحديث عن الماضي.',
      'في Präteritum للأفعال الشرطية يختفي الـ Umlaut: können تصبح konnte، و müssen تصبح musste.'
    ],
    quiz: [
      { q: 'ما هو Präteritum للفعل sein مع ich؟', opts: ['war', 'gewesen', 'ist'], answer: 0, explainAr: 'تصريف sein في Präteritum مع ich هو war.' },
      { q: 'أكمل الجملة: Du ___ gestern zu Hause?', opts: ['warst', 'wärst', 'bist'], answer: 0, explainAr: 'Präteritum من sein مع du هو warst.' },
      { q: 'أكمل الجملة: Er ___ nicht schwimmen, weil das Wasser kalt war.', opts: ['kann', 'konnte', 'könnte'], answer: 1, explainAr: 'الجملة في الماضي، و Präteritum من können هو konnte.' },
      { q: 'أكمل الجملة: Wir ___ den Bus nehmen, weil unser Auto kaputt war.', opts: ['müssen', 'mussten', 'musst'], answer: 1, explainAr: 'Präteritum من müssen مع wir هو mussten.' }
    ]
  },
  {
    id: 'a2-dativ',
    level: 'A2',
    titleAr: 'حالة Dativ وحروف الجر مع Dativ',
    titleDe: 'Dativ und Präpositionen mit Dativ',
    summaryAr: 'حالة Dativ (المجرور/المنصوب غير المباشر) تغيّر أدوات التعريف، وتأتي بعد حروف جر ثابتة مثل mit و nach و bei و von و zu و aus و seit.',
    explanation: [
      'حالة Dativ هي الحالة الثالثة في الألمانية، وتُستعمل للمفعول غير المباشر (الشخص الذي نعطيه أو نتحدث إليه أو نذهب معه) وبعد حروف جر معيّنة. تتغير أدوات التعريف في Dativ: der تصبح dem، و die تصبح der، و das تصبح dem، و die في الجمع تصبح den مع إضافة -n لنهاية الاسم إن أمكن.',
      'حروف الجر التي تأخذ Dativ دائماً هي: mit (مع)، nach (إلى/بعد)، bei (عند)، von (من/لدى)، zu (إلى)، aus (من/مصنوع من)، seit (منذ)، gegenüber (مقابل). احفظها معاً: mit, nach, bei, von, zu, aus, seit.',
      'وكذلك الأفعال التي تأخذ مفعولاً في Dativ مثل helfen (يساعد)، danken (يشكر)، gefallen (يعجب)، gehören (يملك/يخصّ)، gratulieren (يهنئ): Ich helfe dem Mann. / Das Buch gefällt mir.'
    ],
    table: {
      headers: ['الحالة', 'der (مذكّر)', 'die (مؤنّث)', 'das (محايد)', 'die (جمع)'],
      rows: [
        ['Nominativ', 'der Mann', 'die Frau', 'das Kind', 'die Kinder'],
        ['Dativ', 'dem Mann', 'der Frau', 'dem Kind', 'den Kindern']
      ]
    },
    examples: [
      { de: 'Ich fahre mit dem Bus zur Arbeit.', ar: 'أذهب إلى العمل بالحافلة.' },
      { de: 'Das Geschenk ist von meiner Mutter.', ar: 'الهدية من أمي.' },
      { de: 'Ich wohne bei meinem Bruder.', ar: 'أسكن عند أخي.' },
      { de: 'Nach dem Essen gehe ich spazieren.', ar: 'بعد الأكل أذهب في نزهة.' },
      { de: 'Seit einem Jahr lerne ich Deutsch.', ar: 'أتعلّم الألمانية منذ سنة.' }
    ],
    tips: [
      'علامة Dativ في الجمع سهلة: den + اسم ينتهي بـ -n (den Kindern، den Freunden).',
      'انتبه للفرق بين von (من شخص أو مكان: von meiner Mutter) و aus (من داخل مكان أو مصنوع من مادة: aus Marokko، aus Holz).'
    ],
    quiz: [
      { q: 'أكمل الجملة: Ich komme mit ___ Freund.', opts: ['mein', 'meinem', 'meinen'], answer: 1, explainAr: 'حرف الجر mit يأخذ Dativ، و mein في Dativ للمذكر تصبح meinem.' },
      { q: 'أكمل الجملة: Das Buch ist von ___ Lehrer.', opts: ['der', 'den', 'dem'], answer: 2, explainAr: 'von يأخذ Dativ، و der في Dativ تصبح dem.' },
      { q: 'أي حرف جر يأخذ Dativ دائماً؟', opts: ['für', 'mit', 'durch'], answer: 1, explainAr: 'mit من حروف الجر الثابتة مع Dativ، أما für و durch فيأخذان Akkusativ.' },
      { q: 'أكمل الجملة: Ich wohne bei ___ Eltern.', opts: ['meine', 'meinen', 'meinem'], answer: 1, explainAr: 'bei يأخذ Dativ، و meine في Dativ للجمع تصبح meinen.' }
    ]
  },
  {
    id: 'a2-wechselpraepositionen',
    level: 'A2',
    titleAr: 'حروف الجر ذات الحالتين (Wechselpräpositionen)',
    titleDe: 'Wechselpräpositionen',
    summaryAr: 'حروف مثل in و auf و unter تأخذ Akkusativ عند السؤال wohin (إلى أين؟) و Dativ عند السؤال wo (أين؟).',
    explanation: [
      'هناك تسعة حروف جر تسمى Wechselpräpositionen لأنها تتبدّل بين حالتين: in (في/إلى)، an (على/عند)، auf (على)، unter (تحت)، über (فوق)، vor (أمام)، hinter (خلف)، neben (بجانب)، zwischen (بين).',
      'القاعدة بسيطة: إذا سألت wohin؟ (إلى أين؟ أي حركة نحو مكان) نستعمل Akkusativ. وإذا سألت wo؟ (أين؟ أي البقاء في مكان) نستعمل Dativ. قارن: Ich lege das Buch auf den Tisch. (أضع الكتاب على الطاولة — حركة) / Das Buch liegt auf dem Tisch. (الكتاب موجود على الطاولة — ثبات).',
      'انتبه للاختصارات الشائعة: in + dem = im، in + das = ins، an + dem = am، an + das = ans، auf + das = aufs، zu + dem = zum، zu + der = zur، von + dem = vom، bei + dem = beim.'
    ],
    table: {
      headers: ['السؤال', 'الحالة', 'مثال'],
      rows: [
        ['wohin? (إلى أين؟)', 'Akkusativ', 'Ich gehe in die Schule.'],
        ['wo? (أين؟)', 'Dativ', 'Ich bin in der Schule.'],
        ['wohin? (إلى أين؟)', 'Akkusativ', 'Er stellt die Tasche unter den Tisch.'],
        ['wo? (أين؟)', 'Dativ', 'Die Tasche steht unter dem Tisch.']
      ]
    },
    examples: [
      { de: 'Ich lege das Buch auf den Tisch.', ar: 'أضع الكتاب على الطاولة.' },
      { de: 'Das Buch liegt auf dem Tisch.', ar: 'الكتاب موجود على الطاولة.' },
      { de: 'Wir gehen in die Schule.', ar: 'نذهب إلى المدرسة.' },
      { de: 'Wir sind in der Schule.', ar: 'نحن في المدرسة.' },
      { de: 'Ich hänge das Bild an die Wand.', ar: 'أعلّق الصورة على الحائط.' }
    ],
    tips: [
      'اسأل نفسك دائماً: هل هناك حركة نحو المكان (wohin) أم بقاء فيه (wo)؟ الجواب يحدّد الحالة.',
      'أفعال الوضع مثل liegen و stehen و sitzen و hängen تأتي غالباً مع wo أي مع Dativ.'
    ],
    quiz: [
      { q: 'أكمل الجملة: Das Kind spielt ___ Garten.', opts: ['in den', 'im', 'ins'], answer: 1, explainAr: 'اللعب بقاء في مكان (wo)، لذلك نستعمل Dativ: in dem = im Garten.' },
      { q: 'أكمل الجملة: Ich gehe ___ Supermarkt.', opts: ['in dem', 'im', 'in den'], answer: 2, explainAr: 'الذهاب حركة نحو مكان (wohin)، لذلك نستعمل Akkusativ: in den Supermarkt.' },
      { q: 'أكمل الجملة: Das Bild hängt ___ Wand.', opts: ['an die', 'an der', 'an den'], answer: 1, explainAr: 'hängen هنا تعني البقاء معلّقاً (wo)، لذلك نستعمل Dativ: an der Wand.' },
      { q: 'أي جملة تعبّر عن حركة نحو مكان (wohin)؟', opts: ['Er ist in der Küche.', 'Er geht in die Küche.', 'Er arbeitet in der Küche.'], answer: 1, explainAr: 'الفعل gehen يدل على الحركة نحو المكان، لذلك يأتي مع Akkusativ: in die Küche.' }
    ]
  },
  {
    id: 'a2-komparativ-superlativ',
    level: 'A2',
    titleAr: 'المقارنة: Komparativ و Superlativ',
    titleDe: 'Komparativ und Superlativ',
    summaryAr: 'للمقارنة بين شيئين نضيف -er للصفة مع als، وللتفوق على الجميع نستعمل am + -sten.',
    explanation: [
      'المقارنة (Komparativ) تتكوّن بإضافة -er إلى الصفة: klein ← kleiner، schnell ← schneller. وتأتي بعدها كلمة als (من) للمقارنة بين شيئين: Mein Bruder ist größer als ich.',
      'كثير من الصفات القصيرة تأخذ Umlaut في المقارنة: groß ← größer، jung ← jünger، kurz ← kürzer، alt ← älter، warm ← wärmer. وهناك صفات غير نظامية يجب حفظها: gut ← besser ← am besten، viel ← mehr ← am meisten، gern ← lieber ← am liebsten.',
      'صيغة التفضيل (Superlativ) تتكوّن بـ am + الصفة + -sten: am kleinsten، am schnellsten، am größten. وتستعمل غالباً مع أداة التعريف: der beste Schüler، das teuerste Hotel.'
    ],
    table: {
      headers: ['الصفة', 'Komparativ', 'Superlativ'],
      rows: [
        ['klein', 'kleiner', 'am kleinsten'],
        ['groß', 'größer', 'am größten'],
        ['schnell', 'schneller', 'am schnellsten'],
        ['gut', 'besser', 'am besten'],
        ['viel', 'mehr', 'am meisten']
      ]
    },
    examples: [
      { de: 'Mein Bruder ist größer als ich.', ar: 'أخي أطول مني.' },
      { de: 'Dieses Buch ist interessanter als das andere.', ar: 'هذا الكتاب أكثر إثارة للاهتمام من الكتاب الآخر.' },
      { de: 'Heute ist es kälter als gestern.', ar: 'الجو اليوم أبرد من أمس.' },
      { de: 'Anna ist die beste Schülerin in der Klasse.', ar: 'آنا أفضل تلميذة في القسم.' },
      { de: 'Das ist das teuerste Hotel in der Stadt.', ar: 'هذا أغلى فندق في المدينة.' }
    ],
    tips: [
      'لا تخلط بين als و wie: للمقارنة غير المتساوية نستعمل als (größer als)، وللمساواة نستعمل so ... wie (so groß wie).',
      'بعد als يأتي الفعل في آخر الجملة إن وُجد، مثل: Er ist größer als ich dachte.'
    ],
    quiz: [
      { q: 'ما هو Komparativ للصفة gut؟', opts: ['guter', 'besser', 'am besten'], answer: 1, explainAr: 'gut صفة غير نظامية: gut – besser – am besten.' },
      { q: 'ما هو Superlativ للصفة schnell؟', opts: ['schneller', 'am schnellsten', 'schnellste'], answer: 1, explainAr: 'Superlativ يتكوّن بـ am + الصفة + sten: am schnellsten.' },
      { q: 'أكمل الجملة: Er ist älter ___ sein Bruder.', opts: ['wie', 'als', 'denn'], answer: 1, explainAr: 'بعد Komparativ نستعمل als للمقارنة بين شيئين.' },
      { q: 'أكمل الجملة: Diese Jacke ist ___ als die andere.', opts: ['teuer', 'teurer', 'am teuersten'], answer: 1, explainAr: 'نقارن بين جاكتين، لذلك نستعمل Komparativ: teurer.' }
    ]
  },
  {
    id: 'a2-weil-dass',
    level: 'A2',
    titleAr: 'الجمل الفرعية: weil و dass',
    titleDe: 'Nebensätze mit weil und dass',
    summaryAr: 'جملتان فرعيتان مهمتان: weil للسبب و dass لمضمون القول أو الاعتقاد، وفي كلتيهما يذهب الفعل المصرّف إلى آخر الجملة.',
    explanation: [
      'الجملة الفرعية (Nebensatz) تبدأ بـ weil أو dass، ويذهب فيها الفعل المصرّف إلى آخر الجملة. مثال: Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte. لاحظ أن möchte في النهاية.',
      'تستعمل weil للسبب (لأنّ): Ich bleibe zu Hause, weil ich krank bin. وتستعمل dass بعد أفعال مثل sagen (يقول)، glauben (يعتقد)، denken (يفكر)، wissen (يعرف)، hoffen (يأمل) لنقل مضمون القول أو الاعتقاد: Ich glaube, dass das Wetter morgen gut ist.',
      'انتبه للفاصلة قبل weil و dass، ولترتيب الكلمات: في الجملة الفرعية يأتي الفاعل بعد weil أو dass مباشرة، والفعل في النهاية. وإذا بدأت الجملة بـ weil، تنعكس الجملة الرئيسية بعدها: Weil ich krank bin, bleibe ich zu Hause.'
    ],
    table: {
      headers: ['الرابط', 'المعنى', 'مثال'],
      rows: [
        ['weil', 'لأنّ (سبب)', 'Ich bleibe zu Hause, weil ich krank bin.'],
        ['dass', 'أنّ (مضمون)', 'Ich glaube, dass du recht hast.']
      ]
    },
    examples: [
      { de: 'Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.', ar: 'أتعلّم الألمانية لأنني أريد العمل في ألمانيا.' },
      { de: 'Ich bleibe zu Hause, weil ich krank bin.', ar: 'أبقى في البيت لأنني مريض.' },
      { de: 'Ich glaube, dass das Wetter morgen gut ist.', ar: 'أعتقد أن الطقس سيكون جيداً غداً.' },
      { de: 'Er sagt, dass er keine Zeit hat.', ar: 'يقول إنه ليس لديه وقت.' },
      { de: 'Ich freue mich, dass du gekommen bist.', ar: 'أنا سعيد لأنك جئت.' }
    ],
    tips: [
      'مع Perfekt في الجملة الفرعية يأتي الفعل المساعد في النهاية: ..., weil ich Deutsch gelernt habe.',
      'مع فعل شرطي في الجملة الفرعية يأتي الفعل الشرطي في النهاية: ..., weil ich arbeiten muss.'
    ],
    quiz: [
      { q: 'أكمل الجملة: Ich bleibe zu Hause, weil ich krank ___.', opts: ['bin', 'ich bin', 'sein'], answer: 0, explainAr: 'في الجملة الفرعية مع weil يذهب الفعل المصرّف bin إلى آخر الجملة.' },
      { q: 'أكمل الجملة: Ich denke, dass er morgen ___.', opts: ['kommt', 'kommt er', 'kommen'], answer: 0, explainAr: 'بعد dass يأتي الفعل المصرّف kommt في آخر الجملة.' },
      { q: 'أي جملة تستعمل weil بشكل صحيح؟', opts: ['Ich lerne Deutsch, weil ich möchte in Deutschland arbeiten.', 'Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.', 'Weil ich lerne Deutsch, ich möchte in Deutschland arbeiten.'], answer: 1, explainAr: 'مع weil يذهب الفعل المصرّف möchte إلى آخر الجملة.' },
      { q: 'أكمل الجملة: Ich hoffe, dass du bald ___.', opts: ['kommst', 'kommst du', 'du kommst'], answer: 0, explainAr: 'في جملة dass يأتي الفعل المصرّف kommst في آخر الجملة.' }
    ]
  },
  {
    id: 'a2-wenn-als',
    level: 'A2',
    titleAr: 'الجمل الفرعية: wenn و als (الفرق بينهما)',
    titleDe: 'Nebensätze mit wenn und als',
    summaryAr: 'كلتاهما تعني "عندما/إذا"، لكن wenn للأحداث المتكررة والحاضر والمستقبل، و als لحدث واحد في الماضي.',
    explanation: [
      'كلمة wenn تعني «عندما» أو «إذا» وتُستعمل للأحداث المتكررة أو المعتادة (Wenn es regnet, bleibe ich zu Hause. — كلما أمطرت أبقى في البيت)، وكذلك للحاضر والمستقبل والشرط (Wenn ich Zeit habe, rufe ich dich an.).',
      'كلمة als تعني «عندما» أيضاً، لكنها تُستعمل فقط لحدث واحد وقع في الماضي: Als ich ein Kind war, wohnte ich in Tanger. (عندما كنت طفلاً — مرة واحدة في الماضي).',
      'الفرق الجوهري: إذا كان الحدث يتكرر أو يقع في الحاضر أو المستقبل نستعمل wenn، وإذا كان حدثاً واحداً في الماضي نستعمل als. وكما في كل الجمل الفرعية، يذهب الفعل المصرّف إلى آخر الجملة.'
    ],
    table: {
      headers: ['الرابط', 'يُستعمل لـ', 'مثال'],
      rows: [
        ['wenn', 'حدث متكرر / حاضر / مستقبل', 'Wenn ich Zeit habe, rufe ich dich an.'],
        ['als', 'حدث واحد في الماضي', 'Als ich ein Kind war, wohnte ich in Tanger.']
      ]
    },
    examples: [
      { de: 'Wenn es regnet, bleibe ich zu Hause.', ar: 'عندما تمطر، أبقى في البيت.' },
      { de: 'Als ich ein Kind war, wohnte ich in Tanger.', ar: 'عندما كنت طفلاً، كنت أسكن في طنجة.' },
      { de: 'Wenn ich Zeit habe, rufe ich dich an.', ar: 'إذا كان لدي وقت، سأتصل بك.' },
      { de: 'Als er in Berlin war, hat er viel Deutsch gelernt.', ar: 'عندما كان في برلين، تعلّم الكثير من الألمانية.' },
      { de: 'Wenn du mir hilfst, bin ich dir dankbar.', ar: 'إذا ساعدتني، سأكون ممتناً لك.' }
    ],
    tips: [
      'اسأل نفسك: هل الحدث وقع مرة واحدة في الماضي؟ إن كان الجواب نعم، فالكلمة هي als.',
      'wenn تعني أيضاً «إذا» في جمل الشرط: Wenn du willst, können wir zusammen lernen.'
    ],
    quiz: [
      { q: 'أكمل الجملة: ___ ich gestern nach Hause kam, war es schon dunkel.', opts: ['Wenn', 'Als', 'Weil'], answer: 1, explainAr: 'حدث واحد وقع في الماضي، لذلك نستعمل als.' },
      { q: 'أكمل الجملة: ___ ich frei habe, besuche ich meine Familie.', opts: ['Als', 'Wenn', 'Dass'], answer: 1, explainAr: 'حدث متكرر في الحاضر، لذلك نستعمل wenn.' },
      { q: 'أي جملة صحيحة؟', opts: ['Als es regnet, bleibe ich zu Hause.', 'Wenn ich ein Kind war, wohnte ich in Tanger.', 'Als ich in Berlin war, habe ich viel gelernt.'], answer: 2, explainAr: 'als تُستعمل لحدث واحد في الماضي، والجملة الثالثة تصف إقامة واحدة في برلين في الماضي.' },
      { q: 'أكمل الجملة: ___ du morgen kommst, freue ich mich.', opts: ['Als', 'Wenn', 'Weil'], answer: 1, explainAr: 'الحدث في المستقبل، لذلك نستعمل wenn.' }
    ]
  },
  {
    id: 'a2-modalverben',
    level: 'A2',
    titleAr: 'الأفعال الشرطية Modalverben كاملة',
    titleDe: 'Modalverben',
    summaryAr: 'ستة أفعال (können, müssen, dürfen, sollen, wollen, mögen) تعبّر عن القدرة والضرورة والإذن والرغبة، ويأتي بعدها فعل آخر في المصدر في آخر الجملة.',
    explanation: [
      'الأفعال الشرطية (Modalverben) هي: können (يستطيع)، müssen (يجب/يضطر)، dürfen (يُسمح)، sollen (ينبغي)، wollen (يريد)، mögen (يحب/يرغب). وهي أفعال خاصة: تصريفها مع ich و er/sie/es متطابق وبدون نهاية -e أو -t، وتفقد الـ Umlaut في المفرد (ich kann، ich muss، ich darf).',
      'تركيب الجملة مع فعل شرطي: الفعل الشرطي يأتي في المرتبة الثانية مصرّفاً، والفعل الرئيسي يأتي في المصدر (Infinitiv) في آخر الجملة: Ich muss heute lernen. / Wir können gut schwimmen.',
      'انتبه للمعنى: dürfen تعني الإذن (Du darfst hier parken. — يُسمح لك بالوقوف هنا)، أما müssen فتعني الضرورة، و sollen تعني النصيحة أو الأمر من شخص آخر (Der Arzt sagt, ich soll viel trinken.).'
    ],
    table: {
      headers: ['الفعل', 'ich', 'du', 'er/sie/es'],
      rows: [
        ['können', 'kann', 'kannst', 'kann'],
        ['müssen', 'muss', 'musst', 'muss'],
        ['dürfen', 'darf', 'darfst', 'darf'],
        ['sollen', 'soll', 'sollst', 'soll'],
        ['wollen', 'will', 'willst', 'will'],
        ['mögen', 'mag', 'magst', 'mag']
      ]
    },
    examples: [
      { de: 'Ich kann gut schwimmen.', ar: 'أستطيع السباحة جيداً.' },
      { de: 'Du musst heute lernen.', ar: 'يجب أن تدرس اليوم.' },
      { de: 'Wir dürfen hier nicht rauchen.', ar: 'لا يُسمح لنا بالتدخين هنا.' },
      { de: 'Sie will Ärztin werden.', ar: 'تريد أن تصبح طبيبة.' },
      { de: 'Ihr sollt leise sein.', ar: 'ينبغي أن تكونوا هادئين.' }
    ],
    tips: [
      'مع الفعل الشرطي يأتي الفعل الثاني دائماً في المصدر في آخر الجملة، ولا يُصرّف.',
      'للنفي مع dürfen نستعمل nicht: Du darfst hier nicht parken. (لا يُسمح لك بالوقوف هنا).'
    ],
    quiz: [
      { q: 'أكمل الجملة: ___ du mir bitte helfen?', opts: ['Kann', 'Kannst', 'Können'], answer: 1, explainAr: 'مع du يصبح können: kannst.' },
      { q: 'أكمل الجملة: Wir ___ pünktlich sein.', opts: ['muss', 'musst', 'müssen'], answer: 2, explainAr: 'مع wir يصبح müssen: müssen.' },
      { q: 'أكمل الجملة: Du ___ hier nicht parken.', opts: ['darfst', 'darf', 'dürfen'], answer: 0, explainAr: 'مع du يصبح dürfen: darfst، والمعنى هنا المنع (لا يُسمح).' },
      { q: 'أكمل الجملة: Er ___ kein Fleisch essen.', opts: ['will', 'wollen', 'willst'], answer: 0, explainAr: 'مع er يصبح wollen: will، بدون نهاية إضافية.' }
    ]
  },
  {
    id: 'a2-reflexive-verben',
    level: 'A2',
    titleAr: 'الأفعال الانعكاسية (reflexive Verben)',
    titleDe: 'Reflexive Verben',
    summaryAr: 'أفعال يعود فيها الفعل على الفاعل نفسه، وتأتي مع ضمير انعكاسي (mich, dich, sich...) مثل sich waschen و sich freuen.',
    explanation: [
      'الفعل الانعكاسي (reflexives Verb) هو فعل يقوم به الفاعل على نفسه، ويأتي معه ضمير انعكاسي (Reflexivpronomen) يطابق الفاعل: ich wasche mich، du wäschst dich، er wäscht sich، wir waschen uns، ihr wascht euch، sie waschen sich.',
      'معظم الأفعال الانعكاسية تأخذ الضمير في Akkusativ، مثل sich freuen (يفرح)، sich interessieren für (يهتم بـ)، sich setzen (يجلس)، sich treffen (يلتقي)، sich duschen (يستحم). مثال: Wir freuen uns auf das Wochenende.',
      'بعض الأفعال تأخذ الضمير في Dativ عندما يكون في الجملة مفعول آخر في Akkusativ، مثل sich die Hände waschen (يغسل يديه) و sich die Zähne putzen (يفرش أسنانه): Ich wasche mir die Hände. لاحظ أن الضمير هنا mir وليس mich، لأن اليدين هما المفعول في Akkusativ.'
    ],
    table: {
      headers: ['الفاعل', 'الضمير (Akkusativ)', 'الضمير (Dativ)'],
      rows: [
        ['ich', 'mich', 'mir'],
        ['du', 'dich', 'dir'],
        ['er / sie / es', 'sich', 'sich'],
        ['wir', 'uns', 'uns'],
        ['ihr', 'euch', 'euch'],
        ['sie / Sie', 'sich', 'sich']
      ]
    },
    examples: [
      { de: 'Ich wasche mich jeden Morgen.', ar: 'أغسل نفسي كل صباح.' },
      { de: 'Wir freuen uns auf das Wochenende.', ar: 'نفرح بقدوم عطلة نهاية الأسبوع.' },
      { de: 'Er interessiert sich für Musik.', ar: 'هو مهتم بالموسيقى.' },
      { de: 'Sie setzt sich auf den Stuhl.', ar: 'تجلس على الكرسي.' },
      { de: 'Ich wasche mir die Hände.', ar: 'أغسل يديّ.' }
    ],
    tips: [
      'لاحظ أن sich لا تتغير أبداً في الغائب (er/sie/es/sie) سواء في Akkusativ أو Dativ.',
      'بعض الأفعال انعكاسية دائماً في الألمانية رغم أنها ليست كذلك في العربية، مثل sich freuen و sich interessieren — احفظها مع الضمير.'
    ],
    quiz: [
      { q: 'أكمل الجملة: Ich freue ___ auf den Urlaub.', opts: ['mich', 'mir', 'sich'], answer: 0, explainAr: 'sich freuen يأخذ الضمير في Akkusativ، ومع ich يصبح mich.' },
      { q: 'أكمل الجملة: Er wäscht ___ die Hände.', opts: ['mich', 'sich', 'ihn'], answer: 1, explainAr: 'اليدان مفعول في Akkusativ، لذلك يأتي الضمير الانعكاسي في Dativ، ومع er يصبح sich.' },
      { q: 'أكمل الجملة: Wir treffen ___ um 18 Uhr.', opts: ['uns', 'euch', 'sich'], answer: 0, explainAr: 'sich treffen فعل انعكاسي، ومع wir يصبح الضمير uns.' },
      { q: 'أكمل الجملة: ___ du dich jeden Tag?', opts: ['Duschst', 'Duscht', 'Duschen'], answer: 0, explainAr: 'مع du يصبح duschen: duschst، والضمير الانعكاسي dich.' }
    ]
  },
  {
    id: 'a2-adjektivdeklination',
    level: 'A2',
    titleAr: 'تصريف الصفات — الأساسيات (Adjektivdeklination)',
    titleDe: 'Adjektivdeklination (Grundlagen)',
    summaryAr: 'الصفة قبل الاسم تأخذ نهاية تتغيّر حسب الأداة والحالة والجنس: der gute Mann، ein guter Mann، kaltes Wasser.',
    explanation: [
      'عندما تأتي الصفة قبل الاسم، تأخذ نهاية (Endung) تتغيّر حسب أداة التعريف والحالة والجنس. وهناك ثلاث حالات: بعد أداة معرّفة (der/die/das)، وبعد أداة نكرة (ein/eine)، وبدون أداة.',
      'بعد der/die/das (الأداة المعرّفة) تكون النهاية بسيطة: في Nominativ تأخذ الصفة -e (der gute Mann، die gute Frau، das gute Kind)، وفي باقي الحالات تأخذ -en (den guten Mann، dem guten Mann، der guten Frau).',
      'بعد ein (الأداة النكرة) تأخذ الصفة في Nominativ نهاية الأداة المفقودة: ein guter Mann (لأن ein لا تُظهر جنس المذكّر)، eine gute Frau، ein gutes Kind. وفي Akkusativ للمذكر: einen guten Mann. وبدون أداة تأخذ الصفة نهاية الأداة نفسها: guter Mann، kalte Milch، gutes Brot، mit kaltem Wasser.'
    ],
    table: {
      headers: ['الحالة', 'بعد der', 'بعد ein', 'بدون أداة'],
      rows: [
        ['Nominativ مذكّر', 'der gute Mann', 'ein guter Mann', 'guter Mann'],
        ['Nominativ مؤنّث', 'die gute Frau', 'eine gute Frau', 'gute Frau'],
        ['Nominativ محايد', 'das gute Kind', 'ein gutes Kind', 'gutes Kind'],
        ['Akkusativ مذكّر', 'den guten Mann', 'einen guten Mann', 'guten Mann']
      ]
    },
    examples: [
      { de: 'Der kleine Hund spielt im Garten.', ar: 'الكلب الصغير يلعب في الحديقة.' },
      { de: 'Die neue Wohnung ist schön.', ar: 'الشقة الجديدة جميلة.' },
      { de: 'Ich kaufe einen roten Pullover.', ar: 'أشتري سترة حمراء.' },
      { de: 'Wir trinken kaltes Wasser.', ar: 'نشرب ماءً بارداً.' },
      { de: 'Das ist ein interessantes Buch.', ar: 'هذا كتاب مثير للاهتمام.' }
    ],
    tips: [
      'احفظ القاعدة الذهبية: بعد der/die/das في Nominativ تأخذ الصفة دائماً -e فقط.',
      'الصفة بعد الفعل (الصفة خبر) لا تأخذ أي نهاية: Das Haus ist groß. / Die Wohnung ist schön.'
    ],
    quiz: [
      { q: 'أكمل الجملة: ___ Mann ist mein Lehrer.', opts: ['Der gute', 'Der guten', 'Der guter'], answer: 0, explainAr: 'بعد der في Nominativ تأخذ الصفة -e: der gute Mann.' },
      { q: 'أكمل الجملة: Ich habe ___ Auto gekauft.', opts: ['ein neu', 'ein neues', 'einen neuen'], answer: 1, explainAr: 'Auto محايد (das Auto)، وبعد ein في Akkusativ للمحايد تأخذ الصفة -es: ein neues Auto.' },
      { q: 'أكمل الجملة: Sie trinkt ___ Kaffee.', opts: ['heiß', 'heißen', 'heißer'], answer: 1, explainAr: 'بدون أداة، في Akkusativ للمذكر تأخذ الصفة -en: heißen Kaffee.' },
      { q: 'أكمل الجملة: Das ist ___ Buch.', opts: ['ein interessant', 'ein interessantes', 'einen interessanten'], answer: 1, explainAr: 'Buch محايد، وبعد ein في Nominativ تأخذ الصفة -es: ein interessantes Buch.' }
    ]
  },
  {
    id: 'a2-futur-1',
    level: 'A2',
    titleAr: 'المستقبل Futur I',
    titleDe: 'Futur I',
    summaryAr: 'للتحدث عن المستقبل نستعمل werden + الفعل في المصدر: Ich werde morgen arbeiten.',
    explanation: [
      'يتكوّن المستقبل (Futur I) من الفعل werden مصرّفاً في الحاضر + الفعل الرئيسي في المصدر (Infinitiv) في آخر الجملة: Ich werde morgen Deutsch lernen. / Wir werden im Sommer nach Deutschland fliegen.',
      'تصريف werden: ich werde، du wirst، er wird، wir werden، ihr werdet، sie werden. وانتبه: الفعل الرئيسي في المصدر لا يُصرّف أبداً.',
      'في الكلام اليومي نستعمل غالباً الحاضر (Präsens) مع كلمة تدل على المستقبل (morgen، nächste Woche، bald) بدلاً من Futur I: Morgen arbeite ich. / Nächste Woche fliege ich nach Deutschland. و Futur I نستعمله أكثر للتوقع أو الوعد أو التخمين: Es wird morgen regnen.'
    ],
    table: {
      headers: ['الفاعل', 'werden', 'مثال'],
      rows: [
        ['ich', 'werde', 'Ich werde morgen arbeiten.'],
        ['du', 'wirst', 'Du wirst bald Deutsch sprechen.'],
        ['er / sie / es', 'wird', 'Er wird einen neuen Job finden.'],
        ['wir', 'werden', 'Wir werden im Sommer reisen.']
      ]
    },
    examples: [
      { de: 'Ich werde morgen Deutsch lernen.', ar: 'سأتعلّم الألمانية غداً.' },
      { de: 'Wir werden im Sommer nach Deutschland fliegen.', ar: 'سنطير إلى ألمانيا في الصيف.' },
      { de: 'Es wird morgen regnen.', ar: 'ستمطر غداً.' },
      { de: 'Wirst du mich anrufen?', ar: 'هل ستتصل بي؟' },
      { de: 'Er wird bald einen neuen Job finden.', ar: 'سيجد قريباً وظيفة جديدة.' }
    ],
    tips: [
      'لا تخلط بين werden في المستقبل و werden بمعنى «يصبح»: Er wird Lehrer. (سيصبح معلماً).',
      'في الامتحان الكتابي يُفضّل استعمال Futur I عند الحديث عن خطط المستقبل، أما في الكلام فيكفي Präsens مع morgen أو nächste Woche.'
    ],
    quiz: [
      { q: 'أكمل الجملة: Ich ___ morgen arbeiten.', opts: ['werde', 'wird', 'werden'], answer: 0, explainAr: 'مع ich يصبح werden: werde.' },
      { q: 'أكمل الجملة: Wir ___ bald umziehen.', opts: ['werde', 'wirst', 'werden'], answer: 2, explainAr: 'مع wir يصبح werden: werden.' },
      { q: 'أكمل الجملة: ___ du am Wochenende kommen?', opts: ['Wirst', 'Werdet', 'Werden'], answer: 0, explainAr: 'مع du يصبح werden: wirst، وفي السؤال يأتي في البداية.' },
      { q: 'أي جملة في Futur I صحيحة؟', opts: ['Ich werde morgen arbeitet.', 'Ich werde morgen arbeiten.', 'Ich wird morgen arbeiten.'], answer: 1, explainAr: 'werden مع ich تصبح werde، والفعل الرئيسي يأتي في المصدر: arbeiten.' }
    ]
  },
  {
    id: 'a2-imperativ',
    level: 'A2',
    titleAr: 'الأمر Imperativ',
    titleDe: 'Imperativ',
    summaryAr: 'للأمر أو الطلب نستعمل ثلاث صيغ: du (Komm!) و ihr (Kommt!) و Sie (Kommen Sie!).',
    explanation: [
      'صيغة الأمر (Imperativ) لها ثلاث صيغ. صيغة du: نأخذ جذر الفعل في الحاضر ( Stamm ) وغالباً بدون -e في النهاية: kommen ← Komm! / gehen ← Geh! / machen ← Mach! أما الأفعال التي يتغير فيها حرف العلة (e ← i) فتحتفظ بالتغيير: lesen ← Lies! / nehmen ← Nimm! / essen ← Iss! / sprechen ← Sprich! / helfen ← Hilf!',
      'صيغة ihr: نأخذ الفعل مصرّفاً مع ihr كما في الحاضر، بدون الضمير: Kommt her! / Hört gut zu! / Macht die Tür zu!',
      'صيغة Sie (الرسمية): نأخذ الفعل في المصدر + Sie: Kommen Sie bitte herein! / Öffnen Sie bitte die Tür! / Sprechen Sie langsamer, bitte! ونضيف bitte دائماً لتكون الصيغة مهذبة.'
    ],
    table: {
      headers: ['الفعل', 'du', 'ihr', 'Sie'],
      rows: [
        ['kommen', 'Komm!', 'Kommt!', 'Kommen Sie!'],
        ['gehen', 'Geh!', 'Geht!', 'Gehen Sie!'],
        ['lesen', 'Lies!', 'Lest!', 'Lesen Sie!'],
        ['sprechen', 'Sprich!', 'Sprecht!', 'Sprechen Sie!'],
        ['machen', 'Mach!', 'Macht!', 'Machen Sie!']
      ]
    },
    examples: [
      { de: 'Komm her, bitte!', ar: 'تعالَ هنا، من فضلك!' },
      { de: 'Sprich langsamer, bitte!', ar: 'تحدث ببطء أكثر، من فضلك!' },
      { de: 'Hört gut zu!', ar: 'استمعوا جيداً!' },
      { de: 'Öffnen Sie bitte die Tür.', ar: 'افتح الباب من فضلك.' },
      { de: 'Iss dein Brot!', ar: 'كُلْ خبزك!' }
    ],
    tips: [
      'مع الأفعال المنفصلة (trennbare Verben) تبقى البادئة في النهاية: Mach die Tür zu! / Steh bitte auf!',
      'للطلب المهذب مع du أو ihr أضف bitte: Hilf mir bitte!'
    ],
    quiz: [
      { q: 'ما هي صيغة الأمر du للفعل gehen؟', opts: ['Geh!', 'Geht!', 'Gehen Sie!'], answer: 0, explainAr: 'صيغة du تأخذ جذر الفعل بدون نهاية: Geh!' },
      { q: 'أكمل الجملة: ___ mir bitte!', opts: ['Helfe', 'Hilf', 'Hilfst'], answer: 1, explainAr: 'صيغة du من helfen هي Hilf (مع تغيير e إلى i)، بدون نهاية.' },
      { q: 'ما هي صيغة الأمر ihr للفعل kommen؟', opts: ['Komm!', 'Kommt!', 'Kommen Sie!'], answer: 1, explainAr: 'صيغة ihr تأخذ الفعل مصرّفاً مع ihr: Kommt!' },
      { q: 'ما هي صيغة الأمر du للفعل lesen؟', opts: ['Les!', 'Lies!', 'Lese!'], answer: 1, explainAr: 'lesen فعل يتغير فيه حرف العلة (e ← i) في صيغة du: Lies!' }
    ]
  }
];
